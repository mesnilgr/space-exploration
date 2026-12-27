// Fichier construit par outils/construire.mjs à partir de src/ : ne pas le modifier à la main.
// Lieu « lune » : ce code n’est chargé que lorsque le chevalier est sur ce monde.
export default async function(NOYAU){
const {$,AGE,COL,CU,CX,CXR,EC,ECT,H,IS_MOON,ITEMS,MOTS,MR,MSFX,MX,MXW,PH,PLATS,PO,Q,SPELL_LV,THREE,WS,addCol,angDiff,applyCostumes,askQ,bigText,bip,boss,burst,camera,car,cine,clamp,closeModal,cuLv,ecGoldTex,ecShowAlbum,esc,extFacts,extWords,fadeTo,fight,fightHit,fightPhase,fightStart,fightStun,film,floatText,giveCostume,glowM,hero,jeuTest,lam,lerp,mOptions,makeLair,makeRobot,me,mesh,monAfter,monCrys,monCur,monGiveCrystal,monSession,monWaitMin,mount,mountAsk,mxRockObj,openDroid,openModal,pick,playFilm,poBadgeTex,poV,reach,rest,rint,save,say,scene,setObjective,showFriendCard,showTeaser,showUnlock,sp,spAttend,spCeil,spInit,spLv,speak,starGeo,starMat,tm,toast,today,tour,unlockMove,updHUD}=NOYAU;

/* ---------------- src/m08_chut.js ---------------- */
// les trois sons volés : 0 le « ding » de la Comète, 1 le « bip » de la radio, 2 le « boing » des Rebondobots
const CU_SND=[()=>MSFX.ding(),()=>MSFX.bipr(),()=>MSFX.boingc()];
const CU_COL=[0xffc23d,0x38d9f5,0xff6fb3];
const CU_SNDN=['le « ding » de la Comète','le « bip » de la radio','le « boing » des Rebondobots'];

/* ---------- Le modèle : boule de poils lavande, oreilles-paraboles, doigt sur la bouche, bocal à sons ---------- */
const CU_SIL=new THREE.MeshBasicMaterial({color:0x14121c});
function makeChut(){
 const g=new THREE.Group();const B=new THREE.Group();B.position.y=1.05;g.add(B);const parts=[];
 const M=(c,o={})=>new THREE.MeshLambertMaterial(Object.assign({color:c,transparent:true},o));
 const fur=M(0xbdb4ea,{emissive:0x2e2850}),belly=M(0xece6ff,{emissive:0x3a3550}),pink=M(0xffa8cf,{side:THREE.DoubleSide}),dark=M(0x26214d),white=M(0xffffff),foot=M(0x8f86b3);
 const add=(geo,mat,x,y,z,par)=>{const o=mesh(geo,mat,x,y,z,par||B);parts.push([o,mat]);return o};
 const body=add(new THREE.SphereGeometry(.85,18,14),fur,0,0,0);body.scale.set(1,.95,.95);
 for(let i=0;i<12;i++){const a=i*2.39,y=Math.sin(i*1.7)*.55;const r=Math.sqrt(Math.max(.1,.72-y*y));add(new THREE.SphereGeometry(.2,8,6),fur,Math.sin(a)*r,y,Math.cos(a)*r*.9)}
 add(new THREE.SphereGeometry(.55,14,10),belly,0,-.18,.48).scale.set(1,1,.5);
 // les oreilles-paraboles
 const ears=[-1,1].map(s=>{const e=new THREE.Group();e.position.set(.55*s,.72,0);e.rotation.z=-.5*s;B.add(e);
  add(new THREE.CylinderGeometry(.07,.09,.45,6),fur,0,.2,0,e);
  const d=add(new THREE.SphereGeometry(.62,16,8,0,Math.PI*2,0,Math.PI/2.3),fur,0,.62,0,e);d.material.side=THREE.DoubleSide;d.rotation.x=-1.2;
  const di=add(new THREE.SphereGeometry(.5,14,8,0,Math.PI*2,0,Math.PI/2.4),pink,0,.6,.05,e);di.rotation.x=-1.2;
  add(new THREE.SphereGeometry(.08,8,6),pink,0,.52,.3,e);return e});
 // les yeux (un peu grognons) et la bouche en « o »
 const eyes=[-1,1].map(s=>{const w=add(new THREE.SphereGeometry(.19,12,10),white,.27*s,.22,.7);const p=add(new THREE.SphereGeometry(.095,10,8),dark,.27*s,.22,.86);
  const lid=add(new THREE.SphereGeometry(.2,12,8,0,Math.PI*2,0,Math.PI/2),fur,.27*s,.24,.71);lid.rotation.x=-.5;return{w,p,lid}});
 const mouth=add(new THREE.TorusGeometry(.08,.035,6,14),M(0xd44a7a),0,-.12,.82);
 // le bras droit fait « chut » (doigt sur la bouche), le bras gauche tient le bocal
 const armR=new THREE.Group();armR.position.set(.62,-.05,.25);B.add(armR);add(new THREE.CapsuleGeometry(.11,.45,4,8),fur,0,.2,0,armR);
 const finger=add(new THREE.CapsuleGeometry(.05,.16,4,6),belly,0,.52,0,armR);
 const armL=new THREE.Group();armL.position.set(-.66,-.15,.2);B.add(armL);add(new THREE.CapsuleGeometry(.11,.4,4,8),fur,0,-.18,0,armL);armL.rotation.z=-.6;
 const feet=[-1,1].map(s=>{const f=add(new THREE.SphereGeometry(.24,10,8),foot,.34*s,-.86,.12);f.scale.set(1,.5,1.4);return f});
 add(new THREE.SphereGeometry(.2,8,6),fur,0,-.25,-.85);
 // le bocal (toujours visible, même quand Chut devient invisible)
 const jar=new THREE.Group();jar.position.set(-.95,-.2,.35);B.add(jar);
 const glass=new THREE.Mesh(new THREE.CylinderGeometry(.34,.34,.72,16,1,true),new THREE.MeshLambertMaterial({color:0xcfefff,transparent:true,opacity:.35,depthWrite:false,side:THREE.DoubleSide}));jar.add(glass);
 mesh(new THREE.CylinderGeometry(.36,.36,.12,16),lam(0x8f86b3),0,.4,0,jar);mesh(new THREE.CylinderGeometry(.34,.34,.06,16),lam(0xcfefff,{transparent:true,opacity:.5}),0,-.36,0,jar);
 const snd=CU_COL.map((c,i)=>{const s=new THREE.Mesh(new THREE.SphereGeometry(.11,10,8),glowM(c));s.position.set(Math.sin(i*2.1)*.15,-.15+i*.15,Math.cos(i*2.1)*.15);jar.add(s);return s});
 const laugh=new THREE.Mesh(new THREE.SphereGeometry(.13,10,8),glowM(0xfff27a));laugh.position.set(0,.18,0);jar.add(laugh);
 const stars=new THREE.Group();stars.position.y=2.3;g.add(stars);stars.visible=false;
 for(let i=0;i<4;i++){const s=new THREE.Mesh(starGeo,starMat);s.scale.setScalar(.35);const a=i*Math.PI/2;s.position.set(Math.sin(a)*.9,0,Math.cos(a)*.9);stars.add(s)}
 parts.forEach(([o,m])=>{m.userData.op=1});
 const C={g,B,ears,eyes,mouth,armR,armL,finger,feet,jar,snd,laugh,stars,parts,vis:1,hop:0,t:0,sq:0};
 C.sil=on=>parts.forEach(([o,m])=>o.material=on?CU_SIL:m);
 C.setVis=v=>{C.vis=v;for(const[o,m]of parts){if(o.material!==CU_SIL){m.opacity=v;m.depthWrite=v>.95}o.visible=v>.02}};
 C.jarSnd=n=>{snd.forEach((s,i)=>s.visible=i<n)};
 C.anim=(dt,t,o={})=>{
  C.t+=dt;C.sq=Math.max(0,C.sq-dt*2.5);
  const hop=o.hop?Math.abs(Math.sin(t*o.hop)):0;B.position.y=1.05+hop*(o.hopH||.8);
  B.scale.set(1+C.sq*.25,1-C.sq*.3,1+C.sq*.25);B.rotation.z=o.dizzy?Math.sin(t*5)*.18:Math.sin(t*1.7)*.04;B.rotation.x=o.sneeze?-.3*Math.sin(Math.min(1,C.sq)*Math.PI):0;
  ears.forEach((e,i)=>{const s=i?1:-1;e.rotation.z=-.5*s+Math.sin(t*(o.listen?9:2)+i)*(o.listen?.18:.06);e.rotation.x=o.listen?-.25:0});
  const lid=o.sleep?.9:o.happy?-.4:o.dizzy?.4:.15;eyes.forEach(e=>{e.lid.rotation.x=-.5+lid;e.p.position.x=e.w.position.x+(o.dizzy?Math.sin(t*8)*.05:0)});
  armR.rotation.x=o.wave?-2.4+Math.sin(t*8)*.4:o.shh===false?-.2:-2.3;armR.rotation.z=o.wave?-.6:.35;armR.rotation.y=o.wave?0:-.5;
  mouth.scale.setScalar(o.happy?1.6:o.sneeze?2:1);
  stars.visible=!!o.dizzy;stars.rotation.y+=dt*3;
  snd.forEach((s,i)=>{s.position.y=-.15+i*.15+Math.sin(t*3+i)*.05});laugh.position.y=.18+Math.sin(t*4)*.06;
  feet.forEach((f,i)=>{f.position.z=.12+(o.walk?Math.sin(t*10+i*Math.PI)*.15:0)});
 };
 return C;
}
const CUM=makeChut();CUM.g.scale.setScalar(1.25);scene.add(CUM.g);CUM.g.visible=false;

/* ---------- Les empreintes de Chut (trois doigts, elles brillent un peu) ---------- */
const CU_PRINT_TEX=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');x.fillStyle='#fff';
 x.beginPath();x.ellipse(32,40,13,16,0,0,Math.PI*2);x.fill();for(const[a,b]of[[16,18],[32,11],[48,18]]){x.beginPath();x.arc(a,b,7,0,Math.PI*2);x.fill()}return new THREE.CanvasTexture(c)})();
const cuPrints=[];
for(let i=0;i<30;i++){const m=new THREE.Mesh(new THREE.PlaneGeometry(.55,.55),new THREE.MeshBasicMaterial({map:CU_PRINT_TEX,color:0xc9b8ff,transparent:true,opacity:0,depthWrite:false}));m.rotation.x=-Math.PI/2;m.visible=false;scene.add(m);cuPrints.push({m,life:0})}
let cuPrintI=0,cuPrintSide=1;
function cuPrint(x,z,yaw,life=9){const P=cuPrints[cuPrintI++%cuPrints.length];cuPrintSide*=-1;const ox=Math.cos(yaw)*.22*cuPrintSide,oz=-Math.sin(yaw)*.22*cuPrintSide;
 P.m.position.set(x+ox,H(x+ox,z+oz)+.06,z+oz);P.m.rotation.set(-Math.PI/2,0,yaw);P.m.visible=true;P.life=life;P.max=life}
function cuPrintsUpd(dt){for(const P of cuPrints){if(!P.m.visible)continue;P.life-=dt;P.m.material.opacity=Math.max(0,Math.min(.95,P.life/P.max*1.3));if(P.life<=0)P.m.visible=false}}
function cuPrintsClear(){for(const P of cuPrints){P.m.visible=false;P.life=0}}

/* ---------- Bulles (sons, silence, sons lancés) ---------- */
const cuNoteTex=(txt,col)=>{const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');x.font='700 84px Fredoka,sans-serif';x.textAlign='center';x.lineWidth=8;x.strokeStyle='#3b2f7a';x.strokeText(txt,64,94);x.fillStyle=col;x.fillText(txt,64,94);return new THREE.CanvasTexture(c)};
function cuBubble(col,r,txt){const g=new THREE.Group();
 const s=new THREE.Mesh(new THREE.SphereGeometry(r,20,14),new THREE.MeshLambertMaterial({color:col,emissive:col,emissiveIntensity:.25,transparent:true,opacity:.42,depthWrite:false}));g.add(s);
 const h=new THREE.Mesh(new THREE.SphereGeometry(r*.18,8,6),glowM(0xffffff,.8));h.position.set(-r*.4,r*.45,r*.55);g.add(h);
 const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:cuNoteTex(txt||'♪','#'+col.toString(16).padStart(6,'0')),transparent:true,depthWrite:false}));sp.scale.setScalar(r*1.3);g.add(sp);
 return{g,s,sp}}
const CUT=CU.s.tr;
const cuTrial=()=>!CU.s.film||CU.s.friend?0:!CU.s.crys[0]?1:!CU.s.crys[1]?2:!CU.s.crys[2]?3:0;
function cuRadioQ(i){
 const lv=cuLv();const Q=(txt,say,ans,full,x)=>Object.assign({txt,say,ans,full,cid:'ext'},x||{});
 if(lv===0){if(i===1){const n=rint(2,7);return Q(`${n} + 1`,`Message radio : Bip a vu ${n} cratères. Puis encore 1. Combien de cratères ?`,n+1,`${n} plus 1, ça fait ${n+1} cratères !`,{dots:[n,1]})}
  if(i===2){const x=rint(1,3),y=rint(1,5-x);return Q(`${x} + ${y}`,`Message radio : ${x} Rebondobots, plus ${y} Rebondobots. Combien en tout ?`,x+y,`${x} plus ${y}, ça fait ${x+y} Rebondobots !`,{dots:[x,y]})}
  const n=rint(3,8);return Q('Combien ?','Message radio : compte les empreintes de Chut. Combien y en a-t-il ?',n,`Il y a ${n} empreintes !`,{dots:[n]})}
 if(lv===1){if(i===1){const x=rint(2,8);return Q(`${x} + ? = 10`,`Message radio : il faut 10 sons pour remplir le bocal de Chut. Il en a déjà ${x}. Combien en manque-t-il ?`,10-x,`${x} plus ${10-x}, ça fait 10 : il en manquait ${10-x} !`)}
  if(i===2){const a=rint(4,10),b=rint(1,a-1);return Q(`${a} − ${b}`,`Message radio : ${a} bulles de sons flottaient. ${b} ont éclaté. Combien en reste-t-il ?`,a-b,`${a} moins ${b}, ça fait ${a-b} bulles !`)}
  const a=rint(2,8),b=rint(1,10-a);return Q(`${a} + ${b}`,`Message radio : Chut a fait ${a} empreintes, puis ${b}. Combien d’empreintes en tout ?`,a+b,`${a} plus ${b}, ça fait ${a+b} empreintes !`)}
 if(lv===2){if(i===1){const n=pick([2,5,10]),k=rint(2,9);return Q(`${k} × ${n}`,`Message radio : ${k} bocaux de ${n} sons. Combien de sons en tout ?`,k*n,`${k} fois ${n}, ça fait ${k*n} sons !`)}
  const x=rint(2,5)*10+rint(0,5),y=rint(1,3)*10+rint(0,4);return Q(`${x} + ${y}`,`Message radio : la Comète est à ${x} mètres. Bip avance encore de ${y} mètres. Combien de mètres en tout ?`,x+y,`${x} plus ${y}, ça fait ${x+y} mètres !`)}
 if(lv===3){if(i===1){const n=pick([3,4]),k=rint(3,9);return Q(`${k} × ${n}`,`Message radio : ${k} bocaux de ${n} sons. Combien de sons en tout ?`,k*n,`${k} fois ${n}, ça fait ${k*n} sons !`)}
  const x=rint(5,9)*10+rint(0,4),y=rint(1,4)*10+rint(5,9);return Q(`${x} − ${y}`,`Message radio : il y avait ${x} bulles de sons. ${y} ont éclaté. Combien en reste-t-il ?`,x-y,`${x} moins ${y}, ça fait ${x-y} bulles !`)}
 if(lv===4){if(i===1){const k=rint(2,9);return Q(`${k*6} ÷ 6`,`Message radio : sur la Lune, on pèse 6 fois moins que sur la Terre. Un robot pèse ${k*6} kilos sur la Terre. Combien sur la Lune ?`,k,`${k*6} divisé par 6, ça fait ${k} : ${k} kilos sur la Lune !`)}
  const n=rint(6,9),k=rint(3,9);return Q(`${k} × ${n}`,`Message radio : ${k} cratères avec ${n} bulles chacun. Combien de bulles en tout ?`,k*n,`${k} fois ${n}, ça fait ${k*n} bulles !`)}
 if(i===1){const k=rint(4,15);return Q(`${k*6} ÷ 6`,`Message radio : sur la Lune, on pèse 6 fois moins que sur la Terre. Un astronaute et sa combinaison pèsent ${k*6} kilos sur la Terre. Combien sur la Lune ?`,k,`${k*6} divisé par 6, ça fait ${k} : ${k} kilos sur la Lune !`)}
 const x=rint(6,9),y=rint(6,9);return Q(`${x} × ${y}`,`Message radio : ${x} antennes envoient chacune ${y} messages. Combien de messages en tout ?`,x*y,`${x} fois ${y}, ça fait ${x*y} messages !`);
}
// une question d’épreuve, au niveau normal de l’enfant
function cuAsk(o,done){askQ(Object.assign({easy:false},o,{done:first=>{NOYAU.SAVE.stars+=first?3:1;updHUD();done&&done(first)}}))}
// le gag qui revient : Bip essaie de rire… et rien ne sort
function cuSilentLaugh(){if(CU.s.friend)return;MSFX.chut();floatText('🤭 …',bip.position.clone().add(new THREE.Vector3(0,.7,0)),'#fff27a');cuBipShake=1.4}
let cuBipShake=0;

/* ---------- Le décor (uniquement sur la Lune) ---------- */
const CUW={T:[-22,153],B:[[-30,40,7],[40,30,6],[95,-5,8]],D:[-42,-8],RL:[[20,62],[-52,64],[-8,108]],bubs:[],pads:[],relays:[],sils:[],shots:[],piles:[]};
if(IS_MOON){
 const[tx,tz]=CUW.T;const face=Math.atan2(-tx,-tz);const fwd=new THREE.Vector3(Math.sin(face),0,Math.cos(face));const side=new THREE.Vector3(fwd.z,0,-fwd.x);
 CUW.fwd=fwd;CUW.side=side;CUW.A=[tx+fwd.x*17,tz+fwd.z*17];
 // on enlève les rochers autour de l’arène, du dôme et des antennes
 {const inZ=(x,z)=>Math.hypot(x-CUW.A[0],z-CUW.A[1])<22||Math.hypot(x-tx,z-tz)<10||Math.hypot(x-CUW.D[0],z-CUW.D[1])<15||CUW.RL.some(([a,b])=>Math.hypot(x-a,z-b)<5);
  for(const c of COL)if(inZ(c.x,c.z)&&!c.id)c.off=true;
  for(const im of scene.children.filter(o=>o.isInstancedMesh&&o.count===340)){const m=new THREE.Matrix4(),p=new THREE.Vector3(),q=new THREE.Quaternion(),sc=new THREE.Vector3();let ch=false;
   for(let i=0;i<im.count;i++){im.getMatrixAt(i,m);m.decompose(p,q,sc);if(sc.x>0&&inZ(p.x,p.z)){sc.set(0,0,0);m.compose(p,q,sc);im.setMatrixAt(i,m);ch=true}}if(ch)im.instanceMatrix.needsUpdate=true}}
 // le repaire : une grotte gris lavande au bord du cratère
 CUW.lair=makeLair(tx,tz,face,0xa59fc8);CU.lair=CUW.lair;
 {const[ax,az]=CUW.A;const ring=new THREE.Mesh(new THREE.TorusGeometry(11,.22,6,48),glowM(0xc9b8ff,.5));ring.rotation.x=Math.PI/2;ring.position.set(ax,H(ax,az)+.2,az);scene.add(ring);ring.visible=false;CUW.ring=ring}
 // épreuve 1 : les bulles de sons, une dans chaque cratère
 CUW.bubs=CUW.B.map(([x,z,r],i)=>{const b=cuBubble(CU_COL[i],.95,'♪');scene.add(b.g);b.g.visible=false;
  const halo=new THREE.Mesh(new THREE.RingGeometry(1.1,1.5,24),glowM(CU_COL[i],.4));halo.rotation.x=-Math.PI/2;scene.add(halo);halo.visible=false;
  return{...b,halo,i,cx:x,cz:z,cr:r,p:new THREE.Vector3(x,H(x,z)+2,z),a:i*2,asking:false}});
 // épreuve 2 : le dôme à air, ses trois tambours, et le tambour gris dehors
 {const[dx,dz]=CUW.D;const dy=H(dx,dz);const g=new THREE.Group();g.position.set(dx,dy,dz);scene.add(g);CUW.dome=g;
  const sh=new THREE.Mesh(new THREE.SphereGeometry(8,32,16,0,Math.PI*2,0,Math.PI/2),new THREE.MeshLambertMaterial({color:0xbfe9ff,transparent:true,opacity:.17,depthWrite:false,side:THREE.DoubleSide}));g.add(sh);CUW.domeSh=sh;
  mesh(new THREE.TorusGeometry(8,.3,8,40),lam(0xf5efe3),0,.15,0,g).rotation.x=Math.PI/2;
  for(let k=0;k<6;k++){const a=k*Math.PI/3;const rib=new THREE.Mesh(new THREE.TorusGeometry(8,.06,4,24,Math.PI/2),lam(0xe6f2ff));rib.position.set(0,0,0);rib.rotation.set(0,a,Math.PI/2);g.add(rib)}
  const toShip=Math.atan2(-dx,-dz);CUW.domeDir=new THREE.Vector3(Math.sin(toShip),0,Math.cos(toShip));
  const sign=document.createElement('canvas');sign.width=512;sign.height=96;{const x=sign.getContext('2d');x.fillStyle='#26214d';x.fillRect(0,0,512,96);x.font='700 50px Fredoka,sans-serif';x.textAlign='center';x.fillStyle='#bfe9ff';x.fillText('DÔME À AIR',256,64)}
  const lab=new THREE.Mesh(new THREE.PlaneGeometry(5,.95),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(sign)}));lab.position.copy(CUW.domeDir.clone().multiplyScalar(7.6)).add(new THREE.Vector3(0,4.2,0));lab.rotation.y=toShip;g.add(lab);
  CUW.pads=[0,1,2].map(i=>{const a=toShip+Math.PI+(i-1)*1.05;const x=dx+Math.sin(a)*3.6,z=dz+Math.cos(a)*3.6;const pg=new THREE.Group();pg.position.set(x,H(x,z),z);scene.add(pg);
   mesh(new THREE.CylinderGeometry(.95,1,.7,16),lam(0x5b4a8f),0,.35,0,pg);const top=new THREE.Mesh(new THREE.CylinderGeometry(.88,.88,.08,16),new THREE.MeshLambertMaterial({color:CU_COL[i],emissive:CU_COL[i],emissiveIntensity:.15}));top.position.y=.74;pg.add(top);
   const ic=new THREE.Sprite(new THREE.SpriteMaterial({map:cuNoteTex(['🔔','📻','🌀'][i],'#fff'),transparent:true}));ic.scale.setScalar(1.1);ic.position.y=1.8;pg.add(ic);
   const col=addCol(x,z,1);return{g:pg,top,i,x,z,col,fl:0}});
  const ox=dx+CUW.domeDir.x*11.5,oz=dz+CUW.domeDir.z*11.5;const og=new THREE.Group();og.position.set(ox,H(ox,oz),oz);scene.add(og);
  mesh(new THREE.CylinderGeometry(.95,1,.7,16),lam(0x6e6f78),0,.35,0,og);const otop=mesh(new THREE.CylinderGeometry(.88,.88,.08,16),lam(0xbfc6d6),0,.74,0,og);
  CUW.drumOut={g:og,top:otop,x:ox,z:oz,col:addCol(ox,oz,1)}}
 // épreuve 3 : les antennes radio, couchées sur des rochers, un Rebondobot dort dessus
 CUW.relays=CUW.RL.map(([x,z],i)=>{const y=H(x,z);const hgt=AGE()<=6?1.5:2.4;const rock=mesh(new THREE.DodecahedronGeometry(2,0),lam(0x8e8f96,{flatShading:true}),x,y+hgt-1.65,z,scene);rock.scale.set(1.2,.8,1.2);
  const top=y+hgt;PLATS.push({x,z,r:2.2,top});const col=addCol(x,z,2.1);col.top=top;
  const a=new THREE.Group();a.position.set(x,top,z);scene.add(a);const mast=new THREE.Group();a.add(mast);mast.rotation.z=Math.PI/2*.92;
  mesh(new THREE.CylinderGeometry(.08,.12,2.6,8),lam(0xbfc6d6),0,1.3,0,mast);const dish=mesh(new THREE.SphereGeometry(.7,14,8,0,Math.PI*2,0,Math.PI/2.6),new THREE.MeshLambertMaterial({color:0xf5efe3,side:THREE.DoubleSide}),0,2.6,0,mast);dish.rotation.x=Math.PI*.75;
  const lamp=new THREE.Mesh(new THREE.SphereGeometry(.2,10,8),new THREE.MeshBasicMaterial({color:0x444455}));lamp.position.set(0,2.95,0);mast.add(lamp);
  const R=makeRobot();R.g.position.set(x+.6,top,z+.2);R.g.rotation.y=i*2;scene.add(R.g);
  return{x,z,top,i,rock,col,a,mast,dish,lamp,R,home:R.g.position.clone(),st:'sleep',tw:null,up:0,asking:false}});
 // session 2 : les bulles de silence, autour de l’arène
 CUW.sils=[0,1,2].map(i=>{const ang=Math.atan2(fwd.x,fwd.z)+(i-1)*1.25;const x=CUW.A[0]+Math.sin(ang)*14,z=CUW.A[1]+Math.cos(ang)*14;
  const b=cuBubble(0x9a96b8,1.35,'…');scene.add(b.g);b.g.visible=false;const h=AGE()<=6?2.1:3.4;return{...b,i,x,z,h,asking:false}});
 // les tas de poussière (phase 2 du combat)
 CUW.piles=[0,1,2,3].map(i=>{const a=i*Math.PI/2+.6;const x=CUW.A[0]+Math.sin(a)*7,z=CUW.A[1]+Math.cos(a)*7;const m=mesh(new THREE.SphereGeometry(1.4,12,8,0,Math.PI*2,0,Math.PI/2),lam(0xa9aab2,{flatShading:true}),x,H(x,z)-.1,z,scene);
  m.scale.set(1,.7,1);m.visible=false;return{m,x,z,i,wob:0,flat:0}});
}
const cuA=()=>new THREE.Vector3(CUW.A[0],H(CUW.A[0],CUW.A[1]),CUW.A[1]);
const cuNear=(p,r)=>Math.hypot(me.p.x-p[0],me.p.z-p[1])<r;
const cuInDome=()=>IS_MOON&&Math.hypot(me.p.x-CUW.D[0],me.p.z-CUW.D[1])<7.2;

/* ---------- Épreuve 1 : les bulles de sons dans les cratères ---------- */
const cuBubNext=()=>{let best=null,bd=1e9;for(const b of CUW.bubs){if(CUT.bub[b.i])continue;const d=Math.hypot(b.p.x-me.p.x,b.p.z-me.p.z);if(d<bd){bd=d;best=b}}return best};
function cuCatchBubble(b){
 if(!b||b.asking||CUT.bub[b.i])return;b.asking=true;const n=CUT.bub.filter(Boolean).length;
 MSFX.popbig();burst(b.p.clone(),CU_COL[b.i],40,6);b.g.visible=false;b.halo.visible=false;setTimeout(()=>CU_SND[b.i](),250);
 floatText(['Ding !','Bip bip !','Boing !'][b.i],b.p.clone().add(new THREE.Vector3(0,1.6,0)),'#'+CU_COL[b.i].toString(16).padStart(6,'0'));
 say(n===0?`Pop ! La bulle rend ${CU_SNDN[b.i]}… et un mot volé ! Écoute bien le mot, puis écris-le pour le libérer.`:`Pop ! ${CU_SNDN[b.i].replace(/^le/,'Le')} est libre ! Écoute le mot et écris-le.`);
 setTimeout(()=>cuAsk({kind:'sp',title:`🫧 Bulle de son ${n+1}/3 : écris le mot entendu`},()=>{b.asking=false;CUT.bub[b.i]=true;save();
  const k=CUT.bub.filter(Boolean).length;
  if(k>=3)monGiveCrystal(CU,0,me.p.clone().add(new THREE.Vector3(0,2,0)),'Les trois sons sont libres ! Épreuve 2 : va au dôme à air, à l’ouest de la Comète. D’abord, frappe le tambour gris, dehors… et écoute bien !');
  else{say(`Bravo ! Encore ${3-k} bulle${3-k>1?'s':''} de son. Suis le rayon jusqu’au cratère suivant !`);if(k===1)setTimeout(()=>{if(NOYAU.state==='play'&&!NOYAU.cut){say('Bip : « Hi hi… » Oh ! J’essaie de rire, mais mon rire est encore dans le bocal de Chut !');cuSilentLaugh()}},4500)}
  setObjective()}),1700);
}
function cuBubUpd(dt,t){
 const on=cuTrial()===1;
 for(const b of CUW.bubs){const show=on&&!CUT.bub[b.i]&&!b.asking;b.g.visible=show;b.halo.visible=show;if(!show)continue;
  const low=AGE()<=6;const hh=low?1.7:3.3;
  // elle flotte en rond dans son cratère ; si le chevalier approche, elle s’éloigne un peu (mais reste dans le cratère)
  const dx=b.p.x-me.p.x,dz=b.p.z-me.p.z,d=Math.hypot(dx,dz);
  if(d<6&&d>.01&&NOYAU.state==='play'){const sp=low?1.1:1.8;b.p.x+=dx/d*sp*dt;b.p.z+=dz/d*sp*dt}else{b.a+=dt*.35;const tx=b.cx+Math.sin(b.a)*b.cr*.45,tz=b.cz+Math.cos(b.a)*b.cr*.45;b.p.x+=(tx-b.p.x)*Math.min(1,dt*.5);b.p.z+=(tz-b.p.z)*Math.min(1,dt*.5)}
  const rx=b.p.x-b.cx,rz=b.p.z-b.cz,rr=Math.hypot(rx,rz),lim=b.cr*.8+1;if(rr>lim){b.p.x=b.cx+rx/rr*lim;b.p.z=b.cz+rz/rr*lim}
  b.p.y=H(b.p.x,b.p.z)+hh+Math.sin(t*2+b.i)*.35;b.g.position.copy(b.p);b.g.rotation.y+=dt;b.s.scale.setScalar(1+Math.sin(t*4+b.i)*.05);
  b.halo.position.set(b.p.x,H(b.p.x,b.p.z)+.08,b.p.z);b.halo.scale.setScalar(1+Math.sin(t*3)*.1);
  if(NOYAU.state==='play'&&!NOYAU.cut&&!me.car&&b.p.distanceTo(me.p.clone().add(new THREE.Vector3(0,1,0)))<1.85)cuCatchBubble(b);
  if(Math.random()<dt*.25&&d<30)floatText('♪',b.p.clone().add(new THREE.Vector3(0,1.2,0)),'#'+CU_COL[b.i].toString(16).padStart(6,'0'))}
}

/* ---------- Épreuve 2 : le dôme à air (dehors pas de son ; dedans, on rejoue les sons dans l’ordre) ---------- */
const DM={on:false,seq:[],step:0,play:-1,pt:0,listen:false,asking:false,said:false,wait:0};
const cuSeqLen=()=>{const r=Math.min(2,CUT.round);return AGE()<=6?[2,3,3][r]:AGE()<=8?[3,4,4][r]:[3,4,5][r]};
function cuDrumOut(){
 const D=CUW.drumOut;burst(D.g.position.clone().add(new THREE.Vector3(0,1,0)),0xbfc6d6,16,3);D.top.position.y=.6;setTimeout(()=>D.top.position.y=.74,180);
 floatText('… (rien !)',D.g.position.clone().add(new THREE.Vector3(0,2.2,0)),'#bfc6d6');
 if(!CUT.drum){CUT.drum=true;save();say('Tu as tapé fort… et rien ! Dehors, sur la Lune, il n’y a pas d’air. Et le son a besoin d’air pour voyager ! Entre dans le dôme : dedans, il y a de l’air.');setObjective()}
 else say('Toujours rien dehors : pas d’air, pas de son ! Entre dans le dôme.');
}
function cuPadFlash(i,snd=true){const P=CUW.pads[i];P.fl=.45;if(snd)CU_SND[i]();burst(P.g.position.clone().add(new THREE.Vector3(0,1.1,0)),CU_COL[i],14,3)}
function cuDomeStart(){
 DM.on=true;DM.listen=false;DM.step=0;const L=cuSeqLen();DM.seq=[];for(let k=0;k<L;k++){let v=rint(0,2);if(k>0&&v===DM.seq[k-1]&&Math.random()<.6)v=(v+1)%3;DM.seq.push(v)}
 DM.play=-1;DM.pt=1.6;
 say(CUT.round===0?`Dedans, il y a de l’air : on entend les sons ! Écoute bien la suite de ${L} sons de Chut, puis frappe les tambours dans le même ordre.`:`Manche ${CUT.round+1} sur 3 : écoute ${L} sons…`);setObjective();
}
function cuDomeReplay(msg){DM.listen=false;DM.step=0;DM.play=-1;DM.pt=1.8;if(msg)say(msg)}
function cuPadHit(i){
 if(!DM.on||!DM.listen||DM.asking)return;cuPadFlash(i);const P=CUW.pads[i];P.top.position.y=.62;setTimeout(()=>P.top.position.y=.74,160);
 if(i!==DM.seq[DM.step]){NOYAU.SFX.no();floatText('Oups !',P.g.position.clone().add(new THREE.Vector3(0,2.6,0)),'#ffb35c');cuDomeReplay('Oups ! Ce n’était pas ce tambour-là. Écoute encore une fois…');return}
 DM.step++;floatText(`${DM.step}/${DM.seq.length}`,P.g.position.clone().add(new THREE.Vector3(0,2.6,0)),'#fff');
 if(DM.step<DM.seq.length)return;
 DM.listen=false;DM.on=false;DM.wait=2;CUT.round++;save();NOYAU.SFX.ok();bigText(`Manche ${CUT.round}/3 !`);for(const Q of CUW.pads)burst(Q.g.position.clone().add(new THREE.Vector3(0,1.5,0)),CU_COL[Q.i],18,4);
 const r=CUT.round;
 if(r===1){DM.asking=true;say('Bravo, tu as bien écouté ! Une question pour gonfler le dôme encore plus…');setTimeout(()=>cuAsk({kind:'m',title:'🥁 Le dôme à air : réponds !'},()=>{DM.asking=false;DM.wait=1}),1500)}
 else if(r===2){say('Super ! Manche 3, la plus longue…')}
 else{DM.asking=true;say('Les trois manches ! Dernière question, et le dôme est à toi.');setTimeout(()=>cuAsk({kind:'sp',title:'🥁 Le dôme à air : écris le mot !'},()=>{DM.asking=false;DM.on=false;DM.wait=99;
  monGiveCrystal(CU,1,CUW.dome.position.clone().add(new THREE.Vector3(0,3,0)),'Le dôme chante ! Épreuve 3 : réveille les trois antennes radio vers le nord. Dehors on n’entend rien… mais la radio, elle, voyage dans le vide !');setObjective()}),1500)}
}
function cuDomeUpd(dt,t){
 if(!IS_MOON)return;const tr=cuTrial();
 CUW.pads.forEach(P=>{P.fl=Math.max(0,P.fl-dt);P.top.material.emissiveIntensity=P.fl>0?1:(tr===2&&DM.listen?.25+Math.sin(t*4+P.i)*.1:.12)});
 CUW.domeSh.material.opacity=.14+(tr===2?Math.sin(t*2)*.03:0);
 if(tr!==2){DM.on=false;return}
 if(NOYAU.state!=='play'||NOYAU.cut)return;
 const inside=cuInDome();if(DM.wait>0)DM.wait-=dt;
 if(!DM.on&&!DM.asking&&DM.wait<=0&&CUT.round<3&&CUT.drum&&inside)cuDomeStart();
 if(DM.on&&!inside&&!DM.asking){DM.on=false;DM.listen=false;say('Tu es sorti du dôme : dehors, on n’entend plus les sons ! Reviens dedans pour continuer.');setObjective();return}
 if(!CUT.drum&&inside&&!DM.said){DM.said=true;say('Attends ! D’abord, frappe le tambour gris dehors, devant le dôme. Écoute bien ce qui se passe…')}
 if(DM.on&&!DM.listen&&!DM.asking){DM.pt-=dt;if(DM.pt<=0){DM.play++;if(DM.play<DM.seq.length){cuPadFlash(DM.seq[DM.play]);DM.pt=AGE()<=6?1:.8}else{DM.listen=true;DM.step=0;say('À toi ! Frappe les tambours avec ton épée, dans le même ordre.')}}}
}

/* ---------- Épreuve 3 : les antennes radio ---------- */
const cuRelayNext=()=>{let best=null,bd=1e9;for(const R of CUW.relays){if(CUT.relay[R.i])continue;const d=Math.hypot(R.x-me.p.x,R.z-me.p.z);if(d<bd){bd=d;best=R}}return best};
function cuRelayWake(R,how){
 if(R.st!=='sleep'||R.asking||CUT.relay[R.i])return;R.st='fly';R.asking=true;const p0=R.R.g.position.clone();const a=Math.random()*Math.PI*2;
 R.tw={a:p0,b:new THREE.Vector3(R.x+Math.sin(a)*14,H(R.x+Math.sin(a)*14,R.z+Math.cos(a)*14),R.z+Math.cos(a)*14),t:0};NOYAU.SFX.boing();MSFX.boingc();
 floatText(pick(['Boiiing !','Hein ? Quoi ?','Je n’entendais rien !']),p0.clone().add(new THREE.Vector3(0,2.2,0)),'#ffe14d');
 const k=CUT.relay.filter(Boolean).length;
 say(k===0?'Le Rebondobot dormait sur l’antenne : il n’a rien entendu, dehors il n’y a pas d’air ! L’antenne se redresse… Un message radio arrive !':'L’antenne se redresse… Krrr… un message radio !');
 setTimeout(()=>{MSFX.crackle();R.up=.001},700);
 setTimeout(()=>cuAsk({kind:'m',M:cuRadioQ(R.i),title:`📻 Antenne ${k+1}/3 : message radio`,intro:'Krrr… La radio voyage même dans le vide de l’espace !'},()=>{R.asking=false;CUT.relay[R.i]=true;save();MSFX.bipr();
  const n=CUT.relay.filter(Boolean).length;
  if(n>=3)setTimeout(()=>monGiveCrystal(CU,2,new THREE.Vector3(R.x,R.top+3,R.z),''),600);
  else say(`Message reçu ! Encore ${3-n} antenne${3-n>1?'s':''}. Saute sur le rocher suivant !`);setObjective()}),2600);
}

/* ---------- Le film d’annonce (~21 s) ---------- */
let cuLaughB=null;
function chutIntro(){
 const v=(x,y,z)=>new THREE.Vector3(x,y,z);const C=CUM;const HP=me.p.clone();const yaw=me.yaw;
 const fw=v(Math.sin(yaw),0,Math.cos(yaw)),sd=v(fw.z,0,-fw.x);
 const CP=HP.clone().addScaledVector(fw,7).addScaledVector(sd,3);CP.y=H(CP.x,CP.z);// Chut arrive ici
 const RIM=HP.clone().addScaledVector(fw,16).addScaledVector(sd,6);RIM.y=H(RIM.x,RIM.z);
 C.g.visible=false;C.sil(true);C.setVis(1);C.g.position.copy(RIM);C.g.rotation.y=Math.atan2(HP.x-RIM.x,HP.z-RIM.z);C.jarSnd(0);C.laugh.visible=false;
 const bp=()=>HP.clone().addScaledVector(sd,-1.1).add(v(0,2.4,0));
 cuLaughB=new THREE.Mesh(new THREE.SphereGeometry(.28,12,10),glowM(0xfff27a));cuLaughB.visible=false;scene.add(cuLaughB);
 let hopT=0,sucked=false;
 const hopTo=(to,dt,sp)=>{const d=to.clone().sub(C.g.position);d.y=0;const L=d.length();if(L>.2){C.g.rotation.y+=angDiff(C.g.rotation.y,Math.atan2(d.x,d.z))*Math.min(1,dt*4);C.g.position.addScaledVector(d.normalize(),Math.min(L,dt*sp))}C.g.position.y=H(C.g.position.x,C.g.position.z)};
 playFilm([
  {d:4.4,on(){say('Bip : « Tu connais la blague ? Pourquoi la Lune ne prend jamais de dessert ? Parce qu’elle est déjà pleine ! Hi hi hi ! Ha ha ha ! »');setTimeout(MSFX.hihi,2600);setTimeout(MSFX.haha,3200)},
   upd(k,dt){const t=performance.now()/1000;bip.position.copy(bp()).add(v(0,Math.abs(Math.sin(t*9))*.15,0));bip.rotation.z=Math.sin(t*12)*.15},
   cam:k=>[HP.clone().addScaledVector(fw,-4).addScaledVector(sd,4).add(v(0,2.6,0)),bp().add(v(0,-.6,0))],snap:true},
  {d:4.6,on(){C.g.visible=true;MSFX.chut();film.shake=.1;setTimeout(()=>{C.sil(false);bigText('Chut !');MSFX.chut();burst(C.g.position.clone().add(v(0,2.5,0)),0xc9b8ff,40,6)},1500);
    say('Chhhhhut ! Une petite boule de poils avec des oreilles géantes… C’est Chut, le voleur de sons !')},
   upd(k,dt){const t=performance.now()/1000;hopTo(CP,dt,k<.35?0:4.5);C.anim(dt,t,{hop:k>.35?5:0,hopH:1.1,listen:1});bip.position.copy(bp());bip.rotation.z=0},
   cam:k=>[CP.clone().addScaledVector(fw,-6).addScaledVector(sd,-5).add(v(0,3,0)),C.g.position.clone().add(v(0,1.6,0))],snap:true},
  {d:5.4,on(){say('Il ouvre son bocal… SLURP ! Il aspire le rire de Bip !');setTimeout(()=>{if(!cuLaughB)return;/* film passé entre-temps */MSFX.suck();sucked=true;cuLaughB.visible=true;cuLaughB.position.copy(bp())},900);
    setTimeout(()=>{say('Bip : « Hi hi… » … Oh non ! Je ris… et rien ne sort ! Je ris en silence !');floatText('🤭 … … …',bp().add(v(0,.8,0)),'#fff27a');MSFX.chut()},3000)},
   upd(k,dt){const t=performance.now()/1000;C.anim(dt,t,{listen:1,shh:false});const jp=C.jar.getWorldPosition(v(0,0,0));
    if(sucked&&cuLaughB.visible){cuLaughB.position.lerp(jp,Math.min(1,dt*3));if(cuLaughB.position.distanceTo(jp)<.4){cuLaughB.visible=false;C.laugh.visible=true;burst(jp,0xfff27a,20,3)}}
    const sh=k>.55;bip.position.copy(bp()).add(v(sh?Math.sin(t*40)*.08:0,sh?Math.abs(Math.sin(t*14))*.2:0,0));bip.rotation.z=sh?Math.sin(t*20)*.3:0},
   cam:k=>{const m=CP.clone().lerp(bp(),.5);return[m.clone().addScaledVector(fw,-5).addScaledVector(sd,-3.5).add(v(0,.8,0)),m.add(v(0,.6,0))]},snap:true},
  {d:3.8,on(){say('Il aspire aussi le « ding » de la Comète et le « bip » de la radio… puis il file en sautant comme un kangourou ! Oh, des bulles de sons tombent dans les cratères !');MSFX.suck();
    setTimeout(()=>{C.jarSnd(3);MSFX.hihi()},700)},
   upd(k,dt){const t=performance.now()/1000;const dir=v(CUW.A[0]-CP.x,0,CUW.A[1]-CP.z).normalize();
    hopTo(CP.clone().addScaledVector(dir,40),dt,k<.2?0:9);C.anim(dt,t,{hop:k>.2?4:0,hopH:2.2});bip.position.copy(bp());bip.rotation.z=Math.sin(t*20)*.2;
    if(k>.3&&Math.random()<dt*3)burst(C.g.position.clone().add(v(0,2,0)),pick(CU_COL),8,3)},
   cam:k=>[HP.clone().addScaledVector(fw,-3).add(v(0,4,0)),C.g.position.clone().add(v(0,1.5,0))]},
  {d:3.4,on(){C.setVis(1);C.g.position.copy(cuA().addScaledVector(CUW.fwd,-4));C.g.rotation.y=Math.atan2(CUW.fwd.x,CUW.fwd.z);C.jarSnd(3);C.laugh.visible=true;
    say('Le voilà dans son cratère, au nord. Épreuve 1 : attrape les trois bulles de sons dans les cratères !')},
   upd(k,dt){const t=performance.now()/1000;C.anim(dt,t,{listen:1})},
   cam:k=>{const A=cuA();const a=Math.atan2(CUW.fwd.x,CUW.fwd.z)+.4-k*.4;return[A.clone().add(v(Math.sin(a)*30,11+k*3,Math.cos(a)*30)),A.clone().addScaledVector(CUW.fwd,-4).add(v(0,2,0))]},snap:true}
 ],()=>{if(cuLaughB){scene.remove(cuLaughB);cuLaughB=null}C.sil(false);bip.rotation.z=0;CU.s.film=true;save();CU.start();setObjective();
  setTimeout(()=>{if(NOYAU.state==='play'&&!NOYAU.cut)say('Suis le rayon de lumière jusqu’au premier cratère. Les bulles flottent : saute dedans pour les attraper !')},400)});
}
CU.ready=()=>IS_MOON&&WS.intro&&monAfter(MR)&&!tour.on&&!boss.on&&!cine.on;
CU.intro=()=>chutIntro();

/* ---------- Placement selon l’avancée ---------- */
function cuPlace(){
 if(!IS_MOON)return;const C=CUM;const fr=CU.s.friend;C.g.scale.setScalar(1.25);C.sil(false);C.setVis(1);C.stars.visible=false;
 if(!CU.s.film){C.g.visible=false;return}
 C.g.visible=true;C.jarSnd(fr?0:3);C.laugh.visible=!fr;
 const p=fr?cuA().addScaledVector(CUW.fwd,-3).addScaledVector(CUW.side,3):cuA().addScaledVector(CUW.fwd,-4);p.y=H(p.x,p.z);C.g.position.copy(p);C.g.rotation.y=Math.atan2(CUW.fwd.x,CUW.fwd.z);
}
CU.start=()=>{
 if(!IS_MOON)return;const fr=CU.s.friend,L=CUW.lair;const st=CU.s.film&&!fr;
 CUW.bubs.forEach(b=>{b.asking=false;b.g.visible=false;b.halo.visible=false});
 DM.on=false;DM.listen=false;DM.asking=false;
 CUW.relays.forEach(R=>{const done=fr||CU.s.crys[2]||CUT.relay[R.i];R.st=done?'gone':'sleep';R.tw=null;R.asking=false;R.R.g.visible=!done&&(CU.s.film||!fr);R.R.g.position.copy(R.home);R.R.g.rotation.x=0;
  R.up=done?1:0;R.mast.rotation.z=done?0:Math.PI/2*.92;R.lamp.material.color.setHex(done?0x52f06b:0x444455)});
 CUW.sils.forEach(b=>{b.asking=false;b.g.visible=false});
 cuClearFight();cuPrintsClear();
 if(fr)L.openDoor(true);else L.close();L.setSlots(monCrys(CU));
 cuPlace();
};
CU.busy=()=>!!(CUW.bubs.some(b=>b.asking)||DM.asking||(DM.on&&!DM.listen)||CUW.relays.some(R=>R.asking)||CUW.sils.some(b=>b.asking));

/* ---------- Session 1 : cibles, carnet, mini-carte ---------- */
CU.trials=()=>[
 {d:CU.s.crys[0],e:'🫧',t:'Attrape les 3 bulles de sons dans les cratères et écris les mots entendus',p:`${CUT.bub.filter(Boolean).length}/3`},
 {d:CU.s.crys[1],e:'🥁',t:'Le dôme à air : le tambour gris dehors (silence !), puis rejoue les sons dedans',p:`${Math.min(3,CUT.round)}/3`},
 {d:CU.s.crys[2],e:'📻',t:'Réveille les 3 antennes radio et lis leurs messages',p:`${CUT.relay.filter(Boolean).length}/3`}];
CU.target=()=>{
 const tr=cuTrial();
 if(tr===1){const b=cuBubNext();if(!b)return null;return[b.p.x,b.p.z,`Épreuve 1 : attrape la bulle de son (saute dedans !) (${CUT.bub.filter(Boolean).length}/3)`]}
 if(tr===2){if(!CUT.drum)return[CUW.drumOut.x,CUW.drumOut.z,'Épreuve 2 : frappe le tambour gris devant le dôme… et écoute bien !'];
  if(DM.on&&DM.listen)return[CUW.D[0],CUW.D[1],`Frappe les tambours dans le même ordre (${DM.step}/${DM.seq.length})`];
  if(DM.on)return[CUW.D[0],CUW.D[1],'Écoute bien la suite de sons…'];
  return[CUW.D[0],CUW.D[1],`Épreuve 2 : entre dans le dôme à air et rejoue les sons (${Math.min(3,CUT.round)}/3)`]}
 if(tr===3){const R=cuRelayNext();if(!R)return null;return[R.x,R.z,`Épreuve 3 : saute sur le rocher et réveille le Rebondobot qui dort sur l’antenne (${CUT.relay.filter(Boolean).length}/3)`]}
 return null;
};
const cuSilNext=()=>CUW.sils.find(b=>!CUT.sil[b.i])||null;
CU.target2=()=>{const b=cuSilNext();if(b)return[b.x,b.z,`Session 2 : éclate les bulles de silence autour du cratère (${CUT.sil.filter(Boolean).length}/3)`];
 return[CUW.A[0],CUW.A[1],'Descends dans le cratère : trouve Chut, même s’il est invisible !']};
CU.map=(c,tx,tz)=>{
 if(!CU.s.film)return;c.font='20px sans-serif';const tr=cuTrial();
 if(tr===1)for(const b of CUW.bubs)if(!CUT.bub[b.i])c.fillText('🫧',tx(b.p.x),tz(b.p.z));
 if(tr===2)c.fillText('🥁',tx(CUW.D[0]),tz(CUW.D[1]));
 if(tr===3)for(const R of CUW.relays)if(!CUT.relay[R.i])c.fillText('📻',tx(R.x),tz(R.z));
 if(monSession(CU)===2)for(const b of CUW.sils)if(!CUT.sil[b.i])c.fillText('💭',tx(b.x),tz(b.z));
 c.fillText(CU.s.friend?'😊':'🤫',tx(CUW.A[0]),tz(CUW.A[1]));
};

/* ---------- Session 2 : les bulles de silence ---------- */
function cuSilPop(b){
 if(b.asking||CUT.sil[b.i])return;b.asking=true;const k0=CUT.sil.filter(Boolean).length;
 MSFX.popbig();burst(b.g.position.clone(),0xc9b8ff,50,7);burst(b.g.position.clone(),0xffffff,20,5);b.g.visible=false;NOYAU.camShake=.2;
 floatText('POP !',b.g.position.clone().add(new THREE.Vector3(0,1.8,0)),'#fff');
 say(k0===0?'POP ! Une bulle de silence ! Dedans, Chut cachait des sons tout neufs. Réponds pour les libérer !':'POP ! Réponds pour libérer les sons !');
 setTimeout(()=>cuAsk({kind:['m','sp','m'][k0],title:`💭 Bulle de silence ${k0+1}/3`},()=>{b.asking=false;CUT.sil[b.i]=true;save();MSFX.ding();
  const k=CUT.sil.filter(Boolean).length;say(k<3?`Les sons reviennent ! Encore ${3-k} bulle${3-k>1?'s':''} de silence.`:'Plus de bulles de silence ! Chut s’est caché dans son cratère… Descends, et ouvre grand les yeux : il est invisible !');setObjective()}),1300);
}
function cuSilUpd(dt,t){
 const on=monSession(CU)===2&&!fight.on;
 for(const b of CUW.sils){const show=on&&!CUT.sil[b.i]&&!b.asking;b.g.visible=show;if(!show)continue;
  b.g.position.set(b.x+Math.sin(t*.7+b.i)*.8,H(b.x,b.z)+b.h+Math.sin(t*1.6+b.i)*.3,b.z+Math.cos(t*.6+b.i)*.8);b.s.scale.setScalar(1+Math.sin(t*3+b.i)*.06);
  if(NOYAU.state==='play'&&!NOYAU.cut&&!me.car&&b.g.position.distanceTo(me.p.clone().add(new THREE.Vector3(0,1,0)))<2.3)cuSilPop(b)}
}

/* ---------- Les coups d’épée et l’Élan pendant les épreuves ---------- */
CU.strike=R=>{
 if(!IS_MOON||me.monHit||fight.on)return false;const tr=cuTrial();
 if(tr===1){for(const b of CUW.bubs)if(b.g.visible&&Math.hypot(b.p.x-me.p.x,b.p.z-me.p.z)<R+1.1&&Math.abs(b.p.y-(me.p.y+1))<2.2){me.monHit=true;cuCatchBubble(b);return true}}
 if(tr===2){const D=CUW.drumOut;if(Math.hypot(D.x-me.p.x,D.z-me.p.z)<R+1.4){me.monHit=true;cuDrumOut();return true}
  if(cuInDome()&&DM.on){let best=null,bd=1e9;for(const P of CUW.pads){const d=Math.hypot(P.x-me.p.x,P.z-me.p.z);if(d<R+1.3&&d<bd){bd=d;best=P}}
   if(best){me.monHit=true;if(DM.listen)cuPadHit(best.i);else floatText('Écoute d’abord !',best.g.position.clone().add(new THREE.Vector3(0,2.4,0)),'#ffe14d');return true}}}
 if(tr===3){for(const Rl of CUW.relays)if(Rl.st==='sleep'&&Math.hypot(Rl.x-me.p.x,Rl.z-me.p.z)<R+2&&me.p.y>Rl.top-1.2){me.monHit=true;cuRelayWake(Rl,'sword');return true}}
 if(monSession(CU)===2){for(const b of CUW.sils)if(b.g.visible&&Math.hypot(b.g.position.x-me.p.x,b.g.position.z-me.p.z)<R+1.4&&Math.abs(b.g.position.y-(me.p.y+1))<2.6){me.monHit=true;cuSilPop(b);return true}}
 return false;
};
CU.force=p=>{
 if(!IS_MOON)return;const tr=cuTrial();
 if(tr===3)for(const Rl of CUW.relays)if(Rl.st==='sleep'&&Math.hypot(Rl.x-p.x,Rl.z-p.z)<7){cuRelayWake(Rl,'force');break}
};

/* ---------- Interactions ---------- */
if(IS_MOON){
 ITEMS.push({pos:()=>new THREE.Vector3(CUW.drumOut.x,0,CUW.drumOut.z),r:2.8,icon:'🥁',label:'Taper',cond:()=>!me.car&&cuTrial()===2&&monCur()===CU,act:()=>cuDrumOut()});
 ITEMS.push({pos:()=>CUM.g.position,r:5,icon:'🤫',label:'Chut',cond:()=>!me.car&&CU.s.film&&!CU.s.friend&&!fight.on&&monSession(CU)===1.5,act:()=>{
  say(`Chhhut… Chut fait la sieste, les oreilles repliées. Son cratère s’ouvrira dans ${monWaitMin(CU)} minute${monWaitMin(CU)>1?'s':''}, ou à ta prochaine visite.`);MSFX.snore()}});
 ITEMS.push({pos:()=>CUM.g.position,r:5,icon:'🤫',label:'Chut',cond:()=>!me.car&&CU.s.friend&&!fight.on&&!tour.on&&CUM.g.visible,act:()=>{
  CUM.sq=1;const i=rint(0,2);setTimeout(()=>CU_SND[i](),300);
  say(pick(['Chut : « Chhhut… écoute ! Dehors, sur la Lune, il n’y a pas d’air : le son ne peut pas voyager. Alors je garde mes sons dans mon bocal plein d’air ! »','Chut : « Tu sais pourquoi les astronautes ont une radio ? Parce que dehors, sur la Lune, ils ne s’entendraient pas, même en criant ! »','Chut : « Pardon pour le rire de Bip ! C’était le plus joli son de toute la Lune… »','Chut : « Mets mon casque radio : Bip aura une voix toute rigolote ! »']))}});
}

/* ---------- Session 2 : le combat, en 3 phases (Chut est invisible) ---------- */
const CUF={grace:0,p:new THREE.Vector3(),yaw:0,vis:1,want:1,goal:null,step:0,giggle:0,pile:-1,hid:false,shotT:0,back:0,flash:0,introT:0,said:false};
function cuClearFight(){for(const s of CUW.shots)scene.remove(s.b.g);CUW.shots.length=0;CUW.piles.forEach(P=>{P.m.visible=false});if(CUW.ring)CUW.ring.visible=false}
function cuWalk(dt,to,sp){const d=to.clone().sub(CUF.p);d.y=0;const L=d.length();if(L>.15){const s=Math.min(L,dt*sp);CUF.p.addScaledVector(d.normalize(),s);CUF.yaw+=angDiff(CUF.yaw,Math.atan2(d.x,d.z))*Math.min(1,dt*6);CUF.step+=s;
  if(CUF.step>.8){CUF.step=0;cuPrint(CUF.p.x,CUF.p.z,CUF.yaw)}}CUF.p.y=H(CUF.p.x,CUF.p.z);return L}
const cuRandIn=(r)=>{const A=cuA();const a=Math.random()*Math.PI*2,d=Math.sqrt(Math.random())*r;return A.add(new THREE.Vector3(Math.sin(a)*d,0,Math.cos(a)*d))};
function cuFound(txt){
 // il éternue de surprise : un nuage de poussière, et on le voit !
 CUF.want=1;CUF.vis=1;CUM.setVis(1);CUM.sq=1.3;MSFX.achou();NOYAU.camShake=.3;
 const hp=CUF.p.clone().add(new THREE.Vector3(0,1.5,0));burst(hp,0xd8d8e0,50,6);burst(hp,0xc9b8ff,20,4);floatText('ATCHOU-CHUT !',hp.clone().add(new THREE.Vector3(0,2,0)),'#c9b8ff');
 fightStun(txt);
}
function cuShot(){const i=rint(0,2);const b=cuBubble(CU_COL[i],.55,['🔔','📻','🌀'][i]);const from=CUF.p.clone().add(new THREE.Vector3(0,2.2,0));b.g.position.copy(from);scene.add(b.g);
 const d=me.p.clone().sub(from);d.y=0;const L=d.length()||1;const sp=AGE()<=6?5:6.5;CUW.shots.push({b,i,st:'go',v:new THREE.Vector3(d.x/L*sp,0,d.z/L*sp),t:0,dur:L/sp,life:L/sp+1.6,y0:from.y});CU_SND[i]();
 floatText(['Ding !','Bip !','Boing !'][i],from.clone().add(new THREE.Vector3(0,.8,0)),'#'+CU_COL[i].toString(16).padStart(6,'0'))}
const cuPileWithChut=()=>CUW.piles[CUF.pile];
function cuPoke(P){
 P.flat=.6;burst(new THREE.Vector3(P.x,H(P.x,P.z)+1,P.z),0xc0c0c8,30,5);NOYAU.SFX.poof();
 if(P.i===CUF.pile&&CUF.hid){CUF.hid=false;CUF.p.set(P.x,H(P.x,P.z),P.z);cuFound('Il était caché dans la poussière ! Elle le chatouille : ATCHOU ! Vite, frappe Chut avec ton épée !');return}
 floatText(pick(['Pouf ! Personne…','Vide !','Raté, pas ici !']),new THREE.Vector3(P.x,H(P.x,P.z)+2.4,P.z),'#d8d8e0');
}
CU.fight={
 pos:()=>CUF.p,rad:()=>1.25,
 hint:()=>fight.mode==='stun'?'Vite, frappe Chut avec ton épée !':fight.mode==='q'?'Réponds pour recharger ton épée':fight.mode==='intro'?'Chut sort de sa grotte…':CU.fight.phases[fight.ph].hint,
 start(){const L=CUW.lair;L.openDoor();CUM.g.visible=true;CUM.setVis(1);CUM.jarSnd(3);CUM.laugh.visible=true;CUF.p.copy(cuA().addScaledVector(CUW.fwd,-13));CUF.yaw=Math.atan2(CUW.fwd.x,CUW.fwd.z);CUF.introT=0;CUW.ring.visible=true;
  say('Chut : « Chhhut ! Mes sons sont à moi ! Tu ne me trouveras jamais… » Il devient invisible !',true)},
 stun(on){if(on){CUW.shots.forEach(s=>scene.remove(s.b.g));CUW.shots.length=0}},
 ouch(){CUM.sq=1;MSFX.hihi();floatText(pick(['Aïe, mes oreilles !','Hi hi, ça chatouille !','Chhh… pas juste !']),CUF.p.clone().add(new THREE.Vector3(0,3.4,0)),'#c9b8ff')},
 upd(dt,t){
  if(fight.mode==='win')return;
  const C=CUM;const st=fight.mode==='stun'||fight.mode==='q';
  if(fight.mode==='intro'){CUF.introT+=dt;cuWalk(dt,cuA(),3);if(CUF.introT>4)fightPhase()}
  if(st)CUF.want=1;
  CUF.vis+=(CUF.want-CUF.vis)*Math.min(1,dt*4);if(CUF.flash>0){CUF.flash-=dt;C.setVis(Math.max(CUF.vis,.85))}else C.setVis(CUF.vis<.03?0:CUF.vis);
  C.g.position.copy(CUF.p);if(st){C.g.rotation.y+=angDiff(C.g.rotation.y,Math.atan2(me.p.x-CUF.p.x,me.p.z-CUF.p.z))*Math.min(1,dt*3)}else C.g.rotation.y=CUF.yaw;
  C.g.visible=!(fight.ph===1&&CUF.hid&&fight.mode==='act');
  C.anim(dt,t,{dizzy:st,walk:!st,hop:0,listen:!st,sneeze:C.sq>0});
  C.jar.visible=st||fight.ph===2||CUF.vis>.5;
  if(st&&Math.random()<dt*.6)floatText(pick(['Atchou…','Ça tourne…','Chhh…']),CUF.p.clone().add(new THREE.Vector3(0,3.2,0)),'#c9b8ff');
  // les tas de poussière (phase 2)
  CUW.piles.forEach(P=>{P.flat=Math.max(0,P.flat-dt);const w=P.i===CUF.pile&&CUF.hid&&fight.mode==='act'?P.wob:0;P.m.scale.set(1+w*.12,.7*(1-P.flat*.6)+w*.15,1+w*.12)});
  // les sons lancés (phase 3)
  for(let i=CUW.shots.length-1;i>=0;i--){const s=CUW.shots[i];s.t+=dt;s.b.g.rotation.y+=dt*3;
   if(s.st==='go'){s.b.g.position.addScaledVector(s.v,dt);const gy=H(s.b.g.position.x,s.b.g.position.z)+1;const q=Math.min(1,s.t/s.dur);s.b.g.position.y=lerp(s.y0,gy,q)+Math.sin(q*Math.PI)*2;
    if(NOYAU.state==='play'&&s.b.g.position.distanceTo(me.p.clone().add(new THREE.Vector3(0,1,0)))<1.1&&me.inv<=0){me.v.x=s.v.x*1.2;me.v.z=s.v.z*1.2;me.v.y=4;me.ground=false;me.inv=1;CU_SND[s.i]();
     floatText('Boing !',me.p.clone().add(new THREE.Vector3(0,2.2,0)),'#fff');burst(s.b.g.position.clone(),CU_COL[s.i],20,4);scene.remove(s.b.g);CUW.shots.splice(i,1);
     if(!CUF.said){CUF.said=true;say('Boing ! Frappe le son avec ton épée juste avant qu’il arrive, pour le renvoyer à Chut !')}continue}
    if(s.t>s.life){burst(s.b.g.position.clone(),CU_COL[s.i],10,3);scene.remove(s.b.g);CUW.shots.splice(i,1)}}
   else{const tgt=CUF.p.clone().add(new THREE.Vector3(0,1.5,0));const d=tgt.sub(s.b.g.position);const L=d.length();s.b.g.position.addScaledVector(d.normalize(),Math.min(L,dt*16));
    if(L<1.3){scene.remove(s.b.g);CUW.shots.splice(i,1);CUF.back++;CUF.flash=1;CU_SND[s.i]();burst(CUF.p.clone().add(new THREE.Vector3(0,1.6,0)),CU_COL[s.i],30,6);const need=AGE()<=6?2:3;
     floatText(`Paf ! ${CUF.back}/${need}`,CUF.p.clone().add(new THREE.Vector3(0,3.4,0)),'#'+CU_COL[s.i].toString(16).padStart(6,'0'));
     if(CUF.back>=need&&fight.mode==='act')cuFound('Ses propres sons lui chatouillent les oreilles : ATCHOU ! Vite, frappe Chut avec ton épée !');else if(CUF.back===1)say(`Touché ! On l’a vu ! Encore ${need-1} !`)}}}
 },
 phases:[
  {intro:'Phase 1 : Chut est invisible ! Mais ses pieds laissent des empreintes qui brillent. Suis-les et attrape-le !',hint:'Suis les empreintes qui brillent jusqu’à Chut',nope:'Il est invisible ! Suis ses empreintes…',
   begin(){CUF.want=0;CUF.goal=cuRandIn(9);CUF.grace=2;cuClearFight();CUW.ring.visible=true},again(){CUF.want=0;CUF.goal=cuRandIn(9);CUF.grace=2.6;CUW.ring.visible=true},
   upd(dt,t){const d=Math.hypot(me.p.x-CUF.p.x,me.p.z-CUF.p.z);const A=cuA();if(CUF.grace>0)CUF.grace-=dt;
    if(d<6&&d>.01){// il s’enfuit doucement (plus lent que le chevalier)
     const sp=CUF.grace>0?4.6:AGE()<=6?1.9:2.5;const away=new THREE.Vector3(CUF.p.x-me.p.x,0,CUF.p.z-me.p.z).normalize();let to=CUF.p.clone().addScaledVector(away,3);
     const r=Math.hypot(to.x-A.x,to.z-A.z);if(r>9.5){const tg=new THREE.Vector3(-(to.z-A.z),0,to.x-A.x).normalize();to=A.clone().add(new THREE.Vector3(to.x-A.x,0,to.z-A.z).setLength(9)).addScaledVector(tg,(Math.sin(CUF.yaw)>0?1:-1)*3)}
     cuWalk(dt,to,sp)}
    else{if(!CUF.goal||cuWalk(dt,CUF.goal,1.5)<.5)CUF.goal=cuRandIn(9)}
    CUF.giggle-=dt;if(CUF.giggle<=0){CUF.giggle=AGE()<=6?3:4.5;if(d<25){MSFX.hihi();floatText('hi hi…',CUF.p.clone().add(new THREE.Vector3(0,2.6,0)),'#c9b8ff')}}
    if(d<2.5&&NOYAU.state==='play'&&CUF.grace<=0)cuFound('Tu l’as trouvé ! Surpris, il éternue de la poussière : ATCHOU ! On le voit ! Vite, frappe-le avec ton épée !')}},
  {intro:'Phase 2 : Chut se cache dans un tas de poussière ! Regarde quel tas bouge, puis frappe-le avec ton épée ou souffle dessus avec ton Élan.',hint:'Trouve le tas de poussière qui bouge et frappe-le',nope:'Il se cache dans un tas de poussière !',
   begin(){cuClearFight();CUW.ring.visible=true;CUW.piles.forEach(P=>{P.m.visible=true;P.flat=0});this.again()},
   again(){CUF.want=0;CUF.hid=false;CUW.piles.forEach(P=>P.m.visible=true);let k;do{k=rint(0,3)}while(k===CUF.pile&&Math.random()<.85);CUF.pile=k;CUF.giggle=1.5},
   upd(dt,t){const P=cuPileWithChut();if(!P)return;
    if(!CUF.hid){if(cuWalk(dt,new THREE.Vector3(P.x,0,P.z),3.2)<.6){CUF.hid=true;burst(new THREE.Vector3(P.x,H(P.x,P.z)+1,P.z),0xc0c0c8,14,3)}}
    else{CUF.p.set(P.x,H(P.x,P.z),P.z);CUF.giggle-=dt;P.wob=Math.max(0,P.wob-dt*1.5);if(CUF.giggle<=0){CUF.giggle=AGE()<=6?1.8:2.6;P.wob=1;MSFX.hihi();floatText('hi hi…',new THREE.Vector3(P.x,H(P.x,P.z)+2.2,P.z),'#c9b8ff')}}},
   strike(R){let best=null,bd=1e9;for(const P of CUW.piles){const d=Math.hypot(P.x-me.p.x,P.z-me.p.z);if(d<R+1.6&&d<bd){bd=d;best=P}}if(!best)return false;me.monHit=true;cuPoke(best);return true},
   force(p){for(const P of CUW.piles)if(Math.hypot(P.x-p.x,P.z-p.z)<7.5){cuPoke(P);if(fight.mode!=='act')break}}},
  {intro:'Phase 3 : Chut te lance les sons de son bocal ! Frappe-les avec ton épée pour les lui renvoyer.',hint:'Renvoie les sons à Chut avec ton épée',nope:'Renvoie-lui d’abord ses sons !',
   begin(){cuClearFight();CUW.ring.visible=true;CUF.want=0;CUF.back=0;CUF.shotT=1.5;CUF.goal=null},again(){CUF.want=0;CUF.back=0;CUF.shotT=1.8;CUW.shots.forEach(s=>scene.remove(s.b.g));CUW.shots.length=0},
   upd(dt,t){const A=cuA();const a=t*.35;cuWalk(dt,A.clone().add(new THREE.Vector3(Math.sin(a)*8,0,Math.cos(a)*8)),3);
    CUF.shotT-=dt;if(CUF.shotT<=0&&NOYAU.state==='play'&&!CUW.shots.some(s=>s.st==='go')){CUF.shotT=AGE()<=6?3.4:2.6;cuShot()}},
   strike(R){let best=null,bd=1e9;for(const s of CUW.shots){if(s.st!=='go')continue;const d=Math.hypot(s.b.g.position.x-me.p.x,s.b.g.position.z-me.p.z);if(d<R+1.6&&d<bd){bd=d;best=s}}
    if(!best)return false;me.monHit=true;best.st='back';NOYAU.SFX.hit();burst(best.b.g.position.clone(),0x9ff3ff,20,5);floatText('Renvoyé !',best.b.g.position.clone().add(new THREE.Vector3(0,1.2,0)),'#9ff3ff');return true}}
 ],
 win(done){
  cuClearFight();CUF.want=1;CUM.setVis(1);CUM.sq=1.6;MSFX.achou();NOYAU.camShake=.6;cuPrintsClear();
  const hp=CUF.p.clone().add(new THREE.Vector3(0,2,0));burst(hp,0xd8d8e0,80,8);
  setTimeout(()=>{floatText('ATCHOUUU-CHUT !',hp.clone().add(new THREE.Vector3(0,2.5,0)),'#c9b8ff');bigText('Trouvé !');MSFX.popbig()},500);
  // le bocal s’ouvre : tous les sons s’envolent… et le rire de Bip revient !
  setTimeout(()=>{CUM.jarSnd(0);CUM.laugh.visible=false;[0,1,2].forEach(i=>setTimeout(()=>{CU_SND[i]();burst(hp.clone().add(new THREE.Vector3(0,1+i*.5,0)),CU_COL[i],40,7)},i*450))},1500);
  setTimeout(()=>{MSFX.haha();burst(bip.position.clone(),0xfff27a,50,5);floatText('HA HA HA !',bip.position.clone().add(new THREE.Vector3(0,.8,0)),'#fff27a');cuBipShake=3},3200);
  CU.s.friend=true;CU.s.date=today();NOYAU.SAVE.stars+=25;{const prevHat=Q.cos.hat;giveCostume('casqueradio');Q.cos.hat=prevHat;applyCostumes()}// le casque va dans la garde-robe, sans être mis d'office
  save();updHUD();
  say('Chut (tout poussiéreux) : « Atchou… Pardon, Chevalier ! Dehors, sur la Lune, je n’entends jamais rien. Je voulais juste écouter de jolis sons… Tiens, je te les rends tous ! »',true);
  setTimeout(()=>say('Bip : « HA HA HA ! Hi hi hi ! Mon rire est revenu ! Ha ha… je n’arrive plus à m’arrêter ! HA HA HA ! »'),5200);
  setTimeout(()=>fadeTo(()=>{const A=cuA();me.p.copy(A.clone().addScaledVector(CUW.fwd,3));me.p.y=H(me.p.x,me.p.z);me.v.set(0,0,0);me.yaw=Math.atan2(-CUW.fwd.x,-CUW.fwd.z);hero.g.position.copy(me.p);hero.g.rotation.y=me.yaw},()=>cuRewardFilm(done)),10500);
 }
};
// la question de la phase (au niveau normal de l’enfant) : épeler, calculer, épeler
CU.fightAsk=onOk=>cuAsk({kind:['sp','m','sp'][fight.ph]||'m',title:'⚡ Recharge ton épée : réponds juste !'},onOk);

/* ---------- La récompense : le rire de Bip revient, le casque radio ---------- */
function cuRewardFilm(done){
 const v=(x,y,z)=>new THREE.Vector3(x,y,z);const C=CUM;const A=cuA();
 const CP=A.clone().addScaledVector(CUW.fwd,-1.5);CP.y=H(CP.x,CP.z);C.g.visible=true;C.setVis(1);C.g.position.copy(CP);C.g.rotation.y=Math.atan2(me.p.x-CP.x,me.p.z-CP.z);C.jarSnd(0);C.laugh.visible=false;
 const bpos=()=>me.p.clone().add(v(-.9,2.4,0));
 playFilm([
  {d:5,on(){MSFX.haha();say('Bip : « Ha ha ha ! Merci, Chut ! Écoute, chevalier : sur la Lune, dehors, on n’entendrait même pas mon rire. Il n’y a pas d’air ! Mais avec la radio, si ! »')},
   upd(k,dt){const t=performance.now()/1000;C.anim(dt,t,{happy:1,wave:1,hop:3,hopH:.5});bip.position.copy(bpos()).add(v(0,Math.abs(Math.sin(t*9))*.25,0));bip.rotation.z=Math.sin(t*12)*.25},
   cam:k=>{const m=CP.clone().lerp(me.p,.5);return[m.clone().addScaledVector(CUW.fwd,7).addScaledVector(CUW.side,4).add(v(0,3,0)),m.add(v(0,1.4,0))]},snap:true},
  {d:5.2,on(){applyCostumes();burst(me.p.clone().add(v(0,2,0)),0xc9b8ff,40,5);NOYAU.SFX.power();say('Chut te donne son casque radio ! Quand tu le portes, Bip a une voix toute rigolote. Écoute !');
    setTimeout(()=>speak('Bip bip ! Coucou ! Je parle comme une souris de l’espace !'),3300)},
   upd(k,dt){const t=performance.now()/1000;C.anim(dt,t,{happy:1});hero.g.position.copy(me.p);bip.position.copy(bpos());bip.rotation.z=0},
   cam:k=>{const a=me.yaw+Math.PI*.15+k*.5;return[me.p.clone().add(v(Math.sin(a)*4.5,2.4,Math.cos(a)*4.5)),me.p.clone().add(v(0,1.6,0))]},snap:true},
  {d:3.6,on(){NOYAU.SFX.win();bigText('Chut est ton ami !');[0,1,2].forEach(i=>setTimeout(()=>{CU_SND[i]();burst(CP.clone().add(v(0,3+i,0)),CU_COL[i],40,7)},i*500))},
   upd(k,dt){const t=performance.now()/1000;C.anim(dt,t,{happy:1,wave:1});bip.position.copy(bpos())},
   cam:k=>[A.clone().addScaledVector(CUW.fwd,16).add(v(0,7,0)),CP.clone().add(v(0,1.5,0))],snap:true}
 ],()=>{bip.rotation.z=0;cuPlace();
  showFriendCard(CU,()=>showTeaser(CU.next,()=>{done();
   say(WS.boss?'Chut est ton ami : il écoute la Lune près de son cratère. Mets son casque radio dans ta garde-robe pour la voix rigolote de Bip !':'Chut est ton ami ! Il reste à trouver les trois cristaux de lune pour éteindre le bouclier du Capitaine Grisaille.')}))});
}

/* ---------- Mise à jour ---------- */
let cuIdle=0,cuSnoreT=0;
CU.upd=(dt,t)=>{
 if(!IS_MOON)return;const tr=cuTrial();const C=CUM;
 cuPrintsUpd(dt);
 if(cuBipShake>0){cuBipShake-=dt;bip.position.y+=Math.abs(Math.sin(t*16))*.06;bip.rotation.z=Math.sin(t*24)*.25*Math.min(1,cuBipShake);if(cuBipShake<=0)bip.rotation.z=0}
 // les Rebondobots des antennes : ils ronflent… et s’envolent
 for(const R of CUW.relays){if(R.st==='fly'&&R.tw){R.tw.t+=dt;const q=Math.min(1,R.tw.t/1.6);R.R.g.position.lerpVectors(R.tw.a,R.tw.b,q);R.R.g.position.y+=Math.sin(q*Math.PI)*7;R.R.g.rotation.x+=dt*8;if(q>=1){R.st='gone';R.R.g.visible=false;burst(R.tw.b.clone().add(new THREE.Vector3(0,1,0)),0xffe14d,20,4);NOYAU.SFX.poof()}}
  else if(R.st==='sleep'){R.R.b.rotation.z=Math.sin(t*1.5+R.i)*.15;R.R.eyeM.color.setHex(0x8a86a0);if(tr===3&&Math.random()<dt*.3&&cuNear([R.x,R.z],30))floatText('Z z z',R.R.g.position.clone().add(new THREE.Vector3(0,2.2,0)),'#c9b8ff')}
  if(R.up>0&&R.up<1){R.up=Math.min(1,R.up+dt*.9);R.mast.rotation.z=Math.PI/2*.92*(1-R.up)}
  R.lamp.material.color.setHex(CUT.relay[R.i]||CU.s.friend?0x52f06b:R.up>0?(Math.sin(t*10)>0?0xffe14d:0x444455):0x444455);
  if(R.up>=1)R.dish.rotation.z=Math.sin(t*.8+R.i)*.3}
 if(film.on)return;
 cuBubUpd(dt,t);cuDomeUpd(dt,t);cuSilUpd(dt,t);
 if(fight.on)return;
 const L=CUW.lair;if(!CU.s.friend)L.setSlots(monCrys(CU));L.glow.material.opacity=.18+Math.sin(t*3)*.08;
 if(CU.s.film&&!CU.s.friend){const se=monSession(CU);C.setVis(1);C.g.visible=true;
  if(se===1.5){C.anim(dt,t,{sleep:1});cuSnoreT+=dt;if(cuSnoreT>4&&cuNear(CUW.A,40)){cuSnoreT=0;MSFX.snore();floatText('Z z z…',C.g.position.clone().add(new THREE.Vector3(0,3.2,0)),'#c9b8ff')}}
  else{C.anim(dt,t,{listen:1});if(Math.random()<dt*.15&&cuNear(CUW.A,35)){MSFX.chut();floatText(pick(['Chhhut !','Mes sons !','Hi hi…']),C.g.position.clone().add(new THREE.Vector3(0,3.2,0)),'#c9b8ff')}}}
 else if(CU.s.friend){C.anim(dt,t,{happy:1,wave:cuNear(CUW.A,25),listen:1});cuIdle+=dt;if(cuIdle>15&&NOYAU.state==='play'&&cuNear(CUW.A,40)){cuIdle=0;C.sq=.8;CU_SND[rint(0,2)]();floatText(pick(['Coucou !','Écoute ça !','Chhh… hi hi !']),C.g.position.clone().add(new THREE.Vector3(0,3.2,0)),'#fff')}}
 // session 2 : une fois les bulles de silence éclatées, on descend dans le cratère
 if(CU.s.film&&!CU.s.friend&&NOYAU.state==='play'&&!NOYAU.cut&&monSession(CU)===2&&!cuSilNext()&&cuNear(CUW.A,10)&&!me.car)fightStart(CU);
};

/* ---------- Boss du jour : Chut rejoint le Professeur Tourbillon sur la Lune (à tour de rôle) ---------- */
CU.daily={n:'Chut',e:'🤫',ball:0xc9b8ff,
 hello:'Chut : « Chhhut ! Aujourd’hui, c’est moi le boss du jour ! » Attends qu’il ait le tournis, puis frappe !',
 stun:['Chut a le tournis ! Vite, frappe !','ATCHOU ! Il a éternué ! Maintenant !','Ses oreilles tournent ! Vas-y !'],win:'Chut s’envole en riant : « Hi hi, bien joué, Chevalier ! »',
 hitT:'Frappe Chut, il a le tournis !',waitT:'Chut : attends qu’il ait le tournis',goT:'Va jouer avec Chut, le boss du jour',stepT:'Bats Chut, le boss du jour : frappe-le quand il a le tournis',
 G:null,make(){if(!this.G){const C=makeChut();C.g.scale.setScalar(1.3);C.jarSnd(3);C.laugh.visible=false;this.G=C}return this.G},
 upd(dt,t,phase){const C=this.G;if(!C)return;C.anim(dt,t,{dizzy:phase==='dizzy',hop:phase==='spin'||phase==='flee'?5:0,hopH:.9,happy:phase==='dizzy',listen:phase==='spin'});
  if(phase==='spin')C.g.rotation.y+=dt*9;else C.g.rotation.y=Math.atan2(me.p.x-tm.p.x,me.p.z-tm.p.z);
  if(phase==='dizzy'&&Math.random()<dt*.8){MSFX.hihi();floatText('Hi hi !',tm.p.clone().add(new THREE.Vector3(0,4,0)),'#c9b8ff')}}};
jeuTest({CUT,CUW,CUM,CUF,DM,cuCatchBubble,cuDrumOut,cuPadHit,cuRelayWake,cuSilPop,cuPoke,cuFound,cuRadioQ,get cuTrial(){return cuTrial()}});
await rest();

/* ---------------- src/m09_cratator.js ---------------- */
/* ---------- Le modèle du crabe (Cratator, ou un bébé Pinçou) ---------- */
function makeCrab(o={}){
 const small=!!o.small;const g=new THREE.Group();const B=new THREE.Group();B.position.y=.75;g.add(B);
 const shell=lam(small?0xffa25c:0xff8466,{emissive:small?0x4a2010:0x4a1a14}),spot=lam(small?0xd66b2e:0xc9584a),belly=lam(0xffe3c4),dark=lam(0x26214d),white=lam(0xffffff),clawM=lam(small?0xff8a3c:0xff6a50,{emissive:0x3a1008}),pinkM=lam(0xffb3cf);
 const body=mesh(new THREE.SphereGeometry(1,20,14),shell,0,0,0,B);body.scale.set(1.35,.62,1);
 // de petits cratères sur la carapace, comme sur la Lune
 for(const[x,z,r]of[[.45,.15,.22],[-.5,-.15,.19],[.05,-.48,.15],[-.25,.42,.13],[.75,-.35,.11],[-.8,.25,.1]]){const y=.62*Math.sqrt(Math.max(.02,1-(x/1.35)**2-z*z));const c=mesh(new THREE.SphereGeometry(r,10,6),spot,x,y-.02,z,B);c.scale.y=.3}
 const bel=mesh(new THREE.SphereGeometry(.95,16,10),belly,0,-.12,0,B);bel.scale.set(1.25,.42,.9);
 // les yeux au bout de leurs tiges
 const eyes=[-1,1].map(s=>{const st=new THREE.Group();st.position.set(.36*s,.4,.55);B.add(st);mesh(new THREE.CylinderGeometry(.06,.08,.6,8),shell,0,.3,0,st);
  const w=mesh(new THREE.SphereGeometry(.22,12,10),white,0,.68,0,st);const p=mesh(new THREE.SphereGeometry(.11,10,8),dark,0,.7,.15,st);
  const lid=mesh(new THREE.SphereGeometry(.23,12,8,0,Math.PI*2,0,Math.PI/2),shell,0,.7,0,st);lid.rotation.x=-.4;return{st,w,p,lid}});
 const mouth=mesh(new THREE.TorusGeometry(.14,.035,6,14,Math.PI),dark,0,.12,.97,B);
 // les pinces : la droite est énorme, la gauche toute petite
 const claws=[-1,1].map(s=>{const big=s>0?1.3:.85;const arm=new THREE.Group();arm.position.set(1.05*s,.05,.5);B.add(arm);
  const a1=mesh(new THREE.CapsuleGeometry(.12,.55,4,8),clawM,0,0,.35,arm);a1.rotation.x=Math.PI/2;
  const c=new THREE.Group();c.position.set(0,0,.8);c.scale.setScalar(big);arm.add(c);
  const palm=mesh(new THREE.SphereGeometry(.32,12,10),clawM,0,0,0,c);palm.scale.set(.9,.75,1.15);
  const up=new THREE.Group();up.position.set(0,.08,.2);c.add(up);const j1=mesh(new THREE.ConeGeometry(.17,.6,8),clawM,0,0,.28,up);j1.rotation.x=Math.PI/2;j1.scale.set(1,.6,1);
  const lo=new THREE.Group();lo.position.set(0,-.1,.2);c.add(lo);const j2=mesh(new THREE.ConeGeometry(.12,.45,8),clawM,0,0,.2,lo);j2.rotation.x=Math.PI/2;j2.scale.set(1,.6,1);
  return{arm,c,up,lo,s}});
 // les pattes (trois de chaque côté)
 const legs=[];for(const s of[-1,1])for(let i=0;i<3;i++){const L=new THREE.Group();L.position.set(1.05*s,-.05,.2-i*.38);B.add(L);
  const l=mesh(new THREE.CapsuleGeometry(.07,.75,4,6),clawM,.38*s,-.28,0,L);l.rotation.z=s*.95;legs.push({L,s,i})}
 // le petit derrière tout rond… et son pansement
 mesh(new THREE.SphereGeometry(.4,12,10),shell,0,-.05,-.9,B);
 const band=new THREE.Group();band.position.set(0,0,-1.27);B.add(band);band.visible=false;
 for(const r of[.6,-.6]){const b=mesh(new THREE.BoxGeometry(.36,.1,.03),pinkM,0,0,0,band);b.rotation.z=r}
 const stars=new THREE.Group();stars.position.y=2.6;g.add(stars);stars.visible=false;
 for(let i=0;i<4;i++){const s=new THREE.Mesh(starGeo,starMat);s.scale.setScalar(.35);const a=i*Math.PI/2;s.position.set(Math.sin(a)*1.1,0,Math.cos(a)*1.1);stars.add(s)}
 const C={g,B,eyes,mouth,claws,legs,band,stars,sq:0,jy:0,jv:0,pinchT:0,landed:null};
 C.anim=(dt,t,o={})=>{
  C.sq=Math.max(0,C.sq-dt*2.5);C.pinchT=Math.max(0,C.pinchT-dt);
  if(C.jy>0||C.jv>0){C.jv-=(o.g||3.4)*dt;C.jy+=C.jv*dt;if(C.jy<=0){C.jy=0;C.jv=0;C.sq=.8;C.landed&&C.landed()}}
  const air=C.jy>0;const w=o.walk&&!air;
  B.position.y=.75+C.jy+(w?Math.abs(Math.sin(t*14))*.06:0)+(o.hop?Math.abs(Math.sin(t*o.hop))*.5:0);
  B.scale.set(1+C.sq*.22,1-C.sq*.28,1+C.sq*.22);
  B.rotation.z=o.dizzy?Math.sin(t*5)*.22:air?Math.sin(t*9)*.15:w?Math.sin(t*14)*.05:0;B.rotation.x=air?-.2:0;
  for(const l of legs){l.L.rotation.x=air?Math.sin(t*20+l.i)*.6:w?Math.sin(t*16+l.i*2+(l.s>0?Math.PI:0))*.55:Math.sin(t*2+l.i)*.05;l.L.rotation.z=air?l.s*.5:0}
  // pinces : ouvertes, qui claquent, levées en bouclier… ou la grande qui va pincer le derrière !
  const pk=C.pinchT>0?Math.sin(Math.min(1,C.pinchT/.6)*Math.PI):0;
  for(const c of claws){const open=o.clac?(Math.sin(t*14+c.s)>0?.55:0):.18;c.up.rotation.x=-open;c.lo.rotation.x=open*.5;
   c.arm.rotation.x=o.up?-1.15:air?-.8+Math.sin(t*12+c.s)*.4:o.wave&&c.s>0?-1.3+Math.sin(t*9)*.4:0;
   c.arm.rotation.y=c.s>0?pk*2.7:0;c.arm.rotation.z=o.up?-c.s*.35:0}
  if(pk>.7){claws[1].up.rotation.x=0;claws[1].lo.rotation.x=0}
  const lid=o.sleep?.95:o.happy?-.5:o.dizzy?.35:o.angry?.3:.05;
  for(const e of eyes){e.lid.rotation.x=-.4+lid;e.st.rotation.z=Math.sin(t*3+e.w.position.x)*.12+(air?Math.sin(t*15)*.2:0);
   e.p.position.x=o.dizzy?Math.sin(t*8+(e===eyes[0]?0:2))*.07:0;e.p.position.y=.7+(o.dizzy?Math.cos(t*8)*.07:0)}
  mouth.rotation.z=o.happy||air?Math.PI:0;mouth.scale.setScalar(air||o.sneeze?1.6:1);
  stars.visible=!!o.dizzy;stars.rotation.y+=dt*3;
 };
 return C;
}
// le gag : il claque des pinces… se pince le derrière… AÏE ! et un saut au ralenti
function cxAie(C,big,txt){
 if(!C)return;C.pinchT=.6;MSFX.clac();
 setTimeout(()=>{MSFX.aie();C.jv=big?6.4:4.6;C.jy=.001;C.band.visible=true;const s=C.g.scale.x;
  floatText(txt||pick(['AÏE ! Mon derrière !','Ouille ouille !','AÏE ! Pas encore !']),C.g.position.clone().add(new THREE.Vector3(0,2.6*s+1,0)),'#ffb35c')},380);
}
const CXM=makeCrab();CXM.g.scale.setScalar(2);scene.add(CXM.g);CXM.g.visible=false;

/* ---------- Les roues et le buggy lunaire ---------- */
function makeWheel(){
 const g=new THREE.Group();const spin=new THREE.Group();g.add(spin);
 const tire=mesh(new THREE.TorusGeometry(.55,.17,8,22),lam(0xb8bcc6),0,0,0,spin);tire.rotation.y=Math.PI/2;
 for(let k=0;k<10;k++){const a=k/10*Math.PI*2;const ch=mesh(new THREE.BoxGeometry(.4,.05,.16),lam(0xe8b64a),0,Math.sin(a)*.7,Math.cos(a)*.7,spin);ch.rotation.x=-a}
 const hub=mesh(new THREE.CylinderGeometry(.2,.2,.34,12),lam(0xe8b64a,{emissive:0x3a2a08}),0,0,0,spin);hub.rotation.z=Math.PI/2;
 for(let k=0;k<4;k++){const sp2=mesh(new THREE.BoxGeometry(.06,1,.06),lam(0x8a8f9c),0,0,0,spin);sp2.rotation.x=k*Math.PI/4}
 return{g,spin};
}
function makeBuggy(){
 const g=new THREE.Group();const silver=lam(0xd9dde6),dark=lam(0x3b3f4a),gold=lam(0xe8b64a,{emissive:0x3a2a08}),blue=lam(0x3a7bd5),orange=lam(0xff8a3c);
 mesh(new THREE.BoxGeometry(2.1,.16,3.3),silver,0,.62,0,g);
 for(const s of[-1,1]){mesh(new THREE.CylinderGeometry(.05,.05,3.3,6),dark,1.02*s,.7,0,g).rotation.x=Math.PI/2}
 const wheels=[[-1.2,1.2],[1.2,1.2],[-1.2,-1.2],[1.2,-1.2]].map(([x,z])=>{const w=makeWheel();w.g.position.set(x,0,z);g.add(w.g);
  const f=mesh(new THREE.CylinderGeometry(.82,.82,.5,14,1,true,-Math.PI/2,Math.PI),gold,x,.02,z,g);f.rotation.z=Math.PI/2;f.material.side=THREE.DoubleSide;return w});
 for(const s of[-1,1]){mesh(new THREE.BoxGeometry(.7,.14,.7),blue,.45*s,.8,-.35,g);mesh(new THREE.BoxGeometry(.7,.7,.12),blue,.45*s,1.12,-.72,g)}
 mesh(new THREE.BoxGeometry(1.2,.5,.35),dark,0,.95,.95,g);mesh(new THREE.PlaneGeometry(.9,.3),glowM(0x7fe3ff,.9),0,1.12,1.13,g);
 mesh(new THREE.CylinderGeometry(.04,.04,1.3,6),dark,-.75,1.3,1.2,g);
 const dish=mesh(new THREE.SphereGeometry(.45,14,8,0,Math.PI*2,0,Math.PI/2.5),new THREE.MeshLambertMaterial({color:0xf5efe3,side:THREE.DoubleSide}),-.75,1.95,1.2,g);dish.rotation.x=-.5;
 mesh(new THREE.CylinderGeometry(.03,.03,1.8,6),dark,.85,1.5,-1.4,g);const flag=mesh(new THREE.PlaneGeometry(.7,.45),new THREE.MeshLambertMaterial({color:0xff8a3c,side:THREE.DoubleSide}),.85,2.15,-1.05,g);flag.rotation.y=Math.PI/2;
 mesh(new THREE.SphereGeometry(.12,8,6),glowM(0xffe14d),.55,.75,1.66,g);mesh(new THREE.SphereGeometry(.12,8,6),glowM(0xffe14d),-.55,.75,1.66,g);
 return{g,wheels,flag,orange};
}
const CXT=CX.s.tr;
const cxTrial=()=>!CX.s.film||CX.s.friend?0:!CX.s.crys[0]?1:!CX.s.crys[1]?2:!CX.s.crys[2]?3:0;
const cxBuggyOk=()=>IS_MOON&&(CX.s.friend||CX.s.crys[0]);

/* ---------- Les questions : longueurs (L) et durées (D), au niveau de l’enfant ---------- */
function cxQ(type,i){
 const lv=clamp(cuLv(),0,5);const Q=(txt,say,ans,full,x)=>Object.assign({txt,say,ans,full,cid:'ext'},x||{});
 if(type==='L'){
  if(lv===0){const a=rint(1,4),b=rint(1,4);return Q(`${a} + ${b}`,`La roue a fait ${a} grands bonds, puis ${b} bonds. Combien de bonds en tout ?`,a+b,`${a} plus ${b}, ça fait ${a+b} bonds !`,{dots:[a,b]})}
  if(lv===1){if(i%2){const a=rint(12,19),b=rint(2,a-10);return Q(`${a} − ${b}`,`La piste fait ${a} mètres. Tu as déjà roulé ${b} mètres. Combien de mètres reste-t-il ?`,a-b,`${a} moins ${b}, ça fait ${a-b} mètres !`)}
   const a=rint(3,9),b=rint(2,9);return Q(`${a} + ${b}`,`Le buggy roule ${a} mètres, puis encore ${b} mètres. Combien de mètres en tout ?`,a+b,`${a} plus ${b}, ça fait ${a+b} mètres !`)}
  if(lv===2){if(i===0)return Q('50 + 50','Une roue du buggy fait 50 centimètres de haut. Deux roues l’une sur l’autre, ça fait combien de centimètres ?',100,'50 plus 50, ça fait 100 centimètres : un mètre !');
   if(i===1){const x=rint(2,6)*10,y=rint(1,3)*10;return Q(`${x} + ${y}`,`Le tremplin envoie le buggy à ${x} mètres. Avec le turbo, ${y} mètres de plus. Combien de mètres ?`,x+y,`${x} plus ${y}, ça fait ${x+y} mètres !`)}
   const x=rint(5,9)*10,y=rint(1,4)*10;return Q(`${x} − ${y}`,`La piste fait ${x} mètres. Tu as déjà roulé ${y} mètres. Combien de mètres reste-t-il ?`,x-y,`${x} moins ${y}, ça fait ${x-y} mètres !`)}
  if(lv===3){if(i===0){const k=rint(2,9);return Q(`${k} × 100`,`Un mètre, c’est 100 centimètres. Combien de centimètres dans ${k} mètres ?`,k*100,`${k} fois 100, ça fait ${k*100} centimètres !`)}
   if(i===1){const k=rint(3,9),n=pick([3,4,5]);return Q(`${k} × ${n}`,`Chaque tremplin fait ${n} mètres de long. On en met ${k} bout à bout. Combien de mètres ?`,k*n,`${k} fois ${n}, ça fait ${k*n} mètres !`)}
   const x=rint(6,9)*10+rint(5,9),y=rint(1,4)*10+rint(1,4);return Q(`${x} − ${y}`,`La piste fait ${x} mètres. Tu as déjà roulé ${y} mètres. Combien de mètres reste-t-il ?`,x-y,`${x} moins ${y}, ça fait ${x-y} mètres !`)}
  if(lv===4){if(i===0){const k=rint(2,9);return Q(`${k} × 1000`,`Un kilomètre, c’est 1 000 mètres. Le buggy a roulé ${k} kilomètres. Combien de mètres ?`,k*1000,`${k} fois 1 000, ça fait ${k*1000} mètres !`)}
   if(i===1){const a=pick([20,30,40,50]);return Q(`${a} × 6`,`Sur la Lune, on saute environ 6 fois plus haut. Sur la Terre, tu sautes ${a} centimètres. Combien sur la Lune ?`,a*6,`${a} fois 6, ça fait ${a*6} centimètres !`)}
   const n=rint(6,9),k=rint(3,9);return Q(`${k} × ${n}`,`Il y a ${k} tremplins de ${n} mètres chacun. Combien de mètres en tout ?`,k*n,`${k} fois ${n}, ça fait ${k*n} mètres !`)}
  if(i===0){const v=pick([12,15,18]),h=pick([2,3,4]);return Q(`${v} × ${h}`,`Le buggy roule à ${v} kilomètres par heure. En ${h} heures, combien de kilomètres ?`,v*h,`${v} fois ${h}, ça fait ${v*h} kilomètres !`)}
  if(i===1){const a=rint(4,12)*5;return Q(`${a*6} ÷ 6`,`Sur la Lune, tu sautes environ 6 fois plus haut. Tu as sauté ${a*6} centimètres sur la Lune. Combien sur la Terre ?`,a,`${a*6} divisé par 6, ça fait ${a} centimètres !`)}
  const x=rint(6,9),y=rint(6,9);return Q(`${x} × ${y}`,`Il y a ${x} tremplins de ${y} mètres chacun. Combien de mètres en tout ?`,x*y,`${x} fois ${y}, ça fait ${x*y} mètres !`);
 }
 // durées
 if(lv===0){const a=rint(1,4),b=rint(1,4);return Q(`${a} + ${b}`,`Le saut du buggy dure ${a} secondes, puis le deuxième ${b} secondes. Combien de secondes en tout ?`,a+b,`${a} plus ${b}, ça fait ${a+b} secondes !`,{dots:[a,b]})}
 if(lv===1){if(i%2){const a=rint(11,15),b=rint(2,a-9);return Q(`${a} − ${b}`,`La course dure ${a} minutes. Tu as déjà roulé ${b} minutes. Combien de minutes reste-t-il ?`,a-b,`${a} moins ${b}, ça fait ${a-b} minutes !`)}
  const h=rint(1,7),d=rint(1,3);return Q(`${h} + ${d}`,`Il est ${h} heure${h>1?'s':''}. La course dure ${d} heure${d>1?'s':''}. À quelle heure finit-elle ?`,h+d,`${h} plus ${d}, ça fait ${h+d} : elle finit à ${h+d} heures !`)}
 if(lv===2){if(i===0){const h=rint(2,9),d=rint(2,3);return Q(`${h} + ${d}`,`Il est ${h} heures. La course dure ${d} heures. À quelle heure finit-elle ?`,h+d,`${h} plus ${d}, ça fait ${h+d} : elle finit à ${h+d} heures !`)}
  if(i===1)return Q('60 + 30','Une minute, c’est 60 secondes. Combien de secondes dans une minute et demie ?',90,'60 plus 30, ça fait 90 secondes !');
  const a=rint(10,25),b=rint(10,25);return Q(`${a} + ${b}`,`La première course a duré ${a} minutes, la deuxième ${b} minutes. Combien de minutes en tout ?`,a+b,`${a} plus ${b}, ça fait ${a+b} minutes !`)}
 if(lv===3){if(i===0){const k=rint(2,5);return Q(`${k} × 60`,`Une minute, c’est 60 secondes. Combien de secondes dans ${k} minutes ?`,k*60,`${k} fois 60, ça fait ${k*60} secondes !`)}
  if(i===1){const a=rint(1,3)*10,d=rint(1,2)*10+5;return Q(`${a} + ${d}`,`Il est 10 heures ${a}. La course dure ${d} minutes. Il sera 10 heures et combien de minutes ?`,a+d,`${a} plus ${d}, ça fait ${a+d} : il sera 10 heures ${a+d} !`)}
  const a=pick([15,20,25,35,40,45]);return Q(`60 − ${a}`,`Une heure, c’est 60 minutes. Tu as joué ${a} minutes. Combien de minutes avant une heure ?`,60-a,`60 moins ${a}, ça fait ${60-a} minutes !`)}
 if(lv===4){if(i===0){const h=rint(2,5);return Q(`${h} × 60`,`Une heure, c’est 60 minutes. Combien de minutes dans ${h} heures ?`,h*60,`${h} fois 60, ça fait ${h*60} minutes !`)}
  if(i===1){const k=rint(2,4);return Q(`${k} × 24`,`Une journée, c’est 24 heures. Combien d’heures dans ${k} journées ?`,k*24,`${k} fois 24, ça fait ${k*24} heures !`)}
  return Q('120 + 15','Une heure, c’est 60 minutes. Combien de minutes dans 2 heures et 15 minutes ?',135,'120 plus 15, ça fait 135 minutes !')}
 if(i===0){const m=rint(3,9);return Q(`${m} × 60`,`${m} minutes, c’est combien de secondes ?`,m*60,`${m} fois 60, ça fait ${m*60} secondes !`)}
 if(i===1)return Q('45 + 35 − 60','Il est 13 h 45. La course dure 35 minutes. Combien de minutes après 14 heures finit-elle ?',20,'45 plus 35, ça fait 80 minutes, donc 1 heure et 20 minutes : elle finit à 14 h 20 !');
 const k=rint(12,25);return Q(`${k} × 3`,`Un saut au ralenti dure 3 secondes. Combien de secondes pour ${k} sauts ?`,k*3,`${k} fois 3, ça fait ${k*3} secondes !`);
}
// une question d’épreuve, au niveau normal de l’enfant
function cxAsk(o,done){if(o.M&&!o.intro)o.intro=o.M.say;askQ(Object.assign({easy:false},o,{done:first=>{NOYAU.SAVE.stars+=first?3:1;updHUD();done&&done(first)}}))}

/* ---------- Le décor (uniquement sur la Lune) ---------- */
const CXW={BP:[16,-18],CON:[23,-23],CA:[130,20],LR:[156,22],WZ:[[-14,-44],[52,-6],[-34,24]],
 PATH:[[26,-8],[48,-22],[62,-44],[86,-52],[108,-70],[126,-94],[146,-80],[152,-52],[146,-24],[130,-6]],
 wheels:[],pins:[],rings:[],ramps:[],aramps:[],shells:[],bw:[]};
const CXF={p:new THREE.Vector3(),yaw:0,st:'aim',t:0,dir:new THREE.Vector3(),trav:0,max:0,sum:0,lastA:null,half:0,cd:0,introT:0,said:false,saidFoot:false};
if(IS_MOON){
 const[ax,az]=CXW.CA;
 // on enlève les rochers sur la piste, dans le cratère, autour du buggy et des roues
 const curve=new THREE.CatmullRomCurve3(CXW.PATH.map(([x,z])=>new THREE.Vector3(x,0,z)));CXW.curve=curve;const smp=curve.getSpacedPoints(120);CXW.len=curve.getLength();
 {const inZ=(x,z)=>Math.hypot(x-ax,z-az)<24||Math.hypot(x-CXW.LR[0],z-CXW.LR[1])<10||Math.hypot(x-CXW.BP[0],z-CXW.BP[1])<8||Math.hypot(x-CXW.CON[0],z-CXW.CON[1])<4||CXW.WZ.some(([a,b])=>Math.hypot(x-a,z-b)<12)||smp.some(p=>Math.hypot(x-p.x,z-p.z)<5);
  for(const c of COL)if(inZ(c.x,c.z)&&!c.id)c.off=true;
  for(const im of scene.children.filter(o=>o.isInstancedMesh&&o.count===340)){const m=new THREE.Matrix4(),p=new THREE.Vector3(),q=new THREE.Quaternion(),sc=new THREE.Vector3();let ch=false;
   for(let i=0;i<im.count;i++){im.getMatrixAt(i,m);m.decompose(p,q,sc);if(sc.x>0&&inZ(p.x,p.z)){sc.set(0,0,0);m.compose(p,q,sc);im.setMatrixAt(i,m);ch=true}}if(ch)im.instanceMatrix.needsUpdate=true}}
 // le buggy : on habille le glisseur (même pilotage) en buggy lunaire
 sp.body.children.forEach(c=>c.visible=false);sp.under.visible=false;const BG=makeBuggy();sp.body.add(BG.g);CXW.buggy=BG;CXW.bw=BG.wheels;
 // le repaire : une grotte couleur corail au bord du grand cratère
 const face=Math.atan2(ax-CXW.LR[0],az-CXW.LR[1]);CXW.lair=makeLair(CXW.LR[0],CXW.LR[1],face,0xd99a8a);CX.lair=CXW.lair;
 {const ring=new THREE.Mesh(new THREE.TorusGeometry(17,.25,6,56),glowM(0xff9a5c,.45));ring.rotation.x=Math.PI/2;ring.position.set(ax,H(ax+17,az)+.3,az);scene.add(ring);ring.visible=false;CXW.ring=ring}
 // épreuve 1 : les trois roues qui rebondissent
 CXW.wheels=CXW.WZ.map(([x,z],i)=>{const w=makeWheel();w.g.scale.setScalar(1.15);scene.add(w.g);w.g.visible=false;
  const halo=new THREE.Mesh(new THREE.RingGeometry(1,1.4,24),glowM(0xffc23d,.45));halo.rotation.x=-Math.PI/2;scene.add(halo);halo.visible=false;
  return{...w,halo,i,cx:x,cz:z,x,z,h:0,vy:0,vx:0,vz:0,asking:false,fly:null}});
 // épreuve 2 : les bébés crabes (Pinçous) et la borne du pilote automatique
 CXW.pins=[0,1].map(i=>{const C=makeCrab({small:true});C.g.scale.setScalar(.55);scene.add(C.g);C.g.visible=false;return{C,i,x:0,z:0,yaw:0,st:'hide',asking:false,t:0,side:1}});
 {const[cx,cz]=CXW.CON;const g=new THREE.Group();g.position.set(cx,H(cx,cz),cz);scene.add(g);g.rotation.y=Math.atan2(CXW.BP[0]-cx,CXW.BP[1]-cz);
  mesh(new THREE.CylinderGeometry(.35,.45,1.2,10),lam(0xbfc6d6),0,.6,0,g);const scr=mesh(new THREE.BoxGeometry(1.1,.75,.15),lam(0x26214d),0,1.45,0,g);scr.rotation.x=-.4;
  const s2=new THREE.Mesh(new THREE.PlaneGeometry(.9,.55),new THREE.MeshBasicMaterial({color:0x7fe3ff}));s2.position.set(0,1.48,.09);s2.rotation.x=-.4;g.add(s2);
  CXW.con={g,scr:s2,col:addCol(cx,cz,.8)}}
 // épreuve 3 : la course des cratères (anneaux, tremplins, départ et arrivée)
 const sign=(txt,bg,fg)=>{const c=document.createElement('canvas');c.width=512;c.height=96;const x=c.getContext('2d');x.fillStyle=bg;x.fillRect(0,0,512,96);x.font='700 54px Fredoka,sans-serif';x.textAlign='center';x.fillStyle=fg;x.fillText(txt,256,66);return new THREE.CanvasTexture(c)};
 const arch=(p,yaw,txt)=>{const g=new THREE.Group();g.position.set(p.x,H(p.x,p.z),p.z);g.rotation.y=yaw;scene.add(g);
  for(const s of[-1,1])mesh(new THREE.CylinderGeometry(.22,.26,5,8),lam(0xf5efe3),4.6*s,2.5,0,g);
  const b=new THREE.Mesh(new THREE.PlaneGeometry(9.6,1.4),new THREE.MeshBasicMaterial({map:sign(txt,'#ff8a3c','#fff'),side:THREE.DoubleSide}));b.position.y=5;g.add(b);return g};
 const tan=u=>{const t=curve.getTangentAt(u);return Math.atan2(t.x,t.z)};
 const n=CXW.PATH.length-1;
 CXW.start=arch(new THREE.Vector3(...[CXW.PATH[0][0],0,CXW.PATH[0][1]]),tan(0),'DÉPART');CXW.finish=arch(new THREE.Vector3(CXW.PATH[n][0],0,CXW.PATH[n][1]),tan(1),'ARRIVÉE');
 for(let k=1;k<n;k++){const[x,z]=CXW.PATH[k];const u=curve.getUtoTmapping?k/n:k/n;const st=k===3||k===6;
  const m=new THREE.Mesh(new THREE.TorusGeometry(3.3,.3,8,28),new THREE.MeshLambertMaterial({color:st?0xff6fb3:0xffc23d,emissive:st?0x7a1f4a:0x7a5200}));
  m.position.set(x,H(x,z)+2.8,z);m.rotation.y=tan(u);scene.add(m);m.visible=false;
  let ic=null;if(st){ic=new THREE.Sprite(new THREE.SpriteMaterial({map:cuNoteTex('⏱','#fff'),transparent:true}));ic.scale.setScalar(1.6);ic.position.set(x,H(x,z)+7,z);scene.add(ic);ic.visible=false}
  CXW.rings.push({m,ic,x,z,st,k})}
 const ramp=(x,z,yaw,vy,col)=>{const g=new THREE.Group();g.position.set(x,H(x,z)-.05,z);g.rotation.y=yaw;scene.add(g);
  const a=Math.atan2(1.3,6);const w=mesh(new THREE.BoxGeometry(4.6,.3,6.2),lam(0x9aa0ad),0,.6,0,g);w.rotation.x=-a;
  for(const s of[-1,1]){const r=mesh(new THREE.BoxGeometry(.25,.5,6.2),lam(col||0xff8a3c),2.3*s,.75,0,g);r.rotation.x=-a}
  const arrows=[];for(let k=0;k<3;k++){const ar=new THREE.Mesh(new THREE.ConeGeometry(.5,.9,3),glowM(0xffe14d,.8));ar.rotation.x=Math.PI/2;ar.position.set(0,.4+k*.42,-1.8+k*1.8);ar.rotation.x=Math.PI/2-a;g.add(ar);arrows.push(ar)}
  return{g,x,z,yaw,vy,arrows,cd:0}};
 for(const k of[2,5,7]){const u=(k+.45)/n;const p=curve.getPointAt(u);CXW.ramps.push(ramp(p.x,p.z,tan(u),6.2))}
 // session 2 : trois vieilles carapaces sur la pente, et trois tremplins dans l’arène (phase 3)
 CXW.shells=[-.85,0,.85].map((d,i)=>{const a=Math.PI+d;const x=ax+Math.sin(a)*19,z=az+Math.cos(a)*19;const g=new THREE.Group();g.position.set(x,H(x,z),z);scene.add(g);g.visible=false;
  const sh=mesh(new THREE.SphereGeometry(1.6,16,10,0,Math.PI*2,0,Math.PI/2),lam(0xc9a08a,{flatShading:true}),0,0,0,g);sh.scale.set(1.3,.9,1);
  for(let k=0;k<4;k++)mesh(new THREE.SphereGeometry(.3,8,6),lam(0x9a7a6a),Math.sin(k*1.7)*1,.95,Math.cos(k*1.7)*.6,g).scale.y=.3;
  return{g,sh,x,z,i,asking:false,flip:0}});
 CXW.aramps=[0,1,2].map(i=>{const a=i*Math.PI*2/3+.5;const x=ax+Math.sin(a)*12.5,z=az+Math.cos(a)*12.5;const R=ramp(x,z,Math.atan2(ax-x,az-z),5.2,0x52f06b);R.g.visible=false;R.arena=true;return R});
}
const cxA=()=>new THREE.Vector3(CXW.CA[0],H(CXW.CA[0],CXW.CA[1]),CXW.CA[1]);
const cxNear=(p,r)=>Math.hypot(me.p.x-p[0],me.p.z-p[1])<r;
const cxBP=()=>new THREE.Vector3(CXW.BP[0],H(CXW.BP[0],CXW.BP[1])+.6,CXW.BP[1]);

/* ---------- Le buggy : roues, sauts au ralenti ---------- */
function cxBuggyWheels(){const all=CX.s.friend||CX.s.crys[0];CXW.bw.forEach((w,i)=>w.g.visible=i===3||all||!CX.s.film||!!CXT.wheel[i])}
function cxPark(){if(!IS_MOON)return;const p=cxBP();car.p.copy(p);car.yaw=Math.atan2(-CXW.BP[0],-CXW.BP[1])+Math.PI/2;car.spd=0;car.air=false;car.vy=0;car.col.x=car.p.x;car.col.z=car.p.z;sp.g.position.copy(car.p);sp.g.rotation.set(0,car.yaw,0);sp.body.rotation.set(0,0,0)}
function cxLaunch(R){
 car.air=true;car.vy=R.vy+Math.max(0,car.spd-12)*.05;R.cd=1.5;MSFX.vroum();NOYAU.SFX.jump();burst(car.p.clone(),0xd8d8e0,24,4);
 floatText(pick(['Wouhouuu !','Au ralenti !','Youpiii !']),car.p.clone().add(new THREE.Vector3(0,3.2,0)),'#ffe14d');
 if(!CXT.jumped){CXT.jumped=true;save();say('Au ralenti ! Sur la Lune, on pèse six fois moins que sur la Terre : le buggy retombe tout doucement !')}
}
car.onLand=vy=>{if(!IS_MOON)return;burst(car.p.clone(),0xd8d8e0,30,5);NOYAU.SFX.land();NOYAU.camShake=.2;floatText('Pouf !',car.p.clone().add(new THREE.Vector3(0,2.4,0)),'#fff')};
function cxRampsUpd(dt,t){
 if(!IS_MOON)return;
 const show=CX.s.film;
 for(const R of CXW.ramps){R.g.visible=show}
 const ar=fight.on&&fight.m===CX&&fight.ph===2;for(const R of CXW.aramps)R.g.visible=ar;
 for(const R of[...CXW.ramps,...CXW.aramps]){if(!R.g.visible)continue;R.cd=Math.max(0,R.cd-dt);R.arrows.forEach((a,k)=>a.material.opacity=.35+.6*Math.max(0,Math.sin(t*6-k*1.2)));
  if(!me.car||car.air||R.cd>0||car.spd<6||NOYAU.state!=='play')continue;
  const dx=car.p.x-R.x,dz=car.p.z-R.z;const lz=dx*Math.sin(R.yaw)+dz*Math.cos(R.yaw),lx=dx*Math.cos(R.yaw)-dz*Math.sin(R.yaw);
  if(Math.abs(lx)<2.7&&lz>-3.2&&lz<1.5&&Math.cos(angDiff(car.yaw,R.yaw))>.4)cxLaunch(R)}
}

/* ---------- Épreuve 1 : les roues rebondissantes ---------- */
const cxWheelNext=()=>{let best=null,bd=1e9;for(const w of CXW.wheels){if(CXT.wheel[w.i])continue;const d=Math.hypot(w.x-me.p.x,w.z-me.p.z);if(d<bd){bd=d;best=w}}return best};
function cxCatchWheel(w){
 if(!w||w.asking||CXT.wheel[w.i])return;w.asking=true;const n=CXT.wheel.filter(Boolean).length;w.h=Math.max(w.h,.2);w.vy=0;
 MSFX.wboing();NOYAU.SFX.ok();burst(w.g.position.clone(),0xffc23d,30,5);floatText('Attrapée !',w.g.position.clone().add(new THREE.Vector3(0,1.6,0)),'#ffc23d');
 say(n===0?'Tu l’as attrapée ! Pour la remettre au buggy, Bip doit la mesurer. Réponds !':'Attrapée ! Une question pour la revisser !');
 setTimeout(()=>cxAsk({kind:'m',M:cxQ('L',n),title:`🛞 Roue ${n+1}/3 : réponds pour la remettre au buggy`},()=>{
  CXT.wheel[w.i]=true;save();w.fly={a:w.g.position.clone(),t:0};MSFX.vroum();
  const k=CXT.wheel.filter(Boolean).length;
  if(k<3)say(`La roue retourne au buggy ! Encore ${3-k} roue${3-k>1?'s':''}. Suis le rayon !`);setObjective()}),1400);
}
function cxWheelsUpd(dt,t){
 const on=cxTrial()===1;const low=AGE()<=6;
 for(const w of CXW.wheels){
  if(w.fly){// elle vole jusqu’au buggy et se revisse
   w.fly.t+=dt;const q=Math.min(1,w.fly.t/1.6);const B=cxBP();w.g.position.lerpVectors(w.fly.a,B,q);w.g.position.y+=Math.sin(q*Math.PI)*6;w.spin.rotation.x+=dt*12;w.g.visible=true;w.halo.visible=false;
   if(q>=1){w.fly=null;w.asking=false;w.g.visible=false;burst(B.clone().add(new THREE.Vector3(0,1,0)),0xffc23d,30,5);NOYAU.SFX.mount();cxBuggyWheels();
    if(CXT.wheel.every(Boolean)&&!CX.s.crys[0])monGiveCrystal(CX,0,B.clone().add(new THREE.Vector3(0,2,0)),'Le buggy a toutes ses roues ! Mais oh… deux bébés crabes, les Pinçous, jouent dessus ! Épreuve 2 : chasse-les avec ton épée.')}
   continue}
  const show=on&&!CXT.wheel[w.i];w.g.visible=show||w.asking;w.halo.visible=show&&!w.asking;if(!show||w.asking||NOYAU.state!=='play')continue;
  // elle rebondit au ralenti ; si le chevalier approche, elle s’enfuit en rebondissant (mais reste dans sa zone)
  const dx=w.x-me.p.x,dz=w.z-me.p.z,d=Math.hypot(dx,dz);
  if(w.h<=0){w.h=0;const flee=d<8&&d>.01;const sp=flee?(low?2.1:3.2):1;let ang=flee?Math.atan2(dx,dz)+(Math.random()-.5)*1.2:Math.random()*Math.PI*2;
   const rx=w.x-w.cx,rz=w.z-w.cz;if(Math.hypot(rx,rz)>9)ang=Math.atan2(-rx,-rz)+(Math.random()-.5)*.8;
   w.vx=Math.sin(ang)*sp;w.vz=Math.cos(ang)*sp;w.vy=low?3.2:4.4;if(d<30){MSFX.wboing()}}
  w.vy-=3.2*dt;w.h+=w.vy*dt;w.x+=w.vx*dt;w.z+=w.vz*dt;if(w.h<0){w.h=0;burst(new THREE.Vector3(w.x,H(w.x,w.z)+.2,w.z),0xd8d8e0,6,2)}
  const gy=H(w.x,w.z);w.g.position.set(w.x,gy+.75+w.h,w.z);w.g.rotation.y=Math.atan2(w.vx,w.vz);w.spin.rotation.x+=dt*4;
  w.halo.position.set(w.x,gy+.08,w.z);w.halo.scale.setScalar(1+Math.sin(t*3)*.1);
  if(!NOYAU.cut&&!me.car&&w.g.position.distanceTo(me.p.clone().add(new THREE.Vector3(0,.9,0)))<1.7)cxCatchWheel(w);
 }
}

/* ---------- Épreuve 2 : les Pinçous, puis le pilote automatique ---------- */
function cxPinsPlace(){const B=CXW.BP;CXW.pins.forEach((P,i)=>{P.st=CXT.pin[i]?'gone':'hide';P.asking=false;P.x=i?CXW.CON[0]+1.2:B[0]+.3;P.z=i?CXW.CON[1]+.8:B[1]-.3;P.C.g.visible=false})}
function cxPincouHit(P){
 if(P.asking||P.st==='gone'||P.st==='bye'||CXT.pin[P.i])return;P.asking=true;P.st='ouch';const k0=CXT.pin.filter(Boolean).length;
 NOYAU.SFX.hit();burst(P.C.g.position.clone().add(new THREE.Vector3(0,.8,0)),0xff9a5c,24,4);cxAie(P.C,true);
 say(k0===0?'Hi hi ! Le Pinçou s’est pincé le derrière ! Il lâche un mot qu’il avait pincé : écris-le !':'AÏE ! Encore un derrière pincé ! Écris le mot qu’il lâche !');
 setTimeout(()=>cxAsk({kind:'sp',title:`🦀 Pinçou ${k0+1}/2 : écris le mot qu’il a pincé`},()=>{P.asking=false;CXT.pin[P.i]=true;save();P.st='bye';P.t=0;
  floatText('Pardon !',P.C.g.position.clone().add(new THREE.Vector3(0,1.6,0)),'#ffb35c');MSFX.crabha();
  const k=CXT.pin.filter(Boolean).length;say(k<2?'Il rentre chez son papa en marchant de côté ! Encore un Pinçou.':'Plus de Pinçous ! Maintenant, va à la borne à côté du buggy et programme le pilote automatique.');setObjective()}),1700);
}
function cxPinsUpd(dt,t){
 const on=cxTrial()===2&&CX.s.crys[0];const low=AGE()<=6;const B=CXW.BP;
 for(const P of CXW.pins){const C=P.C;
  if(P.st==='gone'||!on&&P.st!=='bye'){C.g.visible=false;continue}
  C.g.visible=true;P.t+=dt;
  if(P.st==='bye'){const to=new THREE.Vector3(CXW.CA[0],0,CXW.CA[1]);const d=to.clone().sub(new THREE.Vector3(P.x,0,P.z)).normalize();P.x+=d.x*4*dt;P.z+=d.z*4*dt;P.yaw=Math.atan2(d.x,d.z)+Math.PI/2;C.anim(dt,t,{walk:1,happy:1});if(P.t>4){P.st='gone';C.g.visible=false;NOYAU.SFX.poof()}}
  else if(P.st==='ouch'){C.anim(dt,t,{happy:1})}
  else{const dx=P.x-me.p.x,dz=P.z-me.p.z,d=Math.hypot(dx,dz);
   if(P.st==='hide'){C.anim(dt,t,{clac:1});if(d<9&&NOYAU.state==='play'){P.st='run';MSFX.clac();floatText(pick(['Clac clac !','Hi hi !']),C.g.position.clone().add(new THREE.Vector3(0,1.4,0)),'#ffb35c')}}
   else if(NOYAU.state==='play'){// il court de côté, en zigzag, sans trop s’éloigner du buggy
    if(Math.random()<dt*.7)P.side*=-1;const away=d<7&&d>.01?Math.atan2(dx,dz):Math.atan2(B[0]-P.x,B[1]-P.z);const a=away+P.side*.9;const sp=d<7?(low?2.4:3.4):1.4;
    P.x+=Math.sin(a)*sp*dt;P.z+=Math.cos(a)*sp*dt;const rx=P.x-B[0],rz=P.z-B[1],rr=Math.hypot(rx,rz);if(rr>13){P.x=B[0]+rx/rr*13;P.z=B[1]+rz/rr*13}
    P.yaw=a+Math.PI/2;C.anim(dt,t,{walk:1,clac:1});if(Math.random()<dt*.4)MSFX.clac()}
   if(Math.random()<dt*.25&&d<25&&P.st!=='hide'){cxAie(C,false,pick(['AÏE ! Hi hi !','Ouille !']))}}
  const onBuggy=P.st==='hide'&&P.i===0;C.g.position.set(P.x,onBuggy?car.p.y+.3:H(P.x,P.z)+C.jy*0,P.z);C.g.rotation.y=P.st==='hide'?Math.atan2(me.p.x-P.x,me.p.z-P.z):P.yaw}
}
function cxConsole(){
 if(cxTrial()!==2||!CXT.pin.every(Boolean))return;
 say('Le pilote automatique aide le buggy à retrouver la piste. Programme le droïde jusqu’à l’éclair !');
 openDroid(()=>{CXT.droid=true;save();NOYAU.SFX.unlock();burst(CXW.con.g.position.clone().add(new THREE.Vector3(0,2,0)),0x7fe3ff,40,6);
  monGiveCrystal(CX,1,CXW.con.g.position.clone().add(new THREE.Vector3(0,2.5,0)),'Le pilote automatique marche ! Épreuve 3 : la course des cratères. Monte dans le buggy et fonce sous l’arche de départ !');setObjective()},'🦀 Pilote automatique du buggy');
}

/* ---------- Épreuve 3 : la course des cratères ---------- */
const cxGold=()=>Math.round(CXW.len/(AGE()<=6?9:12)+6);
function cxRaceStart(){
 if(CXR.on)return;CXR.on=true;CXR.next=0;CXR.t=0;CXR.asking=false;CXW.rings.forEach(r=>{r.m.visible=true;r.ic&&(r.ic.visible=true)});
 bigText('Partez !');NOYAU.SFX.go();MSFX.vroum();say(`Passe dans les anneaux ! Aux anneaux roses, le chrono s’arrête pour une question. Prends les tremplins pour sauter au ralenti ! Médaille d’or en moins de ${cxGold()} secondes.`);setObjective();
}
function cxRaceStation(k,then){
 CXR.asking=true;car.spd=Math.min(car.spd,6);
 cxAsk({kind:'m',M:cxQ('D',k),title:`⏱ Chrono ${k+1}/3 (arrêté à ${Math.floor(CXR.t)} s) : une question de temps`},()=>{CXR.asking=false;car.turbo=1.6;NOYAU.SFX.turbo();bigText('Turbo !');then&&then()});
}
function cxRaceFinish(){
 CXR.on=false;const T=Math.round(CXR.t);const gold=T<=cxGold();CXW.rings.forEach(r=>{r.m.visible=false;r.ic&&(r.ic.visible=false)});
 CXT.best=CXT.best?Math.min(CXT.best,T):T;save();NOYAU.SFX.win();burst(car.p.clone().add(new THREE.Vector3(0,3,0)),gold?0xffd23d:0xd8d8e0,70,8);
 bigText(gold?'Médaille d’or !':'Médaille d’argent !');toast(`🏁 ${T} secondes ${gold?'🥇':'🥈'}`);
 say(gold?`Arrivée ! ${T} secondes : médaille d’or ! Dernier chrono, une dernière question…`:`Arrivée ! ${T} secondes : médaille d’argent, bravo ! Dernière question…`);
 setTimeout(()=>cxRaceStation(2,()=>monGiveCrystal(CX,2,car.p.clone().add(new THREE.Vector3(0,3,0)),'')),1800);
}
function cxRaceUpd(dt,t){
 for(const r of CXW.rings){if(r.m.visible){r.m.rotation.z+=dt*(r.st?2:.7);if(r.ic)r.ic.position.y=H(r.x,r.z)+7+Math.sin(t*3)*.3}}
 CXW.start.visible=CXW.finish.visible=CX.s.film&&!CX.s.friend&&cxTrial()>=1;
 if(!CXR.on){
  if(cxTrial()===3&&me.car&&NOYAU.state==='play'&&Math.hypot(car.p.x-CXW.PATH[0][0],car.p.z-CXW.PATH[0][1])<7)cxRaceStart();return}
 if(NOYAU.state!=='play'||CXR.asking)return;
 if(!me.car){CXR.on=false;CXW.rings.forEach(r=>{r.m.visible=false;r.ic&&(r.ic.visible=false)});say('Tu es descendu du buggy : la course s’arrête. Remonte et repasse sous l’arche de départ !');setObjective();return}
 CXR.t+=dt;if(car.air)return;// on compte l’anneau à l’atterrissage (pas de question en plein vol)
 const R=CXW.rings[CXR.next];
 if(R){const d=Math.hypot(car.p.x-R.x,car.p.z-R.z);const N=CXW.rings[CXR.next+1];
  const pass=d<7,skip=N&&Math.hypot(car.p.x-N.x,car.p.z-N.z)<d-8;
  if(pass||skip){R.m.visible=false;if(R.ic)R.ic.visible=false;CXR.next++;if(pass){NOYAU.SFX.ring();NOYAU.SAVE.stars++;updHUD();burst(R.m.position.clone(),0xffc23d,24,4)}
   if(R.st&&pass)cxRaceStation(R.k===3?0:1);else if(R.st&&skip){cxRaceStation(R.k===3?0:1)}
   setObjective()}}
 else{const[fx,fz]=CXW.PATH[CXW.PATH.length-1];if(Math.hypot(car.p.x-fx,car.p.z-fz)<7)cxRaceFinish()}
 if(Math.floor(CXR.t)%10===0&&Math.floor(CXR.t-dt)%10===9)toast(`⏱ ${Math.floor(CXR.t)} s`);
}

/* ---------- Le film d’annonce (~21 s) ---------- */
let cxFilmW=null;
function cratatorIntro(){
 const v=(x,y,z)=>new THREE.Vector3(x,y,z);const C=CXM;const BPv=cxBP();cxPark();sp.g.visible=true;CXW.bw.forEach(w=>w.g.visible=true);
 const toE=v(CXW.CA[0]-BPv.x,0,CXW.CA[1]-BPv.z).normalize();const sd=v(toE.z,0,-toE.x);
 const HOLE=BPv.clone().addScaledVector(toE,7).addScaledVector(sd,3);HOLE.y=H(HOLE.x,HOLE.z);
 const NEXT=BPv.clone().addScaledVector(toE,2.6).addScaledVector(sd,1.2);NEXT.y=H(NEXT.x,NEXT.z);
 C.g.visible=false;C.g.scale.setScalar(2);C.band.visible=false;C.jy=0;C.jv=0;C.g.position.copy(HOLE);C.g.position.y-=3;
 // trois roues de film qui volent vers les zones de l’épreuve 1
 cxFilmW=CXW.wheels.map(w=>{const f=makeWheel();f.g.scale.setScalar(1.15);f.g.visible=false;scene.add(f.g);return{f,a:null,b:new THREE.Vector3(w.cx,H(w.cx,w.cz)+.8,w.cz),t:0}});
 const bp=()=>BPv.clone().addScaledVector(sd,-2.4).add(v(0,2.6,0));
 let snips=0;
 playFilm([
  {d:4.2,on(){say('Bip : « Regarde, chevalier ! Notre buggy lunaire tout neuf ! Avec lui, on va rouler partout sur la Lune ! Vroum vroum ! »');MSFX.vroum()},
   upd(k,dt){const t=performance.now()/1000;bip.position.copy(bp()).add(v(0,Math.abs(Math.sin(t*6))*.15,0));CXW.bw.forEach(w=>w.spin.rotation.x+=dt*3)},
   cam:k=>{const a=Math.atan2(toE.x,toE.z)+1.9+k*.5;return[BPv.clone().add(v(Math.sin(a)*7.5,2.6,Math.cos(a)*7.5)),BPv.clone().add(v(0,.9,0))]},snap:true},
  {d:4.4,on(){film.shake=.35;NOYAU.SFX.rumble&&NOYAU.SFX.rumble();burst(HOLE.clone().add(v(0,.5,0)),0xd8d8e0,50,6);C.g.visible=true;
    setTimeout(()=>{MSFX.clac();bigText('Cratator !');burst(HOLE.clone().add(v(0,3,0)),0xff9a5c,40,6)},1200);
    say('Le sol tremble… Clac clac ! Un énorme crabe des cratères sort de son trou : c’est Cratator !')},
   upd(k,dt){const t=performance.now()/1000;C.g.position.y=lerp(HOLE.y-3,HOLE.y,Math.min(1,k*2.5));C.g.rotation.y=Math.atan2(BPv.x-HOLE.x,BPv.z-HOLE.z);C.anim(dt,t,{clac:k>.3,angry:1});bip.position.copy(bp())},
   cam:k=>[HOLE.clone().addScaledVector(toE,-5).addScaledVector(sd,-1).add(v(0,3.4,0)),HOLE.clone().add(v(0,2,0))],snap:true},
  {d:5,on(){say('Il fonce sur le buggy… CLAC ! CLAC ! CLAC ! Il coupe trois roues ! Et il jongle avec, tout content…');},
   upd(k,dt){const t=performance.now()/1000;const d=NEXT.clone().sub(C.g.position);d.y=0;if(d.length()>.2)C.g.position.addScaledVector(d.normalize(),Math.min(d.length(),dt*7));C.g.position.y=H(C.g.position.x,C.g.position.z);
    C.g.rotation.y=Math.atan2(BPv.x-C.g.position.x,BPv.z-C.g.position.z)+.4;C.anim(dt,t,{clac:1,walk:d.length()>.3,happy:k>.6});
    const want=k<.25?0:Math.min(3,1+Math.floor((k-.25)/.12));while(snips<want){CXW.bw[snips].g.visible=false;MSFX.snip();burst(BPv.clone().add(v(0,.6,0)),0xffc23d,16,4);snips++}
    cxFilmW.forEach((w,i)=>{if(i<snips){w.f.g.visible=true;const a=performance.now()/1000*4+i*2.1;w.f.g.position.copy(C.g.position).add(v(Math.sin(a)*1.6,5+Math.abs(Math.sin(a*1.3))*2,Math.cos(a)*1.6));w.f.spin.rotation.x+=dt*8}});bip.position.copy(bp())},
   cam:k=>{const m=BPv.clone().lerp(C.g.position,.5);return[m.clone().addScaledVector(sd,9).addScaledVector(toE,-3).add(v(0,4,0)),m.add(v(0,2.5,0))]},snap:true},
  {d:4.4,on(){cxAie(C,true,'AÏE ! MON DERRIÈRE !');say('Il claque des pinces… et il se pince son propre derrière ! AÏÏÏE ! Quel saut, au ralenti !');setTimeout(MSFX.haha,1200);
    cxFilmW.forEach(w=>{w.a=w.f.g.position.clone();w.t=0})},
   upd(k,dt){const t=performance.now()/1000;C.anim(dt,t,{happy:1});cxFilmW.forEach((w,i)=>{if(!w.a)return;w.t+=dt;const q=Math.min(1,w.t/3.2);w.f.g.position.lerpVectors(w.a,w.b,q);w.f.g.position.y+=Math.sin(q*Math.PI)*9;w.f.spin.rotation.x+=dt*10});
    bip.position.copy(bp()).add(v(0,Math.abs(Math.sin(t*9))*.2,0));bip.rotation.z=Math.sin(t*16)*.2},
   cam:k=>[C.g.position.clone().addScaledVector(sd,10).add(v(0,3+k*4,0)),C.g.position.clone().add(v(0,2+C.jy*2,0))]},
  {d:3.6,on(){bip.rotation.z=0;say('Les roues rebondissent partout ! Et Cratator file de côté, comme tous les crabes, vers son grand cratère à l’est. Épreuve 1 : rattrape les trois roues !');MSFX.crabha()},
   upd(k,dt){const t=performance.now()/1000;const s=v(toE.z,0,-toE.x);C.g.position.addScaledVector(toE,dt*9);C.g.position.y=H(C.g.position.x,C.g.position.z);C.g.rotation.y=Math.atan2(s.x,s.z);C.anim(dt,t,{walk:1,clac:1});
    cxFilmW.forEach(w=>w.f.spin.rotation.x+=dt*3)},
   cam:k=>[BPv.clone().addScaledVector(toE,-6).add(v(0,6,0)),C.g.position.clone().add(v(0,2,0))]}
 ],()=>{if(cxFilmW){cxFilmW.forEach(w=>scene.remove(w.f.g));cxFilmW=null}bip.rotation.z=0;CX.s.film=true;save();CX.start();setObjective();
  setTimeout(()=>{if(NOYAU.state==='play'&&!NOYAU.cut)say('Les roues rebondissent au ralenti. Suis le rayon, cours et saute pour en attraper une !')},400)});
}
CX.ready=()=>IS_MOON&&WS.intro&&monAfter(CU)&&!tour.on&&!boss.on&&!cine.on;
CX.intro=()=>cratatorIntro();

/* ---------- Placement selon l’avancée ---------- */
function cxPlace(){
 if(!IS_MOON)return;const C=CXM;const fr=CX.s.friend;C.g.scale.setScalar(2);C.stars.visible=false;C.jy=0;C.jv=0;
 if(!CX.s.film){C.g.visible=false;return}
 C.g.visible=true;C.band.visible=true;const L=CXW.lair;
 const p=new THREE.Vector3(L.front[0],0,L.front[1]);if(fr)p.addScaledVector(L.fwd,4).add(new THREE.Vector3(L.fwd.z*4,0,-L.fwd.x*4));p.y=H(p.x,p.z);C.g.position.copy(p);C.g.rotation.y=Math.atan2(L.fwd.x,L.fwd.z);
}
CX.start=()=>{
 if(!IS_MOON)return;const fr=CX.s.friend,L=CXW.lair;
 sp.g.visible=CX.s.film||fr;cxPark();cxBuggyWheels();
 CXW.wheels.forEach(w=>{w.asking=false;w.fly=null;w.x=w.cx;w.z=w.cz;w.h=0;w.g.visible=false;w.halo.visible=false});
 cxPinsPlace();CXR.on=false;CXR.asking=false;CXW.rings.forEach(r=>{r.m.visible=false;r.ic&&(r.ic.visible=false)});
 CXW.shells.forEach(s=>{s.asking=false;s.flip=CXT.shell[s.i]?1:0;s.g.visible=false});
 cxClearFight();
 if(fr)L.openDoor(true);else L.close();L.setSlots(monCrys(CX));
 cxPlace();
};
CX.busy=()=>!!(CXW.wheels.some(w=>w.asking)||CXW.pins.some(P=>P.asking)||CXR.asking||CXW.shells.some(s=>s.asking));

/* ---------- Session 1 : cibles, carnet, mini-carte ---------- */
CX.trials=()=>[
 {d:CX.s.crys[0],e:'🛞',t:'Rattrape les 3 roues qui rebondissent au ralenti',p:`${CXT.wheel.filter(Boolean).length}/3`},
 {d:CX.s.crys[1],e:'🦀',t:'Chasse les 2 Pinçous du buggy, puis programme le pilote automatique',p:`${CXT.pin.filter(Boolean).length+(CXT.droid?1:0)}/3`},
 {d:CX.s.crys[2],e:'🏁',t:`La course des cratères en buggy : anneaux, tremplins et chronos${CXT.best?` (record : ${CXT.best} s)`:''}`,p:CXR.on?`${CXR.next}/${CXW.rings.length}`:''}];
CX.target=()=>{
 const tr=cxTrial();
 if(tr===1){const w=cxWheelNext();if(!w)return[CXW.BP[0],CXW.BP[1],'La roue retourne au buggy…'];return[w.x,w.z,`Épreuve 1 : attrape la roue qui rebondit (${CXT.wheel.filter(Boolean).length}/3)`]}
 if(tr===2){const P=CXW.pins.find(P=>!CXT.pin[P.i]&&P.st!=='bye');if(P)return[P.x,P.z,`Épreuve 2 : chasse les Pinçous avec ton épée (${CXT.pin.filter(Boolean).length}/2)`];
  return[CXW.CON[0],CXW.CON[1],'Épreuve 2 : programme le pilote automatique à la borne']}
 if(tr===3){if(!me.car)return[car.p.x,car.p.z,'Épreuve 3 : monte dans le buggy'];
  if(!CXR.on)return[CXW.PATH[0][0],CXW.PATH[0][1],'Épreuve 3 : fonce sous l’arche de départ'];
  const R=CXW.rings[CXR.next];if(R)return[R.x,R.z,`Passe dans les anneaux (${CXR.next}/${CXW.rings.length}) · ⏱ ${Math.floor(CXR.t)} s`];
  const f=CXW.PATH[CXW.PATH.length-1];return[f[0],f[1],`Fonce vers l’arrivée ! ⏱ ${Math.floor(CXR.t)} s`]}
 return null;
};
const cxShellNext=()=>CXW.shells.find(s=>!CXT.shell[s.i])||null;
CX.target2=()=>{const s=cxShellNext();if(s)return[s.x,s.z,`Session 2 : retourne les vieilles carapaces sur la pente du cratère (${CXT.shell.filter(Boolean).length}/3)`];
 if(!me.car)return[car.p.x,car.p.z,'Monte dans le buggy : c’est une joute en buggy !'];
 return[CXW.CA[0],CXW.CA[1],'Descends dans le cratère de Cratator avec le buggy !']};
CX.map=(c,tx,tz)=>{
 if(!CX.s.film)return;c.font='20px sans-serif';const tr=cxTrial();
 if(tr===1)for(const w of CXW.wheels)if(!CXT.wheel[w.i])c.fillText('🛞',tx(w.x),tz(w.z));
 if(tr===2){for(const P of CXW.pins)if(P.st==='hide'||P.st==='run')c.fillText('🦀',tx(P.x),tz(P.z));if(CXT.pin.every(Boolean))c.fillText('🖥️',tx(CXW.CON[0]),tz(CXW.CON[1]))}
 if(tr===3){if(CXR.on){const R=CXW.rings[CXR.next];if(R)c.fillText('⭕',tx(R.x),tz(R.z))}else c.fillText('🏁',tx(CXW.PATH[0][0]),tz(CXW.PATH[0][1]))}
 if(monSession(CX)===2)for(const s of CXW.shells)if(!CXT.shell[s.i])c.fillText('🐚',tx(s.x),tz(s.z));
 if(!me.car&&cxBuggyOk())c.fillText('🚙',tx(car.p.x),tz(car.p.z));
 c.fillText(CX.s.friend?'😊':'🦀',tx(CXW.LR[0]),tz(CXW.LR[1]));
};

/* ---------- Session 2 : les vieilles carapaces ---------- */
function cxShell(s){
 if(s.asking||CXT.shell[s.i])return;s.asking=true;const k0=CXT.shell.filter(Boolean).length;
 MSFX.clac();NOYAU.SFX.boing();burst(s.g.position.clone().add(new THREE.Vector3(0,1.5,0)),0xc9a08a,40,6);NOYAU.camShake=.25;floatText('BONG !',s.g.position.clone().add(new THREE.Vector3(0,3,0)),'#fff');
 if(me.car)car.spd=Math.min(car.spd,3);
 say(k0===0?'BONG ! Une vieille carapace de Cratator ! Réponds pour la retourner et ouvrir le chemin !':'BONG ! Réponds pour la retourner !');
 setTimeout(()=>cxAsk({kind:['m','sp','m'][k0],M:k0===0?cxQ('L',1):k0===2?cxQ('D',1):undefined,title:`🐚 Carapace ${k0+1}/3`},()=>{s.asking=false;CXT.shell[s.i]=true;save();NOYAU.SFX.ok();
  const k=CXT.shell.filter(Boolean).length;say(k<3?`Hop, retournée ! Encore ${3-k} carapace${3-k>1?'s':''}.`:'Le chemin est libre ! Descends dans le cratère avec le buggy : Cratator t’attend pour une joute !');setObjective()}),1300);
}
function cxShellsUpd(dt,t){
 const on=monSession(CX)===2&&!fight.on;
 for(const s of CXW.shells){s.g.visible=on||s.asking;if(CXT.shell[s.i]&&s.flip<1)s.flip=Math.min(1,s.flip+dt*1.5);
  s.sh.rotation.z=s.flip*Math.PI;s.g.position.y=H(s.x,s.z)+Math.sin(s.flip*Math.PI)*2.5+(s.flip>=1?.3:0);
  if(!on||s.asking||CXT.shell[s.i]||NOYAU.state!=='play'||NOYAU.cut)continue;
  if(me.car&&Math.abs(car.spd)>3&&Math.hypot(car.p.x-s.x,car.p.z-s.z)<3.4)cxShell(s)}
}

/* ---------- Les coups d’épée et l’Élan pendant les épreuves ---------- */
CX.strike=R=>{
 if(!IS_MOON||me.monHit||fight.on)return false;const tr=cxTrial();
 if(tr===1){for(const w of CXW.wheels)if(w.g.visible&&!w.asking&&!CXT.wheel[w.i]&&Math.hypot(w.x-me.p.x,w.z-me.p.z)<R+1.2&&Math.abs(w.g.position.y-(me.p.y+1))<2.3){me.monHit=true;cxCatchWheel(w);return true}}
 if(tr===2){for(const P of CXW.pins)if((P.st==='hide'||P.st==='run')&&Math.hypot(P.x-me.p.x,P.z-me.p.z)<R+1.2){me.monHit=true;cxPincouHit(P);return true}}
 if(monSession(CX)===2){for(const s of CXW.shells)if(!CXT.shell[s.i]&&!s.asking&&Math.hypot(s.x-me.p.x,s.z-me.p.z)<R+1.8){me.monHit=true;cxShell(s);return true}}
 return false;
};
CX.force=p=>{
 if(!IS_MOON)return;const tr=cxTrial();
 if(tr===2)for(const P of CXW.pins)if((P.st==='hide'||P.st==='run')&&Math.hypot(P.x-p.x,P.z-p.z)<7){cxPincouHit(P);break}
};

/* ---------- Interactions ---------- */
if(IS_MOON){
 ITEMS.push({pos:()=>car.p,r:4,icon:'🚙',label:'Buggy',cond:()=>cxBuggyOk()&&!me.car&&sp.g.visible,act:()=>mountAsk()});
 ITEMS.push({pos:()=>new THREE.Vector3(CXW.CON[0],0,CXW.CON[1]),r:3.4,icon:'🖥️',label:'Programmer',cond:()=>!me.car&&cxTrial()===2&&CXT.pin.every(Boolean),act:()=>cxConsole()});
 ITEMS.push({pos:()=>CXM.g.position,r:6,icon:'🦀',label:'Cratator',cond:()=>!me.car&&CX.s.film&&!CX.s.friend&&!fight.on&&monSession(CX)===1.5,act:()=>{
  say(`Chut… Cratator fait la sieste, les pinces croisées sur le ventre. Son cratère s’ouvrira dans ${monWaitMin(CX)} minute${monWaitMin(CX)>1?'s':''}, ou à ta prochaine visite.`);MSFX.snore()}});
 ITEMS.push({pos:()=>CXM.g.position,r:6,icon:'🦀',label:'Cratator',cond:()=>!me.car&&CX.s.friend&&!fight.on&&!tour.on&&CXM.g.visible,act:()=>{
  CXM.sq=1;MSFX.clac();if(Math.random()<.4)cxAie(CXM,true);
  say(pick(['Cratator : « Clac clac ! Tu sais pourquoi je saute si haut ? Sur la Lune, on pèse six fois moins que sur la Terre ! »','Cratator : « Prends les tremplins avec le buggy : on vole au ralenti ! Wouhou ! »','Cratator : « Les crabes marchent de côté. Moi, je saute de côté… et je me perds ! »','Cratator : « Pardon pour les roues ! Je voulais juste jouer au buggy avec toi. Clac ! »','Cratator : « De vrais astronautes ont roulé sur la Lune avec un buggy, il y a plus de cinquante ans ! »']))}});
}

/* ---------- Session 2 : la joute en buggy, en 3 phases ---------- */
const cxStripe=(()=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(2.4,1),new THREE.MeshBasicMaterial({color:0xff5c5c,transparent:true,opacity:.45,depthWrite:false}));m.rotation.x=-Math.PI/2;m.visible=false;scene.add(m);return m})();
function cxClearFight(){cxStripe.visible=false;if(CXW.ring)CXW.ring.visible=false}
const cxMeP=()=>me.car?car.p:me.p;
function cxBump(txt){// il pince le pare-chocs : le buggy recule, sans jamais perdre de cœur
 if(CXF.cd>0)return;CXF.cd=1.2;MSFX.clac();NOYAU.SFX.boing();NOYAU.camShake=.3;const P=cxMeP();const d=P.clone().sub(CXF.p);d.y=0;d.normalize();
 if(me.car){car.p.addScaledVector(d,1.2);car.spd=-Math.max(5,Math.abs(car.spd)*.5);car.yaw+=(Math.random()<.5?-1:1)*.6}else{me.v.x=d.x*9;me.v.z=d.z*9;me.v.y=4;me.ground=false}
 floatText('CLAC !',P.clone().add(new THREE.Vector3(0,2.6,0)),'#ff6f61');if(txt)say(txt);
}
CX.fight={
 pos:()=>CXF.p,rad:()=>2.6,
 hint:()=>fight.mode==='stun'?(me.car?'Vite, fonce sur Cratator avec le buggy !':'Vite, frappe Cratator !'):fight.mode==='q'?'Réponds pour recharger ton buggy':fight.mode==='intro'?'Cratator sort de sa grotte…':!me.car?'Remonte dans le buggy pour la joute !':CX.fight.phases[fight.ph].hint,
 start(){const L=CXW.lair;L.openDoor();CXM.g.visible=true;CXM.g.scale.setScalar(2);CXF.p.set(L.front[0],0,L.front[1]);CXF.p.y=H(CXF.p.x,CXF.p.z);CXF.yaw=Math.atan2(L.fwd.x,L.fwd.z);CXF.introT=0;CXW.ring.visible=true;
  say('Cratator : « Clac clac ! Une joute en buggy ? D’accord ! Mais je vais te pincer le pare-chocs ! »',true);MSFX.clac()},
 stun(on){if(on){cxStripe.visible=false;CXF.st='stun'}},
 ouch(){CXM.sq=1.2;MSFX.crabha();floatText(pick(['Aïe, ma carapace !','Hi hi, ça chatouille !','Clac… pas juste !']),CXF.p.clone().add(new THREE.Vector3(0,5,0)),'#ffb35c');if(me.car){car.spd=-6}},
 upd(dt,t){
  if(fight.mode==='win')return;const C=CXM;CXF.cd=Math.max(0,CXF.cd-dt);
  if(fight.mode==='intro'){CXF.introT+=dt;const A=cxA();const d=A.clone().sub(CXF.p);d.y=0;if(d.length()>.5){CXF.p.addScaledVector(d.normalize(),dt*5)}CXF.p.y=H(CXF.p.x,CXF.p.z);if(CXF.introT>4.5)fightPhase()}
  const st=fight.mode==='stun'||fight.mode==='q';
  C.g.position.copy(CXF.p);if(fight.mode!=='act'||fight.ph!==0||CXF.st!=='dash'){const P=cxMeP();CXF.yaw+=angDiff(CXF.yaw,Math.atan2(P.x-CXF.p.x,P.z-CXF.p.z))*Math.min(1,dt*(st?1:3))}C.g.rotation.y=CXF.yaw;
  C.anim(dt,t,{dizzy:st,walk:fight.mode==='intro'||CXF.st==='dash'||CXF.st==='walk',clac:!st,up:fight.ph===2&&fight.mode==='act',happy:st,angry:!st});
  if(st&&Math.random()<dt*.6)floatText(pick(['Ça tourne…','Clac… clac…','Mes yeux !']),CXF.p.clone().add(new THREE.Vector3(0,5,0)),'#ffb35c');
  if(NOYAU.state!=='play')return;
  // la touche : buggy contre crabe
  const P=cxMeP();const d=Math.hypot(P.x-CXF.p.x,P.z-CXF.p.z);
  if(me.car&&d<4.1&&fight.mode==='stun'){car.spd=-4;fightHit();return}
  if(d<4.1&&fight.mode==='act')cxBump(fight.ph===2?'Ses pinces font bouclier ! Prends un tremplin vert et saute par-dessus !':CXF.st==='dash'?'Clac ! Il t’a pincé le pare-chocs ! Tourne sur le côté pour l’esquiver !':null);
  if(fight.mode==='act'&&!me.car&&!CXF.saidFoot){CXF.saidFoot=true;say('C’est une joute en buggy ! Remonte dans le buggy pour jouer avec Cratator.')}
 },
 phases:[
  {intro:'Phase 1 : esquive ses pinces ! Quand la bande rouge apparaît, Cratator va foncer tout droit. Tourne sur le côté !',hint:'Esquive Cratator quand il fonce (bande rouge)',nope:'Esquive-le d’abord !',
   begin(){CXF.st='aim';CXF.t=0;CXW.ring.visible=true},again(){CXF.st='aim';CXF.t=-.6},
   upd(dt,t){CXF.t+=dt;const P=cxMeP();
    if(!me.car){cxStripe.visible=false;CXF.st='aim';CXF.t=0;return}
    if(CXF.st==='aim'){const dx=P.x-CXF.p.x,dz=P.z-CXF.p.z,L=Math.hypot(dx,dz)||1;CXF.dir.set(dx/L,0,dz/L);
     cxStripe.visible=CXF.t>.3;cxStripe.scale.set(1,L+6,1);cxStripe.position.set(CXF.p.x+CXF.dir.x*(L+6)/2,H(CXF.p.x,CXF.p.z)+.3,CXF.p.z+CXF.dir.z*(L+6)/2);cxStripe.rotation.z=Math.atan2(CXF.dir.x,CXF.dir.z);
     cxStripe.material.opacity=.25+.3*Math.abs(Math.sin(t*8));if(Math.random()<dt*3)MSFX.clac();
     if(CXF.t>(AGE()<=6?2.8:2.1)){CXF.st='dash';CXF.trav=0;CXF.max=L+6;CXF.yaw=Math.atan2(CXF.dir.x,CXF.dir.z)+Math.PI/2;MSFX.vroum()}}
    else if(CXF.st==='dash'){const sp=AGE()<=6?11:13;CXF.p.addScaledVector(CXF.dir,sp*dt);CXF.trav+=sp*dt;CXF.p.y=H(CXF.p.x,CXF.p.z);cxStripe.material.opacity=.6;
     if(CXF.cd>0){CXF.st='aim';CXF.t=-.8;cxStripe.visible=false;return}
     const A=cxA();if(CXF.trav>=CXF.max||Math.hypot(CXF.p.x-A.x,CXF.p.z-A.z)>16){cxStripe.visible=false;burst(CXF.p.clone().add(new THREE.Vector3(0,1,0)),0xd8d8e0,40,6);NOYAU.camShake=.3;cxAie(CXM,true);
      fightStun('Raté ! Il glisse… et il se pince le derrière ! AÏE ! Vite, fonce sur lui avec le buggy !')}}}},
  {intro:'Phase 2 : tourne autour de Cratator avec le buggy, encore et encore, jusqu’à ce qu’il ait le tournis !',hint:'Tourne autour de Cratator jusqu’au tournis',nope:'Fais-le d’abord tourner en rond !',
   begin(){CXF.sum=0;CXF.lastA=null;CXF.half=0;CXF.st='walk';cxStripe.visible=false},again(){CXF.sum=0;CXF.lastA=null;CXF.half=0;CXF.st='walk'},
   upd(dt,t){const A=cxA();const dc=A.clone().sub(CXF.p);dc.y=0;if(dc.length()>.5){CXF.p.addScaledVector(dc.normalize(),dt*3);CXF.st='walk'}else CXF.st='spin';CXF.p.y=H(CXF.p.x,CXF.p.z);
    if(!me.car){CXF.lastA=null;return}
    const P=car.p,d=Math.hypot(P.x-CXF.p.x,P.z-CXF.p.z);if(d>17||d<3){CXF.lastA=null;return}
    const a=Math.atan2(P.x-CXF.p.x,P.z-CXF.p.z);if(CXF.lastA!==null)CXF.sum+=angDiff(CXF.lastA,a);CXF.lastA=a;
    const need=AGE()<=6?1.5:2;const h=Math.floor(Math.abs(CXF.sum)/Math.PI);
    if(h>CXF.half){CXF.half=h;NOYAU.SFX.ring();floatText(h%2?'Et un demi-tour !':`${h/2} tour${h>2?'s':''} !`,CXF.p.clone().add(new THREE.Vector3(0,5.2,0)),'#ffe14d')}
    if(Math.abs(CXF.sum)>=need*Math.PI*2){cxAie(CXM,false,'Ça tourne… AÏE !');fightStun('Il a le tournis… et il se pince le derrière en tournant ! Vite, fonce sur lui avec le buggy !')}}},
  {intro:'Phase 3 : Cratator lève ses pinces en bouclier ! Prends un tremplin vert et saute par-dessus ses pinces, au ralenti !',hint:'Saute par-dessus Cratator avec un tremplin vert',nope:'Ses pinces font bouclier : prends un tremplin !',
   begin(){cxStripe.visible=false;CXF.st='walk'},again(){CXF.st='walk'},
   upd(dt,t){const A=cxA();const dc=A.clone().sub(CXF.p);dc.y=0;if(dc.length()>.5)CXF.p.addScaledVector(dc.normalize(),dt*3);CXF.p.y=H(CXF.p.x,CXF.p.z);
    if(me.car&&car.air&&Math.hypot(car.p.x-CXF.p.x,car.p.z-CXF.p.z)<6){car.vy=Math.max(car.vy,4);MSFX.wboing();NOYAU.SFX.boing();NOYAU.camShake=.4;
     floatText('BOING !',CXF.p.clone().add(new THREE.Vector3(0,5,0)),'#ffe14d');cxAie(CXM,true);
     fightStun('BOING ! Le buggy rebondit sur sa carapace… Surpris, il se pince le derrière ! Fais demi-tour et fonce sur lui !')}}}
 ],
 win(done){
  cxClearFight();CXM.sq=1.6;cxAie(CXM,true,'AÏE AÏE AÏE !');MSFX.crabha();NOYAU.camShake=.6;const hp=CXF.p.clone().add(new THREE.Vector3(0,4,0));burst(hp,0xff9a5c,80,8);
  setTimeout(()=>{bigText('Gagné !');burst(hp,0xffd23d,60,7)},700);
  CX.s.friend=true;CX.s.date=today();NOYAU.SAVE.stars+=25;save();updHUD();
  say('Cratator (tout étourdi) : « Clac… pardon, Chevalier ! Je voulais juste jouer au buggy avec toi. Sur la Lune, je saute si haut que je me perds tout le temps… »',true);
  setTimeout(()=>fadeTo(()=>{if(me.car)mount(false);const A=cxA();me.p.copy(A.clone().add(new THREE.Vector3(0,0,-6)));me.p.y=H(me.p.x,me.p.z);me.v.set(0,0,0);me.yaw=0;hero.g.position.copy(me.p);hero.g.rotation.y=me.yaw;
   car.p.copy(A.clone().add(new THREE.Vector3(4.5,0,-7)));car.p.y=H(car.p.x,car.p.z)+.6;car.yaw=0;car.air=false;car.col.x=car.p.x;car.col.z=car.p.z;sp.g.position.copy(car.p);sp.g.rotation.set(0,car.yaw,0);sp.body.rotation.set(0,0,0)},()=>cxRewardFilm(done)),7500);
 }
};
// la question de la phase (au niveau normal de l’enfant) : épeler, une durée, calculer
CX.fightAsk=onOk=>{const ph=fight.ph;cxAsk(ph===1?{kind:'m',M:cxQ('D',2),title:'⚡ Recharge ton buggy : réponds juste !'}:{kind:ph===0?'sp':'m',title:'⚡ Recharge ton buggy : réponds juste !'},onOk)};

/* ---------- La récompense : le buggy lunaire pour rouler partout ---------- */
function cxRewardFilm(done){
 const v=(x,y,z)=>new THREE.Vector3(x,y,z);const C=CXM;const A=cxA();
 const CP=A.clone().add(v(-4,0,-4));CP.y=H(CP.x,CP.z);C.g.visible=true;C.g.position.copy(CP);C.g.rotation.y=Math.atan2(me.p.x-CP.x,me.p.z-CP.z);C.jy=0;C.jv=0;
 const bpos=()=>me.p.clone().add(v(-1,2.4,0));
 playFilm([
  {d:5.2,on(){MSFX.crabha();say('Bip : « Cratator voulait juste jouer ! Sur la Lune, on pèse six fois moins que sur la Terre. Alors il saute très haut… et retombe tout doucement ! »')},
   upd(k,dt){const t=performance.now()/1000;C.anim(dt,t,{happy:1,wave:1,clac:k>.5});bip.position.copy(bpos()).add(v(0,Math.abs(Math.sin(t*8))*.2,0))},
   cam:k=>{const m=CP.clone().lerp(me.p,.5);return[m.clone().add(v(7,3.5,-6)),m.add(v(0,1.6,0))]},snap:true},
  {d:5.2,on(){NOYAU.SFX.power();burst(car.p.clone().add(v(0,2,0)),0xffd23d,60,6);say('Cratator te donne le buggy lunaire ! Il est à toi : roule partout sur la Lune, et prends les tremplins pour voler au ralenti !')},
   upd(k,dt){const t=performance.now()/1000;C.anim(dt,t,{happy:1});CXW.bw.forEach(w=>{w.g.visible=true;w.spin.rotation.x+=dt*4});bip.position.copy(bpos());sp.body.rotation.z=Math.sin(t*6)*.05},
   cam:k=>{const a=k*1.2+.5;return[car.p.clone().add(v(Math.sin(a)*6.5,2.6,Math.cos(a)*6.5)),car.p.clone().add(v(0,.9,0))]},snap:true},
  {d:4.2,on(){NOYAU.SFX.win();bigText('Cratator est ton ami !');setTimeout(()=>{cxAie(C,true,'Clac ! AÏE ! Hi hi !')},900);setTimeout(MSFX.haha,1700)},
   upd(k,dt){const t=performance.now()/1000;C.anim(dt,t,{happy:1,wave:1});bip.position.copy(bpos());sp.body.rotation.z=0},
   cam:k=>[CP.clone().add(v(10,6+k*2,-8)),CP.clone().add(v(0,2.5+C.jy,0))],snap:true}
 ],()=>{bip.rotation.z=0;cxPlace();cxBuggyWheels();
  showFriendCard(CX,()=>showTeaser(CX.next,()=>{done();
   say(WS.boss?'Cratator est ton ami : il saute dans son cratère, à l’est. Monte dans le buggy et roule partout sur la Lune !':'Cratator est ton ami ! Il reste à trouver les trois cristaux de lune pour éteindre le bouclier du Capitaine Grisaille. Le buggy peut t’aider !')}))});
}

/* ---------- Mise à jour ---------- */
let cxIdle=0,cxSnoreT=0;
CX.upd=(dt,t)=>{
 if(!IS_MOON)return;const C=CXM;
 // le buggy garé : visible dès l’annonce ; les roues tournent quand on roule
 if(!me.car){car.col.off=!sp.g.visible;if(!film.on){sp.g.position.copy(car.p);sp.g.rotation.y=car.yaw}}
 else CXW.bw.forEach(w=>w.spin.rotation.x+=car.spd*dt/.7);
 cxRampsUpd(dt,t);
 if(film.on)return;
 cxWheelsUpd(dt,t);cxPinsUpd(dt,t);cxRaceUpd(dt,t);cxShellsUpd(dt,t);
 if(fight.on)return;
 const L=CXW.lair;if(!CX.s.friend)L.setSlots(monCrys(CX));L.glow.material.opacity=.18+Math.sin(t*3)*.08;
 if(CX.s.film&&!CX.s.friend){const se=monSession(CX);C.g.visible=true;
  if(se===1.5){C.anim(dt,t,{sleep:1});cxSnoreT+=dt;if(cxSnoreT>4&&cxNear(CXW.LR,40)){cxSnoreT=0;MSFX.snore();floatText('Z z z…',C.g.position.clone().add(new THREE.Vector3(0,4.5,0)),'#ffb35c')}}
  else{C.anim(dt,t,{clac:1,angry:1});if(Math.random()<dt*.12&&cxNear(CXW.LR,40)){MSFX.clac();if(Math.random()<.4)cxAie(C,false);else floatText(pick(['Clac clac !','Mes roues !','Grrr… clac !']),C.g.position.clone().add(new THREE.Vector3(0,4.5,0)),'#ffb35c')}}}
 else if(CX.s.friend){C.anim(dt,t,{happy:1,wave:cxNear(CXW.LR,25)});cxIdle+=dt;if(cxIdle>14&&NOYAU.state==='play'&&cxNear(CXW.LR,40)){cxIdle=0;cxAie(C,true,pick(['Coucou ! AÏE !','Clac ! Hi hi !']))}}
 // session 2 : une fois les carapaces retournées, la joute commence dans le cratère (en buggy)
 if(CX.s.film&&!CX.s.friend&&NOYAU.state==='play'&&!NOYAU.cut&&monSession(CX)===2&&!cxShellNext()){
  const P=cxMeP();const d=Math.hypot(P.x-CXW.CA[0],P.z-CXW.CA[1]);
  if(me.car&&d<15)fightStart(CX);
  else if(!me.car&&d<15&&!CXF.said){CXF.said=true;say('C’est une joute en buggy ! Va chercher le buggy et descends dans le cratère avec lui.')}}
};

/* ---------- Boss du jour : Cratator rejoint le Professeur Tourbillon sur la Lune (à tour de rôle) ---------- */
CX.daily={n:'Cratator',e:'🦀',ball:0xff9a5c,
 hello:'Cratator : « Clac clac ! Aujourd’hui, c’est moi le boss du jour ! » Attends qu’il ait le tournis, puis frappe !',
 stun:['Cratator a le tournis ! Vite, frappe !','AÏE ! Il s’est pincé le derrière ! Maintenant !','Ses yeux tournent ! Vas-y !'],win:'Cratator fait un saut géant au ralenti : « Clac ! Bien joué, Chevalier ! »',
 hitT:'Frappe Cratator, il a le tournis !',waitT:'Cratator : attends qu’il ait le tournis',goT:'Va jouer avec Cratator, le boss du jour',stepT:'Bats Cratator, le boss du jour : frappe-le quand il a le tournis',
 G:null,make(){if(!this.G){const C=makeCrab();C.g.scale.setScalar(1.15);C.band.visible=true;this.G=C}return this.G},
 upd(dt,t,phase){const C=this.G;if(!C)return;C.anim(dt,t,{dizzy:phase==='dizzy',walk:phase==='spin'||phase==='flee',clac:phase!=='dizzy',happy:phase==='dizzy'});
  if(phase==='spin')C.g.rotation.y+=dt*9;else C.g.rotation.y=Math.atan2(me.p.x-tm.p.x,me.p.z-tm.p.z);
  if(phase==='dizzy'&&Math.random()<dt*.5)cxAie(C,false)}};
jeuTest({CXT,CXW,CXM,CXF,cxCatchWheel,cxPincouHit,cxConsole,cxRaceStart,cxRaceFinish,cxShell,cxLaunch,cxQ,cxPark,get cxTrial(){return cxTrial()}});

/* ---------------- src/m10_phasou.js ---------------- */
/* ---------- La matière « phase » : une boule éclairée d’un côté, comme la vraie Lune ---------- */
function phMat(cl,cd){
 return new THREE.ShaderMaterial({uniforms:{L:{value:new THREE.Vector3(0,0,1)},cl:{value:new THREE.Color(cl)},cd:{value:new THREE.Color(cd)},glow:{value:0}},
  vertexShader:'varying vec3 vN;varying vec3 vVN;varying vec3 vV;void main(){vN=normal;vec4 mv=modelViewMatrix*vec4(position,1.);vV=normalize(-mv.xyz);vVN=normalize(normalMatrix*normal);gl_Position=projectionMatrix*mv;}',
  fragmentShader:`uniform vec3 L;uniform vec3 cl;uniform vec3 cd;uniform float glow;varying vec3 vN;varying vec3 vVN;varying vec3 vV;
void main(){vec3 n=normalize(vN);float k=smoothstep(-.08,.08,dot(n,L));
 float s=sin(n.x*9.)*sin(n.y*8.+1.3)*sin(n.z*7.+.4);float cr=smoothstep(.28,.42,s);
 vec3 lit=mix(cl,cl*.74,cr*.8)*(1.+glow*.45);vec3 dk=cd*(1.-cr*.35);
 float rim=pow(1.-max(dot(normalize(vVN),normalize(vV)),0.),2.4);
 gl_FragColor=vec4(mix(dk,lit,k)+rim*mix(vec3(.22,.24,.6),vec3(.5,.42,.15),k),1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`});
}
// f : 0 nouvelle lune · 0,25 premier quartier (à droite) · 0,5 pleine lune · 0,75 dernier quartier (à gauche)
const phSet=(mat,f)=>{const a=f*Math.PI*2;mat.uniforms.L.value.set(Math.sin(a),0,-Math.cos(a))};
const phLit=f=>(1-Math.cos(f*Math.PI*2))/2;

/* ---------- Le modèle de Phasou ---------- */
function makePhasou(){
 const g=new THREE.Group();const B=new THREE.Group();B.position.y=1.15;g.add(B);
 const mat=phMat(0xfff1b8,0x34325e);
 const body=new THREE.Mesh(new THREE.SphereGeometry(1,32,22),mat);body.castShadow=true;B.add(body);
 const halo=new THREE.Mesh(new THREE.SphereGeometry(1.4,20,14),glowM(0xfff1b8,.2));B.add(halo);
 const white=lam(0xffffff),dark=lam(0x26214d),pink=lam(0xffa3c4),foot=lam(0xe9dca6);
 const eyes=[-1,1].map(s=>{const e=new THREE.Group();e.position.set(.34*s,.22,.84);B.add(e);
  const w=mesh(new THREE.SphereGeometry(.24,14,10),white,0,0,0,e);w.scale.z=.6;const p=mesh(new THREE.SphereGeometry(.13,10,8),dark,0,-.02,.12,e);
  mesh(new THREE.SphereGeometry(.045,6,6),glowM(0xffffff),.05,.04,.22,e);return{e,w,p}});
 const mouth=mesh(new THREE.TorusGeometry(.16,.04,6,14,Math.PI),dark,0,-.22,.95,B);mouth.rotation.z=Math.PI;
 for(const s of[-1,1]){const c=mesh(new THREE.SphereGeometry(.12,8,6),pink,.6*s,-.05,.78,B);c.scale.z=.4}
 const feet=[-1,1].map(s=>{const f=mesh(new THREE.SphereGeometry(.26,10,8),foot,.42*s,-.98,.12,B);f.scale.set(1,.6,1.4);return f});
 const arms=[-1,1].map(s=>{const a=new THREE.Group();a.position.set(.95*s,-.1,0);B.add(a);const h=mesh(new THREE.SphereGeometry(.17,8,6),foot,.12*s,0,0,a);return a});
 const tip=new THREE.Group();tip.position.y=1;B.add(tip);mesh(new THREE.CylinderGeometry(.03,.03,.35,6),dark,0,.17,0,tip);
 const star=new THREE.Mesh(starGeo,new THREE.MeshBasicMaterial({color:0xffe14d,side:THREE.DoubleSide}));star.scale.setScalar(.55);star.position.y=.42;tip.add(star);
 const stars=new THREE.Group();stars.position.y=2.9;g.add(stars);stars.visible=false;
 for(let i=0;i<4;i++){const s=new THREE.Mesh(starGeo,starMat);s.scale.setScalar(.35);const a=i*Math.PI/2;s.position.set(Math.sin(a)*1.1,0,Math.cos(a)*1.1);stars.add(s)}
 const P={g,B,body,mat,halo,eyes,mouth,feet,arms,tip,star,stars,f:.5,sq:0,jy:0,jv:0};
 P.setPhase=f=>{P.f=f;phSet(mat,f);const l=phLit(f);halo.material.opacity=.04+l*.26;mat.uniforms.glow.value=l>.95?1:0};
 P.anim=(dt,t,o={})=>{
  P.sq=Math.max(0,P.sq-dt*2.5);
  if(P.jy>0||P.jv>0){P.jv-=(o.g||4)*dt;P.jy+=P.jv*dt;if(P.jy<=0){P.jy=0;P.jv=0;P.sq=.9;P.landed&&P.landed()}}
  const air=P.jy>0;
  halo.visible=!o.stuck;
  if(o.stuck){// la tête dans le trou, les pieds en l’air qui gigotent
   B.position.y=-.3;B.rotation.set(Math.PI*.9,0,Math.sin(t*9)*.2);B.scale.set(.8,1.1,.8);
   feet.forEach((f,i)=>{f.position.y=-1.05+Math.sin(t*16+i*Math.PI)*.25;f.rotation.x=Math.sin(t*16+i*Math.PI)*.7;f.scale.set(1.3,.75,1.7)});
  }else{
   B.rotation.set(air?-.25:0,0,o.dizzy?Math.sin(t*5)*.25:o.roll?Math.sin(t*10)*.12:0);
   B.position.y=1.15+P.jy+(o.hop?Math.abs(Math.sin(t*o.hop))*.6:0);
   B.scale.set(1+P.sq*.25,1-P.sq*.3,1+P.sq*.25);
   feet.forEach((f,i)=>{f.scale.set(1,.6,1.4);f.position.y=-.98+(o.walk?Math.max(0,Math.sin(t*12+i*Math.PI))*.15:0);f.rotation.x=air?.5:0});
  }
  arms.forEach((a,i)=>{a.rotation.z=(i?-1:1)*(o.wave&&i?1.9+Math.sin(t*10)*.4:air||o.happy?.9+Math.sin(t*8+i)*.3:.2)});
  const sleep=o.sleep?.15:o.dizzy?.6:1;for(const e of eyes){e.w.scale.y=sleep;e.p.scale.y=sleep;e.p.position.x=o.dizzy?Math.sin(t*8+e.e.position.x*9)*.06:0}
  mouth.scale.setScalar(o.gulp?2.2:o.happy||air?1.3:1);mouth.rotation.z=o.happy||o.gulp||air?Math.PI:0;
  star.rotation.z+=dt*2;tip.rotation.z=Math.sin(t*4)*.2;
  stars.visible=!!o.dizzy;stars.rotation.y+=dt*3;stars.position.y=2.9+P.jy;
 };
 P.setPhase(.5);return P;
}
const PHT=PH.s.tr;
const phTrial=()=>!PH.s.film||PH.s.friend?0:!PH.s.crys[0]?1:!PH.s.crys[1]?2:!PH.s.crys[2]?3:0;

/* ---------- Les énigmes de calendrier, au niveau de l’enfant ---------- */
function phQ(i){
 const lv=clamp(cuLv(),0,5);const Q=(txt,say,ans,full,x)=>Object.assign({txt,say,ans,full,cid:'ext'},x||{});i=i%3;
 if(lv===0){const a=rint(1,4),b=rint(1,4);return Q(`${a} + ${b}`,pick([`Phasou a dormi ${a} nuits, puis encore ${b} nuits. Combien de nuits en tout ?`,`Bip a vu ${a} pleines lunes, puis ${b} croissants. Combien de lunes en tout ?`]),a+b,`${a} plus ${b}, ça fait ${a+b} !`,{dots:[a,b]})}
 if(lv===1){if(i===0){const b=rint(1,5);return Q(`7 − ${b}`,`Une semaine, c’est 7 jours. ${b} jour${b>1?'s sont':' est'} déjà passé${b>1?'s':''}. Combien de jours reste-t-il dans la semaine ?`,7-b,`7 moins ${b}, ça fait ${7-b} jours !`)}
  if(i===1){const d=rint(3,12),k=rint(2,6);return Q(`${d} + ${k}`,`Aujourd’hui, on est le ${d}. Dans ${k} jours, on sera le combien ?`,d+k,`${d} plus ${k}, ça fait ${d+k} : on sera le ${d+k} !`)}
  const a=rint(2,6),b=rint(2,6);return Q(`${a} + ${b}`,`La page du calendrier a ${a} étoiles en haut et ${b} étoiles en bas. Combien d’étoiles en tout ?`,a+b,`${a} plus ${b}, ça fait ${a+b} étoiles !`)}
 if(lv===2){if(i===0)return Q('7 + 7','Une semaine, c’est 7 jours. Combien de jours dans 2 semaines ?',14,'7 plus 7, ça fait 14 jours !');
  if(i===1){const d=rint(10,20),k=rint(5,9);return Q(`${d} + ${k}`,`Aujourd’hui, on est le ${d}. La pleine lune, c’est dans ${k} jours. Ce sera le combien ?`,d+k,`${d} plus ${k}, ça fait ${d+k} : ce sera le ${d+k} !`)}
  const b=rint(11,19);return Q(`30 − ${b}`,`Ce mois a 30 jours. Tu en as déjà barré ${b}. Combien de jours reste-t-il ?`,30-b,`30 moins ${b}, ça fait ${30-b} jours !`)}
 if(lv===3){if(i===0){const k=rint(3,5);return Q(`${k} × 7`,`Une semaine, c’est 7 jours. Combien de jours dans ${k} semaines ?`,k*7,`${k} fois 7, ça fait ${k*7} jours !`)}
  if(i===1)return Q('12 + 12','Une année, c’est 12 mois. Combien de mois dans 2 années ?',24,'12 plus 12, ça fait 24 mois !');
  const b=rint(12,24);return Q(`31 − ${b}`,`Le mois de décembre a 31 jours. On est le ${b}. Combien de jours avant la fin du mois ?`,31-b,`31 moins ${b}, ça fait ${31-b} jours !`)}
 if(lv===4){if(i===0){const k=rint(6,9);return Q(`${k} × 7`,`Combien de jours dans ${k} semaines ?`,k*7,`${k} fois 7, ça fait ${k*7} jours !`)}
  if(i===1){const k=rint(2,4);return Q(`${k} × 30`,`La Lune fait le tour de ses phases en environ 30 jours. Combien de jours pour ${k} tours ?`,k*30,`${k} fois 30, ça fait ${k*30} jours !`)}
  const k=rint(2,5);return Q(`${k} × 24`,`Une journée, c’est 24 heures. Combien d’heures dans ${k} jours ?`,k*24,`${k} fois 24, ça fait ${k*24} heures !`)}
 if(i===0){const k=rint(3,6)*7;return Q(`${k} ÷ 7`,`${k} jours, ça fait combien de semaines ?`,k/7,`${k} divisé par 7, ça fait ${k/7} semaines !`)}
 if(i===1)return Q('12 × 30','Il y a environ une pleine lune par mois. En comptant 30 jours par mois, combien de jours dans 12 mois ?',360,'12 fois 30, ça fait 360 jours : presque une année de 365 jours !');
 const b=rint(40,90);return Q(`365 − ${b}`,`Une année, c’est 365 jours. ${b} jours sont passés. Combien de jours reste-t-il ?`,365-b,`365 moins ${b}, ça fait ${365-b} jours !`);
}
function phAsk(o,done){if(o.M&&!o.intro)o.intro=o.M.say;askQ(Object.assign({easy:false},o,{done:first=>{NOYAU.SAVE.stars+=first?3:1;updHUD();done&&done(first)}}))}

/* ---------- Le décor (uniquement sur la Lune) ---------- */
const PHW={LC:[-130,-20],LR:[-157,-21],F0:[-10,-24],STN:[[-40,-110],[-92,-102],[-140,-78]],CIR:[-108,52],
 PG:[[-120,-10],[-139,-30],[-124,-34]],stones:[],circ:[],pages:[],mirrors:[],holes:[]};
const PHC={round:0,next:0,said:-1,asking:false,hintT:0};
const PHF={p:new THREE.Vector3(),yaw:0,st:'walk',t:0,ang:0,hole:-1,lastHole:-1,air:0,introT:0,said:false,fill:0,lit:[0,0,0]};
const PHN=['la nouvelle lune','le croissant','la demi-lune','la lune presque pleine','la pleine lune'];
let PHM=null;
if(IS_MOON){
 const[lx,lz]=PHW.LC;
 {const inZ=(x,z)=>Math.hypot(x-lx,z-lz)<27||Math.hypot(x-PHW.LR[0],z-PHW.LR[1])<10||Math.hypot(x-PHW.CIR[0],z-PHW.CIR[1])<12||Math.hypot(x-PHW.F0[0],z-PHW.F0[1])<9||PHW.STN.some(([a,b])=>Math.hypot(x-a,z-b)<6);
  for(const c of COL)if(inZ(c.x,c.z)&&!c.id)c.off=true;
  for(const im of scene.children.filter(o=>o.isInstancedMesh&&o.count===340)){const m=new THREE.Matrix4(),p=new THREE.Vector3(),q=new THREE.Quaternion(),sc=new THREE.Vector3();let ch=false;
   for(let i=0;i<im.count;i++){im.getMatrixAt(i,m);m.decompose(p,q,sc);if(sc.x>0&&inZ(p.x,p.z)){sc.set(0,0,0);m.compose(p,q,sc);im.setMatrixAt(i,m);ch=true}}if(ch)im.instanceMatrix.needsUpdate=true}}
 PHM=makePhasou();PHM.g.scale.setScalar(1.6);scene.add(PHM.g);PHM.g.visible=false;
 const face=Math.atan2(lx-PHW.LR[0],lz-PHW.LR[1]);PHW.lair=makeLair(PHW.LR[0],PHW.LR[1],face,0xcfc8ff);PH.lair=PHW.lair;
 {const ring=new THREE.Mesh(new THREE.TorusGeometry(15,.22,6,56),glowM(0xfff1b8,.22));ring.rotation.x=Math.PI/2;ring.position.set(lx,H(lx+15,lz)+.4,lz);scene.add(ring);ring.visible=false;PHW.ring=ring}
 const pedestal=(x,z,par)=>{const g=new THREE.Group();g.position.set(x,H(x,z),z);(par||scene).add(g);
  mesh(new THREE.CylinderGeometry(.9,1.15,1.3,10),lam(0x9a98b4,{flatShading:true}),0,.65,0,g);mesh(new THREE.CylinderGeometry(1,1,.18,12),lam(0x5d5a86),0,1.35,0,g);
  const ring=new THREE.Mesh(new THREE.RingGeometry(1.4,1.9,28),glowM(0xfff1b8,.0));ring.rotation.x=-Math.PI/2;ring.position.y=.08;g.add(ring);return{g,ring}};
 // épreuve 1 : les pierres de phase (le cristal n’apparaît qu’à la pleine lune)
 PHW.stones=PHW.STN.map(([x,z],i)=>{const{g,ring}=pedestal(x,z);const mat=phMat(0xfff1b8,0x2c2a50);
  const ball=new THREE.Mesh(new THREE.SphereGeometry(1,24,16),mat);ball.position.y=2.6;g.add(ball);
  const shard=new THREE.Mesh(new THREE.OctahedronGeometry(.5),glowM(0x9ff3ff));shard.scale.y=1.5;shard.position.y=4.3;g.add(shard);shard.visible=false;
  const beam=new THREE.Mesh(new THREE.CylinderGeometry(.9,.9,30,16,1,true),glowM(0xfff1b8,.18));beam.position.y=15;g.add(beam);beam.visible=false;
  const halo=new THREE.Mesh(new THREE.SphereGeometry(1.45,16,10),glowM(0xfff1b8,.0));halo.position.y=2.6;g.add(halo);
  return{g,ring,mat,ball,shard,beam,halo,i,x,z,f:0,full:false,asking:false,col:addCol(x,z,1.1)}});
 // épreuve 2 : le cercle des phases (cinq lunes sur des socles, un grand cadran au milieu)
 {const[cx,cz]=PHW.CIR;const mid=new THREE.Group();mid.position.set(cx,H(cx,cz),cz);scene.add(mid);
  mesh(new THREE.CylinderGeometry(1.4,1.8,2.4,12),lam(0x6f6c99,{flatShading:true}),0,1.2,0,mid);
  const dial=new THREE.Mesh(new THREE.TorusGeometry(1.3,.12,8,28),glowM(0xfff1b8,.7));dial.rotation.x=Math.PI/2;dial.position.y=2.5;mid.add(dial);
  PHW.mid={g:mid,dial,col:addCol(cx,cz,1.7)};
  for(let i=0;i<5;i++){const a=i/5*Math.PI*2;const x=cx+Math.sin(a)*7,z=cz+Math.cos(a)*7;const{g,ring}=pedestal(x,z);const mat=phMat(0xfff1b8,0x2c2a50);
   const ball=new THREE.Mesh(new THREE.SphereGeometry(.85,24,16),mat);ball.position.y=2.5;g.add(ball);
   PHW.circ.push({g,ring,mat,ball,i,x,z,ph:0,lit:false,wob:0,col:addCol(x,z,1.1)})}}
 // épreuve 3 : les pages du calendrier qui flottent dans le cratère
 const pageTex=k=>{const c=document.createElement('canvas');c.width=192;c.height=224;const x=c.getContext('2d');x.fillStyle='#fffaf0';x.fillRect(0,0,192,224);
  x.fillStyle='#ff6f61';x.fillRect(0,0,192,56);x.fillStyle='#fff';x.font='700 34px Fredoka,sans-serif';x.textAlign='center';x.fillText(['LUNDI','MERCREDI','SAMEDI'][k],96,40);
  x.fillStyle='#3b2f7a';x.font='700 110px Fredoka,sans-serif';x.fillText(['7','15','29'][k],96,170);x.font='40px sans-serif';x.fillText(['🌓','🌕','🌑'][k],96,214);return new THREE.CanvasTexture(c)};
 PHW.pages=PHW.PG.map(([x,z],i)=>{const g=new THREE.Group();scene.add(g);g.visible=false;
  const pl=new THREE.Mesh(new THREE.PlaneGeometry(1.5,1.75),new THREE.MeshBasicMaterial({map:pageTex(i),side:THREE.DoubleSide}));g.add(pl);
  const halo=new THREE.Mesh(new THREE.RingGeometry(1,1.4,24),glowM(0xffc23d,.45));halo.rotation.x=-Math.PI/2;scene.add(halo);halo.visible=false;
  return{g,pl,halo,i,hx:x,hz:z,x,z,h:3.4,vx:0,vz:0,t:i*2,asking:false,fly:0}});
 // session 2 : trois miroirs autour du cratère, trois trous en face
 for(let i=0;i<3;i++){const a=i*Math.PI*2/3+.35;const d=new THREE.Vector3(-Math.sin(a),0,-Math.cos(a));// du miroir vers le centre
  const x=lx+Math.sin(a)*11,z=lz+Math.cos(a)*11;const g=new THREE.Group();g.position.set(x,H(x,z),z);g.rotation.y=Math.atan2(d.x,d.z);scene.add(g);g.visible=false;
  mesh(new THREE.CylinderGeometry(.18,.25,1.6,8),lam(0x8f86b3),0,.8,0,g);const fr=mesh(new THREE.TorusGeometry(1.15,.16,8,28),lam(0xe8b64a,{emissive:0x3a2a08}),0,2.4,0,g);
  const glass=new THREE.Mesh(new THREE.CircleGeometry(1.08,28),new THREE.MeshBasicMaterial({color:0x7a6a5a,side:THREE.DoubleSide}));glass.position.set(0,2.4,.02);g.add(glass);
  const dust=new THREE.Mesh(new THREE.CircleGeometry(1.1,20),new THREE.MeshLambertMaterial({color:0x8c847a,transparent:true,opacity:.9,side:THREE.DoubleSide}));dust.position.set(0,2.4,.06);g.add(dust);
  const beam=new THREE.Group();beam.position.set(0,2.4,0);g.add(beam);beam.visible=false;
  const bm=new THREE.Mesh(new THREE.CylinderGeometry(.5,.5,1,12,1,true),glowM(0xffe88a,.55));bm.rotation.x=Math.PI/2;bm.position.z=.5;const bh=new THREE.Group();bh.add(bm);beam.add(bh);
  // le chemin de lumière, posé sur le sol du cratère (il montre où éclaire chaque miroir)
  const lg=new THREE.PlaneGeometry(2.4,23,1,23);lg.rotateX(-Math.PI/2);const lp=lg.attributes.position;
  for(let k=0;k<lp.count;k++){const sx=lp.getX(k),al=lp.getZ(k)+12.5;const wx=x+d.x*al+d.z*sx,wz=z+d.z*al-d.x*sx;lp.setXYZ(k,wx,H(wx,wz)+.14,wz)}lg.computeBoundingSphere();
  const lane=new THREE.Mesh(lg,glowM(0xffd84d,.14));scene.add(lane);lane.visible=false;
  const hx=lx-Math.sin(a)*6,hz=lz-Math.cos(a)*6;const hole=new THREE.Group();hole.position.set(hx,H(hx,hz)+.05,hz);scene.add(hole);hole.visible=false;
  const hm=new THREE.Mesh(new THREE.CircleGeometry(1.2,20),new THREE.MeshBasicMaterial({color:0x0c0b18}));hm.rotation.x=-Math.PI/2;hole.add(hm);
  const lip=new THREE.Mesh(new THREE.TorusGeometry(1.25,.2,6,20),lam(0x6e6d78));lip.rotation.x=Math.PI/2;hole.add(lip);
  PHW.mirrors.push({g,fr,glass,dust,beam,bh,lane,i,x,z,d,lit:0,asking:false});PHW.holes.push({g:hole,x:hx,z:hz,i})}
}
const phLC=()=>new THREE.Vector3(PHW.LC[0],H(PHW.LC[0],PHW.LC[1]),PHW.LC[1]);
const phNear=(p,r)=>Math.hypot(me.p.x-p[0],me.p.z-p[1])<r;

/* ---------- Épreuve 1 : les pierres de phase ---------- */
const phStoneNext=()=>{let best=null,bd=1e9;for(const s of PHW.stones){if(PHT.stone[s.i])continue;const d=Math.hypot(s.x-me.p.x,s.z-me.p.z);if(d<bd){bd=d;best=s}}return best};
const phCycle=()=>AGE()<=6?9:8;
function phStoneF(s,t){// la Lune grandit (40 %), reste pleine (30 %), puis décroît (30 %)
 const u=((t+s.i*2.7)/phCycle())%1;return u<.4?u/.4*.5:u<.7?.5:.5+(u-.7)/.3*.5}
function phStoneHit(s){
 if(!s||s.asking||PHT.stone[s.i])return;
 if(!s.full){NOYAU.SFX.boing();s.ball.scale.setScalar(.85);floatText(pick(['Pas encore !','Attends la pleine lune !']),s.g.position.clone().add(new THREE.Vector3(0,4.4,0)),'#ffe14d');
  if(!s.saidNo){s.saidNo=true;say('Pas encore ! Le cristal n’apparaît qu’à la pleine lune, quand la boule est toute ronde et toute brillante. Attends… puis frappe !')}return}
 s.asking=true;const n=PHT.stone.filter(Boolean).length;MSFX.shimmer();NOYAU.SFX.ok();burst(s.shard.getWorldPosition(new THREE.Vector3()),0x9ff3ff,40,6);floatText('Pleine lune !',s.g.position.clone().add(new THREE.Vector3(0,5.4,0)),'#fff1b8');
 say(n===0?'Pleine lune ! Tu as attrapé l’éclat de cristal ! Pour le garder, réponds à la question.':'Bien vu, pile à la pleine lune ! Une question pour garder l’éclat.');
 setTimeout(()=>phAsk({kind:'m',title:`🌗 Pierre de phase ${n+1}/3`},()=>{s.asking=false;PHT.stone[s.i]=true;save();NOYAU.SFX.crystal();burst(s.g.position.clone().add(new THREE.Vector3(0,3,0)),0xfff1b8,40,6);
  const k=PHT.stone.filter(Boolean).length;
  if(k>=3)monGiveCrystal(PH,0,s.g.position.clone().add(new THREE.Vector3(0,4,0)),'Les trois éclats font un cristal ! Épreuve 2 : le cercle des phases. Suis le rayon jusqu’au cercle de pierres, au nord-ouest.');
  else say(`L’éclat est à toi ! Encore ${3-k} pierre${3-k>1?'s':''} de phase. Suis le rayon !`);setObjective()}),1300);
}
function phStonesUpd(dt,t){
 const on=phTrial()===1;
 for(const s of PHW.stones){const done=PHT.stone[s.i];s.g.visible=PH.s.film||PH.s.friend;s.col.off=!s.g.visible;if(!s.g.visible)continue;
  let f=done||!on?.5:phStoneF(s,t);if(s.asking)f=.5;s.f=f;phSet(s.mat,f);const full=on&&!done&&Math.abs(f-.5)<.001;
  if(full&&!s.full&&phNear([s.x,s.z],35)&&NOYAU.state==='play'){MSFX.chime(4);floatText('Maintenant !',s.g.position.clone().add(new THREE.Vector3(0,5,0)),'#fff1b8')}
  s.full=full;s.shard.visible=(full||s.asking)&&!done;s.shard.rotation.y+=dt*3;s.beam.visible=full||s.asking;s.beam.material.opacity=.12+Math.sin(t*6)*.05;
  s.halo.material.opacity=phLit(f)*(done?.15:.3);s.ring.material.opacity=done?.5:full?.6+Math.sin(t*8)*.2:0;
  s.ball.scale.setScalar(Math.min(1,s.ball.scale.x+dt*1.5));s.ball.lookAt(camera.position.x,s.ball.getWorldPosition(new THREE.Vector3()).y,camera.position.z)}
}

/* ---------- Épreuve 2 : le cercle des phases ---------- */
const phCircN=()=>AGE()<=7?4:5;
function phCircSetup(){// chaque manche : des lunes mélangées sur les socles
 const N=phCircN();const fs=N===5?[0,.12,.25,.37,.5]:[0,.12,.25,.5];const names=N===5?PHN:[PHN[0],PHN[1],PHN[2],PHN[4]];
 const wane=PHC.round===1;const order=fs.map((f,k)=>({f:wane?(f===0?.985:1-f):Math.max(.015,f),k,name:names[k]}));if(wane)order.reverse();// manche 2 : de la pleine lune à la nouvelle lune
 const slots=[0,1,2,3,4];for(let i=slots.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[slots[i],slots[j]]=[slots[j],slots[i]]}
 PHW.circ.forEach(c=>{c.use=false;c.lit=false;c.ord=-1});
 order.forEach((o,n)=>{const c=PHW.circ[slots[n]];c.use=true;c.ord=n;c.ph=o.f;c.name=o.name});PHC.next=0;
}
function phCircHit(c){
 if(phTrial()!==2||PHC.asking||!c.use||c.lit)return;
 if(c.ord===PHC.next){c.lit=true;PHC.next++;MSFX.chime(PHC.next);NOYAU.SFX.ring();burst(c.g.position.clone().add(new THREE.Vector3(0,2.6,0)),0xfff1b8,30,5);floatText(c.name,c.g.position.clone().add(new THREE.Vector3(0,4.2,0)),'#fff1b8');
  const N=PHW.circ.filter(x=>x.use).length;
  if(PHC.next<N){if(PHC.next===1)say(PHC.round===0?`Oui ! ${c.name}, toute sombre. Maintenant, la lune un peu plus éclairée !`:`Oui ! ${c.name}. Maintenant, un peu moins éclairée !`)}
  else{PHC.asking=true;NOYAU.SFX.win();burst(PHW.mid.g.position.clone().add(new THREE.Vector3(0,3,0)),0xffd23d,60,7);bigText(PHC.round===0?'La Lune grandit !':'La Lune décroît !');
   say(PHC.round===0?'Bravo ! La Lune grandit : nouvelle lune, croissant, demi-lune… jusqu’à la pleine lune ! Écris le mot de Bip.':'Bravo ! Après la pleine lune, la Lune décroît : on voit de moins en moins sa partie éclairée, et maintenant c’est le côté gauche ! Dernière question.');
   setTimeout(()=>phAsk(PHC.round===0?{kind:'sp',title:'🌙 Le cercle des phases : écris le mot'}:{kind:'m',M:phQ(0),title:'🌙 Le cercle des phases : une énigme de calendrier'},()=>{PHC.asking=false;PHC.round++;PHT.circ=PHC.round;save();
    if(PHC.round>=2){PHC.round=0;monGiveCrystal(PH,1,PHW.mid.g.position.clone().add(new THREE.Vector3(0,3.5,0)),'Épreuve 3 : les pages du calendrier de Phasou flottent dans son grand cratère, à l’ouest. Saute pour les attraper !')}
    else{phCircSetup();NOYAU.SFX.spin();say('Manche 2 : les lunes ont bougé ! Cette fois, la Lune décroît : commence par la pleine lune, puis de moins en moins éclairée, jusqu’à la nouvelle lune.')}
    setObjective()}),1900)}}
 else{c.wob=1;NOYAU.SFX.boing();floatText('Pas celle-là !',c.g.position.clone().add(new THREE.Vector3(0,4,0)),'#ffe14d');
  if(performance.now()-PHC.hintT>5000){PHC.hintT=performance.now();say(PHC.round===0?'Pas celle-là ! Cherche la lune juste un peu plus éclairée que la dernière.':'Pas celle-là ! Cherche la lune juste un peu moins éclairée que la dernière.')}}
}
function phCircUpd(dt,t){
 const on=phTrial()===2;PHW.mid.dial.rotation.z+=dt*(on?1.2:.3);
 for(const c of PHW.circ){const vis=on&&c.use;c.ball.visible=vis||!on;if(!on){phSet(c.mat,.5);c.ring.material.opacity=0;continue}
  phSet(c.mat,c.ph);c.wob=Math.max(0,c.wob-dt*2);c.ball.position.y=2.5+(c.lit?Math.sin(t*3+c.i)*.15:0);c.ball.rotation.z=0;
  c.ball.lookAt(camera.position.x,c.g.position.y+2.5,camera.position.z);c.ball.rotateZ(Math.sin(c.wob*20)*c.wob*.4);
  c.ring.material.opacity=c.lit?.55+Math.sin(t*5)*.1:0}
 if(on&&NOYAU.state==='play'&&!PHC.asking&&phNear(PHW.CIR,14)&&PHC.said!==PHC.round){PHC.said=PHC.round;
  say(PHC.round===0?`Le cercle des phases ! Frappe les lunes dans l’ordre : d’abord la nouvelle lune, toute sombre, puis le croissant, puis la demi-lune…${phCircN()===5?' puis la lune presque pleine,':''} jusqu’à la pleine lune !`:'Manche 2 : la Lune décroît. Commence par la pleine lune, puis de moins en moins éclairée.')}
}

/* ---------- Épreuve 3 : les pages du calendrier ---------- */
const phPageNext=()=>{let best=null,bd=1e9;for(const p of PHW.pages){if(PHT.page[p.i])continue;const d=Math.hypot(p.x-me.p.x,p.z-me.p.z);if(d<bd){bd=d;best=p}}return best};
function phPageCatch(p){
 if(!p||p.asking||PHT.page[p.i])return;p.asking=true;const n=PHT.page.filter(Boolean).length;
 NOYAU.SFX.ok();MSFX.hihiph();burst(p.g.position.clone(),0xffc23d,30,5);floatText('Attrapée !',p.g.position.clone().add(new THREE.Vector3(0,1.4,0)),'#ffc23d');
 say(n===0?'Tu as attrapé une page du calendrier ! Phasou y a écrit une énigme. Réponds !':'Encore une page ! Son énigme :');
 setTimeout(()=>phAsk({kind:'m',M:phQ(n),title:`📅 Page ${n+1}/3 : l’énigme du calendrier`},()=>{p.asking=false;PHT.page[p.i]=true;p.fly=1;save();
  const k=PHT.page.filter(Boolean).length;
  if(k>=3)monGiveCrystal(PH,2,p.g.position.clone(),'');else say(`Page rangée ! Encore ${3-k} page${3-k>1?'s':''}. Elles flottent au ralenti : saute pour les attraper !`);setObjective()}),1300);
}
function phPagesUpd(dt,t){
 const on=phTrial()===3;const low=AGE()<=6;
 for(const p of PHW.pages){
  if(p.fly>0){p.fly-=dt*.8;p.g.position.y+=dt*6;p.g.rotation.y+=dt*10;p.g.scale.setScalar(Math.max(.01,p.fly));p.halo.visible=false;if(p.fly<=0){p.g.visible=false;p.fly=0;p.g.scale.setScalar(1)}continue}
  const show=on&&!PHT.page[p.i];p.g.visible=show||p.asking;p.halo.visible=show&&!p.asking;if(!show||p.asking||NOYAU.state!=='play'){continue}
  p.t+=dt;const dx=p.x-me.p.x,dz=p.z-me.p.z,d=Math.hypot(dx,dz);
  // elle flotte au ralenti ; si on approche, elle s’éloigne doucement (mais reste près de sa place)
  let ax=Math.sin(p.t*.5+p.i)*.6,az=Math.cos(p.t*.4+p.i*2)*.6;if(d<7&&d>.01){const sp=low?1.4:2;ax+=dx/d*sp;az+=dz/d*sp}
  const rx=p.x-p.hx,rz=p.z-p.hz,rr=Math.hypot(rx,rz);if(rr>8){ax-=rx/rr*2;az-=rz/rr*2}
  p.vx+=(ax-p.vx)*Math.min(1,dt*2);p.vz+=(az-p.vz)*Math.min(1,dt*2);p.x+=p.vx*dt;p.z+=p.vz*dt;
  const gy=H(p.x,p.z);p.h=(low?2.7:3.3)+Math.sin(p.t*1.3)*.5;p.g.position.set(p.x,gy+p.h,p.z);p.g.rotation.y=p.t*.8;p.g.rotation.z=Math.sin(p.t*2)*.25;
  p.halo.position.set(p.x,gy+.08,p.z);p.halo.scale.setScalar(1+Math.sin(t*3)*.1);
  if(!NOYAU.cut&&!me.car&&p.g.position.distanceTo(me.p.clone().add(new THREE.Vector3(0,.9,0)))<1.9)phPageCatch(p);
 }
}

/* ---------- Le film d’annonce (~21 s) ---------- */
let phFilmX=null;
function phasouIntro(){
 const v=(x,y,z)=>new THREE.Vector3(x,y,z);const C=PHM;const F=v(PHW.F0[0],0,PHW.F0[1]);F.y=H(F.x,F.z);
 const toW=v(PHW.LC[0]-F.x,0,PHW.LC[1]-F.z).normalize();const sd=v(toW.z,0,-toW.x);
 const RISE=F.clone().addScaledVector(toW,13).addScaledVector(sd,-3);RISE.y=H(RISE.x,RISE.z);
 const NEAR=F.clone().addScaledVector(toW,3.2);NEAR.y=H(NEAR.x,NEAR.z);
 const HOLE=F.clone().addScaledVector(sd,4.5).addScaledVector(toW,1.5);HOLE.y=H(HOLE.x,HOLE.z);
 const BP=F.clone().addScaledVector(toW,-1.5).add(v(0,2.3,0));
 // la lampe de Bip et un petit trou pour le gag
 const lamp=new THREE.Group();scene.add(lamp);const bulb=new THREE.Mesh(new THREE.SphereGeometry(.28,14,10),glowM(0xfff1b8));lamp.add(bulb);
 const lh=new THREE.Mesh(new THREE.SphereGeometry(.7,14,10),glowM(0xfff1b8,.35));lamp.add(lh);mesh(new THREE.CylinderGeometry(.08,.1,.4,8),lam(0x8f86b3),0,-.35,0,lamp);
 const hole=new THREE.Group();hole.position.copy(HOLE).add(v(0,.06,0));scene.add(hole);{const hm=new THREE.Mesh(new THREE.CircleGeometry(.9,18),new THREE.MeshBasicMaterial({color:0x0c0b18}));hm.rotation.x=-Math.PI/2;hole.add(hm);
  const lip=new THREE.Mesh(new THREE.TorusGeometry(.95,.16,6,18),lam(0x6e6d78));lip.rotation.x=Math.PI/2;hole.add(lip)}
 phFilmX={lamp,hole};
 C.g.visible=false;C.g.scale.setScalar(2.4);C.jy=0;C.jv=0;C.setPhase(0);C.g.position.copy(RISE);C.g.position.y-=5;
 const lampAt=()=>bip.position.clone().addScaledVector(sd,.9).add(v(0,-.2,0));
 let gulped=false,stuck=false;
 playFilm([
  {d:4,on(){say('Bip : « Regarde ma lampe toute neuve, chevalier ! Avec elle, je n’ai jamais peur du noir ! »');MSFX.bipr&&MSFX.bipr()},
   upd(k,dt){const t=performance.now()/1000;bip.position.copy(BP).add(v(0,Math.abs(Math.sin(t*5))*.15,0));lamp.position.copy(lampAt());lh.scale.setScalar(1+Math.sin(t*6)*.08)},
   cam:k=>{const a=Math.atan2(toW.x,toW.z)+2.3+k*.4;return[BP.clone().add(v(Math.sin(a)*6,.6,Math.cos(a)*6)),BP.clone()]},snap:true},
  {d:5,on(){MSFX.shimmer();C.g.visible=true;burst(RISE.clone().add(v(0,1,0)),0xfff1b8,50,6);
    say('Oh ! Une lune qui se lève… sur la Lune ?! Elle change de forme : un croissant, une demi-lune… une pleine lune !');setTimeout(()=>{bigText('Phasou !');MSFX.shimmer();burst(C.g.position.clone().add(v(0,3,0)),0xffe14d,60,7)},3200)},
   upd(k,dt){const t=performance.now()/1000;C.g.position.y=lerp(RISE.y-5,RISE.y+2.5,Math.min(1,k*1.6));C.setPhase(Math.min(.5,k*.62));C.g.rotation.y=Math.atan2(F.x-RISE.x,F.z-RISE.z);C.anim(dt,t,{happy:k>.6});
    bip.position.copy(BP);lamp.position.copy(lampAt());if(Math.random()<dt*6)burst(C.g.position.clone().add(v((Math.random()-.5)*4,2+Math.random()*3,(Math.random()-.5)*4)),0xfff1b8,4,2)},
   cam:k=>[F.clone().addScaledVector(toW,-2).addScaledVector(sd,-6).add(v(0,2,0)),RISE.clone().add(v(0,2+k*2.5,0))],snap:true},
  {d:4.5,on(){say('Il bondit vers Bip… il ouvre une grande bouche… SLURP ! Il avale toute la lumière de la lampe !');setTimeout(()=>{MSFX.gulp();gulped=true;C.sq=1.2;burst(lamp.position.clone(),0xfff1b8,40,5)},1900)},
   upd(k,dt){const t=performance.now()/1000;const d=NEAR.clone().sub(C.g.position);d.y=0;if(d.length()>.2){C.g.position.addScaledVector(d.normalize(),Math.min(d.length(),dt*7))}C.g.position.y=H(C.g.position.x,C.g.position.z)+Math.abs(Math.sin(t*5))*.8;
    C.g.rotation.y=Math.atan2(BP.x-C.g.position.x,BP.z-C.g.position.z);C.anim(dt,t,{gulp:k>.3&&k<.55,happy:k>=.55,walk:1});
    bip.position.copy(BP);lamp.position.copy(lampAt());if(gulped){bulb.material.color.setHex(0x3a3a48);lh.visible=false;C.mat.uniforms.glow.value=1;C.halo.material.opacity=.4}},
   cam:k=>{const m=BP.clone().lerp(C.g.position,.5);return[m.clone().addScaledVector(sd,7).addScaledVector(toW,-2).add(v(0,1.5,0)),m.add(v(0,.5,0))]},snap:true},
  {d:4.6,on(){MSFX.hihiph();say('Hi hi ! Il se fait tout fin, en croissant, pour se cacher dans un trou… et… il est COINCÉ ! Ses petits pieds gigotent !');
    setTimeout(()=>{stuck=true;MSFX.stuck();burst(HOLE.clone().add(v(0,.5,0)),0xd8d8e0,30,4);floatText('Coincé !',HOLE.clone().add(v(0,3.5,0)),'#fff1b8')},1300);setTimeout(()=>MSFX.haha&&MSFX.haha(),2400)},
   upd(k,dt){const t=performance.now()/1000;if(!stuck){C.setPhase(lerp(.5,.16,Math.min(1,k*2)));const d=HOLE.clone().sub(C.g.position);d.y=0;C.g.position.addScaledVector(d,Math.min(1,dt*3.5));C.g.position.y=H(C.g.position.x,C.g.position.z)+Math.sin(Math.min(1,k*3.5)*Math.PI)*2;C.anim(dt,t,{happy:1})}
    else{C.g.position.copy(HOLE);C.anim(dt,t,{stuck:1});if(Math.random()<dt*1.5)MSFX.stuck()}
    bip.position.copy(BP).add(v(0,Math.abs(Math.sin(t*9))*.2,0));bip.rotation.z=stuck?Math.sin(t*16)*.2:0;lamp.position.copy(lampAt())},
   cam:k=>[HOLE.clone().addScaledVector(sd,7.5).addScaledVector(toW,-5).add(v(0,3.6,0)),HOLE.clone().add(v(0,.9,0))],snap:true},
  {d:3.6,on(){MSFX.plop();stuck=false;C.jv=6.5;C.jy=.01;C.setPhase(.5);burst(HOLE.clone().add(v(0,1,0)),0xd8d8e0,40,6);floatText('PLOP !',HOLE.clone().add(v(0,3,0)),'#fff');bip.rotation.z=0;
    say('PLOP ! Il file en rebondissant vers son grand cratère, à l’ouest. Épreuve 1 : les pierres de phase. Leur cristal n’apparaît qu’à la pleine lune !')},
   upd(k,dt){const t=performance.now()/1000;C.g.position.addScaledVector(toW,dt*9);C.g.position.y=H(C.g.position.x,C.g.position.z);C.g.rotation.y=Math.atan2(toW.x,toW.z);C.anim(dt,t,{hop:6,happy:1});bip.position.copy(BP);lamp.position.copy(lampAt())},
   cam:k=>[F.clone().addScaledVector(toW,-5).add(v(0,4,0)),C.g.position.clone().add(v(0,2,0))]}
 ],()=>{if(phFilmX){scene.remove(phFilmX.lamp);scene.remove(phFilmX.hole);phFilmX=null}bip.rotation.z=0;PH.s.film=true;save();PH.start();setObjective();
  setTimeout(()=>{if(NOYAU.state==='play'&&!NOYAU.cut)say('Suis le rayon jusqu’à une pierre de phase. Attends qu’elle soit toute ronde, en pleine lune, puis frappe-la !')},400)});
}
PH.ready=()=>IS_MOON&&WS.intro&&monAfter(CX)&&!tour.on&&!boss.on&&!cine.on;
PH.intro=()=>phasouIntro();

/* ---------- Placement selon l’avancée ---------- */
function phPlace(){
 if(!IS_MOON)return;const C=PHM;C.g.scale.setScalar(1.6);C.stars.visible=false;C.jy=0;C.jv=0;
 if(!PH.s.film){C.g.visible=false;return}
 C.g.visible=true;const L=PHW.lair;const p=new THREE.Vector3(L.front[0],0,L.front[1]);
 if(PH.s.friend)p.addScaledVector(L.fwd,3).add(new THREE.Vector3(L.fwd.z*4,0,-L.fwd.x*4));p.y=H(p.x,p.z);C.g.position.copy(p);C.g.rotation.y=Math.atan2(L.fwd.x,L.fwd.z);C.setPhase(PH.s.friend?.5:.12);
}
PH.start=()=>{
 if(!IS_MOON)return;const L=PHW.lair;
 PHW.stones.forEach(s=>{s.asking=false;s.full=false});
 PHC.round=PHT.circ>=2?0:PHT.circ;PHC.asking=false;PHC.said=-1;phCircSetup();
 PHW.pages.forEach(p=>{p.asking=false;p.fly=0;p.x=p.hx;p.z=p.hz;p.g.visible=false;p.halo.visible=false;p.g.scale.setScalar(1)});
 PHW.mirrors.forEach(m=>{m.asking=false;m.lit=0;m.beam.visible=false;m.dust.visible=!PHT.mir[m.i];m.glass.material.color.setHex(PHT.mir[m.i]?0xdff6ff:0x7a6a5a)});
 phClearFight();
 if(PH.s.friend)L.openDoor(true);else L.close();L.setSlots(monCrys(PH));
 phPlace();
};
PH.busy=()=>!!(PHW.stones.some(s=>s.asking)||PHC.asking||PHW.pages.some(p=>p.asking)||PHW.mirrors.some(m=>m.asking));

/* ---------- Session 1 : cibles, carnet, mini-carte ---------- */
PH.trials=()=>[
 {d:PH.s.crys[0],e:'🌗',t:'Les pierres de phase : frappe chaque pierre quand elle est en pleine lune',p:`${PHT.stone.filter(Boolean).length}/3`},
 {d:PH.s.crys[1],e:'🌙',t:'Le cercle des phases : frappe les lunes dans l’ordre (elle grandit, puis elle décroît)',p:`${Math.min(2,PHT.circ)}/2`},
 {d:PH.s.crys[2],e:'📅',t:'Les pages du calendrier : saute pour attraper les 3 pages qui flottent',p:`${PHT.page.filter(Boolean).length}/3`}];
PH.target=()=>{
 const tr=phTrial();
 if(tr===1){const s=phStoneNext();if(!s)return null;return[s.x,s.z,`Épreuve 1 : frappe la pierre de phase quand elle est en pleine lune (${PHT.stone.filter(Boolean).length}/3)`]}
 if(tr===2){if(!phNear(PHW.CIR,12))return[PHW.CIR[0],PHW.CIR[1],'Épreuve 2 : va au cercle des phases'];
  const c=PHW.circ.find(c=>c.use&&c.ord===PHC.next);return[PHW.CIR[0],PHW.CIR[1],`Épreuve 2 : frappe les lunes dans l’ordre, ${PHC.round===0?'de la plus sombre à la plus pleine':'de la plus pleine à la plus sombre'} (manche ${PHC.round+1}/2)`]}
 if(tr===3){const p=phPageNext();if(!p)return null;return[p.x,p.z,`Épreuve 3 : saute pour attraper les pages du calendrier (${PHT.page.filter(Boolean).length}/3)`]}
 return null;
};
const phMirNext=()=>PHW.mirrors.find(m=>!PHT.mir[m.i])||null;
PH.target2=()=>{const m=phMirNext();if(m)return[m.x,m.z,`Session 2 : nettoie les miroirs du cratère avec ton épée (${PHT.mir.filter(Boolean).length}/3)`];
 return[PHW.LC[0],PHW.LC[1],'Descends au milieu du cratère : Phasou t’attend !']};
PH.map=(c,tx,tz)=>{
 if(!PH.s.film)return;c.font='20px sans-serif';const tr=phTrial();
 if(tr===1)for(const s of PHW.stones)if(!PHT.stone[s.i])c.fillText('🌗',tx(s.x),tz(s.z));
 if(tr===2)c.fillText('🌙',tx(PHW.CIR[0]),tz(PHW.CIR[1]));
 if(tr===3)for(const p of PHW.pages)if(!PHT.page[p.i])c.fillText('📅',tx(p.x),tz(p.z));
 if(monSession(PH)===2)for(const m of PHW.mirrors)if(!PHT.mir[m.i])c.fillText('🪞',tx(m.x),tz(m.z));
 c.fillText(PH.s.friend?'😊':'🌗',tx(PHW.LR[0]),tz(PHW.LR[1]));
};

/* ---------- Session 2 : les miroirs poussiéreux ---------- */
function phMirror(m){
 if(m.asking||PHT.mir[m.i])return;m.asking=true;const k0=PHT.mir.filter(Boolean).length;
 NOYAU.SFX.hit();burst(m.g.position.clone().add(new THREE.Vector3(0,2.4,0)),0xb8b0a4,40,5);floatText('Pfff… de la poussière !',m.g.position.clone().add(new THREE.Vector3(0,4,0)),'#fff');
 say(k0===0?'Un miroir tout poussiéreux ! Réponds pour le faire briller. Avec les miroirs, on renvoie la lumière du Soleil sur Phasou !':'Encore de la poussière ! Réponds pour le nettoyer.');
 setTimeout(()=>phAsk({kind:['m','sp','m'][k0],M:k0===0?phQ(1):undefined,title:`🪞 Miroir ${k0+1}/3`},()=>{m.asking=false;PHT.mir[m.i]=true;save();m.dust.visible=false;m.glass.material.color.setHex(0xdff6ff);MSFX.beam();
  burst(m.g.position.clone().add(new THREE.Vector3(0,2.4,0)),0xffffff,40,6);const k=PHT.mir.filter(Boolean).length;
  say(k<3?`Il brille ! Encore ${3-k} miroir${3-k>1?'s':''}.`:'Les trois miroirs brillent ! Descends au milieu du cratère : Phasou t’attend !');setObjective()}),1300);
}

/* ---------- Coups d’épée pendant les épreuves ---------- */
PH.strike=R=>{
 if(!IS_MOON||me.monHit||fight.on)return false;const tr=phTrial();
 if(tr===1){for(const s of PHW.stones)if(!PHT.stone[s.i]&&!s.asking&&Math.hypot(s.x-me.p.x,s.z-me.p.z)<R+1.6){me.monHit=true;phStoneHit(s);return true}}
 if(tr===2){let best=null,bd=1e9;for(const c of PHW.circ){if(!c.use||c.lit)continue;const d=Math.hypot(c.x-me.p.x,c.z-me.p.z);if(d<R+1.3&&d<bd){bd=d;best=c}}if(best){me.monHit=true;phCircHit(best);return true}}
 if(tr===3){for(const p of PHW.pages)if(p.g.visible&&!p.asking&&!PHT.page[p.i]&&Math.hypot(p.x-me.p.x,p.z-me.p.z)<R+1.2&&Math.abs(p.g.position.y-(me.p.y+1))<2.4){me.monHit=true;phPageCatch(p);return true}}
 if(monSession(PH)===2){for(const m of PHW.mirrors)if(!PHT.mir[m.i]&&!m.asking&&Math.hypot(m.x-me.p.x,m.z-me.p.z)<R+1.6){me.monHit=true;phMirror(m);return true}}
 return false;
};

/* ---------- Interactions ---------- */
if(IS_MOON){
 ITEMS.push({pos:()=>PHM.g.position,r:6,icon:'🌗',label:'Phasou',cond:()=>!me.car&&PH.s.film&&!PH.s.friend&&!fight.on&&monSession(PH)===1.5,act:()=>{
  say(`Chut… Phasou fait la sieste, tout sombre, comme une nouvelle lune. Son cratère s’ouvrira dans ${monWaitMin(PH)} minute${monWaitMin(PH)>1?'s':''}, ou à ta prochaine visite.`);MSFX.snore()}});
 ITEMS.push({pos:()=>PHM.g.position,r:6,icon:'🌕',label:'Phasou',cond:()=>!me.car&&PH.s.friend&&!fight.on&&!tour.on&&PHM.g.visible,act:()=>{
  PHM.sq=1;MSFX.shimmer();
  say(pick(['Phasou : « Tu sais pourquoi je change de forme ? Le Soleil m’éclaire toujours à moitié, et tu ne vois pas toujours ma moitié éclairée ! »','Phasou : « Le tour de toutes mes phases, ça dure environ 29 jours et demi. Presque un mois ! »','Phasou : « La Lune ne fait pas de lumière toute seule : c’est la lumière du Soleil qui rebondit sur elle, comme sur un miroir ! »','Phasou : « Pardon pour la lampe… J’avais juste peur du noir ! Hi hi ! »','Phasou : « Quand je grandis, je brille à droite. Quand je décrois, je brille à gauche ! »']))}});
}

/* ---------- Session 2 : les miroirs du cratère, en 3 phases ---------- */
function phClearFight(){if(PHW.ring)PHW.ring.visible=false;PHW.mirrors.forEach(m=>{m.lit=0;m.beam.visible=false;m.lane.visible=false});PHW.holes.forEach(h=>h.g.visible=false);PHF.lit=[0,0,0]}
const phLitDur=()=>fight.ph===2?(AGE()<=6?11:8):(AGE()<=6?4.5:3.5);
function phMirLight(m){
 if(!PHT.mir[m.i])return;if(m.lit>.6){floatText('Déjà allumé !',m.g.position.clone().add(new THREE.Vector3(0,4,0)),'#fff1b8');return}
 m.lit=phLitDur();MSFX.beam();NOYAU.SFX.ring();burst(m.g.position.clone().add(new THREE.Vector3(0,2.4,0)),0xfff1b8,30,5);
 floatText(fight.ph===2?`${PHW.mirrors.filter(x=>x.lit>0).length}/3 miroirs`:'Lumière !',m.g.position.clone().add(new THREE.Vector3(0,4.2,0)),'#fff1b8');
}
function phInBeam(m,P){const M=new THREE.Vector3(m.x,0,m.z);const v=new THREE.Vector3(P.x-m.x,0,P.z-m.z);const al=v.dot(m.d);if(al<0||al>24)return false;return v.addScaledVector(m.d,-al).length()<1.9}
function phFill(txt){// il devient pleine lune : on peut le toucher !
 PHF.fill=1;MSFX.shimmer();burst(PHF.p.clone().add(new THREE.Vector3(0,2.5,0)),0xfff1b8,60,7);floatText('Pleine lune !',PHF.p.clone().add(new THREE.Vector3(0,5,0)),'#fff1b8');fightStun(txt)}
const phMirStrike=(R)=>{for(const m of PHW.mirrors)if(Math.hypot(m.x-me.p.x,m.z-me.p.z)<R+1.6){phMirLight(m);return true}return false};
PH.fight={
 pos:()=>PHF.p,rad:()=>1.8,
 hint:()=>fight.mode==='stun'?'Vite, frappe Phasou : il est en pleine lune !':fight.mode==='q'?'Réponds pour recharger ton épée':fight.mode==='intro'?'Phasou roule vers le milieu du cratère…':PH.fight.phases[fight.ph].hint,
 start(){const L=PHW.lair;L.openDoor();PHM.g.visible=true;PHM.g.scale.setScalar(1.6);PHF.p.set(L.front[0],0,L.front[1]);PHF.p.y=H(PHF.p.x,PHF.p.z);PHF.introT=0;PHF.air=0;PHF.fill=0;PHF.hole=-1;PHW.ring.visible=true;
  say('Phasou : « Hi hi ! Tu ne peux pas me toucher… sauf en pleine lune ! Et moi, je reste tout sombre ! »',true);MSFX.hihiph()},
 stun(on){if(on){PHF.st='stun'}},
 ouch(){PHM.sq=1.2;MSFX.hihiph();floatText(pick(['Hi hi, ça chatouille !','Ouille, ma lumière !','Pas juste !']),PHF.p.clone().add(new THREE.Vector3(0,5,0)),'#fff1b8')},
 upd(dt,t){
  if(fight.mode==='win')return;const C=PHM;
  for(const m of PHW.mirrors){m.lit=Math.max(0,m.lit-dt);const on=m.lit>0;m.beam.visible=on;if(on){m.bh.children[0].material.opacity=.45+.15*Math.sin(t*12)*(m.lit<1.2?1:.3);
   // le rayon : à plat vers le centre, ou vers Phasou s’il flotte dans le ciel
   const aim=fight.ph===2&&fight.mode==='act'?PHF.p.clone().add(new THREE.Vector3(0,PHF.air+1.8,0)):new THREE.Vector3(m.x-m.d.x*-24,m.g.position.y+2.4,m.z-m.d.z*-24);
   const from=m.g.position.clone().add(new THREE.Vector3(0,2.4,0));const L=from.distanceTo(aim);m.bh.lookAt(aim);m.bh.children[0].scale.y=L;m.bh.children[0].position.z=L/2;}m.lane.visible=fight.ph<2&&fight.mode!=='win';m.lane.material.opacity=on?.42+.1*Math.sin(t*10):.1}
  if(fight.mode==='intro'){PHF.introT+=dt;const A=phLC();const d=A.clone().sub(PHF.p);d.y=0;if(d.length()>.5)PHF.p.addScaledVector(d.normalize(),dt*5);PHF.p.y=H(PHF.p.x,PHF.p.z);C.setPhase(lerp(C.f,.02,Math.min(1,dt*2)));if(PHF.introT>4)fightPhase()}
  const st=fight.mode==='stun'||fight.mode==='q';
  if(st){PHF.air=Math.max(0,PHF.air-dt*3);C.setPhase(.5)}
  else if(fight.mode==='act'&&PHF.fill>0){PHF.fill=0}
  C.jy=0;C.g.position.copy(PHF.p);C.g.position.y+=PHF.air;
  if(!(fight.ph===1&&fight.mode==='act'&&PHF.st==='stuck'))C.g.rotation.y+=angDiff(C.g.rotation.y,Math.atan2(me.p.x-PHF.p.x,me.p.z-PHF.p.z))*Math.min(1,dt*(st?1:4));
  C.anim(dt,t,{dizzy:st,happy:st,stuck:fight.ph===1&&fight.mode==='act'&&PHF.st==='stuck',roll:fight.mode==='act'&&PHF.st==='roll',walk:fight.mode==='intro'||PHF.st==='roll',hop:fight.mode==='act'&&PHF.st==='roll'?5:0});
  if(st&&Math.random()<dt*.6)floatText(pick(['Je brille…','Tout rond…','Hi hi…']),PHF.p.clone().add(new THREE.Vector3(0,5,0)),'#fff1b8');
 },
 phases:[
  {intro:'Phase 1 : Phasou roule autour du cratère, tout sombre. Frappe un miroir quand il passe devant : sa lumière le rendra tout rond, en pleine lune !',hint:'Allume un miroir quand Phasou passe dans son rayon',nope:'Il est tout sombre ! Éclaire-le avec un miroir.',
   begin(){PHF.st='roll';PHF.ang=Math.atan2(PHF.p.x-PHW.LC[0],PHF.p.z-PHW.LC[1]);PHW.holes.forEach(h=>h.g.visible=false)},again(){PHF.st='roll';PHM.setPhase(.02)},
   strike:R=>phMirStrike(R),
   upd(dt,t){const C=PHM;const A=phLC();PHF.ang+=dt*(AGE()<=6?.4:.5);const tx=A.x+Math.sin(PHF.ang)*7.5,tz=A.z+Math.cos(PHF.ang)*7.5;
    PHF.p.x+=(tx-PHF.p.x)*Math.min(1,dt*3);PHF.p.z+=(tz-PHF.p.z)*Math.min(1,dt*3);PHF.p.y=H(PHF.p.x,PHF.p.z);C.setPhase(lerp(C.f,.02,Math.min(1,dt*3)));
    for(const m of PHW.mirrors)if(m.lit>0&&phInBeam(m,PHF.p)){phFill('La lumière du miroir le rend tout rond : pleine lune ! Vite, frappe Phasou !');return}}},
  {intro:'Phase 2 : Phasou se fait tout fin en croissant et se cache dans un trou… Trouve le trou où ses pieds gigotent, puis allume le miroir juste en face !',hint:'Allume le miroir juste en face du trou de Phasou',nope:'Il est trop coincé ! Éclaire-le avec le miroir d’en face.',
   begin(){PHW.holes.forEach(h=>h.g.visible=true);phDive()},again(){phDive()},
   strike:R=>{for(const m of PHW.mirrors)if(Math.hypot(m.x-me.p.x,m.z-me.p.z)<R+1.6){phMirLight(m);if(PHF.st==='stuck'&&m.i!==PHF.hole)say('Ce miroir éclaire ailleurs ! Regarde son rayon par terre : il faut le miroir juste en face du trou de Phasou.');return true}return false},
   upd(dt,t){const C=PHM;const h=PHW.holes[PHF.hole];if(!h)return;
    if(PHF.st==='dive'){PHF.t+=dt;const q=Math.min(1,PHF.t/1.2);PHF.p.lerpVectors(PHF.from,new THREE.Vector3(h.x,0,h.z),q);PHF.p.y=H(PHF.p.x,PHF.p.z);PHF.air=Math.sin(q*Math.PI)*3;C.setPhase(lerp(.25,.16,q));
     if(q>=1){PHF.st='stuck';PHF.air=0;MSFX.stuck();burst(PHF.p.clone().add(new THREE.Vector3(0,.5,0)),0xd8d8e0,30,4);floatText('Coincé !',PHF.p.clone().add(new THREE.Vector3(0,3.5,0)),'#fff1b8');
      if(!PHF.saidStuck){PHF.saidStuck=true;setTimeout(()=>MSFX.haha&&MSFX.haha(),600)}}}
    else if(PHF.st==='stuck'){if(Math.random()<dt*.8)MSFX.stuck();if(Math.random()<dt*.5)floatText(pick(['Coincé !','Au secours, hi hi !','Mes pieds !']),PHF.p.clone().add(new THREE.Vector3(0,3.4,0)),'#fff1b8');
     const m=PHW.mirrors[PHF.hole];if(m.lit>0){PHF.st='pop';PHF.t=0;MSFX.plop();floatText('PLOP !',PHF.p.clone().add(new THREE.Vector3(0,3,0)),'#fff');burst(PHF.p.clone().add(new THREE.Vector3(0,1,0)),0xd8d8e0,40,6)}}
    else if(PHF.st==='pop'){PHF.t+=dt;PHF.air=Math.max(0,Math.sin(Math.min(1,PHF.t/1.6)*Math.PI)*5);C.setPhase(lerp(C.f,.5,Math.min(1,dt*4)));
     if(PHF.t>=1.6){PHF.air=0;phFill('PLOP ! Le miroir l’a fait sortir du trou… et le voilà tout rond ! Frappe-le !')}}}},
  {intro:'Phase 3 : Phasou s’envole dans le ciel, tout sombre ! Allume les trois miroirs en même temps : leurs rayons le rendront tout rond !',hint:'Allume les trois miroirs en même temps',nope:'Il est trop haut ! Allume les trois miroirs.',
   begin(){PHF.st='fly';PHW.holes.forEach(h=>h.g.visible=false);PHF.ang=0},again(){PHF.st='fly';PHW.mirrors.forEach(m=>m.lit=0);PHM.setPhase(.02)},
   strike:R=>phMirStrike(R),
   upd(dt,t){const C=PHM;const A=phLC();
    if(PHF.st==='fly'){PHF.ang+=dt*.35;PHF.p.x+=(A.x+Math.sin(PHF.ang)*3.5-PHF.p.x)*Math.min(1,dt*2);PHF.p.z+=(A.z+Math.cos(PHF.ang)*3.5-PHF.p.z)*Math.min(1,dt*2);PHF.p.y=H(PHF.p.x,PHF.p.z);
     PHF.air+=(6.5+Math.sin(t*2)*.5-PHF.air)*Math.min(1,dt*2);const n=PHW.mirrors.filter(m=>m.lit>0).length;C.setPhase(lerp(C.f,[.02,.1,.25,.5][n],Math.min(1,dt*3)));
     if(n>=3){PHF.st='fall';PHF.t=0;MSFX.shimmer();floatText('Pleine lune !',PHF.p.clone().add(new THREE.Vector3(0,PHF.air+3,0)),'#fff1b8');say('Les trois rayons ! Il est tout rond… et il redescend tout doucement, au ralenti !')}}
    else if(PHF.st==='fall'){PHF.t+=dt;PHF.air=Math.max(0,PHF.air-dt*2.6);C.setPhase(.5);if(PHF.air<=0){burst(PHF.p.clone(),0xd8d8e0,40,6);NOYAU.camShake=.3;NOYAU.SFX.land();phFill('Pouf ! Il a atterri, tout rond ! Vite, frappe Phasou !')}}}}
 ],
 win(done){
  phClearFight();PHM.sq=1.6;PHM.setPhase(.5);MSFX.shimmer();NOYAU.camShake=.5;const hp=PHF.p.clone().add(new THREE.Vector3(0,3,0));burst(hp,0xfff1b8,80,8);
  setTimeout(()=>{bigText('Gagné !');burst(hp,0xffd23d,60,7)},700);
  PH.s.friend=true;PH.s.date=today();NOYAU.SAVE.stars+=25;giveCostume('lampelune');save();updHUD();
  say('Phasou (tout rond et tout gêné) : « Hi hi… pardon, Chevalier ! J’avais juste peur du noir. Quand je deviens nouvelle lune, je ne me vois plus du tout ! »',true);
  setTimeout(()=>fadeTo(()=>{if(me.car)mount(false);const A=phLC();me.p.copy(A.clone().add(new THREE.Vector3(5,0,0)));me.p.y=H(me.p.x,me.p.z);me.v.set(0,0,0);me.yaw=-Math.PI/2;hero.g.position.copy(me.p);hero.g.rotation.y=me.yaw},()=>phRewardFilm(done)),7000);
 }
};
function phDive(){// il plonge dans un autre trou que la dernière fois
 let h=rint(0,2);if(h===PHF.lastHole)h=(h+1)%3;PHF.hole=h;PHF.lastHole=h;PHF.st='dive';PHF.t=0;PHF.from=PHF.p.clone();PHW.mirrors.forEach(m=>m.lit=0);MSFX.hihiph();
}
// la question de la phase (au niveau normal de l’enfant) : une énigme de calendrier, un mot, un calcul
PH.fightAsk=onOk=>phAsk(fight.ph===0?{kind:'m',M:phQ(2),title:'⚡ Recharge ton épée : réponds juste !'}:{kind:fight.ph===1?'sp':'m',title:'⚡ Recharge ton épée : réponds juste !'},onOk);

/* ---------- La récompense : la lampe-lune ---------- */
function phRewardFilm(done){
 const v=(x,y,z)=>new THREE.Vector3(x,y,z);const C=PHM;const A=phLC();
 const CP=A.clone().add(v(-1,0,0));CP.y=H(CP.x,CP.z);C.g.visible=true;C.g.position.copy(CP);C.g.rotation.y=Math.atan2(me.p.x-CP.x,me.p.z-CP.z);C.jy=0;C.jv=0;
 const bpos=()=>me.p.clone().add(v(0,2.4,1));const mini=new THREE.Mesh(new THREE.SphereGeometry(.3,14,10),glowM(0xfff1b8));mini.visible=false;scene.add(mini);
 playFilm([
  {d:5.4,on(){MSFX.shimmer();say('Bip : « Phasou change de forme comme la vraie Lune ! Le Soleil l’éclaire toujours à moitié, et on voit plus ou moins sa moitié éclairée. Le tour complet dure environ 29 jours et demi ! »')},
   upd(k,dt){const t=performance.now()/1000;C.setPhase((k*2)%1);C.anim(dt,t,{happy:1,hop:3});bip.position.copy(bpos()).add(v(0,Math.abs(Math.sin(t*8))*.2,0))},
   cam:k=>{const m=CP.clone().lerp(me.p,.5);return[m.clone().add(v(1,2.6,8)),m.add(v(0,1.8,0))]},snap:true},
  {d:5,on(){NOYAU.SFX.power();say('Phasou te donne la lampe-lune ! Une petite lune qui flotte au-dessus de ton épaule et éclaire la nuit.');mini.visible=true;mini.position.copy(C.g.position).add(v(0,3,0))},
   upd(k,dt){const t=performance.now()/1000;C.setPhase(.5);C.anim(dt,t,{happy:1,wave:1});const to=me.p.clone().add(v(0,2.2,0));mini.position.lerp(to,Math.min(1,dt*1.6));
    if(k>.8&&mini.visible){mini.visible=false;applyCostumes();burst(to,0xfff1b8,50,6)}bip.position.copy(bpos())},
   cam:k=>[me.p.clone().add(v(-3.5,2.2,3.5)),me.p.clone().add(v(0,1.6,0))],snap:true},
  {d:4.2,on(){NOYAU.SFX.win();bigText('Phasou est ton ami !');setTimeout(()=>{MSFX.hihiph();burst(C.g.position.clone().add(v(0,3,0)),0xffe14d,50,6)},900)},
   upd(k,dt){const t=performance.now()/1000;C.anim(dt,t,{happy:1,wave:1,hop:4});bip.position.copy(bpos())},
   cam:k=>[CP.clone().add(v(7,4+k*2,6)),CP.clone().add(v(0,2,0))],snap:true}
 ],()=>{scene.remove(mini);bip.rotation.z=0;applyCostumes();phPlace();
  showFriendCard(PH,()=>showTeaser(PH.next,()=>{done();
   say(WS.boss?'Phasou est ton ami : il brille dans son cratère, à l’ouest. Ta lampe-lune est dans ta garde-robe !':'Phasou est ton ami ! Il reste à trouver les trois cristaux de lune pour éteindre le bouclier du Capitaine Grisaille.')}))});
}

/* ---------- Mise à jour ---------- */
let phIdle=0,phSnoreT=0;
PH.upd=(dt,t)=>{
 if(!IS_MOON)return;const C=PHM;
 if(film.on)return;
 phStonesUpd(dt,t);phCircUpd(dt,t);phPagesUpd(dt,t);
 const s2=monSession(PH)===2;for(const m of PHW.mirrors){m.g.visible=s2||fight.on&&fight.m===PH||PH.s.friend;if(m.dust.visible&&!PHT.mir[m.i])m.dust.material.opacity=.85}
 if(fight.on)return;
 const L=PHW.lair;if(!PH.s.friend)L.setSlots(monCrys(PH));L.glow.material.opacity=.18+Math.sin(t*3)*.08;
 if(PH.s.film&&!PH.s.friend){const se=monSession(PH);C.g.visible=true;
  if(se===1.5){C.setPhase(.03);C.anim(dt,t,{sleep:1});phSnoreT+=dt;if(phSnoreT>4&&phNear(PHW.LR,40)){phSnoreT=0;MSFX.snore();floatText('Z z z…',C.g.position.clone().add(new THREE.Vector3(0,4,0)),'#fff1b8')}}
  else{C.setPhase((t*.08)%1);C.anim(dt,t,{hop:3});if(Math.random()<dt*.1&&phNear(PHW.LR,40)){MSFX.hihiph();floatText(pick(['Hi hi !','Tu me vois ?','Croissant… pleine lune !']),C.g.position.clone().add(new THREE.Vector3(0,4,0)),'#fff1b8')}}}
 else if(PH.s.friend){C.setPhase(.5);C.anim(dt,t,{happy:1,wave:phNear(PHW.LR,25)});phIdle+=dt;if(phIdle>14&&NOYAU.state==='play'&&phNear(PHW.LR,40)){phIdle=0;MSFX.hihiph();floatText(pick(['Coucou !','Je suis tout rond !']),C.g.position.clone().add(new THREE.Vector3(0,4,0)),'#fff1b8')}}
 // session 2 : une fois les miroirs nettoyés, le combat commence au milieu du cratère
 if(PH.s.film&&!PH.s.friend&&NOYAU.state==='play'&&!NOYAU.cut&&s2&&!phMirNext()&&!me.car&&phNear(PHW.LC,12))fightStart(PH);
};

/* ---------- Boss du jour : Phasou rejoint les boss de la Lune (à tour de rôle) ---------- */
PH.daily={n:'Phasou',e:'🌗',ball:0xfff1b8,
 hello:'Phasou : « Hi hi ! Aujourd’hui, c’est moi le boss du jour ! » Attends qu’il soit tout rond, en pleine lune, puis frappe !',
 stun:['Phasou est en pleine lune ! Vite, frappe !','Tout rond ! Maintenant !','Il brille de partout ! Vas-y !'],win:'Phasou fait toutes ses phases d’un coup : « Hi hi ! Bien joué, Chevalier ! »',
 hitT:'Frappe Phasou, il est en pleine lune !',waitT:'Phasou : attends qu’il soit en pleine lune',goT:'Va jouer avec Phasou, le boss du jour',stepT:'Bats Phasou, le boss du jour : frappe-le quand il est en pleine lune',
 G:null,make(){if(!this.G){const C=makePhasou();C.g.scale.setScalar(.9);this.G=C}return this.G},
 upd(dt,t,phase){const C=this.G;if(!C)return;C.setPhase(phase==='dizzy'?.5:(t*.3)%1);C.anim(dt,t,{dizzy:phase==='dizzy',hop:phase==='spin'||phase==='flee'?6:0,happy:phase==='dizzy'});
  if(phase==='spin')C.g.rotation.y+=dt*9;else C.g.rotation.y=Math.atan2(me.p.x-tm.p.x,me.p.z-tm.p.z)}};
jeuTest({PHT,PHW,PHC,PHF,get PHM(){return PHM},phStoneHit,phCircHit,phCircSetup,phPageCatch,phMirror,phMirLight,phQ,get phTrial(){return phTrial()}});

/* ---------------- src/m11_poussieron.js ---------------- */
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
function poAsk(o,done){if(o.M&&!o.intro)o.intro=o.M.say;askQ(Object.assign({easy:false},o,{done:first=>{NOYAU.SAVE.stars+=first?3:1;updHUD();done&&done(first)}}))}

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
 md.querySelector('#rOk').onclick=()=>{NOYAU.SFX.tap();closeModal();say(it.auto?it.say+' Frappe le tas de poussière avec ton épée !':'Va au bon tas de poussière et frappe-le avec ton épée !');setObjective()};
}
function poMoundHit(m){
 if(!m||m.dug||POC.asking||poTrial()!==1)return;
 if(!POC.shown){poOpenMsg();return}
 m.wob=1;MSFX.fluff();burst(m.g.position.clone().add(poV(0,1,0)),0xa6a29a,30,5);
 if(m.i!==POC.target){POC.wrong++;MSFX.sneeze();floatText(pick(['Atchoum !','Juste de la poussière !','Bêêê !']),m.g.position.clone().add(poV(0,3.4,0)),'#fff');
  say(POC.wrong>=2?'Juste de la poussière ! Écoute le message : '+POC.msg.say:'Atchoum ! Ce n’est que de la poussière. Relis le message radio de la Terre !');return}
 POC.asking=true;MSFX.laser();NOYAU.SFX.ok();const n=POT.mir;
 const shard=poMirrorObj();shard.scale.setScalar(.45);shard.position.copy(m.g.position).add(poV(0,2.2,0));scene.add(shard);POC.shard=shard;
 burst(shard.position.clone(),0xcfe9ff,40,6);floatText('Un morceau !',m.g.position.clone().add(poV(0,4,0)),'#cfe9ff');
 say(n===0?'Tu as trouvé un morceau du miroir laser ! Il est plein de petits miroirs ronds. Réponds pour le garder.':'Encore un morceau du miroir ! Une question pour le garder.');
 setTimeout(()=>poAsk({kind:'m',title:`🪞 Morceau de miroir ${n+1}/3`},()=>{POC.asking=false;m.dug=true;POT.mound[m.i]=true;POT.mir++;save();
  if(POC.shard){scene.remove(POC.shard);POC.shard=null}NOYAU.SFX.crystal();burst(m.g.position.clone().add(poV(0,2,0)),0xcfe9ff,40,6);m.g.visible=false;m.col.off=true;
  if(POT.mir>=3){POC.msg=null;poLaser()}else{poNewMsg();say(`Le morceau est rangé ! Encore ${3-POT.mir} morceau${3-POT.mir>1?'x':''}. Un nouveau message radio arrive…`);setTimeout(()=>{if(poTrial()===1&&NOYAU.state==='play'&&!POC.asking&&$('modal').classList.contains('hide'))poOpenMsg()},2600)}
  setObjective()}),1300);
}
function poLaser(){// le miroir est réparé : un laser part de la Terre, rebondit sur le miroir et repart (petit film)
 POW.objs.mir.visible=true;POC.laser=9;MSFX.laser();
 const M=poSiteW(POW.objs.mir),e=new THREE.Vector3(-420,230,-760).normalize(),sd=poV(e.z,0,-e.x).normalize();
 const give=()=>monGiveCrystal(PO,0,M.clone().add(poV(0,2,0)),'Épreuve 2 : suis les empreintes du premier pas, vers l’ouest. Souffle les nuages de poussière qui les cachent !');
 say('Le miroir laser est réparé ! Regarde : des savants, sur la Terre, envoient un rayon laser sur ce miroir. La lumière rebondit et revient sur la Terre en 2 secondes et demie : ça leur dit où est la Lune !');
 if(NOYAU.state!=='play'||film.on){POC.laser=6;bigText('Laser !');setTimeout(give,5200);return}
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
 MSFX.fluff();burst(P.g.position.clone().add(poV(0,1,0)),0xa6a29a,50,6);P.heap.visible=false;P.pq.visible=true;NOYAU.SFX.unlock();floatText('La plaque !',P.g.position.clone().add(poV(0,3,0)),'#9ff3ff');
 const old=AGE()>=9,yr=+String(today()).slice(0,4)||2026;
 const plaque='« Ici, des humains venus de la planète Terre ont marché sur la Lune pour la première fois. Juillet 1969. Nous sommes venus en paix. »';
 say('La plaque des astronautes ! Écoute ce qui est écrit : ici, des humains venus de la planète Terre ont marché sur la Lune pour la première fois. Juillet 1969. Nous sommes venus en paix.');
 const M=old?{txt:`${yr} − 1969`,say:`Les premiers pas sur la Lune, c’était en 1969. Nous sommes en ${yr}. Il y a combien d’années ?`,ans:yr-1969,full:`${yr} moins 1969, ça fait ${yr-1969} ans !`,cid:'ext'}
  :{txt:'En quelle année ?',say:'Lis la plaque : en quelle année les astronautes ont-ils marché sur la Lune ? Écris l’année.',ans:1969,full:'En 1969 ! Les premiers pas sur la Lune, c’était en juillet 1969.',cid:'ext'};
 setTimeout(()=>poAsk({kind:'m',M,intro:plaque,title:'📜 La plaque du premier pas'},()=>{P.asking=false;POT.plaque=true;save();P.g.visible=false;POW.objs.pq.visible=true;NOYAU.SFX.crystal();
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
 POKM.shake=1;POKM.sq=1;MSFX.baah();MSFX.fluff();NOYAU.SFX.hit();burst(POK.p.clone().add(poV(0,1.5*POK.scale,0)),0xd3cdc0,40,6);floatText(pick(['Bêêê !','Pouf !','Touché !']),POK.p.clone().add(poV(0,3.5,0)),'#fff');
 say(n===0?'Touché ! Le Poussinet perd un peu de poussière. Réponds pour le calmer !':n===1?'Encore touché ! Il rapetisse. Une question !':'Dernier coup ! Le sismomètre se décolle… Une dernière question !');
 setTimeout(()=>poAsk(n===1?{kind:'sp',title:`📡 Le Poussinet ${n+1}/3 : écris le mot`}:{kind:'m',title:`📡 Le Poussinet ${n+1}/3`},()=>{POK.asking=false;POT.kid=n+1;save();POK.scale=[1.25,1,.8,.6][POT.kid];
  if(POT.kid>=3){POKM.seis.visible=false;POW.objs.se.visible=true;NOYAU.SFX.crystal();burst(POK.p.clone().add(poV(0,2,0)),0xd8a93a,50,6);
   say('Le sismomètre est libre ! Il retourne près du module. Il écoute les tremblements de la Lune… RRRR ! Tu entends ? C’est Poussiéron qui ronfle dans son cratère !');MSFX.quake&&MSFX.quake();NOYAU.camShake=.4;
   setTimeout(()=>monGiveCrystal(PO,2,POW.site.position.clone().add(poV(-4.5,2,2.5)),''),3600)}
  else{POK.v.set(0,0,0);say(`Il file en rebondissant ! Rattrape-le : encore ${3-POT.kid} coup${3-POT.kid>1?'s':''} d’épée.`)}
  setObjective()}),1300);
}
function poKidUpd(dt,t){
 const on=poTrial()===3||POK.asking;const K=POKM;if(!K)return;K.g.visible=on||(POT.kid>=3&&!PO.s.friend&&PO.s.film&&poNear(POW.CH,60));if(!K.g.visible)return;
 if(POT.kid>=3&&!POK.asking){K.seis.visible=false;K.anim(dt,t,{happy:1,hop:3});K.g.position.copy(POK.p);K.g.scale.setScalar(.6*1.4);return}
 K.seis.visible=true;const s=POK.scale||[1.25,1,.8,.6][POT.kid];
 if(POK.p.lengthSq()<1){POK.p.copy(poG(POW.CH[0],POW.CH[1]))}
 if(!POK.asking&&NOYAU.state==='play'){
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
  setTimeout(()=>{if(NOYAU.state==='play'&&!NOYAU.cut&&poTrial()===1&&$('modal').classList.contains('hide'))poOpenMsg()},900)});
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
 NOYAU.SFX.hit();MSFX.fluff();burst(p.g.position.clone().add(poV(0,1.5,0)),0xa6a29a,40,5);floatText('Pfff… de la poussière !',p.g.position.clone().add(poV(0,3.5,0)),'#fff');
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
  if(ready&&!me.car&&!NOYAU.cut&&NOYAU.state==='play'&&me.ground&&Math.hypot(me.p.x-P.x,me.p.z-P.z)<1.7&&Math.abs(me.p.y-P.y)<2){me.v.y=11.5;me.ground=false;me.p.y+=.2;P.sq=1;MSFX.boingp();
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
   if(q>=1){POF.air=0;burst(POF.p.clone(),0xa6a29a,50,7);NOYAU.camShake=.35;NOYAU.SFX.land();MSFX.baa();fightStun(POF.txt||'BOING ! Il a rebondi… et il a le tournis ! Vite, frappe-le !')}}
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
    else if(POF.st==='fall'){POF.air=Math.max(0,POF.air-dt*3.2);if(POF.air<=0){burst(POF.p.clone(),0xa6a29a,50,7);NOYAU.camShake=.35;NOYAU.SFX.land();fightStun('Pouf ! Il est retombé, tout étourdi ! Vite, frappe-le !')}}}}
 ],
 win(done){
  poClearFight();POM.sq=1.6;MSFX.baa();NOYAU.camShake=.5;const hp=POF.p.clone().add(poV(0,3,0));burst(hp,0xa6a29a,90,9);
  setTimeout(()=>{bigText('Gagné !');burst(hp,0xffd23d,60,7)},700);
  PO.s.friend=true;PO.s.date=today();POT.sticker=true;NOYAU.SAVE.stars+=25;giveCostume('ecusson1969');unlockMove('rebond',true);save();updHUD();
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
 speak(txt);md.querySelector('#sSay').onclick=()=>speak(txt);md.querySelector('#sOk').onclick=()=>{NOYAU.SFX.ok();closeModal();then&&then()};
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
  {d:5.4,on(){NOYAU.SFX.power();say('Bip : « Mon antenne est revenue ! Et Poussiéron te donne un sticker : le sticker du premier pas, juillet 1969 ! » Tu gagnes aussi le coup Rebond !')},
   upd(k,dt){const t=performance.now()/1000;C.anim(dt,t,{happy:1,hop:4,baa:Math.sin(t*3)>.7});bip.position.copy(bpos())},
   cam:k=>[me.p.clone().add(v(-3.5,2.2,3.5)),me.p.clone().add(v(0,1.6,0))],snap:true},
  {d:4,on(){NOYAU.SFX.win();bigText('Poussiéron est ton ami !');setTimeout(()=>{MSFX.baa();burst(C.g.position.clone().add(v(0,3,0)),0xffe14d,50,6)},900)},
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
 if(tr===1&&POT.mir<3&&!POC.shown&&!POC.asking&&NOYAU.state==='play'&&!NOYAU.cut&&!me.car&&poNear(POW.SITE,18)&&$('modal').classList.contains('hide')&&$('quiz').classList.contains('hide'))poOpenMsg();
 if(fight.on)return;
 const L=POW.lair;if(!PO.s.friend)L.setSlots(monCrys(PO));L.glow.material.opacity=.18+Math.sin(t*3)*.08;
 if(PO.s.film&&!PO.s.friend){const se=monSession(PO);C.g.visible=true;
  if(se===1.5){C.anim(dt,t,{sleep:1});poSnoreT+=dt;if(poSnoreT>4&&poNear(POW.LR,40)){poSnoreT=0;MSFX.snore();floatText('Z z z…',C.g.position.clone().add(poV(0,4,0)),'#fff')}}
  else{C.anim(dt,t,{hop:2.5});if(Math.random()<dt*.1&&poNear(POW.LR,40)){MSFX.baa();floatText(pick(['Bêêê !','Un câlin ?','Tout colle !']),C.g.position.clone().add(poV(0,4,0)),'#fff')}}}
 else if(PO.s.friend){C.anim(dt,t,{happy:1,hop:poNear(POW.LR,25)?3:0});poIdle+=dt;if(poIdle>14&&NOYAU.state==='play'&&poNear(POW.LR,40)){poIdle=0;MSFX.baa();floatText(pick(['Coucou !','Bêêê !','Tout propre !']),C.g.position.clone().add(poV(0,4,0)),'#fff')}}
 // session 2 : une fois les trampolines dépoussiérés, le combat commence au milieu du cratère
 if(PO.s.film&&!PO.s.friend&&NOYAU.state==='play'&&!NOYAU.cut&&monSession(PO)===2&&!poPadNext()&&!me.car&&poNear(POW.A,12))fightStart(PO);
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

/* ---------------- src/m12_meteorix.js ---------------- */
/* ---------- Les modèles : un Caillounet, ou Météorix elle-même ---------- */
function makeCaillou(o={}){
 const g=new THREE.Group();const B=new THREE.Group();B.position.y=.55;g.add(B);
 const rock=lam(o.col||0x8d8996,{flatShading:true}),rock2=lam(0x6f6b78,{flatShading:true}),white=lam(0xffffff),dark=lam(0x1c1a24),glow=glowM(0xff9a3d,.9);
 const body=mesh(new THREE.IcosahedronGeometry(.5,1),rock,0,0,0,B);
 for(let i=0;i<4;i++){const a=i*1.7,b=(i%2?.4:-.2);const d=mesh(new THREE.CircleGeometry(.11+(i%2)*.05,8),rock2,Math.sin(a)*.47*Math.cos(b),Math.sin(b)*.47,Math.cos(a)*.47*Math.cos(b),B);d.lookAt(d.position.clone().multiplyScalar(3))}
 const face=new THREE.Group();face.position.z=.4;B.add(face);
 const eyes=[-1,1].map(s=>{const e=new THREE.Group();e.position.set(.16*s,.1,.05);face.add(e);const w=mesh(new THREE.SphereGeometry(.13,10,8),white,0,0,0,e);w.scale.z=.6;
  const p=mesh(new THREE.SphereGeometry(.065,8,6),dark,0,0,.07,e);return{e,w,p}});
 const mouth=mesh(new THREE.TorusGeometry(.07,.025,6,10,Math.PI),dark,0,-.12,.08,face);mouth.rotation.z=Math.PI;
 const feet=[-1,1].map(s=>mesh(new THREE.SphereGeometry(.12,8,6),rock2,.18*s,-.5,.05,B));
 const tail=new THREE.Mesh(new THREE.ConeGeometry(.42,2.2,10,1,true),glow);tail.position.y=1.5;g.add(tail);tail.visible=false;
 const K={g,B,body,face,eyes,mouth,feet,tail,sq:0};
 K.anim=(dt,t,o={})=>{
  K.sq=Math.max(0,K.sq-dt*3);B.scale.set(1+K.sq*.3,1-K.sq*.35,1+K.sq*.3);
  tail.visible=!!o.fall;tail.scale.set(1,1+Math.sin(t*30)*.15,1);
  B.rotation.x=o.upside?Math.PI:o.spin?B.rotation.x+dt*12:0;B.rotation.z=o.wiggle?Math.sin(t*14)*.25:0;
  feet.forEach((f,i)=>{f.position.y=-.5+(o.wiggle?Math.sin(t*16+i*Math.PI)*.12:0)});
  const sq=o.scared?1.4:1;for(const e of eyes){e.w.scale.setScalar(sq);e.w.scale.z=.6;e.p.position.x=o.dizzy?Math.sin(t*9+e.e.position.x*9)*.04:0}
  mouth.scale.setScalar(o.pardon?1.7:1);mouth.rotation.z=o.pardon||o.happy?Math.PI:0;
 };
 return K;
}
function makeMeteorix(){
 const g=new THREE.Group();const B=new THREE.Group();B.position.y=1.1;g.add(B);
 const rock=lam(0xa8a3b2,{flatShading:true}),rock2=lam(0x837e8e,{flatShading:true}),white=lam(0xffffff),dark=lam(0x1c1a24),brow=lam(0xb3aebb,{flatShading:true}),pink=lam(0xff8fb1),crack=glowM(0xff8a3d);
 const ball=new THREE.Group();B.add(ball);
 mesh(new THREE.DodecahedronGeometry(1.05,1),rock,0,0,0,ball);
 // petits cratères et fissures de feu sur sa roche
 for(let i=0;i<11;i++){const u=(i*.618+.1)%1,a=i*2.4;const y=u*2-1,r=Math.sqrt(1-y*y);if(y>.1&&Math.abs(Math.sin(a))<.5&&Math.cos(a)>0)continue;
  const p=new THREE.Vector3(Math.cos(a)*r,y,Math.sin(a)*r).multiplyScalar(1.03);const d=mesh(new THREE.CircleGeometry(.14+(i%3)*.06,10),rock2,p.x,p.y,p.z,ball);d.lookAt(p.clone().multiplyScalar(3))}
 for(let i=0;i<6;i++){const a=i*1.05+.4,b=(i%3-1)*.5;const c=new THREE.Mesh(new THREE.BoxGeometry(.05,.05,.5),crack);const p=new THREE.Vector3(Math.cos(a)*Math.cos(b),Math.sin(b),Math.sin(a)*Math.cos(b)).multiplyScalar(1.06);
  if(p.z>.55&&Math.abs(p.x)<.6)continue;c.position.copy(p);c.lookAt(p.clone().multiplyScalar(2));c.rotateZ(i);c.rotateY(Math.PI/2);ball.add(c)}
 // le visage
 const face=new THREE.Group();face.position.z=.88;ball.add(face);
 const eyes=[-1,1].map(s=>{const e=new THREE.Group();e.position.set(.34*s,.22,.05);face.add(e);const w=mesh(new THREE.SphereGeometry(.26,14,10),white,0,0,0,e);w.scale.z=.6;
  const p=mesh(new THREE.SphereGeometry(.12,10,8),dark,0,-.02,.14,e);mesh(new THREE.SphereGeometry(.04,6,6),glowM(0xffffff),.05,.04,.22,e);return{e,w,p}});
 const brows=[-1,1].map(s=>{const b=mesh(new THREE.BoxGeometry(.42,.12,.16),brow,.34*s,.56,.04,face);b.rotation.z=-.25*s;return b});
 const mouth=mesh(new THREE.TorusGeometry(.2,.06,6,14,Math.PI),dark,0,-.25,.12,face);mouth.rotation.z=Math.PI;
 const tongue=mesh(new THREE.SphereGeometry(.1,8,6),pink,0,-.36,.12,face);tongue.visible=false;
 const arms=[-1,1].map(s=>mesh(new THREE.DodecahedronGeometry(.28,0),rock2,1.05*s,-.25,.2,B));
 const feet=[-1,1].map(s=>mesh(new THREE.DodecahedronGeometry(.3,0),rock2,.45*s,-1.05,.15,B));
 // la queue de feu (quand elle fonce ou qu’elle tombe du ciel)
 const tail=new THREE.Group();g.add(tail);tail.position.y=1.1;tail.visible=false;
 const t1=new THREE.Mesh(new THREE.ConeGeometry(.95,4.6,14,1,true),glowM(0xff7a2a,.75));t1.rotation.x=-Math.PI/2;t1.position.z=-2.6;tail.add(t1);
 const t2=new THREE.Mesh(new THREE.ConeGeometry(.6,3.2,12,1,true),glowM(0xffe07a,.8));t2.rotation.x=-Math.PI/2;t2.position.z=-1.9;tail.add(t2);
 const stars=new THREE.Group();stars.position.y=2.9;g.add(stars);stars.visible=false;
 for(let i=0;i<4;i++){const s=new THREE.Mesh(starGeo,starMat);s.scale.setScalar(.35);const a=i*Math.PI/2;s.position.set(Math.sin(a)*1.2,0,Math.cos(a)*1.2);stars.add(s)}
 const M={g,B,ball,face,eyes,brows,mouth,tongue,arms,feet,tail,stars,sq:0,shake:0,rollA:0};
 M.anim=(dt,t,o={})=>{
  M.sq=Math.max(0,M.sq-dt*2.5);M.shake=Math.max(0,M.shake-dt);
  if(o.roll){M.rollA+=dt*o.roll;ball.rotation.x=M.rollA}else{M.rollA=0;ball.rotation.x*=.85}
  tail.visible=!!o.fire;if(o.fire){tail.rotation.set(o.fireUp?-Math.PI/2:0,0,0);t1.scale.set(1,1+Math.sin(t*25)*.12,1);t2.material.opacity=.6+Math.sin(t*31)*.2}
  feet.forEach((f,i)=>{f.visible=!o.roll;f.position.y=-1.05+(o.walk?Math.max(0,Math.sin(t*10+i*Math.PI))*.15:0)});arms.forEach((a,i)=>{a.visible=!o.roll;a.position.y=-.25+(o.happy?Math.abs(Math.sin(t*8+i))*.35:0)});
  B.position.y=1.1+(o.hop?Math.abs(Math.sin(t*o.hop))*.7:0);
  B.rotation.z=o.dizzy?Math.sin(t*5)*.25:M.shake>0?Math.sin(t*40)*.25*M.shake:0;
  B.scale.set(1+M.sq*.25,1-M.sq*.3,1+M.sq*.25);
  const sl=o.sleep?.15:o.dizzy?.6:1;for(const e of eyes){e.w.scale.y=sl;e.p.scale.y=sl;e.p.position.x=o.dizzy?Math.sin(t*8+e.e.position.x*9)*.07:0}
  brows.forEach((b,i)=>{b.rotation.z=(i?1:-1)*(o.grumpy?-.35:o.happy?.35:.25)*(i?1:1)*(i?-1:1);b.position.y=.56+(o.happy?.06:0)});
  mouth.scale.setScalar(o.shout?1.8:1);mouth.rotation.z=o.happy||o.shout?Math.PI:0;tongue.visible=!!o.shout;
  stars.visible=!!o.dizzy;stars.rotation.y+=dt*3;
 };
 return M;
}
const MXT=MX.s.tr;
const mxTrial=()=>!MX.s.film||MX.s.friend?0:!MX.s.crys[0]?1:!MX.s.crys[1]?2:!MX.s.crys[2]?3:0;
function mxAsk(o,done){askQ(Object.assign({easy:false},o,{done:first=>{NOYAU.SAVE.stars+=first?3:1;updHUD();done&&done(first)}}))}
const mxV=(x,y,z)=>new THREE.Vector3(x,y,z);
const mxG=(x,z)=>mxV(x,H(x,z),z);
const mxNear=(p,r)=>Math.hypot(me.p.x-p[0],me.p.z-p[1])<r;
const mxHD=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
const MXS={rocks:[],asking:false,spawnT:2,lands:0,saidHint:false,active:false,kid:null,pileK:null,shieldT:0,testRocks:[]};
const MXF={p:new THREE.Vector3(),home:new THREE.Vector3(),st:'wait',t:0,dir:new THREE.Vector3(),spd:6,air:0,miss:0,rally:0,queue:[],decoy:null,introT:0,hold:0,said:{}};
let MXM=null;
const mxAC=()=>mxG(MXW.A[0],MXW.A[1]);
function mxDome(i){// un petit dôme de verre avec des fraisiers, et son bouclier
 const[x,z]=MXW.D[i];const g=new THREE.Group();g.position.copy(mxG(x,z));scene.add(g);
 const glass=new THREE.Mesh(new THREE.SphereGeometry(4,28,14,0,Math.PI*2,0,Math.PI/2),new THREE.MeshLambertMaterial({color:0xcfefff,transparent:true,opacity:.25,depthWrite:false,side:THREE.DoubleSide}));g.add(glass);
 mesh(new THREE.TorusGeometry(4,.25,8,36),lam(0xf5efe3),0,.2,0,g).rotation.x=Math.PI/2;
 for(let k=0;k<4;k++){const r=new THREE.Mesh(new THREE.TorusGeometry(4,.05,6,20,Math.PI/2),lam(0xf5efe3));r.rotation.set(0,k*Math.PI/2,Math.PI/2);g.add(r)}
 mesh(new THREE.CylinderGeometry(2.6,2.6,.35,16),lam(0x6b4a2e),0,.18,0,g);
 for(let k=0;k<5;k++){const a=k*1.25;const px=Math.sin(a)*1.6,pz=Math.cos(a)*1.6;mesh(new THREE.ConeGeometry(.45,.9,6),lam(0x3fae5a,{flatShading:true}),px,.75,pz,g);
  mesh(new THREE.SphereGeometry(.16,8,6),lam(0xff3b4e,{emissive:0x400010}),px+.25,.6,pz,g);mesh(new THREE.SphereGeometry(.13,8,6),lam(0xff3b4e,{emissive:0x400010}),px-.2,.7,pz-.15,g)}
 const lamp=new THREE.Mesh(new THREE.SphereGeometry(.3,10,8),new THREE.MeshBasicMaterial({color:0xff5a4f}));lamp.position.y=4.2;g.add(lamp);
 const sh=new THREE.Mesh(new THREE.SphereGeometry(5.4,28,16,0,Math.PI*2,0,Math.PI/2),new THREE.MeshBasicMaterial({color:0x7fe3ff,transparent:true,opacity:.18,depthWrite:false,side:THREE.DoubleSide,blending:THREE.AdditiveBlending}));g.add(sh);sh.visible=false;
 const ring=new THREE.Mesh(new THREE.RingGeometry(6.2,7,36),glowM(0x7fe3ff,.4));ring.rotation.x=-Math.PI/2;ring.position.y=.08;g.add(ring);ring.visible=false;
 addCol(x,z,4.3);
 return{g,glass,lamp,sh,ring,i,x,z,y:g.position.y,flash:0,wob:0};
}
if(IS_MOON){
 {const inZ=(x,z)=>MXW.D.some(([a,b])=>Math.hypot(x-a,z-b)<11)||MXW.F.some(([a,b])=>Math.hypot(x-a,z-b)<9)||Math.hypot(x-MXW.A[0],z-MXW.A[1])<20||Math.hypot(x-MXW.LR[0],z-MXW.LR[1])<9||Math.hypot(x-MXW.CH[0],z-MXW.CH[1])<14||Math.hypot(x-MXW.FV[0],z-MXW.FV[1])<12;
  for(const c of COL)if(inZ(c.x,c.z)&&!c.id)c.off=true;
  for(const im of scene.children.filter(o=>o.isInstancedMesh&&o.count===340)){const m=new THREE.Matrix4(),p=new THREE.Vector3(),q=new THREE.Quaternion(),sc=new THREE.Vector3();let ch=false;
   for(let i=0;i<im.count;i++){im.getMatrixAt(i,m);m.decompose(p,q,sc);if(sc.x>0&&inZ(p.x,p.z)){sc.set(0,0,0);m.compose(p,q,sc);im.setMatrixAt(i,m);ch=true}}if(ch)im.instanceMatrix.needsUpdate=true}}
 MXM=makeMeteorix();MXM.g.scale.setScalar(1.6);scene.add(MXM.g);MXM.g.visible=false;
 MXW.lair=makeLair(MXW.LR[0],MXW.LR[1],Math.atan2(MXW.A[0]-MXW.LR[0],MXW.A[1]-MXW.LR[1]),0xd8c2a8);MX.lair=MXW.lair;
 MXW.domes=[0,1,2].map(mxDome);
 // épreuve 2 : les trois champs de cratères tout neufs, cachés sous la poussière
 MXW.fields=MXW.F.map(([x,z],i)=>{const g=new THREE.Group();g.position.copy(mxG(x,z));scene.add(g);
  const cloud=new THREE.Group();g.add(cloud);const puffs=[];
  for(let j=0;j<9;j++){const s=new THREE.Mesh(new THREE.SphereGeometry(1.6+(j%3)*.4,10,8),new THREE.MeshLambertMaterial({color:0xa6a29a,transparent:true,opacity:.88,flatShading:true}));
   s.position.set(Math.sin(j*1.9)*(j%2?3.4:2),1.1+Math.abs(Math.cos(j*2.3))*1.1,Math.cos(j*1.9)*(j%2?3.4:2));cloud.add(s);puffs.push(s)}
  const holes=new THREE.Group();g.add(holes);
  return{g,cloud,puffs,holes,i,x,z,st:'dust',pop:0,M:null,kid:null,asking:false,kidY:0}});
 // épreuve 3 : la borne du bouclier, devant le dôme 3
 {const[x,z]=MXW.D[2];const toC=mxV(MXW.FV[0]-x,0,MXW.FV[1]-z).normalize();const px=x+toC.x*6.4,pz=z+toC.z*6.4;const g=new THREE.Group();g.position.copy(mxG(px,pz));scene.add(g);
  mesh(new THREE.BoxGeometry(1.4,1.6,1),lam(0xe9edf5),0,.8,0,g);const scr=new THREE.Mesh(new THREE.PlaneGeometry(1,.6),new THREE.MeshBasicMaterial({color:0x7fe3ff}));scr.position.set(0,1.2,.51);g.add(scr);
  const slot=mesh(new THREE.BoxGeometry(.5,.3,.5),lam(0x3b2f7a),0,1.75,0,g);
  const pile=new THREE.Group();pile.position.y=2.15;g.add(pile);mesh(new THREE.CylinderGeometry(.22,.22,.6,12),lam(0x52d36b,{emissive:0x174a20}),0,0,0,pile);mesh(new THREE.CylinderGeometry(.1,.1,.12,8),lam(0xdddddd),0,.36,0,pile);pile.visible=false;
  g.rotation.y=Math.atan2(toC.x,toC.z);addCol(px,pz,1);
  const ring=new THREE.Mesh(new THREE.RingGeometry(1.6,2.1,28),glowM(0x7fe3ff,.45));ring.rotation.x=-Math.PI/2;ring.position.y=.08;g.add(ring);
  MXW.con={g,scr,pile,ring,x:px,z:pz}}
 // la pile volée (le Caillounet qui file avec)
 {const K=makeCaillou({col:0x9a96a3});K.g.visible=false;scene.add(K.g);const pile=new THREE.Group();mesh(new THREE.CylinderGeometry(.18,.18,.5,12),lam(0x52d36b,{emissive:0x174a20}),0,0,0,pile);pile.position.set(0,1.25,0);pile.rotation.z=.4;K.g.add(pile);
  MXS.pileK={K,p:new THREE.Vector3(),v:new THREE.Vector3(),air:0,vy:0,t:0,asking:false}}
 // session 2 : les trois Caillounets gardiens, sur le chemin du cratère
 {const A=MXW.A;const base=Math.atan2(MXW.FV[0]-A[0],MXW.FV[1]-A[1]);
  MXW.gates=[-.55,0,.55].map((da,i)=>{const a=base+da;const x=A[0]+Math.sin(a)*17,z=A[1]+Math.cos(a)*17;const K=makeCaillou({col:0x9d93a8});K.g.scale.setScalar(1.6);K.g.position.copy(mxG(x,z));scene.add(K.g);K.g.visible=false;
   const ring=new THREE.Mesh(new THREE.RingGeometry(1.5,2,24),glowM(0xffb36b,.45));ring.rotation.x=-Math.PI/2;ring.position.copy(mxG(x,z)).add(mxV(0,.08,0));scene.add(ring);ring.visible=false;
   return{K,ring,i,x,z,home:mxG(x,z),b:{p:mxG(x,z),st:'idle',dir:new THREE.Vector3(),spd:4,t:0,air:0},asking:false,cool:0}})}
 // l’anneau vert « Maintenant ! » autour du chevalier quand une balle arrive
 {const r=new THREE.Mesh(new THREE.RingGeometry(4.3,4.9,36),glowM(0x52d36b,.5));r.rotation.x=-Math.PI/2;scene.add(r);r.visible=false;MXW.zone=r}
}

/* ---------- Une balle qui roule vers le chevalier (gardiens et combat) ---------- */
const mxSlow=()=>AGE()<=6?.55:AGE()<=8?.7:.8;// au ralenti lunaire quand elle arrive près de toi
function mxServe(b,spd){const d=mxV(me.p.x-b.p.x,0,me.p.z-b.p.z);if(d.lengthSq()<.01)d.set(1,0,0);b.dir.copy(d.normalize());b.st='serve';b.t=0;b.spd=spd;b.air=0;MSFX.whoosh()}
// renvoie 'miss' (elle t’a bousculé), 'past' (elle est passée) ou rien
function mxBallUpd(b,dt,rad,hold){
 if(b.st!=='serve')return null;b.t+=dt;const d=mxHD(b.p,me.p);
 // elle rectifie un peu sa course vers toi (les petits ont toujours une vraie chance)
 const to=mxV(me.p.x-b.p.x,0,me.p.z-b.p.z);if(to.lengthSq()>.01&&d>3)b.dir.lerp(to.normalize(),Math.min(1,dt*.8)).normalize();
 let sp=b.spd*(d<7?mxSlow():1);if(hold&&d<5.2)sp=0;// aide : elle s’arrête devant toi
 b.p.addScaledVector(b.dir,sp*dt);b.p.y=H(b.p.x,b.p.z);b.air=Math.abs(Math.sin(b.t*3.2))*.6;
 if(d<rad+.7&&me.p.y-b.p.y<2.6)return'miss';
 if(b.t>9)return'past';
 return null;
}
const mxInZone=(b,rad)=>b.st==='serve'&&mxHD(b.p,me.p)<reach()+rad+1.3;
function mxBump(from){// la balle te bouscule tout doucement (jamais de cœur perdu)
 const d=me.p.clone().sub(from);d.y=0;if(d.lengthSq()<.01)d.set(1,0,0);d.normalize();me.v.x=d.x*7;me.v.z=d.z*7;me.v.y=4;me.ground=false;
 MSFX.pardon();floatText(pick(['Pardon !','Oups, pardon !','Pouf ! Pardon !']),me.p.clone().add(mxV(0,2.6,0)),'#ffb36b');burst(me.p.clone().add(mxV(0,1,0)),0xa6a29a,24,4);
}

/* ---------- Épreuve 1 : le dôme 1, renvoyer les Caillounets au ciel ---------- */
const MX1_NEED=6;// trois questions : après 2, 4 et 6 cailloux renvoyés
const mx1Fall=()=>(AGE()<=6?6.6:AGE()<=8?5.4:4.6)*(MXS.lands>=3?1.3:1);
function mx1Spawn(){
 const D=MXW.domes[0];const toMe=Math.atan2(me.p.x-D.x,me.p.z-D.z);const a=toMe+(Math.random()-.5)*1.6,r=5.5+Math.random()*2;
 const x=D.x+Math.sin(a)*r,z=D.z+Math.cos(a)*r;const K=makeCaillou();K.g.scale.setScalar(1.3);scene.add(K.g);
 const ring=new THREE.Mesh(new THREE.RingGeometry(.9,1.3,24),glowM(0xff5a4f,.5));ring.rotation.x=-Math.PI/2;ring.position.copy(mxG(x,z)).add(mxV(0,.08,0));scene.add(ring);
 const c={K,ring,p:mxG(x,z),y:24,T:mx1Fall(),t:0,st:'fall',vy:0,vx:0,vz:0};K.g.position.copy(c.p).add(mxV(0,c.y,0));MXS.rocks.push(c);MSFX.whoosh();
 if(Math.random()<.5)setTimeout(()=>{if(c.st==='fall')floatText('Pardon ! Pardon !',c.K.g.position.clone().add(mxV(0,1.5,0)),'#ffb36b')},700);
}
function mx1Clear(){for(const c of MXS.rocks){scene.remove(c.K.g);scene.remove(c.ring)}MXS.rocks.length=0}
function mx1Return(c){
 if(c.st!=='fall')return;c.st='up';c.t=0;c.vy=16;const o=c.p.clone().sub(MXW.domes[0].g.position);o.y=0;o.normalize();c.vx=o.x*5;c.vz=o.z*5;
 NOYAU.SFX.hit();MSFX.pong();MSFX.pardon();c.K.sq=1;burst(c.K.g.position.clone(),0xffb36b,30,6);burst(c.K.g.position.clone(),0x9ff3ff,16,4);
 floatText(Q.cos.hand==='raquette'?'PONG ! Pardon !':pick(['Pardon !','Désolé ! Pardon !','Pardoooon !']),c.K.g.position.clone().add(mxV(0,1.8,0)),'#ffb36b');scene.remove(c.ring);
 MXT.d1++;save();MXS.lands=0;setObjective();
 if(MXT.d1%2===0&&MXT.q1<MXT.d1/2)mx1Question();
 else if(MXT.d1===1)say('Bravo ! Il repart dans le ciel en criant « Pardon ! ». Continue !');
}
function mx1Question(){
 MXS.asking=true;const n=MXT.q1;
 setTimeout(()=>{for(const c of MXS.rocks)if(c.st==='fall'){c.st='up';c.vy=10;c.vx=0;c.vz=0;scene.remove(c.ring)}
  say(n===0?'Super ! Les Caillounets s’arrêtent pour souffler… Une question pour recharger ton épée !':n===1?'Encore deux renvoyés ! Une question !':'Le ciel est calme… Dernière question pour le dôme 1 !');
  setTimeout(()=>mxAsk({kind:['m','sp','m'][n],title:`🛡️ Le dôme 1 · question ${n+1}/3`},()=>{MXS.asking=false;MXT.q1=n+1;save();MXS.spawnT=2.2;
   if(MXT.q1>=3)mx1Done();else say(`Les Caillounets reviennent ! Encore ${MX1_NEED-MXT.d1} à renvoyer.`);setObjective()}),1400)},700);
}
function mx1Done(){
 mx1Clear();const D=MXW.domes[0];D.sh.visible=true;MSFX.shieldUp();
 say('Les Caillounets, tout penauds, te rendent la pile du dôme 1 : « Pardon ! » Le bouclier se rallume !');
 monGiveCrystal(MX,0,D.g.position.clone().add(mxV(0,5,0)),'Épreuve 2 : au dôme 2, des cailloux sont tombés et ont fait des cratères tout neufs. Souffle la poussière et compte-les !');
}
function mx1Upd(dt,t){
 const on=mxTrial()===1&&MXT.q1<3;const D=MXW.domes[0];
 MXS.active=on&&mxNear(MXW.D[0],24)&&NOYAU.state==='play'&&!NOYAU.cut&&!me.car;
 if(MXS.active&&!MXS.asking&&MXT.q1<3){
  MXS.spawnT-=dt;const max=AGE()<=6?1:2;
  if(Math.floor(MXT.d1/2)>MXT.q1){mx1Question();return}
  if(MXT.d1<MX1_NEED&&MXS.spawnT<=0&&MXS.rocks.filter(c=>c.st==='fall').length<max){mx1Spawn();MXS.spawnT=AGE()<=6?2.4:1.8}
  if(!MXS.saidHint){MXS.saidHint=true;say('Les Caillounets tombent sur le dôme ! Mets-toi sous le cercle rouge et frappe le caillou avec ton épée quand il arrive tout près !')}}
 for(let i=MXS.rocks.length-1;i>=0;i--){const c=MXS.rocks[i];c.t+=dt;const K=c.K;
  if(c.st==='fall'){const k=Math.min(1,c.t/c.T);c.y=24*(1-k);K.g.position.copy(c.p).add(mxV(0,c.y,0));K.anim(dt,t,{fall:1,scared:c.y<6,pardon:c.y<4});K.g.rotation.y+=dt*2;
   c.ring.material.opacity=.25+k*.5;c.ring.scale.setScalar(1.2-k*.4);
   if(c.y<5&&!c.said){c.said=1;floatText('Pardon !',K.g.position.clone().add(mxV(0,1.4,0)),'#ffb36b');MSFX.pardon()}
   if(k>=1){c.st='land';c.t=0;scene.remove(c.ring);MSFX.rumble();burst(c.p.clone().add(mxV(0,.4,0)),0xa6a29a,26,5);D.flash=1;D.wob=1;MXS.lands++;
    floatText(pick(['Pouc ! Pardon !','Oups ! Pardon !','Toc ! Pardon !']),c.p.clone().add(mxV(0,2,0)),'#ffb36b');
    if(MXS.lands===2)say('Oups ! Celui-là est tombé. Ce n’est pas grave ! Cours sous le cercle rouge et frappe quand le caillou arrive en bas.')}}
  else if(c.st==='up'){c.vy-=4*dt;K.g.position.x+=c.vx*dt;K.g.position.z+=c.vz*dt;K.g.position.y+=c.vy*dt;K.anim(dt,t,{spin:1,pardon:1});if(c.t>3.5){scene.remove(K.g);MXS.rocks.splice(i,1)}}
  else{K.anim(dt,t,{dizzy:1,pardon:1});K.g.position.copy(c.p);if(c.t>1.4){K.g.position.y+=(c.t-1.4)*6;K.g.position.x+=(c.t-1.4)*3}if(c.t>3){scene.remove(K.g);MXS.rocks.splice(i,1)}}}
 D.flash=Math.max(0,D.flash-dt*2);D.glass.material.opacity=.25+D.flash*.35;D.wob=Math.max(0,D.wob-dt*3);D.glass.scale.set(1+Math.sin(D.wob*30)*D.wob*.03,1,1);
}
function mx1Strike(R){
 let best=null,bd=1e9;for(const c of MXS.rocks){if(c.st!=='fall')continue;const d=Math.hypot(c.p.x-me.p.x,c.p.z-me.p.z),h=c.y+c.p.y-me.p.y;if(d<R+1.6&&h<5.5&&d<bd){bd=d;best=c}}
 if(best){mx1Return(best);return true}return false;
}

/* ---------- Épreuve 2 : les cratères tout neufs du dôme 2 ---------- */
function mxCountQ(i){// un champ de cratères selon l’âge (les mêmes groupes sont dessinés dans la question)
 const a=AGE();let groups,txt,say_,full;
 if(a<=5){const n=rint(3,5);groups=[n];txt='Combien de cratères ?';say_='Compte les cratères tout neufs. Combien y en a-t-il ?';full=`Il y a ${n} cratères ! Un caillou, un cratère.`}
 else if(a<=6){const n=rint(5,8);groups=[n];txt='Combien de cratères ?';say_='Compte bien les cratères tout neufs. Combien y en a-t-il ?';full=`Il y a ${n} cratères ! Un caillou, un cratère.`}
 else if(a<=8){const g=a<=7?rint(2,3):rint(3,4),k=a<=7?rint(2,4):rint(3,5);groups=Array(g).fill(k);txt=`${g} groupes de ${k} : combien ?`;say_=`Il y a ${g} groupes de ${k} cratères. Combien de cratères en tout ?`;full=`${g} groupes de ${k}, ça fait ${g*k} cratères !`}
 else{const r=rint(3,5),c=rint(4,6);groups=Array(r).fill(c);txt=`${r} rangées de ${c} : combien ?`;say_=`Les cratères font ${r} rangées de ${c}. Combien de cratères en tout ?`;full=`${r} rangées de ${c}, ${r} fois ${c}, ça fait ${r*c} cratères !`}
 const ans=groups.reduce((s,x)=>s+x,0);
 return{txt,say:say_,ans,dots:groups,full,cid:'ext'};
}
function mxBuildHoles(f){// dessine les cratères du champ : en vrac, en groupes ou en rangées
 while(f.holes.children.length)f.holes.remove(f.holes.children[0]);const G=f.M.dots;const pts=[];
 if(G.length===1){const n=G[0];for(let k=0;k<n;k++){const a=k/n*Math.PI*2+.3,r=n<=5?2.4:k%2?3.6:2;pts.push([Math.sin(a)*r,Math.cos(a)*r])}}
 else if(AGE()>=9){const r=G.length,c=G[0];for(let i=0;i<r;i++)for(let j=0;j<c;j++)pts.push([(j-(c-1)/2)*1.9,(i-(r-1)/2)*1.9])}
 else{const g=G.length,k=G[0];for(let i=0;i<g;i++){const a=i/g*Math.PI*2,cx=Math.sin(a)*3.6,cz=Math.cos(a)*3.6;for(let j=0;j<k;j++){const b=j/k*Math.PI*2;pts.push([cx+Math.sin(b)*(k>1?.95:0),cz+Math.cos(b)*(k>1?.95:0)])}}}
 const rimM=lam(0xb9b5ae,{flatShading:true}),holeM=new THREE.MeshBasicMaterial({color:0x26242c}),glow=glowM(0xffb36b,.55);
 pts.forEach(([x,z],k)=>{const wx=f.x+x,wz=f.z+z,y=H(wx,wz)-f.g.position.y;const c=new THREE.Group();c.position.set(x,y+.05,z);f.holes.add(c);
  const rim=mesh(new THREE.TorusGeometry(.42,.13,6,14),rimM,0,0,0,c);rim.rotation.x=Math.PI/2;
  const h=new THREE.Mesh(new THREE.CircleGeometry(.4,14),holeM);h.rotation.x=-Math.PI/2;h.position.y=.02;c.add(h);
  const gl=new THREE.Mesh(new THREE.RingGeometry(.55,.72,18),glow);gl.rotation.x=-Math.PI/2;gl.position.y=.04;c.add(gl)});
 f.center=pts[Math.floor(pts.length/2)];
}
const mxFieldNext=()=>MXW.fields.find(f=>!MXT.field[f.i])||null;
function mxFieldHit(f){
 if(!f||f.asking||MXT.field[f.i]||mxTrial()!==2||f!==mxFieldNext())return;
 if(f.st==='dust'){// la poussière s’envole : les cratères apparaissent
  f.st='open';f.pop=1;f.asking=true;MSFX.sneeze();MSFX.rumble();burst(f.g.position.clone().add(mxV(0,1.5,0)),0xa6a29a,70,8);floatText('Pfffou !',f.g.position.clone().add(mxV(0,4.5,0)),'#fff');
  f.M=mxCountQ(f.i);mxBuildHoles(f);
  const K=makeCaillou();K.g.scale.setScalar(1.1);K.g.position.copy(mxG(f.x+f.center[0],f.z+f.center[1])).add(mxV(0,.15,0));scene.add(K.g);f.kid=K;
  say(f.i===0?'Des cratères tout neufs ! Chaque caillou qui tombe fait un cratère. Et regarde au milieu : un Caillounet planté la tête en bas, les pieds en l’air ! Hi hi ! Compte les cratères.':f.i===1?'Encore des cratères ! Et encore un Caillounet coincé la tête en bas ! Compte bien.':'Le dernier champ de cratères ! Compte-les.');
  setTimeout(()=>MSFX.haha&&MSFX.haha(),1600);
  setTimeout(()=>mxAsk({kind:'m',M:f.M,title:`🕳️ Les cratères ${f.i+1}/3`},()=>{f.asking=false;f.st='kid';MXT.cnt[f.i]=true;save();
   say('Maintenant, tire le Caillounet de son trou : un petit coup d’épée !');setObjective()}),3600);
  return}
 if(f.st==='kid'){// on décoince le Caillounet
  f.st='done';MXT.field[f.i]=true;save();const K=f.kid;f.kidT=0.01;MSFX.plop?MSFX.plop():MSFX.pop();MSFX.pardon();K.sq=1;
  burst(K.g.position.clone().add(mxV(0,.6,0)),0xffb36b,30,5);floatText('Plop ! Pardon… et merci !',K.g.position.clone().add(mxV(0,2.4,0)),'#ffb36b');
  if(mxFieldNext())say('Plop ! Il est libre ! Il dit « Pardon… et merci ! ». Va au champ de cratères suivant.');
  else{const D=MXW.domes[1];D.sh.visible=true;MSFX.shieldUp();
   setTimeout(()=>{say('Les Caillounets décoincés te rendent la pile du dôme 2 ! Le bouclier se rallume.');
    monGiveCrystal(MX,1,D.g.position.clone().add(mxV(0,5,0)),'Épreuve 3 : au dôme 3, le bouclier n’a plus de pile. Va à la borne bleue devant le dôme !')},900)}
  setObjective()}
}
function mxFieldsUpd(dt,t){
 const on=mxTrial()===2;
 for(const f of MXW.fields){
  const show=on||f.st!=='dust'&&!MXT.field[f.i];
  if(f.pop>0){f.pop=Math.max(0,f.pop-dt*1.1);f.cloud.scale.setScalar(1+(1-f.pop)*1.6);f.puffs.forEach(p=>p.material.opacity=.88*f.pop)}
  f.cloud.visible=on&&f.st==='dust'||f.pop>0;if(f.cloud.visible&&f.st==='dust'){f.cloud.scale.setScalar(1);f.puffs.forEach((p,j)=>{p.material.opacity=.88;p.position.y=1.1+Math.abs(Math.cos(j*2.3))*1.1+Math.sin(t*1.4+j)*.15})}
  f.holes.visible=f.st!=='dust'&&(on||MX.s.friend||MX.s.crys[1]);
  if(f.kid){const K=f.kid;if(f.kidT){f.kidT+=dt;K.anim(dt,t,{spin:1,pardon:1});K.g.position.y+=dt*(8-f.kidT*4);K.g.position.x+=dt*2;if(f.kidT>2.6){scene.remove(K.g);f.kid=null}}
   else K.anim(dt,t,{upside:1,wiggle:1})}
  void show;
 }
}

/* ---------- Épreuve 3 : le bouclier du dôme 3 ---------- */
function mx3Console(){
 if(mxTrial()!==3||MXT.droid||MXS.asking||performance.now()<(MXS.conT||0)||!$('modal').classList.contains('hide'))return;MXS.conT=performance.now()+3000;NOYAU.SFX.tap();
 say('La borne du bouclier ! La pile de secours est de l’autre côté du champ de cailloux. Programme le droïde porte-pile pour aller la chercher !');
 setTimeout(()=>openDroid(()=>{MXT.droid=true;save();NOYAU.SFX.unlock();burst(MXW.con.g.position.clone().add(mxV(0,2,0)),0x7fe3ff,40,6);mx3Steal();setObjective()},'🔋 Le droïde porte-pile'),1600);
}
function mx3Steal(){// le gag : un Caillounet tombe pile sur la pile… et repart avec !
 const P=MXS.pileK;const C=MXW.con;P.p.copy(mxG(C.x,C.z)).add(mxV(1.5,0,1.5));P.v.set(0,0,0);P.air=6;P.vy=-1;P.t=0;P.K.g.visible=true;P.K.g.scale.setScalar(1.3);
 C.pile.visible=true;floatText('La pile !',C.g.position.clone().add(mxV(0,3.2,0)),'#52d36b');
 say('Le droïde a rapporté la pile ! Oh non… un Caillounet tombe dessus… « Pardon ! »… et il repart avec la pile en rebondissant ! Rattrape-le avec ton épée !');
 setTimeout(()=>{C.pile.visible=false;MSFX.pardon();floatText('Pardon !',C.g.position.clone().add(mxV(0,3,0)),'#ffb36b')},1500);
}
const mx3Spd=()=>AGE()<=6?3:AGE()<=8?3.8:4.4;
function mx3PileUpd(dt,t){
 const P=MXS.pileK;if(!P)return;const on=mxTrial()===3&&MXT.droid&&!MXT.pile;P.K.g.visible=on||P.asking;if(!P.K.g.visible)return;
 if(P.p.lengthSq()<1)P.p.copy(mxG(MXW.CH[0],MXW.CH[1]));
 if(!P.asking&&NOYAU.state==='play'){
  const dx=P.p.x-me.p.x,dz=P.p.z-me.p.z,d=Math.hypot(dx,dz);let ax=0,az=0;
  if(d<9&&d>.01){ax=dx/d;az=dz/d}else{P.t+=dt;ax=Math.sin(P.t*.5)*.5;az=Math.cos(P.t*.4)*.5}
  const hx=P.p.x-MXW.CH[0],hz=P.p.z-MXW.CH[1],hr=Math.hypot(hx,hz);if(hr>12){ax-=hx/hr*1.6;az-=hz/hr*1.6}
  const sp=d<9?mx3Spd():1.3;P.v.x+=(ax*sp-P.v.x)*Math.min(1,dt*2.5);P.v.z+=(az*sp-P.v.z)*Math.min(1,dt*2.5);P.p.x+=P.v.x*dt;P.p.z+=P.v.z*dt;P.p.y=H(P.p.x,P.p.z);
  P.vy-=4*dt;P.air+=P.vy*dt;if(P.air<=0){P.air=0;P.vy=d<9?3:1.5;P.K.sq=.6;if(d<12&&Math.random()<.35){MSFX.pardon();floatText('Pardon !',P.p.clone().add(mxV(0,2.6,0)),'#ffb36b')}}}
 P.K.g.position.copy(P.p);P.K.g.position.y+=P.air;const sp=Math.hypot(P.v.x,P.v.z);if(sp>.3)P.K.g.rotation.y=Math.atan2(P.v.x,P.v.z);
 P.K.anim(dt,t,{pardon:P.asking||P.air>1,happy:P.asking});
}
function mx3Catch(){
 const P=MXS.pileK;if(P.asking||MXT.pile||!MXT.droid||mxTrial()!==3)return;P.asking=true;P.v.set(0,0,0);P.air=0;
 NOYAU.SFX.hit();MSFX.pardon();P.K.sq=1;burst(P.p.clone().add(mxV(0,1,0)),0xffb36b,30,5);floatText('Attrapé ! Pardon !',P.p.clone().add(mxV(0,3,0)),'#ffb36b');
 say('Attrapé ! Le Caillounet dit « Pardon ! ». Il te rend la pile si tu réponds à sa question.');
 setTimeout(()=>mxAsk({kind:'m',title:'🔋 La question du Caillounet'},()=>{P.asking=false;MXT.pile=true;save();MSFX.pardon();
  const K=P.K;let k=0;const fly=()=>{k+=.016;K.g.position.y+=.25;K.g.position.x+=.1;if(k<1.6)requestAnimationFrame(fly);else K.g.visible=false};fly();
  say('Il te rend la pile ! Maintenant, retourne à la borne : il faut écrire le mot de passe du bouclier.');setObjective()}),1300);
}
function mx3Password(){
 if(mxTrial()!==3||!MXT.pile||MXT.pw||MXS.asking)return;MXS.asking=true;MXW.con.pile.visible=true;NOYAU.SFX.tap();
 say('Tu remets la pile dans la borne. Clic ! Le bouclier demande son mot de passe : écris le mot !');
 setTimeout(()=>mxAsk({kind:'sp',title:'🔑 Le mot de passe du bouclier'},()=>{MXS.asking=false;MXT.pw=true;save();mx3Shield();setObjective()}),1500);
}
function mx3Shield(){// le bouclier s’allume, et les cailloux rebondissent dessus : BOING ! Pardon !
 const D=MXW.domes[2];D.sh.visible=true;D.sh.scale.setScalar(.01);MSFX.shieldUp();MXS.shieldT=0.01;
 say('Le bouclier s’allume ! Regarde… les Caillounets tombent dessus et rebondissent : BOING ! Pardon ! BOING ! Pardon !');
 MXS.testRocks=[0,1,2].map(k=>{const K=makeCaillou();K.g.scale.setScalar(1.2);const a=k*2.1;K.g.position.copy(D.g.position).add(mxV(Math.sin(a)*2,22+k*6,Math.cos(a)*2));scene.add(K.g);return{K,a,vy:-7,st:'fall',t:0}});
 setTimeout(()=>{MXT.shield=true;save();monGiveCrystal(MX,2,D.g.position.clone().add(mxV(0,5,0)),'')},6500);
}
function mx3ShieldUpd(dt,t){
 const D=MXW.domes[2];if(MXS.shieldT>0&&MXS.shieldT<1){MXS.shieldT=Math.min(1,MXS.shieldT+dt*.8);D.sh.scale.setScalar(MXS.shieldT)}
 for(let i=MXS.testRocks.length-1;i>=0;i--){const r=MXS.testRocks[i];r.t+=dt;const K=r.K;
  if(r.st==='fall'){K.g.position.y+=r.vy*dt;K.anim(dt,t,{fall:1,scared:1});if(K.g.position.y<D.y+5.6){r.st='up';r.vy=11;MSFX.boingp?MSFX.boingp():NOYAU.SFX.boing();MSFX.pardon();burst(K.g.position.clone(),0x7fe3ff,30,5);floatText('BOING ! Pardon !',K.g.position.clone().add(mxV(0,1.6,0)),'#7fe3ff')}}
  else{r.vy-=4*dt;K.g.position.y+=r.vy*dt;K.g.position.x+=Math.sin(r.a)*4*dt;K.g.position.z+=Math.cos(r.a)*4*dt;K.anim(dt,t,{spin:1,pardon:1});if(r.t>6){scene.remove(K.g);MXS.testRocks.splice(i,1)}}}
}

/* ---------- Le film d’annonce (~21 s) ---------- */
function meteorixIntro(){
 const v=mxV;const M=MXM;const C=mxG(MXW.FV[0],MXW.FV[1]);const Ds=MXW.domes.map(d=>d.g.position.clone());
 const BP=C.clone().add(v(-3,2.3,4));const toC=v(C.x-Ds[0].x,0,C.z-Ds[0].z).normalize();
 const LAND=C.clone().add(v(3,0,-2));LAND.y=H(LAND.x,LAND.z);const OUT=mxAC();
 const fall=[];const addFall=(x,z,delay)=>{const K=makeCaillou();K.g.scale.setScalar(1.2);K.g.position.set(x,H(x,z)+26,z);scene.add(K.g);K.g.visible=false;fall.push({K,x,z,delay,y:26,done:false})};
 Ds.forEach((d,i)=>{addFall(d.x+5,d.z+3,.2+i*.7);addFall(d.x-4,d.z+4,.6+i*.7)});
 M.g.visible=false;M.g.scale.setScalar(1.6);M.g.position.copy(LAND).add(v(-30,60,20));
 let mAir=true,piles=0;MXW.domes.forEach(d=>{d.sh.visible=true;d.sh.scale.setScalar(1)});
 const shout=(p,txt)=>floatText(txt,p.clone().add(v(0,1.6,0)),'#ffb36b');
 playFilm([
  {d:4.4,on(){say('Bip : « Regarde, chevalier ! Mes trois dômes-serres, avec leurs boucliers ! Dedans, je fais pousser des fraises de l’espace ! »');MSFX.bipr&&MSFX.bipr()},
   upd(k,dt){const t=performance.now()/1000;bip.position.copy(BP).add(v(0,Math.abs(Math.sin(t*5))*.15,0))},
   cam:k=>{const a=Math.atan2(toC.x,toC.z)+.4+k*.5;return[C.clone().add(v(Math.sin(a)*24,9-k*2,Math.cos(a)*24)),C.clone().add(v(0,1.5,0))]},snap:true},
  {d:4.6,on(){say('Oh ! Des petits cailloux tombent du ciel… et ils crient « Pardon ! Pardon ! » en tombant ! Ha ha !');setTimeout(()=>MSFX.haha&&MSFX.haha(),2200)},
   upd(k,dt){const t=performance.now()/1000;bip.position.copy(BP).add(v(0,Math.abs(Math.sin(t*7))*.2,0));const tt=k*4.6;
    for(const f of fall){if(f.done||tt<f.delay)continue;f.K.g.visible=true;f.y-=dt*14;f.K.g.position.y=H(f.x,f.z)+Math.max(0,f.y);f.K.anim(dt,t,{fall:1,scared:1,pardon:1});
     if(f.y<9&&!f.said){f.said=1;shout(f.K.g.position,'Pardon !');MSFX.pardon()}
     if(f.y<=0){f.done=true;burst(f.K.g.position.clone(),0xa6a29a,20,4);MSFX.rumble();f.K.g.visible=false;shout(f.K.g.position,'Pouc ! Pardon !')}}},
   cam:k=>[C.clone().add(v(-14,6,18)),C.clone().add(v(0,6+k*3,0))],snap:true},
  {d:4.6,on(){MSFX.whoosh();say('Et là… une GROSSE boule de feu ! BOUM ! C’est Météorix, la pluie de cailloux vivante !');setTimeout(()=>{mAir=false;MSFX.boom();NOYAU.camShake=1;film.shake=1;bigText('Météorix !');
    burst(LAND.clone().add(v(0,1,0)),0xa6a29a,90,10);burst(LAND.clone().add(v(0,1,0)),0xff8a3d,50,8);setTimeout(()=>MSFX.meteo(),600)},1700)},
   upd(k,dt){const t=performance.now()/1000;M.g.visible=true;
    if(mAir){const q=Math.min(1,k/.37);M.g.position.copy(LAND.clone().add(v(-30*(1-q),60*(1-q),20*(1-q))));M.g.rotation.y=Math.atan2(30,-20);M.anim(dt,t,{roll:12,fire:1})}
    else{M.g.position.copy(LAND);M.g.rotation.y=Math.atan2(BP.x-LAND.x,BP.z-LAND.z);M.anim(dt,t,{shout:k>.6,happy:k>.6,hop:k>.6?3:0})}bip.position.copy(BP)},
   cam:k=>[LAND.clone().add(v(-10,4,12)),LAND.clone().add(v(0,2.5+(1-Math.min(1,k*2.7))*20,0))],snap:true},
  {d:4.8,on(){say('« Je veux JOUER ! » Elle saute sur les dômes… et elle gobe les piles des boucliers ! GLOUPS ! GLOUPS ! GLOUPS !');
    [0,1,2].forEach(i=>setTimeout(()=>{MXW.domes[i].sh.visible=false;piles++;MSFX.hips();burst(Ds[i].clone().add(v(0,5,0)),0x7fe3ff,30,5);floatText('Gloups !',Ds[i].clone().add(v(0,7,0)),'#7fe3ff')},700+i*1100));
    setTimeout(()=>{MSFX.hips();shout(M.g.position.clone().add(v(0,3,0)),'HIPS ! … Pardon !');MSFX.pardon()},4100)},
   upd(k,dt){const t=performance.now()/1000;const i=Math.min(2,Math.floor(k*3.2));const to=Ds[i].clone().add(v(0,5.6,0));M.g.position.lerp(to,Math.min(1,dt*4));
    M.anim(dt,t,{hop:4,happy:1,shout:k>.85});M.g.rotation.y+=dt*3;bip.position.copy(BP).add(v(0,Math.abs(Math.sin(t*9))*.2,0))},
   cam:k=>[C.clone().add(v(15,9,15)),M.g.position.clone().lerp(C,.3).add(v(0,1.5,0))],snap:true},
  {d:3.4,on(){MSFX.whoosh();say('Bip : « Mes boucliers ! » Elle file en roulant vers son cratère, au sud-est. Épreuve 1 : protège le premier dôme des Caillounets !')},
   upd(k,dt){const t=performance.now()/1000;const d=OUT.clone().sub(M.g.position);d.y=0;if(d.length()>1)M.g.position.addScaledVector(d.normalize(),dt*16);M.g.position.y=H(M.g.position.x,M.g.position.z);
    M.g.rotation.y=Math.atan2(d.x,d.z);M.anim(dt,t,{roll:14,fire:1});if(Math.random()<dt*10)burst(M.g.position.clone().add(v(0,.4,0)),0xa6a29a,4,2);bip.position.copy(BP)},
   cam:k=>[C.clone().add(v(-6,7,10)),M.g.position.clone().add(v(0,2,0))]}
 ],()=>{for(const f of fall)scene.remove(f.K.g);MX.s.film=true;save();MX.start();setObjective()});
}
MX.ready=()=>IS_MOON&&WS.intro&&monAfter(PO)&&!tour.on&&!boss.on&&!cine.on;
MX.intro=()=>meteorixIntro();

/* ---------- Placement selon l’avancée ---------- */
function mxPlace(){
 if(!IS_MOON)return;const C=MXM;C.g.scale.setScalar(1.6);C.stars.visible=false;
 if(!MX.s.film){C.g.visible=false;return}
 C.g.visible=true;const L=MXW.lair;const p=new THREE.Vector3(L.front[0],0,L.front[1]);
 if(MX.s.friend){p.addScaledVector(L.fwd,3).add(new THREE.Vector3(L.fwd.z*4,0,-L.fwd.x*4));C.g.scale.setScalar(1.15)}
 p.y=H(p.x,p.z);C.g.position.copy(p);C.g.rotation.y=Math.atan2(L.fwd.x,L.fwd.z);
}
function mxShields(){if(!IS_MOON)return;MXW.domes.forEach(d=>{d.sh.scale.setScalar(1);d.sh.visible=!MX.s.film||MX.s.friend||!!MX.s.crys[d.i]})}
MX.start=()=>{
 if(!IS_MOON)return;const L=MXW.lair;
 mx1Clear();MXS.asking=false;MXS.spawnT=2;MXS.lands=0;MXS.saidHint=false;MXS.shieldT=0;
 for(const r of MXS.testRocks)scene.remove(r.K.g);MXS.testRocks=[];
 MXW.fields.forEach(f=>{f.asking=false;f.pop=0;if(f.kid){scene.remove(f.kid.g);f.kid=null}f.kidT=0;
  if(MXT.field[f.i]){f.st='done';if(!f.M){f.M=mxCountQ(f.i);mxBuildHoles(f)}}
  else if(MXT.cnt[f.i]){f.st='kid';f.M=f.M||mxCountQ(f.i);mxBuildHoles(f);const K=makeCaillou();K.g.scale.setScalar(1.1);K.g.position.copy(mxG(f.x+f.center[0],f.z+f.center[1])).add(mxV(0,.15,0));scene.add(K.g);f.kid=K}
  else f.st='dust'});
 const P=MXS.pileK;P.asking=false;P.p.set(0,0,0);P.v.set(0,0,0);P.air=0;P.vy=0;
 MXW.con.pile.visible=MXT.pw||MX.s.friend;
 MXW.gates.forEach(G=>{G.asking=false;G.cool=0;G.b.st='idle';G.b.p.copy(G.home)});
 mxClearFight();mxShields();
 if(MX.s.friend)L.openDoor(true);else L.close();L.setSlots(monCrys(MX));
 mxPlace();
};
MX.busy=()=>!!(MXS.asking||MXS.active||MXW.fields.some(f=>f.asking)||(MXS.pileK&&MXS.pileK.asking)||MXW.gates.some(G=>G.asking||G.b.st==='serve'));

/* ---------- Session 1 : cibles, carnet, mini-carte ---------- */
MX.trials=()=>[
 {d:MX.s.crys[0],e:'🛡️',t:'Le dôme 1 : renvoie au ciel, à l’épée, les Caillounets qui tombent',p:`${Math.min(MXT.d1,MX1_NEED)}/${MX1_NEED}`},
 {d:MX.s.crys[1],e:'🕳️',t:'Le dôme 2 : souffle la poussière, compte les cratères tout neufs et décoince les Caillounets',p:`${MXT.field.filter(Boolean).length}/3`},
 {d:MX.s.crys[2],e:'🔋',t:'Le dôme 3 : programme le droïde, rattrape la pile et écris le mot de passe du bouclier',p:`${(MXT.droid?1:0)+(MXT.pile?1:0)+(MXT.pw?1:0)}/3`}];
MX.target=()=>{
 const tr=mxTrial();
 if(tr===1)return[MXW.D[0][0],MXW.D[0][1],`Épreuve 1 : protège le dôme 1, renvoie les Caillounets à l’épée (${Math.min(MXT.d1,MX1_NEED)}/${MX1_NEED})`];
 if(tr===2){const f=mxFieldNext();if(!f)return null;return[f.x,f.z,f.st==='kid'?'Épreuve 2 : décoince le Caillounet planté la tête en bas (un coup d’épée)':`Épreuve 2 : souffle la poussière (épée ou Élan) et compte les cratères (${MXT.field.filter(Boolean).length}/3)`]}
 if(tr===3){const C=MXW.con;if(!MXT.droid)return[C.x,C.z,'Épreuve 3 : va à la borne bleue du dôme 3 et frappe-la : programme le droïde'];
  if(!MXT.pile){const p=MXS.pileK.p.lengthSq()>1?MXS.pileK.p:mxG(MXW.CH[0],MXW.CH[1]);return[p.x,p.z,'Épreuve 3 : rattrape le Caillounet qui file avec la pile (un coup d’épée)']}
  return[C.x,C.z,MXT.pw?'Épreuve 3 : regarde le bouclier !':'Épreuve 3 : retourne à la borne et écris le mot de passe']}
 return null;
};
const mxGateNext=()=>MXW.gates.find(G=>!MXT.gate[G.i])||null;
MX.target2=()=>{const G=mxGateNext();if(G)return[G.x,G.z,`Session 2 : renvoie le Caillounet gardien comme au tennis (${MXT.gate.filter(Boolean).length}/3)`];
 return[MXW.A[0],MXW.A[1],'Descends au milieu du cratère : Météorix veut jouer au tennis !']};
MX.map=(c,tx,tz)=>{
 if(!MX.s.film)return;c.font='20px sans-serif';const tr=mxTrial();
 if(tr===1)c.fillText('🛡️',tx(MXW.D[0][0]),tz(MXW.D[0][1]));
 if(tr===2){const f=mxFieldNext();if(f)c.fillText(f.st==='dust'?'☁️':'🕳️',tx(f.x),tz(f.z))}
 if(tr===3){if(MXT.droid&&!MXT.pile){const p=MXS.pileK.p;c.fillText('🔋',tx(p.x||MXW.CH[0]),tz(p.z||MXW.CH[1]))}else c.fillText('🔋',tx(MXW.con.x),tz(MXW.con.z))}
 if(monSession(MX)===2)for(const G of MXW.gates)if(!MXT.gate[G.i])c.fillText('🪨',tx(G.x),tz(G.z));
 c.fillText(MX.s.friend?'😊':'☄️',tx(MXW.LR[0]),tz(MXW.LR[1]));
};

/* ---------- Session 2 : les trois Caillounets gardiens (on apprend le tennis) ---------- */
function mxGateReturn(G){
 const b=G.b;b.st='ret';b.t=0;G.asking=true;NOYAU.SFX.hit();MSFX.pong();MSFX.pardon();G.K.sq=1;burst(b.p.clone().add(mxV(0,1,0)),0xffb36b,30,6);
 floatText(Q.cos.hand==='raquette'?'PONG ! Pardon !':'Renvoyé ! Pardon !',b.p.clone().add(mxV(0,3,0)),'#ffb36b');const k=MXT.gate.filter(Boolean).length;
 say(k===0?'Renvoyé, comme au tennis ! Le Caillounet atterrit tout étourdi… Il te laisse passer si tu réponds.':'Bien renvoyé ! Une question pour passer.');
 setTimeout(()=>mxAsk({kind:['sp','m','sp'][k],title:`🪨 Le Caillounet gardien ${k+1}/3`},()=>{G.asking=false;MXT.gate[G.i]=true;save();b.st='bye';b.t=0;MSFX.pardon();
  floatText('Merci ! Pardon !',G.K.g.position.clone().add(mxV(0,3,0)),'#ffb36b');
  say(mxGateNext()?`Il roule se ranger au bord du cratère. Encore ${3-MXT.gate.filter(Boolean).length} gardien${3-MXT.gate.filter(Boolean).length>1?'s':''} !`:'Les trois gardiens sont passés ! Descends au milieu du cratère : Météorix t’attend pour jouer au tennis !');setObjective()}),1600);
}
function mxGatesUpd(dt,t){
 const on=IS_MOON&&monSession(MX)===2&&!fight.on;let anyZone=false;
 for(const G of MXW.gates){const done=MXT.gate[G.i];G.K.g.visible=on&&(!done||G.b.st==='bye');G.ring.visible=on&&!done;if(!G.K.g.visible)continue;const b=G.b;
  if(b.st==='idle'){G.cool-=dt;b.p.lerp(G.home,Math.min(1,dt*3));G.K.anim(dt,t,{happy:1});G.K.g.rotation.y=Math.atan2(me.p.x-b.p.x,me.p.z-b.p.z);
   if(G.cool<=0&&!done&&G===mxGateNext()&&NOYAU.state==='play'&&!NOYAU.cut&&!me.car&&mxHD(G.home,me.p)<11&&$('modal').classList.contains('hide')){
    if(!G.said){G.said=1;say(MXT.gate.every(x=>!x)?'Un Caillounet gardien ! Il va rouler vers toi : frappe-le avec ton épée quand il entre dans le cercle vert, comme au tennis !':'Attention, il roule vers toi ! Frappe quand il est dans le cercle vert !')}
    mxServe(b,AGE()<=6?3.6:4.6)}}
  else if(b.st==='serve'){const r=mxBallUpd(b,dt,.9,G.miss>=3);G.K.anim(dt,t,{spin:1,scared:mxHD(b.p,me.p)<5});G.K.g.rotation.y=Math.atan2(b.dir.x,b.dir.z);if(mxInZone(b,.9))anyZone=true;
   if(r){if(r==='miss'){mxBump(b.p);G.miss=(G.miss||0)+1;if(G.miss===2)say('Presque ! Attends qu’il entre dans le cercle vert, puis frappe !')}b.st='back';b.t=0}}
  else if(b.st==='back'){b.p.lerp(G.home,Math.min(1,dt*1.5));b.p.y=H(b.p.x,b.p.z);G.K.anim(dt,t,{pardon:1});if(mxHD(b.p,G.home)<.6){b.st='idle';G.cool=2}}
  else if(b.st==='ret'){b.t+=dt;const q=Math.min(1,b.t/1.6);G.K.g.position.copy(b.p);G.K.g.position.y=b.p.y+Math.sin(q*Math.PI)*5;G.K.anim(dt,t,{spin:q<1,dizzy:q>=1,pardon:1});if(q<1)b.p.lerp(G.home,dt*1.2);b.p.y=H(b.p.x,b.p.z);continue}
  else if(b.st==='bye'){b.t+=dt;const A=mxAC();const d=A.clone().sub(b.p);d.y=0;const side=mxV(d.z,0,-d.x).normalize();b.p.addScaledVector(side,dt*4);b.p.y=H(b.p.x,b.p.z);G.K.anim(dt,t,{spin:1,happy:1});if(b.t>2.4){G.K.g.visible=false}}
  G.K.g.position.copy(b.p);G.K.g.position.y+=b.air||0}
 return anyZone;
}

/* ---------- Coups d’épée pendant les épreuves ---------- */
MX.strike=R=>{
 if(!IS_MOON||me.monHit||fight.on)return false;const tr=mxTrial();
 if(tr===1&&!MXS.asking&&mx1Strike(R)){me.monHit=true;return true}
 if(tr===2){const f=mxFieldNext();if(f&&!f.asking){const c=f.st==='kid'&&f.kid?f.kid.g.position:f.g.position;if(Math.hypot(c.x-me.p.x,c.z-me.p.z)<R+(f.st==='dust'?3.2:1.4)){me.monHit=true;mxFieldHit(f);return true}}}
 if(tr===3){const C=MXW.con;if(Math.hypot(C.x-me.p.x,C.z-me.p.z)<R+1.6){if(!MXT.droid){me.monHit=true;mx3Console();return true}if(MXT.pile&&!MXT.pw){me.monHit=true;mx3Password();return true}}
  const P=MXS.pileK;if(MXT.droid&&!MXT.pile&&!P.asking&&Math.hypot(P.p.x-me.p.x,P.p.z-me.p.z)<R+1.4&&Math.abs(P.p.y+P.air-me.p.y)<3.5){me.monHit=true;mx3Catch();return true}}
 if(monSession(MX)===2){for(const G of MXW.gates)if(!MXT.gate[G.i]&&!G.asking&&mxInZone(G.b,.9)){me.monHit=true;mxGateReturn(G);return true}}
 return false;
};
// l’Élan souffle aussi la poussière des cratères
MX.force=p=>{if(!IS_MOON||fight.on)return;if(mxTrial()===2){const f=mxFieldNext();if(f&&f.st==='dust'&&!f.asking&&Math.hypot(f.x-p.x,f.z-p.z)<10)mxFieldHit(f)}};

/* ---------- Interactions ---------- */
if(IS_MOON){
 ITEMS.push({pos:()=>MXM.g.position,r:6,icon:'☄️',label:'Météorix',cond:()=>!me.car&&MX.s.film&&!MX.s.friend&&!fight.on&&monSession(MX)===1.5,act:()=>{
  say(`Chut… Météorix fait la sieste, roulée en boule. Son cratère s’ouvrira dans ${monWaitMin(MX)} minute${monWaitMin(MX)>1?'s':''}, ou à ta prochaine visite.`);MSFX.snore()}});
 ITEMS.push({pos:()=>MXM.g.position,r:6,icon:'☄️',label:'Météorix',cond:()=>!me.car&&MX.s.friend&&!fight.on&&!tour.on&&MXM.g.visible,act:()=>{
  MXM.sq=1;MSFX.meteo();
  say(pick(['Météorix : « Tu savais ? Sur la Terre, l’air fait briller les petits cailloux de l’espace : ce sont les étoiles filantes ! »','Météorix : « Sur la Lune, pas d’air pour me freiner : PAF, je tombe jusqu’au sol ! Pardon ! »','Météorix : « Les cratères de la Lune restent des millions d’années : il n’y a ni vent ni pluie pour les effacer ! »','Météorix : « On rejoue au tennis demain ? PONG ! »','Météorix : « Pardon pour les piles de Bip… je voulais juste jouer à la balle ! »']))}});
 ITEMS.push({pos:()=>MXW.con.g.position,r:3.5,icon:'🔋',label:'Borne du bouclier',cond:()=>!me.car&&mxTrial()===3&&(!MXT.droid||MXT.pile&&!MXT.pw)&&!MXS.asking,act:()=>{if(!MXT.droid)mx3Console();else mx3Password()}});
}

/* ---------- Session 2 : le combat dans le cratère, comme au tennis ---------- */
function mxClearFight(){MXF.st='wait';MXF.t=0;MXF.air=0;MXF.rally=0;MXF.queue=[];if(MXF.decoy){scene.remove(MXF.decoy.K.g);MXF.decoy=null}if(MXW.zone)MXW.zone.visible=false}
const mxRad=()=>1.15*1.6;
const mxBaseSpd=()=>AGE()<=6?5:AGE()<=8?6.2:7.2;
function mxPhaseSpd(){return mxBaseSpd()*[1,1.25,1.45][fight.ph]*(MXF.miss>=2?.8:1)}
function mxFightServe(){// elle (ou un Caillounet en phase 3) roule vers toi
 const P=fight.ph;MXF.t=0;
 if(P===2&&MXF.queue.length){const K=makeCaillou();K.g.scale.setScalar(1.5);scene.add(K.g);const b={p:MXF.home.clone(),dir:new THREE.Vector3(),st:'idle',spd:0,t:0,air:0};
  mxServe(b,mxPhaseSpd()*1.05);MXF.decoy={K,b};MXF.queue.shift();MXF.st='decoy';MSFX.pardon();floatText('À toi, Caillounet !',MXF.home.clone().add(mxV(0,5,0)),'#ffb36b');return}
 const b={p:MXF.p,dir:MXF.dir,st:'idle',spd:0,t:0,air:0};MXF.ball=b;mxServe(b,mxPhaseSpd());MXF.st='serve';MSFX.meteo();
}
function mxFightMiss(){mxBump(MXF.p);MXF.miss++;MXF.st='back';MXF.t=0;MXF.rally=0;
 if(MXF.miss===1)say('Pouf ! Pardon ! Frappe-la quand elle entre dans le cercle vert autour de toi !');else if(MXF.miss===3)say('Elle va plus doucement maintenant. Attends le cercle vert… et frappe !')}
MX.fight={
 pos:()=>MXF.p,rad:()=>mxRad(),
 hint:()=>fight.mode==='stun'?'Vite, frappe Météorix : elle a le tournis !':fight.mode==='q'?'Réponds pour recharger ton épée':fight.mode==='intro'?'Météorix roule vers le milieu du cratère…':MX.fight.phases[fight.ph].hint,
 start(){const L=MXW.lair;L.openDoor();MXM.g.visible=true;MXF.p.set(L.front[0],0,L.front[1]);MXF.p.y=H(MXF.p.x,MXF.p.z);MXF.home.copy(mxAC());MXF.introT=0;MXF.air=0;MXF.miss=0;
  say('Météorix : « Enfin quelqu’un pour jouer ! On fait un tennis ? Je suis la balle ! » Renvoie-la avec ton épée !',true);MSFX.meteo()},
 stun(on){if(on){MXF.st='stun';MXF.air=0;if(MXW.zone)MXW.zone.visible=false}},
 ouch(){MXM.sq=1.2;MXM.shake=1;MSFX.meteo();MSFX.pardon();burst(MXF.p.clone().add(mxV(0,2,0)),0xa6a29a,50,7);burst(MXF.p.clone().add(mxV(0,2,0)),0xff8a3d,24,5);floatText(pick(['Pardon !','Aïe, pardon !','Hi hi ! Pardon !']),MXF.p.clone().add(mxV(0,5,0)),'#ffb36b')},
 upd(dt,t){
  if(fight.mode==='win')return;const C=MXM;
  if(fight.mode==='intro'){MXF.introT+=dt;const d=MXF.home.clone().sub(MXF.p);d.y=0;if(d.length()>.5){MXF.p.addScaledVector(d.normalize(),dt*6);C.g.rotation.y=Math.atan2(d.x,d.z)}MXF.p.y=H(MXF.p.x,MXF.p.z);
   C.g.position.copy(MXF.p);C.anim(dt,t,{roll:8});if(MXF.introT>4)fightPhase();return}
  const st=fight.mode==='stun'||fight.mode==='q';
  if(st){MXF.air=Math.max(0,MXF.air-dt*4);C.g.position.copy(MXF.p);C.anim(dt,t,{dizzy:1,happy:1});if(Math.random()<dt*.6)floatText(pick(['Pardon…','Ça tourne…','Hi hi…']),MXF.p.clone().add(mxV(0,5,0)),'#ffb36b');if(MXW.zone)MXW.zone.visible=false;return}
  C.g.position.copy(MXF.p);C.g.position.y+=MXF.air;
  const rolling=MXF.st==='serve'||MXF.st==='ret'||MXF.st==='back';
  if(!rolling)C.g.rotation.y+=angDiff(C.g.rotation.y,Math.atan2(me.p.x-MXF.p.x,me.p.z-MXF.p.z))*Math.min(1,dt*4);
  else if(MXF.st==='serve')C.g.rotation.y=Math.atan2(MXF.dir.x,MXF.dir.z);
  C.anim(dt,t,{roll:rolling?12:0,fire:MXF.st==='serve',grumpy:MXF.st==='wait',hop:MXF.st==='wait'?3:0,shout:MXF.st==='ret'});
  // l’anneau vert « Maintenant ! »
  const zb=MXF.st==='serve'?MXF.ball:MXF.st==='decoy'&&MXF.decoy?MXF.decoy.b:null;const inZ=zb&&mxInZone(zb,zb===MXF.ball?mxRad():.9);
  if(MXW.zone){MXW.zone.visible=!!zb;if(zb){MXW.zone.position.set(me.p.x,H(me.p.x,me.p.z)+.1,me.p.z);MXW.zone.material.opacity=inZ?.7+Math.sin(t*20)*.2:.22;MXW.zone.material.color.setHex(inZ?0x52d36b:0x9ff3ff)}}
 },
 phases:[
  {intro:'Phase 1 : Météorix roule vers toi comme une balle ! Quand elle entre dans le cercle vert, frappe-la avec ton épée pour la renvoyer !',hint:'Renvoie Météorix avec ton épée (cercle vert !)',nope:'Renvoie-la quand elle roule vers toi !',
   begin(){MXF.st='wait';MXF.t=0;MXF.rally=0},again(){MXF.st='wait';MXF.t=0;MXF.rally=0},
   strike:R=>mxFightReturn(),upd(dt,t){mxFightUpd(dt,t,1)}},
  {intro:'Phase 2 : un échange ! Elle va plus vite, et elle te la renvoie : frappe-la deux fois de suite !',hint:'Renvoie Météorix deux fois de suite',nope:'Attends qu’elle revienne vers toi !',
   begin(){MXF.st='wait';MXF.t=0;MXF.rally=0;say('Elle va plus vite ! Renvoie-la deux fois de suite !')},again(){MXF.st='wait';MXF.t=0;MXF.rally=0},
   strike:R=>mxFightReturn(),upd(dt,t){mxFightUpd(dt,t,2)}},
  {intro:'Phase 3 : encore plus vite ! Elle envoie d’abord deux Caillounets, puis elle fonce elle-même. Renvoie tout !',hint:'Renvoie les Caillounets, puis Météorix',nope:'Renvoie ce qui roule vers toi !',
   begin(){MXF.st='wait';MXF.t=0;MXF.rally=0;MXF.queue=[1,1]},again(){MXF.st='wait';MXF.t=0;MXF.rally=0;MXF.queue=[1,1]},
   strike:R=>mxFightReturn(),upd(dt,t){mxFightUpd(dt,t,1)}}
 ],
 win(done){
  mxClearFight();MXM.sq=1.6;MSFX.meteo();NOYAU.camShake=.5;const hp=MXF.p.clone().add(mxV(0,3,0));burst(hp,0xa6a29a,90,9);
  setTimeout(()=>{bigText('Gagné !');burst(hp,0xffd23d,60,7)},700);
  MX.s.friend=true;MX.s.date=today();NOYAU.SAVE.stars+=25;giveCostume('raquette');save();updHUD();mxShields();
  say('Météorix (toute contente) : « Pardon, Chevalier ! Je voulais juste quelqu’un pour jouer à la balle. Personne ne me la renvoyait… Toi, si ! »',true);
  setTimeout(()=>fadeTo(()=>{if(me.car)mount(false);const A=mxAC();me.p.copy(A.clone().add(mxV(5,0,0)));me.p.y=H(me.p.x,me.p.z);me.v.set(0,0,0);me.yaw=-Math.PI/2;hero.g.position.copy(me.p);hero.g.rotation.y=me.yaw},()=>mxRewardFilm(done)),7000);
 }
};
function mxFightReturn(){// un coup d’épée pendant le combat : on renvoie ce qui arrive dans le cercle vert
 if(MXF.st==='decoy'&&MXF.decoy&&mxInZone(MXF.decoy.b,.9)){const D=MXF.decoy;D.b.st='ret';D.b.t=0;NOYAU.SFX.hit();MSFX.pong();MSFX.pardon();D.K.sq=1;burst(D.b.p.clone().add(mxV(0,1,0)),0xffb36b,30,6);
  floatText(Q.cos.hand==='raquette'?'PONG ! Pardon !':'Renvoyé ! Pardon !',D.b.p.clone().add(mxV(0,3,0)),'#ffb36b');return true}
 if(MXF.st!=='serve'||!mxInZone(MXF.ball,mxRad()))return false;
 MXF.st='ret';MXF.t=0;MXF.from=MXF.p.clone();NOYAU.SFX.hit();MSFX.pong();MXM.sq=1;burst(MXF.p.clone().add(mxV(0,1.5,0)),0xff8a3d,40,7);burst(MXF.p.clone().add(mxV(0,1.5,0)),0x9ff3ff,20,5);NOYAU.camShake=.25;
 floatText(Q.cos.hand==='raquette'?'PONG !':pick(['Renvoyée !','PONG !','Bien joué !']),MXF.p.clone().add(mxV(0,4,0)),'#9ff3ff');MXF.rally++;return true;
}
function mxFightUpd(dt,t,need){
 MXF.t+=dt;
 if(MXF.st==='wait'){MXF.p.lerp(MXF.home,Math.min(1,dt*2));MXF.p.y=H(MXF.p.x,MXF.p.z);if(MXF.t>(AGE()<=6?2:1.5))mxFightServe();return}
 if(MXF.st==='serve'){const r=mxBallUpd(MXF.ball,dt,mxRad(),MXF.miss>=4);if(r)mxFightMiss();return}
 if(MXF.st==='decoy'){const D=MXF.decoy;const b=D.b;D.K.g.position.copy(b.p);D.K.g.position.y+=b.air;
  if(b.st==='serve'){const r=mxBallUpd(b,dt,.9,MXF.miss>=4);D.K.anim(dt,t,{spin:1,fall:1,scared:1});if(r){if(r==='miss')mxBump(b.p);b.st='gone';b.t=0}}
  else{b.t+=dt;D.K.anim(dt,t,{spin:1,pardon:1});D.K.g.position.y+=b.t*b.t*4;if(b.st==='ret')D.K.g.position.addScaledVector(mxV(MXF.home.x-b.p.x,0,MXF.home.z-b.p.z).normalize(),b.t*6);
   if(b.t>1.4){scene.remove(D.K.g);MXF.decoy=null;MXF.st='wait';MXF.t=AGE()<=6?.6:.9}}
  return}
 if(MXF.st==='back'){const d=MXF.home.clone().sub(MXF.p);d.y=0;if(d.length()>.6){MXF.p.addScaledVector(d.normalize(),dt*7)}else{MXF.st='wait';MXF.t=0;if(fight.ph===2)MXF.queue=[1,1]}MXF.p.y=H(MXF.p.x,MXF.p.z);return}
 if(MXF.st==='ret'){const q=Math.min(1,MXF.t/1.5);MXF.p.lerpVectors(MXF.from,MXF.home,q);MXF.p.y=H(MXF.p.x,MXF.p.z);MXF.air=Math.sin(q*Math.PI)*6;
  if(q>=1){MXF.air=0;
   if(MXF.rally>=need){burst(MXF.p.clone(),0xa6a29a,60,8);NOYAU.camShake=.4;MSFX.boom();fightStun('BOUM ! Elle s’écrase au fond du cratère… elle a le tournis ! Vite, frappe-la !')}
   else{MSFX.meteo();floatText('À moi !',MXF.p.clone().add(mxV(0,5,0)),'#ffb36b');say('Elle te la renvoie ! Encore une fois !');const b=MXF.ball;mxServe(b,mxPhaseSpd()*1.1);MXF.st='serve'}}}
}
// la question de la phase (au niveau normal de l’enfant)
MX.fightAsk=onOk=>mxAsk({kind:fight.ph===1?'sp':'m',title:'⚡ Recharge ton épée : réponds juste !'},onOk);
function showMeteorite(then){
 const md=openModal(`<div class="card fact friend"><div class="ctop"><span class="tag">☄️ Nouveau trophée !</span><button class="say" id="sSay">🔊</button></div>
  <div class="fcard"><div class="emo" style="font-size:86px">🪨</div>
  <h2>Un morceau de météorite</h2><p>Météorix t’offre un de ses cailloux. Il est exposé à côté de ta base, sur Mars !</p><p>Et sa raquette-épée 🏓 est dans ta garde-robe 👕 : PONG !</p><p class="rew">Montre-le à tes parents !</p></div>
  <div class="btns"><button class="btn main" id="sOk">Super ! ✓</button></div></div>`,'fcard');
 const txt='Nouveau trophée : un morceau de météorite ! Il est exposé à côté de ta base, sur Mars. Et la raquette-épée est dans ta garde-robe. Montre-le à tes parents !';
 speak(txt);md.querySelector('#sSay').onclick=()=>speak(txt);md.querySelector('#sOk').onclick=()=>{NOYAU.SFX.ok();closeModal();then&&then()};
}
function mxRewardFilm(done){
 const v=mxV;const C=MXM;const A=mxAC();
 const CP=A.clone().add(v(-1.5,0,0));CP.y=H(CP.x,CP.z);C.g.visible=true;C.g.position.copy(CP);C.g.rotation.y=Math.atan2(me.p.x-CP.x,me.p.z-CP.z);C.g.scale.setScalar(1.6);
 const bpos=()=>me.p.clone().add(v(0,2.4,1));let gave=false;let rock=null;
 playFilm([
  {d:5,on(){say('Météorix recrache les trois piles : PTOU, PTOU, PTOU ! « Pardon, Bip ! » Les boucliers des dômes se rallument !');[0,1,2].forEach(i=>setTimeout(()=>{MSFX.hips();burst(C.g.position.clone().add(v(0,3,0)),0x52d36b,30,6);floatText('Ptou !',C.g.position.clone().add(v(0,4+i*.5,0)),'#52d36b')},800+i*700))},
   upd(k,dt){const t=performance.now()/1000;C.anim(dt,t,{happy:1,shout:Math.sin(t*6)>.5});bip.position.copy(bpos()).add(v(0,Math.abs(Math.sin(t*8))*.2,0))},
   cam:k=>{const m=CP.clone().lerp(me.p,.5);return[m.clone().add(v(0,5,-10)),m.add(v(0,1.8,0))]},snap:true},
  {d:5.4,on(){NOYAU.SFX.power();say('Elle te donne sa raquette-épée… et un de ses cailloux : un vrai morceau de météorite pour ta base de Mars !');
    setTimeout(()=>{gave=true;rock=mxRockObj(.6);rock.position.copy(me.p).add(v(.8,1.6,.6));scene.add(rock);MSFX.pardon();floatText('Cadeau ! Pardon !',C.g.position.clone().add(v(0,4.5,0)),'#ffb36b')},1600)},
   upd(k,dt){const t=performance.now()/1000;C.anim(dt,t,{happy:1,hop:4});bip.position.copy(bpos());if(rock)rock.rotation.y+=dt*2},
   cam:k=>[me.p.clone().add(v(-3.5,2.2,3.5)),me.p.clone().add(v(0,1.6,0))],snap:true},
  {d:4,on(){NOYAU.SFX.win();bigText('Météorix est ton amie !');setTimeout(()=>{MSFX.meteo();burst(C.g.position.clone().add(v(0,3,0)),0xffe14d,50,6)},900)},
   upd(k,dt){const t=performance.now()/1000;C.anim(dt,t,{happy:1,hop:5});bip.position.copy(bpos())},
   cam:k=>[CP.clone().add(v(-7,4+k*2,6)),CP.clone().add(v(0,2,0))],snap:true}
 ],()=>{if(rock)scene.remove(rock);applyCostumes();mxPlace();
  showMeteorite(()=>showFriendCard(MX,()=>showTeaser(MX.next,()=>{done();
   say(WS.boss?'Météorix est ton amie : elle joue devant son cratère, au sud-est. Les dômes de Bip ont leurs boucliers. Essaie ta raquette-épée !':'Météorix est ton amie ! Il reste à trouver les trois cristaux de lune pour éteindre le bouclier du Capitaine Grisaille.')})))});
}

/* ---------- Mise à jour ---------- */
let mxIdle=0,mxSnoreT=0;
MX.upd=(dt,t)=>{
 if(!IS_MOON)return;const C=MXM;
 if(film.on)return;
 mx1Upd(dt,t);mxFieldsUpd(dt,t);mx3PileUpd(dt,t);mx3ShieldUpd(dt,t);
 const gz=mxGatesUpd(dt,t);if(!fight.on&&MXW.zone){MXW.zone.visible=monSession(MX)===2&&MXW.gates.some(G=>G.b.st==='serve');if(MXW.zone.visible){MXW.zone.position.set(me.p.x,H(me.p.x,me.p.z)+.1,me.p.z);MXW.zone.material.opacity=gz?.7+Math.sin(t*20)*.2:.22;MXW.zone.material.color.setHex(gz?0x52d36b:0x9ff3ff)}}
 const tr=mxTrial();const Cn=MXW.con;Cn.ring.visible=tr===3&&(!MXT.droid||MXT.pile&&!MXT.pw);Cn.ring.material.opacity=.3+Math.sin(t*5)*.15;Cn.scr.material.color.setHex(MXT.pw||MX.s.friend?0x52d36b:tr===3?(Math.sin(t*6)>0?0xff5a4f:0x7fe3ff):0x7fe3ff);
 MXW.domes.forEach(d=>{d.lamp.material.color.setHex(d.sh.visible?0x52d36b:Math.sin(t*6+d.i)>0?0xff5a4f:0x551515);d.ring.visible=tr===1&&d.i===0;if(d.ring.visible)d.ring.material.opacity=.25+Math.sin(t*4)*.12;
  if(d.sh.visible)d.sh.material.opacity=.14+Math.sin(t*2+d.i)*.05});
 if(fight.on)return;
 const L=MXW.lair;if(!MX.s.friend)L.setSlots(monCrys(MX));L.glow.material.opacity=.18+Math.sin(t*3)*.08;
 if(MX.s.film&&!MX.s.friend){const se=monSession(MX);C.g.visible=true;
  if(se===1.5){C.anim(dt,t,{sleep:1});mxSnoreT+=dt;if(mxSnoreT>4&&mxNear(MXW.LR,40)){mxSnoreT=0;MSFX.snore();floatText('Z z z…',C.g.position.clone().add(mxV(0,4,0)),'#fff')}}
  else{C.anim(dt,t,{hop:2.5,grumpy:1});if(Math.random()<dt*.1&&mxNear(MXW.LR,40)){MSFX.meteo();floatText(pick(['On joue ?','Pardon !','Personne ne joue avec moi…']),C.g.position.clone().add(mxV(0,4,0)),'#ffb36b')}}}
 else if(MX.s.friend){C.anim(dt,t,{happy:1,hop:mxNear(MXW.LR,25)?3:0});mxIdle+=dt;if(mxIdle>14&&NOYAU.state==='play'&&mxNear(MXW.LR,40)){mxIdle=0;MSFX.meteo();floatText(pick(['Coucou !','On joue ?','PONG !']),C.g.position.clone().add(mxV(0,4,0)),'#ffb36b')}}
 // session 2 : une fois les gardiens passés, le combat commence au milieu du cratère
 if(MX.s.film&&!MX.s.friend&&NOYAU.state==='play'&&!NOYAU.cut&&monSession(MX)===2&&!mxGateNext()&&!me.car&&mxNear(MXW.A,12))fightStart(MX);
};

/* ---------- Boss du jour : Météorix rejoint les boss de la Lune (à tour de rôle) ---------- */
MX.daily={n:'Météorix',e:'☄️',ball:0xffb36b,
 hello:'Météorix : « Pardon ! Aujourd’hui, c’est moi le boss du jour ! » Frappe-la quand elle a le tournis !',
 stun:['Météorix a le tournis ! Vite, frappe !','Elle est tout étourdie ! Maintenant !','Pardon… elle tourne ! Vas-y !'],win:'Météorix fait une pluie d’étoiles filantes : « Pardon… et bravo, Chevalier ! »',
 hitT:'Frappe Météorix, elle a le tournis !',waitT:'Météorix : attends qu’elle ait le tournis',goT:'Va jouer avec Météorix, le boss du jour',stepT:'Bats Météorix, le boss du jour : frappe-la quand elle a le tournis',
 G:null,make(){if(!this.G){const C=makeMeteorix();C.g.scale.setScalar(.9);this.G=C}return this.G},
 upd(dt,t,phase){const C=this.G;if(!C)return;C.anim(dt,t,{dizzy:phase==='dizzy',roll:phase==='spin'||phase==='flee'?10:0,fire:phase==='spin',happy:phase==='dizzy'});
  if(phase==='spin')C.g.rotation.y+=dt*9;else C.g.rotation.y=Math.atan2(me.p.x-tm.p.x,me.p.z-tm.p.z)}};
jeuTest({MXT,MXS,MXF,get MXM(){return MXM},get mxTrial(){return mxTrial()},mx1Return,mx1Question,mx1Spawn,mxFieldHit,mxFieldNext,mx3Console,mx3Catch,mx3Password,mxGateReturn,mxGateNext,mxFightReturn,mxServe,mxInZone});

/* ---------------- src/m13_echo.js ---------------- */
/* ---------- Les modèles : Écho, et ses bébés les Échotins ---------- */
function makeEcho(o={}){
 const g=new THREE.Group();const B=new THREE.Group();B.position.y=1.05;g.add(B);
 const body=lam(o.col||0x2fc6b8,{flatShading:true}),wingM=lam(o.wing||0xff8a3d,{flatShading:true}),belly=lam(o.belly||0xfff1c9),white=lam(0xffffff),dark=lam(0x1c1a24),
  beakM=lam(0xffd23d),beakD=lam(0x3a3340),crestM=lam(o.crest||0xb06bff,{flatShading:true}),feetM=lam(0xff9a6b);
 const torso=mesh(new THREE.SphereGeometry(.8,16,12),body,0,0,0,B);torso.scale.set(1,1.15,.95);
 mesh(new THREE.SphereGeometry(.55,14,10),belly,0,-.18,.42,B).scale.set(1,1.2,.5);
 const head=new THREE.Group();head.position.set(0,1.05,.08);B.add(head);
 mesh(new THREE.SphereGeometry(.58,16,12),body,0,0,0,head);
 mesh(new THREE.SphereGeometry(.42,12,10),white,0,.04,.3,head).scale.set(1.15,.9,.55);
 const eyes=[-1,1].map(s=>{const e=new THREE.Group();e.position.set(.21*s,.14,.5);head.add(e);const w=mesh(new THREE.SphereGeometry(.15,10,8),white,0,0,0,e);w.scale.z=.6;
  const p=mesh(new THREE.SphereGeometry(.08,8,6),dark,0,0,.08,e);mesh(new THREE.SphereGeometry(.025,6,6),glowM(0xffffff),.03,.03,.13,e);return{e,w,p}});
 const beak=new THREE.Group();beak.position.set(0,-.12,.52);head.add(beak);
 const up=mesh(new THREE.ConeGeometry(.17,.46,10),beakM,0,.02,.14,beak);up.rotation.x=Math.PI/2+.45;
 const low=new THREE.Group();low.position.set(0,-.06,0);beak.add(low);const lo=mesh(new THREE.ConeGeometry(.12,.24,8),beakD,0,0,.1,low);lo.rotation.x=Math.PI/2-.2;
 const crest=[-1,0,1].map(k=>{const c=mesh(new THREE.ConeGeometry(.09,.6,6),crestM,k*.13,.55,-.08-Math.abs(k)*.05,head);c.rotation.set(-.55,0,-k*.35);return c});
 const wings=[-1,1].map(s=>{const w=new THREE.Group();w.position.set(.72*s,.25,0);B.add(w);const m=mesh(new THREE.SphereGeometry(.5,10,8),wingM,.12*s,-.35,-.05,w);m.scale.set(.32,1,.75);
  const tip=mesh(new THREE.ConeGeometry(.18,.6,6),lam(o.tip||0xffd23d,{flatShading:true}),.14*s,-1.05,-.1,w);tip.rotation.x=Math.PI;return w});
 const tail=new THREE.Group();tail.position.set(0,-.7,-.55);B.add(tail);
 [-1,0,1].map(k=>{const f=mesh(new THREE.BoxGeometry(.18,1.3,.06),k?wingM:crestM,k*.16,-.55,0,tail);f.rotation.z=k*.18;return f});tail.rotation.x=-.6;
 const feet=[-1,1].map(s=>{const f=new THREE.Group();f.position.set(.28*s,-1.0,.12);B.add(f);for(let k=-1;k<=1;k++){const t=mesh(new THREE.CylinderGeometry(.04,.04,.28,5),feetM,k*.07,0,.1,f);t.rotation.x=Math.PI/2}return f});
 const stars=new THREE.Group();stars.position.y=3.1;g.add(stars);stars.visible=false;
 for(let i=0;i<4;i++){const s=new THREE.Mesh(starGeo,starMat);s.scale.setScalar(.3);const a=i*Math.PI/2;s.position.set(Math.sin(a)*1,0,Math.cos(a)*1);stars.add(s)}
 const E={g,B,head,eyes,beak,low,crest,wings,tail,feet,stars,sq:0,shake:0,talkT:0};
 E.talk=(s=1.2)=>{E.talkT=s};
 E.anim=(dt,t,o={})=>{
  E.sq=Math.max(0,E.sq-dt*2.5);E.shake=Math.max(0,E.shake-dt);E.talkT=Math.max(0,E.talkT-dt);
  const fl=o.fly?Math.sin(t*22)*1.1:o.flap?Math.sin(t*14)*.7:Math.sin(t*2)*.05;wings[0].rotation.z=-.15-fl;wings[1].rotation.z=.15+fl;
  B.position.y=1.05+(o.hop?Math.abs(Math.sin(t*o.hop))*.5:0);
  B.rotation.x=o.fly?.5:0;B.rotation.z=o.dizzy?Math.sin(t*5)*.3:E.shake>0?Math.sin(t*40)*.25*E.shake:0;
  head.rotation.z=o.tilt?Math.sin(t*3)*.35:o.dizzy?Math.sin(t*4)*.2:0;head.rotation.y=o.look||0;
  B.scale.set(1+E.sq*.22,1-E.sq*.25,1+E.sq*.22);
  const talking=o.talk||E.talkT>0;low.rotation.x=talking?.15+Math.abs(Math.sin(t*16))*.45:.05;
  const sl=o.sleep?.12:o.dizzy?.6:1;for(const e of eyes){e.w.scale.y=sl;e.p.scale.y=sl;e.p.position.x=o.dizzy?Math.sin(t*8+e.e.position.x*9)*.05:0}
  crest.forEach((c,i)=>{c.rotation.x=-.55+(o.happy?Math.sin(t*10+i)*.2:0)-(o.shout?.4:0)});
  feet.forEach(f=>f.visible=!o.fly);tail.rotation.x=-.6+(o.fly?.5:0)+Math.sin(t*3)*.05;
  stars.visible=!!o.dizzy;stars.rotation.y+=dt*3;
 };
 return E;
}
const ecTrial=()=>!EC.s.film||EC.s.friend?0:!EC.s.crys[0]?1:!EC.s.crys[1]?2:!EC.s.crys[2]?3:0;
const ecV=(x,y,z)=>new THREE.Vector3(x,y,z);
const ecG=(x,z)=>ecV(x,H(x,z),z);
const ecNear=(p,r)=>Math.hypot(me.p.x-p[0],me.p.z-p[1])<r;
const ecFree=()=>NOYAU.state==='play'&&!NOYAU.cut&&!me.car&&$('modal').classList.contains('hide');

/* ---------- Le grand quiz : on reprend les mots et les calculs ratés ---------- */
const ecUsed=new Set();
function ecReviewWord(){
 const lv=spLv(),L=SPELL_LV[lv];const out=[];
 // mots entiers : ceux dont la dernière réponse était fausse (banque « un son par semaine »), pas trop durs
 if(L.mode==='letters'){const ceil=spCeil();for(const[k,s]of Object.entries(spInit().b)){const m=MOTS.get(k);if(m&&s[2]&&s[4]&&m.d<=ceil&&!spAttend(k)&&!ecUsed.has(k)){const r=[m.w,m.e||'',null];r.lv=2;r.m=m;r.why='rev';out.push(r)}}
  for(const e of extWords()){const m=MOTS.get(e.w);if(m&&m.d<=ceil&&!spAttend(e.w)&&!ecUsed.has(e.w)&&!out.some(x=>x[0]===e.w)){const r=[m.w,m.e||'',null];r.lv=2;r.m=m;r.why='ext';r.from=e.from;out.push(r)}}}
 if(!out.length)return null;const w=pick(out.slice(0,12));ecUsed.add(w[0]);return w;
}
const EC_OPS={'+':['plus',(a,b)=>a+b],'−':['moins',(a,b)=>a-b],'×':['fois',(a,b)=>a*b],'÷':['divisé par',(a,b)=>a/b]};
function ecReviewMath(){
 const out=[];const num=s=>+s.replace(',','.');
 for(const k of Object.keys(NOYAU.SAVE.m.err||{})){const e=NOYAU.SAVE.m.err[k],o=NOYAU.SAVE.m.ok[k]||0;if(!(e>0&&e>=o)||ecUsed.has(k))continue;
  const r=k.match(/^(\d+(?:,\d+)?) ([+−×÷]) (\d+(?:,\d+)?)$/);if(!r)continue;const O=EC_OPS[r[2]];const ans=+O[1](num(r[1]),num(r[3])).toFixed(2);if(!(ans>=0)||!isFinite(ans))continue;
  out.push({txt:k,say:`${r[1]} ${O[0]} ${r[3]} ?`,ans,cid:'ext',dec:!Number.isInteger(ans)})}
 for(const e of extFacts())if(!ecUsed.has(e.txt)&&!out.some(x=>x.txt===e.txt))out.push({txt:e.txt,say:e.say,ans:e.ans,cid:'ext',from:e.from,dec:!Number.isInteger(e.ans)});
 if(!out.length)return null;const M=pick(out.slice(0,12));ecUsed.add(M.txt);M.opts=mOptions(M);return M;
}
// une question au niveau normal de l’enfant ; si un mot ou un calcul raté existe, Écho le reprend
function ecAsk(o,done){
 const x={};let rev=false;
 if(o.kind==='sp'){const w=ecReviewWord();if(w){x.w=w;rev=true}}else{const M=ecReviewMath();if(M){x.M=M;rev=true}}
 askQ(Object.assign({easy:false},o,x,{intro:rev?'🦜 Écho reprend une question que tu avais ratée. Cette fois, tu vas l’avoir !':o.intro,
  done:first=>{NOYAU.SAVE.stars+=first?3:1;if(rev&&first){ECT.rev++;save()}updHUD();done&&done(first)}}));
}

/* ---------- Le décor (uniquement sur la Lune) ---------- */
const ECW={FE:[[-44,-80],[-54,-90],[-66,-88],[-78,-84],[-90,-82],[-100,-90]],HR:[[-92,-30],[-102,-18],[-80,-22],[-70,-34],[-88,-12]],HID:[1,3,4],
 QZ:[-46,-38],LR:[-114,-66],A:[-96,-60],GP:[[-86,-46],[-98,-44],[-110,-50]],ANT:[-76,-66],feathers:[],rocks:[],kids:[],gates:[],pillars:[],page:null};
const ECS={asking:false,saidHigh:false,rockT:0,emptyT:0,conT:0};
const ECF={p:new THREE.Vector3(),st:'wait',t:0,seq:[],inp:[],i:0,fails:0,introT:0,lit:[],hint:-1,said:{}};
let ECM=null;
const EC_COL=[{n:'Rouge',c:0xff5a4f},{n:'Bleu',c:0x4fa8ff},{n:'Jaune',c:0xffd23d},{n:'Vert',c:0x52d36b}];
const ecNP=()=>AGE()>=9?4:3;// nombre de cloches
const ecFeH=i=>{const h=[1.4,3.4,1.6,4.4,2.2,5][i];return AGE()<=6?Math.min(h,2.8):h};
function makeFeather(col){
 const g=new THREE.Group();const f=new THREE.Group();g.add(f);
 const vane=mesh(new THREE.SphereGeometry(.5,10,8),lam(col,{emissive:0x1a2a2a,flatShading:true}),0,.25,0,f);vane.scale.set(.32,1,.08);
 mesh(new THREE.CylinderGeometry(.03,.03,1.4,5),lam(0xfff4d6),0,0,0,f);
 const glow=new THREE.Mesh(new THREE.SphereGeometry(.9,12,8),glowM(col,.22));g.add(glow);f.rotation.z=.5;
 return{g,f,glow,vane};
}
if(IS_MOON){
 {const inZ=(x,z)=>ECW.FE.some(([a,b])=>Math.hypot(x-a,z-b)<4)||ECW.HR.some(([a,b])=>Math.hypot(x-a,z-b)<4)||ECW.GP.some(([a,b])=>Math.hypot(x-a,z-b)<4)||
   Math.hypot(x-ECW.QZ[0],z-ECW.QZ[1])<8||Math.hypot(x-ECW.A[0],z-ECW.A[1])<12||Math.hypot(x-ECW.LR[0],z-ECW.LR[1])<9;
  for(const c of COL)if(inZ(c.x,c.z)&&!c.id)c.off=true;
  for(const im of scene.children.filter(o=>o.isInstancedMesh&&o.count===340)){const m=new THREE.Matrix4(),p=new THREE.Vector3(),q=new THREE.Quaternion(),sc=new THREE.Vector3();let ch=false;
   for(let i=0;i<im.count;i++){im.getMatrixAt(i,m);m.decompose(p,q,sc);if(sc.x>0&&inZ(p.x,p.z)){sc.set(0,0,0);m.compose(p,q,sc);im.setMatrixAt(i,m);ch=true}}if(ch)im.instanceMatrix.needsUpdate=true}}
 ECM=makeEcho();ECM.g.scale.setScalar(1.5);scene.add(ECM.g);ECM.g.visible=false;
 EC.lair=ECW.lair=makeLair(ECW.LR[0],ECW.LR[1],Math.atan2(ECW.A[0]-ECW.LR[0],ECW.A[1]-ECW.LR[1]),0x9fd8c8);
 // épreuve 1 : les plumes qui flottent
 ECW.feathers=ECW.FE.map(([x,z],i)=>{const F=makeFeather(i%2?0xff8a3d:0x2fc6b8);F.x=x;F.z=z;F.i=i;F.base=H(x,z);F.g.position.set(x,F.base+ecFeH(i),z);scene.add(F.g);F.g.visible=false;F.fly=0;
  const ring=new THREE.Mesh(new THREE.RingGeometry(1.1,1.5,24),glowM(0x2fc6b8,.4));ring.rotation.x=-Math.PI/2;ring.position.set(x,F.base+.08,z);scene.add(ring);ring.visible=false;F.ring=ring;return F});
 // épreuve 2 : cinq rochers, trois Échotins cachés derrière
 ECW.rocks=ECW.HR.map(([x,z],i)=>{const g=new THREE.Group();g.position.copy(ecG(x,z));scene.add(g);const rk=mesh(new THREE.DodecahedronGeometry(1.6,0),lam(0x8e8f96,{flatShading:true}),0,1,0,g);rk.scale.set(1.2,.95,1);rk.rotation.y=i;
  addCol(x,z,1.7);return{g,rk,x,z,i,kid:ECW.HID.indexOf(i),wig:0,emptyAt:0}});
 ECW.kids=[0,1,2].map(k=>{const K=makeEcho({col:[0x7fe3ff,0xffb36b,0xb9f27a][k],wing:[0xb06bff,0x2fc6b8,0xff8fb1][k],crest:0xffd23d});K.g.scale.setScalar(.5);scene.add(K.g);K.g.visible=false;return{K,k,st:'hide',t:0,p:new THREE.Vector3()}});
 // épreuve 3 : la machine à quiz du Capitaine Grisaille
 {const[x,z]=ECW.QZ;const g=new THREE.Group();g.position.copy(ecG(x,z));scene.add(g);g.rotation.y=Math.atan2(ECW.ANT[0]-x,ECW.ANT[1]-z)+Math.PI;
  mesh(new THREE.BoxGeometry(3.2,2.2,1.4),lam(0x7b4bb3),0,1.1,0,g);mesh(new THREE.BoxGeometry(3.4,.2,1.6),lam(0xffc23d),0,2.25,0,g);
  const c=document.createElement('canvas');c.width=256;c.height=128;const x2=c.getContext('2d');x2.fillStyle='#1d2350';x2.fillRect(0,0,256,128);x2.fillStyle='#ffd23d';x2.font='700 54px Fredoka,sans-serif';x2.textAlign='center';x2.fillText('QUIZ',128,64);
  x2.fillStyle='#7fe3ff';x2.font='600 24px Fredoka,sans-serif';x2.fillText('du Capitaine Grisaille',128,104);
  const scr=new THREE.Mesh(new THREE.PlaneGeometry(2.6,1.3),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c)}));scr.position.set(0,1.25,.71);g.add(scr);
  const btn=mesh(new THREE.CylinderGeometry(.5,.55,.35,16),lam(0xff3b4e,{emissive:0x400010}),0,2.5,.1,g);
  mesh(new THREE.CylinderGeometry(.06,.06,2.2,6),lam(0xbfc6d6),1.3,3.3,0,g);const lamp=new THREE.Mesh(new THREE.SphereGeometry(.25,10,8),new THREE.MeshBasicMaterial({color:0x444455}));lamp.position.set(1.3,4.5,0);g.add(lamp);
  const plug=mesh(new THREE.BoxGeometry(.3,.3,.6),lam(0x2b2b33),-1.75,.4,0,g);
  const ring=new THREE.Mesh(new THREE.RingGeometry(2.6,3.1,28),glowM(0xffd23d,.45));ring.rotation.x=-Math.PI/2;ring.position.y=.08;g.add(ring);
  addCol(x,z,1.9);ECW.qz={g,btn,lamp,ring,plug,x,z,press:0}}
 // la page de l’album qui s’envole
 {const c=document.createElement('canvas');c.width=128;c.height=160;const x=c.getContext('2d');x.fillStyle='#fff8e6';x.fillRect(0,0,128,160);x.strokeStyle='#ffc23d';x.lineWidth=8;x.strokeRect(4,4,120,152);
  [[40,45,'#2fc6b8'],[88,45,'#ff8a3d'],[40,110,'#b06bff'],[88,110,'#4fa8ff']].forEach(([a,b,col])=>{x.fillStyle=col;x.beginPath();x.arc(a,b,20,0,Math.PI*2);x.fill()});
  const g=new THREE.Group();const pg=new THREE.Mesh(new THREE.PlaneGeometry(1.1,1.4),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c),side:THREE.DoubleSide}));g.add(pg);
  const gl=new THREE.Mesh(new THREE.SphereGeometry(1.1,12,8),glowM(0xffd23d,.2));g.add(gl);scene.add(g);g.visible=false;ECW.page={g,pg,gl,t:0,on:false}}
 // session 2 : trois perchoirs, un Échotin endormi sur chacun
 ECW.gates=ECW.GP.map(([x,z],i)=>{const g=new THREE.Group();g.position.copy(ecG(x,z));scene.add(g);
  mesh(new THREE.CylinderGeometry(.12,.16,3,6),lam(0x8a6a4a),0,1.5,0,g);mesh(new THREE.CylinderGeometry(.08,.08,1.8,6),lam(0x8a6a4a),0,3,0,g).rotation.z=Math.PI/2;
  const K=makeEcho({col:[0x7fe3ff,0xffb36b,0xb9f27a][i],wing:[0xb06bff,0x2fc6b8,0xff8fb1][i]});K.g.scale.setScalar(.5);K.g.position.set(0,2.95,0);g.add(K.g);
  const ring=new THREE.Mesh(new THREE.RingGeometry(1.6,2.1,24),glowM(0x2fc6b8,.45));ring.rotation.x=-Math.PI/2;ring.position.y=.08;g.add(ring);ring.visible=false;
  addCol(x,z,.4);return{g,K,ring,x,z,i,st:'sleep',t:0,asking:false}});
 // le duel : le perchoir d’Écho au milieu, et les cloches de cristal autour
 {const[x,z]=ECW.A;const g=new THREE.Group();g.position.copy(ecG(x,z));scene.add(g);
  mesh(new THREE.CylinderGeometry(.22,.3,5,8),lam(0x8a6a4a),0,2.5,0,g);mesh(new THREE.CylinderGeometry(.13,.13,2.6,6),lam(0x8a6a4a),0,5,0,g).rotation.z=Math.PI/2;
  ECW.perch={g,top:g.position.y+5.1};addCol(x,z,1)}
 for(let i=0;i<4;i++){const P={i,col:EC_COL[i],g:new THREE.Group(),on:0};scene.add(P.g);
  mesh(new THREE.CylinderGeometry(.75,.95,1.1,10),lam(0xe9edf5),0,.55,0,P.g);
  P.cr=mesh(new THREE.OctahedronGeometry(.7,0),new THREE.MeshLambertMaterial({color:P.col.c,emissive:0x111111,flatShading:true}),0,2.2,0,P.g);P.cr.scale.y=1.4;
  P.glow=new THREE.Mesh(new THREE.SphereGeometry(1.6,14,10),glowM(P.col.c,.12));P.glow.position.y=2.2;P.g.add(P.glow);
  P.ring=new THREE.Mesh(new THREE.RingGeometry(1.4,1.9,24),glowM(P.col.c,.35));P.ring.rotation.x=-Math.PI/2;P.ring.position.y=.08;P.g.add(P.ring);
  ECW.pillars.push(P)}
 // l’album de Bip, pour le film
 {const g=new THREE.Group();mesh(new THREE.BoxGeometry(.9,.12,1.15),lam(0x2fc6b8),0,0,0,g);mesh(new THREE.BoxGeometry(.8,.13,1.05),lam(0xfff8e6),.04,0,0,g);
  mesh(new THREE.CircleGeometry(.22,14),glowM(0xffd23d),0,.07,0,g).rotation.x=-Math.PI/2;scene.add(g);g.visible=false;ECW.album=g}
}
function ecLayPillars(){// les cloches en cercle autour du perchoir (3, ou 4 à partir de 9 ans)
 const n=ecNP();const[x,z]=ECW.A;
 ECW.pillars.forEach((P,i)=>{const on=i<n;P.g.visible=on;if(P.col_)P.col_.off=!on;if(!on)return;const a=i/n*Math.PI*2+.4;const px=x+Math.sin(a)*7.5,pz=z+Math.cos(a)*7.5;P.x=px;P.z=pz;P.g.position.copy(ecG(px,pz));
  if(!P.col_)P.col_=addCol(px,pz,1)});
}
if(IS_MOON)ecLayPillars();

/* ---------- Épreuve 1 : les plumes d’Écho ---------- */
const EC_GAGS=['Écho : « Grisaille chante faux sous la douche ! Douche ! Douche ! »','Écho : « Grisaille dort avec un doudou lapin ! Lapin ! Lapin ! »','Écho : « Grisaille met ses chaussettes sur les oreilles ! Oreilles ! Oreilles ! »'];
function ec1Catch(F){
 if(ECS.asking||F.i!==ECT.f||ecTrial()!==1)return;ECT.f++;save();F.fly=.01;MSFX.ding();MSFX.echo();burst(F.g.position.clone(),0x2fc6b8,36,6);burst(F.g.position.clone(),0xffd23d,20,4);
 floatText(F.i%2?'Plume-question !':'Plume !',F.g.position.clone().add(ecV(0,1.4,0)),'#7fe3ff');setObjective();
 if(ECT.f%2===0)ec1Question();
 else{say(EC_GAGS[(F.i/2)|0]+' Ha ha ! Va à la plume suivante !');setTimeout(()=>MSFX.haha&&MSFX.haha(),2600)}
}
function ec1Question(){
 if(ECS.asking)return;ECS.asking=true;const n=ECT.fq;
 say(n===0?'Hop ! Cette plume-là pose une question : Écho l’a gardée en mémoire !':n===1?'Une plume-question ! Écoute bien.':'La dernière plume-question !');
 setTimeout(()=>ecAsk({kind:['sp','m','sp'][n],title:`🪶 Les plumes d’Écho · question ${n+1}/3`},()=>{ECS.asking=false;ECT.fq=n+1;save();
  if(ECT.fq>=3)ec1Done();else say(ecFeH(ECT.f)>3?'Bravo ! La plume suivante flotte très haut : saute pour l’attraper !':'Bravo ! Va attraper la plume suivante !');setObjective()}),1500);
}
function ec1Done(){
 const F=ECW.feathers[5];say('Toutes les plumes ! Écho, surpris, laisse tomber la première page de l’album de Bip.');
 monGiveCrystal(EC,0,F.g.position.clone(),'Épreuve 2 : au nord-ouest de la base, des Échotins, les bébés d’Écho, jouent à cache-cache derrière les rochers. Approche-toi et écoute : « Coucou ! …ou ! »');
}
function ec1Upd(dt,t){
 const on=ecTrial()===1;
 for(const F of ECW.feathers){
  if(F.fly>0){F.fly+=dt;F.g.position.y+=dt*6;F.g.rotation.y+=dt*12;F.glow.material.opacity=Math.max(0,.22-F.fly*.2);if(F.fly>1.4){F.fly=0;F.g.visible=false}F.ring.visible=false;continue}
  const vis=on&&F.i>=ECT.f;F.g.visible=vis;const cur=F.i===ECT.f;F.ring.visible=vis&&cur;if(!vis)continue;
  F.g.position.y=F.base+ecFeH(F.i)+Math.sin(t*1.6+F.i)*.25;F.f.rotation.y=t*1.2+F.i;F.glow.material.opacity=cur?.3+Math.sin(t*5)*.1:.08;F.g.scale.setScalar(cur?1.25:.8);
  if(cur)F.ring.material.opacity=.3+Math.sin(t*4)*.15}
 if(!on||ECS.asking||!ecFree())return;
 if(Math.floor(ECT.f/2)>ECT.fq){ec1Question();return}
 const F=ECW.feathers[ECT.f];if(!F)return;
 const d=Math.hypot(me.p.x-F.x,me.p.z-F.z),dy=Math.abs(me.p.y+1-F.g.position.y);
 if(d<1.9&&dy<1.8)ec1Catch(F);
 else if(d<4&&ecFeH(F.i)>3&&!ECS.saidHigh){ECS.saidHigh=true;say('Elle flotte haut ! Saute sous la plume pour l’attraper : sur la Lune, on saute très haut !')}
}

/* ---------- Épreuve 2 : cache-cache des Échotins ---------- */
const ecKidsFound=()=>ECT.hid.filter(Boolean).length;
function ec2Hit(R){
 if(ecTrial()!==2||ECS.asking)return false;
 let best=null,bd=1e9;for(const r of ECW.rocks){const d=Math.hypot(r.x-me.p.x,r.z-me.p.z);if(d<R+2.2&&d<bd){bd=d;best=r}}
 if(!best)return false;ec2Open(best);return true;
}
function ec2Open(r){
 r.wig=1;NOYAU.SFX.hit();burst(r.g.position.clone().add(ecV(0,1.5,0)),0xb9bac0,20,4);
 const k=r.kid;
 if(k<0||ECT.hid[k]){if(performance.now()>ECS.emptyT){ECS.emptyT=performance.now()+4000;floatText('Personne !',r.g.position.clone().add(ecV(0,3.4,0)),'#fff');
   say(k<0?'Personne derrière ce rocher ! Approche-toi des autres et écoute : un Échotin répète « Coucou ! ».':'Cet Échotin est déjà rentré chez Écho !')}return}
 const K=ECW.kids[k];K.st='out';K.t=0;K.p.copy(r.g.position).add(ecV(0,2.1,0));K.K.g.visible=true;K.K.sq=1;ECS.asking=true;MSFX.squawk();MSFX.echo();
 floatText('Coucou ! …ou ! …ou !',K.p.clone().add(ecV(0,1.6,0)),'#7fe3ff');
 const n=ecKidsFound();
 say(n===0?'Trouvé ! Un Échotin, le bébé d’Écho ! Il répète tout, comme son papa. Il te pose une question que tu avais ratée… À toi !':n===1?'Encore un Échotin ! « Trouvé ! …vé ! …vé ! » Sa question :':'Le dernier Échotin ! Sa question :');
 setTimeout(()=>ecAsk({kind:['sp','m','sp'][n],title:`🙈 Cache-cache des Échotins ${n+1}/3`},()=>{ECS.asking=false;ECT.hid[k]=true;save();K.st='bye';K.t=0;MSFX.squawk();
  floatText('Bravo ! …avo ! …avo !',K.p.clone().add(ecV(0,1.6,0)),'#7fe3ff');
  if(ecKidsFound()>=3){say('Les trois Échotins sont trouvés ! Ils rapportent la deuxième page de l’album.');monGiveCrystal(EC,1,r.g.position.clone().add(ecV(0,3,0)),'Épreuve 3 : la machine à quiz du Capitaine Grisaille, au nord-est de la base. Frappe-la pour la brancher !')}
  else say(`Il s’envole rejoindre Écho. Encore ${3-ecKidsFound()} Échotin${3-ecKidsFound()>1?'s':''} caché${3-ecKidsFound()>1?'s':''} : écoute bien !`);setObjective()}),2400);
}
function ec2Upd(dt,t){
 const on=ecTrial()===2;ECS.rockT-=dt;
 for(const r of ECW.rocks){r.wig=Math.max(0,r.wig-dt*2);let w=r.wig;
  if(on&&r.kid>=0&&!ECT.hid[r.kid]&&ECW.kids[r.kid].st==='hide'){const d=Math.hypot(me.p.x-r.x,me.p.z-r.z);if(d<14){w=Math.max(w,(Math.sin(t*9)>.6?.5:0)*(1-d/14)*2);
    if(ECS.rockT<=0&&!ECS.asking){ECS.rockT=2.8;MSFX.echo();floatText('Coucou ! …ou ! …ou !',r.g.position.clone().add(ecV(0,3.6,0)),'#7fe3ff')}}}
  r.rk.rotation.z=Math.sin(t*30)*w*.12}
 for(const K of ECW.kids){if(K.st==='hide'){K.K.g.visible=false;continue}K.t+=dt;
  if(K.st==='out'){K.K.g.position.copy(K.p);K.K.g.rotation.y=Math.atan2(me.p.x-K.p.x,me.p.z-K.p.z);K.K.anim(dt,t,{hop:6,happy:1,talk:K.t<1.5,flap:1})}
  else if(K.st==='bye'){K.p.y+=dt*4;K.p.x+=(ECW.LR[0]-K.p.x)*dt*.4;K.p.z+=(ECW.LR[1]-K.p.z)*dt*.4;K.K.g.position.copy(K.p);K.K.anim(dt,t,{fly:1});if(K.t>3){K.st='gone';K.K.g.visible=false}}}
}

/* ---------- Épreuve 3 : le quiz du Capitaine Grisaille ---------- */
function ec3Act(){
 if(ecTrial()!==3||ECS.asking||!$('modal').classList.contains('hide')||performance.now()<ECS.conT)return;ECS.conT=performance.now()+2500;
 const Z=ECW.qz;Z.press=1;
 if(!ECT.droid){NOYAU.SFX.tap();say('La machine à quiz du Capitaine Grisaille ! Elle est débranchée. Programme le droïde pour aller brancher la prise !');
  setTimeout(()=>openDroid(()=>{ECT.droid=true;save();NOYAU.SFX.unlock();MSFX.ding();burst(Z.g.position.clone().add(ecV(0,3,0)),0xffd23d,40,6);
   say('Branché ! Le quiz s’allume. Frappe le gros bouton rouge : Écho va répéter la question !');setObjective()},'🔌 Brancher le quiz de Grisaille'),1500);return}
 if(ECT.qzQ>ECT.qzP){say('Attrape d’abord la page qui s’envole : saute dessous !');return}
 ECS.asking=true;MSFX.buzz();const n=ECT.qzQ;
 floatText('BZZZ !',Z.g.position.clone().add(ecV(0,4,0)),'#ff5a4f');
 say(n===0?'BZZZ ! Première question du grand quiz de la Lune !':n===1?'BZZZ ! Deuxième question !':'BZZZ ! La question finale !');
 setTimeout(()=>ecAsk({kind:['m','sp','m'][n],title:`📺 Le quiz de Grisaille · manche ${n+1}/3`},()=>{ECS.asking=false;ECT.qzQ=n+1;save();ec3Launch();setObjective()}),1400);
}
function ec3Launch(){// une page de l’album s’envole au ralenti
 const Z=ECW.qz,P=ECW.page;P.on=true;P.t=0;P.g.visible=true;P.g.position.copy(Z.g.position).add(ecV(0,3,0));NOYAU.SFX.power();MSFX.ding();
 say('Bonne réponse ! Une page de l’album s’envole… au ralenti, comme tout sur la Lune ! Saute pour l’attraper !');
}
function ec3Catch(){
 const P=ECW.page;if(!P.on)return;P.on=false;P.g.visible=false;ECT.qzP++;save();MSFX.ding();NOYAU.SFX.ok();burst(P.g.position.clone(),0xffd23d,40,6);floatText('Page attrapée !',P.g.position.clone().add(ecV(0,1.4,0)),'#ffd23d');
 if(ECT.qzP>=3){say('Les trois pages ! L’album de Bip est presque complet… mais il manque le sticker doré : Écho l’a gardé dans son repaire !');
  monGiveCrystal(EC,2,ECW.qz.g.position.clone().add(ecV(0,4,0)),'')}
 else say('Attrapée ! Frappe encore le gros bouton rouge pour la manche suivante.');setObjective();
}
function ec3Upd(dt,t){
 const Z=ECW.qz;const on=ecTrial()===3;Z.press=Math.max(0,Z.press-dt*3);Z.btn.position.y=2.5-Z.press*.15;Z.ring.visible=on&&!ECS.asking&&!ECW.page.on;Z.ring.material.opacity=.3+Math.sin(t*4)*.15;
 Z.lamp.material.color.setHex(ECT.droid||EC.s.friend?(Math.sin(t*6)>0?0xffd23d:0xff5a4f):0x444455);Z.plug.material.color.setHex(ECT.droid||EC.s.friend?0x52d36b:0x2b2b33);
 if(on&&ECT.qzQ>ECT.qzP&&!ECW.page.on){ECW.page.on=true;ECW.page.t=4;ECW.page.g.visible=true}
 const P=ECW.page;if(!P.on){P.g.visible=false;return}
 P.t+=dt;const r=3.5,a=P.t*.45;const hi=AGE()<=6?2.2:3.2;const h=P.t<1.5?3+P.t*.5:Math.max(1.4,hi-(P.t>14?(P.t-14)*.25:0));// elle redescend doucement si on ne l’attrape pas
 P.g.position.set(Z.x+Math.sin(a)*r,H(Z.x,Z.z)+h+Math.sin(t*2)*.3,Z.z+Math.cos(a)*r);P.pg.rotation.y=t*1.5;P.pg.rotation.z=Math.sin(t*2)*.3;
 if(NOYAU.state==='play'&&!NOYAU.cut&&!me.car&&P.t>1.5){const d=Math.hypot(me.p.x-P.g.position.x,me.p.z-P.g.position.z),dy=Math.abs(me.p.y+1-P.g.position.y);if(d<1.9&&dy<1.9)ec3Catch()}
}

/* ---------- Le film d’annonce (~21 s) ---------- */
function echoIntro(){
 const v=ecV,E=ECM;const[ax,az]=ECW.ANT;const ANT=v(ax,H(ax,az)+10.6,az);
 const BP=v(ax+4,H(ax+4,az+13)+2.3,az+13);const AL=ECW.album;AL.visible=true;
 const OUT=ecG(ECW.LR[0],ECW.LR[1]).add(v(0,9,0));const SKY=ANT.clone().add(v(40,40,-30));
 E.g.visible=true;E.g.scale.setScalar(1.5);E.g.position.copy(SKY);let grab=false;
 const albumAt=()=>grab?E.g.position.clone().add(v(0,1.3,0).add(v(Math.sin(E.g.rotation.y),0,Math.cos(E.g.rotation.y)).multiplyScalar(1.4))):BP.clone().add(v(0,1.4+Math.sin(performance.now()/300)*.1,.6));
 const shout=(p,txt)=>floatText(txt,p.clone().add(v(0,2.6,0)),'#7fe3ff');
 playFilm([
  {d:4.4,on(){say('Bip : « Regarde, chevalier ! Mon album de stickers de la Lune ! Il est presque plein ! »');MSFX.bipr&&MSFX.bipr()},
   upd(k,dt){const t=performance.now()/1000;bip.position.copy(BP).add(v(0,Math.abs(Math.sin(t*5))*.15,0));AL.position.copy(albumAt());AL.rotation.set(-.6,t*.8,0);E.g.position.copy(SKY)},
   cam:k=>{const a=.6+k*.4;return[BP.clone().add(v(Math.sin(a)*8,2.5,Math.cos(a)*8)),BP.clone().add(v(0,.8,0))]},snap:true},
  {d:4.6,on(){say('« …plein ! …plein ! …plein ! » Qui répète ? Oh ! C’est Écho, le perroquet qui répète tout !');MSFX.echo();setTimeout(()=>{MSFX.squawk();bigText('Écho !')},1400)},
   upd(k,dt){const t=performance.now()/1000;const q=Math.min(1,k/.55),e=1-Math.pow(1-q,3);E.g.position.lerpVectors(SKY,ANT,e);E.g.rotation.y=Math.atan2(BP.x-ANT.x,BP.z-ANT.z);
    E.anim(dt,t,{fly:q<1,talk:q>=1,happy:q>=1});if(q<1&&Math.random()<dt*20)burst(E.g.position.clone(),pick([0x2fc6b8,0xff8a3d,0xb06bff]),5,2);
    bip.position.copy(BP);AL.position.copy(albumAt())},
   cam:k=>[ANT.clone().add(v(10,-3,14)),E.g.position.clone().add(v(0,1.2,0))],snap:true},
  {d:5.2,on(){say('Écho : « Grisaille fait des bisous à sa soucoupe ! Bisous ! Bisous ! Et Grisaille a peur du noir ! Du noir ! Du noir ! »');setTimeout(()=>MSFX.haha&&MSFX.haha(),3400);
    setTimeout(()=>shout(E.g.position,'Bisous ! Bisous !'),500);setTimeout(()=>shout(E.g.position,'Peur du noir !'),2600)},
   upd(k,dt){const t=performance.now()/1000;E.g.position.copy(ANT);E.anim(dt,t,{talk:1,hop:5,tilt:1,flap:k>.5});bip.position.copy(BP).add(v(0,Math.abs(Math.sin(t*9))*.25,0));AL.position.copy(albumAt())},
   cam:k=>[ANT.clone().add(v(-4.5,.5,6)),ANT.clone().add(v(0,1.6,0))],snap:true},
  {d:4.4,on(){MSFX.flap();say('Il fonce sur l’album ! « Mes stickers ! » crie Bip. « Mes stickers ! Mes stickers ! » répète Écho… et il l’emporte vers son perchoir, à l’ouest !');setTimeout(()=>{grab=true;MSFX.squawk();shout(E.g.position,'Mes stickers ! Mes stickers !')},1300)},
   upd(k,dt){const t=performance.now()/1000;const q=Math.min(1,k/.3);
    if(!grab){E.g.position.lerpVectors(ANT,BP.clone().add(v(0,1.8,1)),q)}else{const d=OUT.clone().sub(E.g.position);if(d.length()>1)E.g.position.addScaledVector(d.normalize(),dt*14);E.g.rotation.y=Math.atan2(d.x,d.z)}
    E.anim(dt,t,{fly:1,talk:grab});AL.position.copy(albumAt());bip.position.copy(BP).add(v(0,Math.abs(Math.sin(t*12))*.3,0))},
   cam:k=>[BP.clone().add(v(6,4,9)),E.g.position.clone().lerp(BP,.4)],snap:true},
  {d:3,on(){say('Bip : « Mon album ! » Épreuve 1 : attrape les plumes qu’Écho a perdues, au sud de la base !')},
   upd(k,dt){const t=performance.now()/1000;const d=OUT.clone().sub(E.g.position);if(d.length()>1)E.g.position.addScaledVector(d.normalize(),dt*14);E.anim(dt,t,{fly:1});AL.position.copy(albumAt());bip.position.copy(BP)},
   cam:k=>[BP.clone().add(v(-3,1.5,5)),BP.clone().add(v(0,.6,0))],snap:true}
 ],()=>{AL.visible=false;EC.s.film=true;save();EC.start();setObjective()});
}
EC.ready=()=>IS_MOON&&WS.intro&&monAfter(MX)&&!tour.on&&!boss.on&&!cine.on;
EC.intro=()=>echoIntro();

/* ---------- Placement selon l’avancée ---------- */
function ecPerchPos(){const L=ECW.lair;const p=new THREE.Vector3(L.front[0],0,L.front[1]).add(new THREE.Vector3(L.fwd.z*4,0,-L.fwd.x*4));p.y=H(p.x,p.z);return p}
function ecPlace(){
 if(!IS_MOON)return;const E=ECM;E.g.scale.setScalar(1.5);E.stars.visible=false;
 if(!EC.s.film){E.g.visible=false;return}
 E.g.visible=true;const p=ecPerchPos();if(EC.s.friend)E.g.scale.setScalar(1.1);E.g.position.copy(p);E.g.rotation.y=Math.atan2(ECW.lair.fwd.x,ECW.lair.fwd.z);
}
EC.start=()=>{
 if(!IS_MOON)return;const L=ECW.lair;
 ECS.asking=false;ECS.saidHigh=false;ecLayPillars();
 ECW.feathers.forEach(F=>{F.fly=0});ECW.page.on=false;ECW.page.g.visible=false;
 ECW.kids.forEach(K=>{K.st='hide';K.K.g.visible=false});
 ECW.gates.forEach(G=>{G.asking=false;G.st=ECT.gate[G.i]?'gone':'sleep';G.t=0;G.K.g.visible=!ECT.gate[G.i];G.K.g.position.set(0,2.95,0)});
 ecClearFight();
 if(EC.s.friend)L.openDoor(true);else L.close();L.setSlots(monCrys(EC));
 ecPlace();
};
EC.busy=()=>!!(ECS.asking||ECW.gates.some(G=>G.asking)||(ecTrial()===3&&ECW.page.on));

/* ---------- Session 1 : cibles, carnet, mini-carte ---------- */
EC.trials=()=>[
 {d:EC.s.crys[0],e:'🪶',t:'Les plumes d’Écho : attrape les 6 plumes qui flottent (saute pour les plus hautes !)',p:`${ECT.f}/6`},
 {d:EC.s.crys[1],e:'🙈',t:'Cache-cache : trouve les 3 Échotins cachés derrière les rochers (écoute « Coucou ! »)',p:`${ecKidsFound()}/3`},
 {d:EC.s.crys[2],e:'📺',t:'Le quiz de Grisaille : branche la machine, puis 3 manches et 3 pages à attraper',p:`${ECT.qzP}/3`}];
EC.target=()=>{
 const tr=ecTrial();
 if(tr===1){const F=ECW.feathers[Math.min(5,ECT.f)];return[F.x,F.z,`Épreuve 1 : attrape la plume qui brille (${ECT.f}/6)${ecFeH(ECT.f)>3?' : saute !':''}`]}
 if(tr===2){// on guide vers le coin des rochers, pas vers l’Échotin
  return[-86,-24,`Épreuve 2 : trouve les Échotins derrière les rochers : approche-toi et frappe le rocher qui dit « Coucou » (${ecKidsFound()}/3)`]}
 if(tr===3){const Z=ECW.qz;if(ECW.page.on){const p=ECW.page.g.position;return[p.x,p.z,'Épreuve 3 : saute pour attraper la page qui flotte']}
  return[Z.x,Z.z,!ECT.droid?'Épreuve 3 : frappe la machine à quiz de Grisaille pour la brancher (droïde)':`Épreuve 3 : frappe le gros bouton rouge du quiz (manche ${ECT.qzQ+1}/3)`]}
 return null;
};
const ecGateNext=()=>ECW.gates.find(G=>!ECT.gate[G.i])||null;
EC.target2=()=>{const G=ecGateNext();if(G)return[G.x,G.z,`Session 2 : réveille l’Échotin qui dort sur son perchoir (${ECT.gate.filter(Boolean).length}/3)`];
 return[ECW.A[0],ECW.A[1],'Va au perchoir d’Écho, au milieu des cloches de cristal : le duel commence !']};
EC.map=(c,tx,tz)=>{
 if(!EC.s.film)return;c.font='20px sans-serif';const tr=ecTrial();
 if(tr===1){const F=ECW.feathers[Math.min(5,ECT.f)];c.fillText('🪶',tx(F.x),tz(F.z))}
 if(tr===2)c.fillText('🙈',tx(-86),tz(-24));
 if(tr===3)c.fillText('📺',tx(ECW.QZ[0]),tz(ECW.QZ[1]));
 if(monSession(EC)===2)for(const G of ECW.gates)if(!ECT.gate[G.i])c.fillText('💤',tx(G.x),tz(G.z));
 c.fillText(EC.s.friend?'😊':'🦜',tx(ECW.LR[0]),tz(ECW.LR[1]));
};

/* ---------- Session 2 : les Échotins endormis sur leurs perchoirs ---------- */
function ecGateHit(G){
 if(!G||G.asking||ECT.gate[G.i]||G!==ecGateNext()||monSession(EC)!==2)return;G.asking=true;G.st='awake';G.t=0;G.K.sq=1;NOYAU.SFX.hit();MSFX.squawk();
 floatText('Hein ? …ein ? …ein ?',G.g.position.clone().add(ecV(0,4.6,0)),'#7fe3ff');const k=ECT.gate.filter(Boolean).length;
 say(k===0?'Tu as réveillé un Échotin ! « Bonjour ! …jour ! …jour ! » Il te laisse passer si tu réponds à sa question.':'Encore un Échotin réveillé ! Sa question :');
 setTimeout(()=>ecAsk({kind:['sp','m','sp'][k],title:`💤 L’Échotin du perchoir ${k+1}/3`},()=>{G.asking=false;ECT.gate[G.i]=true;save();G.st='bye';G.t=0;MSFX.flap();
  floatText('Merci ! …ci ! …ci !',G.g.position.clone().add(ecV(0,4.6,0)),'#7fe3ff');
  say(ecGateNext()?`Il s’envole vers les cloches. Encore ${3-ECT.gate.filter(Boolean).length} Échotin${3-ECT.gate.filter(Boolean).length>1?'s':''} à réveiller !`:'Les trois Échotins sont réveillés ! Va au perchoir d’Écho, au milieu des cloches de cristal : le duel commence !');setObjective()}),2200);
}
function ecGatesUpd(dt,t){
 const on=IS_MOON&&monSession(EC)===2&&!fight.on;
 for(const G of ECW.gates){const done=ECT.gate[G.i];G.ring.visible=on&&!done&&G===ecGateNext();if(G.ring.visible)G.ring.material.opacity=.3+Math.sin(t*4)*.15;
  if(G.st==='sleep'){G.K.g.visible=!done;G.K.anim(dt,t,{sleep:1});if(on&&!done&&Math.random()<dt*.3&&ecNear([G.x,G.z],25))floatText('Z z z…',G.g.position.clone().add(ecV(0,4.4,0)),'#fff')}
  else if(G.st==='awake'){G.t+=dt;G.K.g.rotation.y=Math.atan2(me.p.x-G.x,me.p.z-G.z);G.K.anim(dt,t,{hop:6,talk:G.t<1.5,tilt:1})}
  else if(G.st==='bye'){G.t+=dt;G.K.g.position.y+=dt*3;G.K.g.position.x+=dt*2;G.K.anim(dt,t,{fly:1});if(G.t>2.5){G.st='gone';G.K.g.visible=false}}}
}

/* ---------- Coups d’épée pendant les épreuves ---------- */
EC.strike=R=>{
 if(!IS_MOON||me.monHit||fight.on)return false;const tr=ecTrial();
 if(tr===2&&ec2Hit(R)){me.monHit=true;return true}
 if(tr===3&&Math.hypot(ECW.QZ[0]-me.p.x,ECW.QZ[1]-me.p.z)<R+2.2){me.monHit=true;ec3Act();return true}
 if(monSession(EC)===2){const G=ecGateNext();if(G&&!G.asking&&Math.hypot(G.x-me.p.x,G.z-me.p.z)<R+1.6){me.monHit=true;ecGateHit(G);return true}}
 return false;
};
// l’Élan fait aussi bouger les rochers
EC.force=p=>{if(!IS_MOON||fight.on||ECS.asking)return;if(ecTrial()===2){for(const r of ECW.rocks)if(Math.hypot(r.x-p.x,r.z-p.z)<6){ec2Open(r);return}}};

/* ---------- Interactions ---------- */
if(IS_MOON){
 ITEMS.push({pos:()=>ECM.g.position,r:6,icon:'🦜',label:'Écho',cond:()=>!me.car&&EC.s.film&&!EC.s.friend&&!fight.on&&monSession(EC)===1.5,act:()=>{
  say(`Chut… Écho fait la sieste, la tête sous l’aile. Il répète même en dormant : « Z z z… z z z… ». Son repaire s’ouvrira dans ${monWaitMin(EC)} minute${monWaitMin(EC)>1?'s':''}, ou à ta prochaine visite.`);MSFX.snore()}});
 ITEMS.push({pos:()=>ECM.g.position,r:6,icon:'🦜',label:'Écho',cond:()=>!me.car&&EC.s.friend&&!fight.on&&!tour.on&&ECM.g.visible,act:()=>{
  ECM.sq=1;ECM.talk(2);MSFX.squawk();
  say(pick(['Écho : « Tu savais ? Sur la Lune, il n’y a pas d’air : le son ne voyage pas. Pas d’écho ! …cho ! …cho ! »','Écho : « Un écho, c’est un son qui rebondit sur une montagne et qui revient ! …vient ! »','Écho : « Les perroquets imitent les voix. Moi, j’imite le Capitaine Grisaille : « Je suis le plus beau ! » Ha ha ! »','Écho : « Bravo, Chevalier de la Lune ! …une ! …une ! »','Écho : « Pardon pour l’album de Bip. Je voulais juste qu’on me parle ! »']))}});
 ITEMS.push({pos:()=>ECW.qz.g.position,r:3.8,icon:'📺',label:'Quiz',cond:()=>!me.car&&ecTrial()===3&&!ECS.asking&&!ECW.page.on,act:()=>ec3Act()});
 ITEMS.push({pos:()=>ECW.qz.g.position,r:3.8,icon:'🏷️',label:'Stickers',cond:()=>!me.car&&EC.s.friend,act:()=>{NOYAU.SFX.tap();ecShowAlbum()}});
}

/* ---------- Session 2 : le duel des cloches ---------- */
function ecClearFight(){ECF.st='wait';ECF.t=0;ECF.seq=[];ECF.inp=[];ECF.i=0;ECF.hint=-1;ECW.pillars.forEach(P=>{P.on=0})}
const ecStep=()=>AGE()<=6?1.35:AGE()<=8?1.1:.9;
function ecSeqLen(){return AGE()<=6?(fight.hits===0?2:3):AGE()<=8?3:4}
function ecNewSeq(){const n=ecNP(),L=ecSeqLen();const s=[];for(let i=0;i<L;i++){let c;do{c=rint(0,n-1)}while(i>0&&c===s[i-1]);s.push(c)}return s}
function ecLight(i,who){const P=ECW.pillars[i];if(!P)return;P.on=1;MSFX.note(i);burst(P.g.position.clone().add(ecV(0,2.4,0)),P.col.c,22,4);
 floatText(P.col.n+' !',P.g.position.clone().add(ecV(0,4,0)),'#'+P.col.c.toString(16).padStart(6,'0'));
 if(who==='kid'){ECM.talk(.8);setTimeout(()=>{if(fight.on)floatText(P.col.n.slice(-3).toLowerCase()+' ! …'+P.col.n.slice(-2).toLowerCase()+' !',ECF.p.clone().add(ecV(0,4.2,0)),'#7fe3ff')},350)}}
const ecExpect=()=>fight.ph===1?ECF.seq[ECF.seq.length-1-ECF.inp.length]:ECF.seq[ECF.inp.length];
function ecShow(){ECF.st='show';ECF.t=0;ECF.i=-1;ECF.lk=null;ECF.cur=null;ECF.inp=[];ECF.hint=-1;say(fight.ph===2?'Écho répète ta suite… écoute !':'Écho chante sa suite : écoute et regarde les cloches !')}
function ecFightFail(txt){
 ECF.fails++;MSFX.prrt();ECM.talk(1.2);ECM.sq=1;floatText('PRRT ! Raté ! …té !',ECF.p.clone().add(ecV(0,4.4,0)),'#ff8fb1');ECF.st='oops';ECF.t=0;ECF.inp=[];say(txt);
}
function ecPillarHit(i){// un coup d’épée sur une cloche
 if(!fight.on||fight.mode!=='act')return;const st=ECF.st,n=ecNP();if(i>=n)return;
 if(st==='input'){
  if(i===ecExpect()){ecLight(i,'kid');ECF.inp.push(i);ECF.hint=-1;
   if(ECF.inp.length>=ECF.seq.length){ECF.st='done';ECF.t=0;setTimeout(()=>{if(fight.on&&ECF.st==='done'){ECM.sq=1;MSFX.prrt();ecFall('Écho s’emmêle les plumes : « Rouge… bleu… euh… PRRT ! » Il tombe tout étourdi ! Vite, frappe-le !')}},700)}}
  else ecFightFail(fight.ph===1?'Oups ! À l’envers : commence par la DERNIÈRE cloche qu’il a chantée. Écho rejoue sa suite !':'Oups ! Ce n’était pas la bonne cloche. Écho rejoue sa suite, regarde bien !');
  return}
 if(st==='free'){if(ECF.inp.includes(i)){floatText('Une autre couleur !',ECW.pillars[i].g.position.clone().add(ecV(0,4.6,0)),'#fff');return}
  ecLight(i,'kid');ECF.inp.push(i);if(ECF.inp.length>=n){ECF.seq=ECF.inp.slice();ECF.inp=[];ECF.st='echoWait';ECF.t=0}return}
 if(st==='predict'){if(ECF.inp.includes(i)){floatText('Une autre couleur !',ECW.pillars[i].g.position.clone().add(ecV(0,4.6,0)),'#fff');return}
  ecLight(i,'kid');ECF.inp.push(i);
  if(ECF.inp.length>=n){const same=ECF.inp.every((x,k)=>x===ECF.seq[k]);
   if(same){ECF.fails++;MSFX.prrt();ECM.talk(1.5);floatText('Je l’ai devinée ! …vinée !',ECF.p.clone().add(ecV(0,4.4,0)),'#ff8fb1');say('PRRT ! Écho a deviné : c’est la même suite ! Change l’ordre des cloches pour le tromper !');ECF.inp=[];ECF.hint=ECF.fails>=2?ECF.seq.find((x,k)=>k>0):-1}
   else{ECF.st='done';ECF.seq=ECF.inp.slice();ecFall('Écho attendait l’autre suite… « Hein ? …hein ? » Il se cogne la tête contre son perchoir ! Vite, frappe-le !')}}}
}
function ecFall(txt){ECF.landP=ecG(ECW.A[0]+2.2,ECW.A[1]+2.2);ECF.from=ECF.p.clone();ECF.ft=0;fightStun(txt)}
function ecPillarStrike(R){
 if(me.monHit)return true;let best=null,bd=1e9;for(const P of ECW.pillars){if(!P.g.visible)continue;const d=Math.hypot(P.x-me.p.x,P.z-me.p.z);if(d<R+1.8&&d<bd){bd=d;best=P}}
 if(!best)return false;me.monHit=true;
 if(['input','free','predict'].includes(ECF.st))ecPillarHit(best.i);else{MSFX.note(best.i);best.on=.6;floatText(ECF.st==='show'||ECF.st==='echo'?'Écoute d’abord !':'Attends Écho !',best.g.position.clone().add(ecV(0,4.4,0)),'#fff')}
 return true;
}
EC.fight={
 pos:()=>ECF.p,rad:()=>fight.mode==='stun'||fight.mode==='q'?1.5:1.2,
 hint:()=>fight.mode==='stun'?'Vite, frappe Écho : il a le tournis !':fight.mode==='q'?'Réponds pour recharger ton épée':fight.mode==='intro'?'Écho s’installe sur son perchoir…':
  ECF.st==='show'||ECF.st==='echo'?'Écoute et regarde la suite d’Écho':ECF.st==='input'?(fight.ph===1?'Frappe les cloches À L’ENVERS':'Frappe les cloches dans le même ordre'):ECF.st==='free'?'Frappe les cloches dans l’ordre que tu veux':ECF.st==='predict'?'Trompe Écho : un AUTRE ordre !':EC.fight.phases[fight.ph].hint,
 start(){const L=ECW.lair;L.openDoor();ECM.g.visible=true;ECF.p.copy(ecPerchPos()).add(ecV(0,1,0));ECF.introT=0;ECF.fails=0;ecLayPillars();
  say('Écho : « Un duel de cloches ? Duel ! Duel ! Je répète tout, moi ! » Écoute bien ses suites et frappe les cloches avec ton épée !',true);MSFX.squawk()},
 stun(on){if(on){ECF.st='stun'}},
 ouch(){ECM.sq=1.2;ECM.shake=1;MSFX.squawk();burst(ECF.p.clone().add(ecV(0,2,0)),0x2fc6b8,40,7);burst(ECF.p.clone().add(ecV(0,2,0)),0xff8a3d,24,5);
  floatText(pick(['Aïe ! …ïe !','Pouic ! …ouic !','Ouille ! …ouille !']),ECF.p.clone().add(ecV(0,4.4,0)),'#7fe3ff')},
 upd(dt,t){
  if(fight.mode==='win')return;const E=ECM;const top=ecV(ECW.A[0],ECW.perch.top,ECW.A[1]);
  ECW.pillars.forEach(P=>{P.on=Math.max(0,P.on-dt*1.6);const hint=ECF.hint===P.i&&ECF.st!=='show'&&Math.sin(t*8)>0;const k=Math.max(P.on,hint?.7:0);
   P.cr.material.emissive.setHex(k>.05?P.col.c:0x111111);P.cr.material.emissiveIntensity=.3+k*.7;P.glow.material.opacity=.1+k*.5;P.cr.scale.set(1+k*.2,1.4+k*.3,1+k*.2);P.cr.rotation.y+=dt*(.5+k*4)});
  if(fight.mode==='intro'){ECF.introT+=dt;ECF.p.lerp(top,Math.min(1,dt*1.5));E.g.position.copy(ECF.p);E.anim(dt,t,{fly:ECF.p.distanceTo(top)>.5});if(ECF.introT>3.6)fightPhase();return}
  if(fight.mode==='stun'||fight.mode==='q'){if(ECF.landP){ECF.ft=Math.min(1,(ECF.ft||0)+dt*1.4);ECF.p.lerpVectors(ECF.from,ECF.landP,ECF.ft);ECF.p.y+=Math.sin(ECF.ft*Math.PI)*1.5}
   E.g.position.copy(ECF.p);E.anim(dt,t,{dizzy:1});if(Math.random()<dt*.5)floatText(pick(['Ça tourne… tourne…','Rouge… bleu… ?','PRRT…']),ECF.p.clone().add(ecV(0,4,0)),'#7fe3ff');return}
  // en vol au-dessus des cloches pendant qu’il chante, sinon sur son perchoir
  let to=top;if((ECF.st==='show'||ECF.st==='echo')&&ECF.cur!=null){const P=ECW.pillars[ECF.cur];to=P.g.position.clone().add(ecV(0,4.2,0))}
  const far=ECF.p.distanceTo(to)>.4;ECF.p.lerp(to,Math.min(1,dt*4));E.g.position.copy(ECF.p);
  E.g.rotation.y+=angDiff(E.g.rotation.y,Math.atan2(me.p.x-ECF.p.x,me.p.z-ECF.p.z))*Math.min(1,dt*4);
  E.anim(dt,t,{fly:far,flap:ECF.st==='show'||ECF.st==='echo',tilt:ECF.st==='input'||ECF.st==='predict',happy:ECF.st==='oops',hop:ECF.st==='oops'?6:0});
 },
 phases:[
  {intro:'Phase 1 : Écho chante une suite de cloches. Rejoue-la dans le même ordre, avec ton épée !',hint:'Rejoue la suite d’Écho dans le même ordre',nope:'Frappe les cloches, pas Écho !',
   begin(){ECF.seq=ecNewSeq();ECF.fails=0;ECF.st='wait';ECF.t=0},again(){ECF.seq=ecNewSeq();ECF.fails=0;ECF.st='wait';ECF.t=0},strike:R=>ecPillarStrike(R),upd(dt,t){ecFightUpd(dt,t)}},
  {intro:'Phase 2 : plus difficile ! Rejoue la suite d’Écho À L’ENVERS : de la dernière cloche à la première !',hint:'Rejoue la suite à l’envers',nope:'Frappe les cloches, pas Écho !',
   begin(){ECF.seq=ecNewSeq();ECF.fails=0;ECF.st='wait';ECF.t=0},again(){ECF.seq=ecNewSeq();ECF.fails=0;ECF.st='wait';ECF.t=0},strike:R=>ecPillarStrike(R),upd(dt,t){ecFightUpd(dt,t)}},
  {intro:'Phase 3 : Écho copie tout ! Frappe toutes les cloches dans l’ordre que tu veux : il va retenir ta suite… puis trompe-le !',hint:'Frappe toutes les cloches, dans l’ordre que tu veux',nope:'Frappe les cloches, pas Écho !',
   begin(){ECF.seq=[];ECF.inp=[];ECF.fails=0;ECF.st='free';ECF.t=0;ECF.hint=-1},again(){ECF.inp=[];ECF.fails=0;ECF.st='echoWait';ECF.t=0;ECF.hint=-1},strike:R=>ecPillarStrike(R),upd(dt,t){ecFightUpd(dt,t)}}
 ],
 win(done){
  ecClearFight();ECM.sq=1.6;MSFX.squawk();NOYAU.camShake=.5;const hp=ECF.p.clone().add(ecV(0,3,0));burst(hp,0x2fc6b8,90,9);
  setTimeout(()=>{bigText('Gagné !');burst(hp,0xffd23d,60,7)},700);
  EC.s.friend=true;EC.s.date=today();ECT.gold=true;NOYAU.SAVE.rangLune=true;NOYAU.SAVE.stars+=25;save();updHUD();
  say('Écho (tout content) : « Bravo ! Bravo ! Tu m’as eu ! Pardon pour l’album… Je voulais juste que quelqu’un me parle. »',true);
  setTimeout(()=>fadeTo(()=>{if(me.car)mount(false);const A=ecG(ECW.A[0],ECW.A[1]);me.p.copy(A.clone().add(ecV(4,0,4)));me.p.y=H(me.p.x,me.p.z);me.v.set(0,0,0);me.yaw=Math.atan2(-4,-4);hero.g.position.copy(me.p);hero.g.rotation.y=me.yaw},()=>ecRewardFilm(done)),6500);
 }
};
function ecFightUpd(dt,t){
 ECF.t+=dt;const st=ECF.st;
 if(st==='wait'){if(ECF.t>1.6)ecShow();return}
 if(st==='show'||st==='echo'){const step=ecStep()*(ECF.fails>=2?1.35:1);const k=Math.floor(ECF.t/step);
  if(k!==ECF.i){ECF.i=k;
   if(k<ECF.seq.length){ECF.cur=ECF.seq[k];ECF.lt=ECF.t+step*.45;ECF.lk=k}
   else{ECF.cur=null;
    if(st==='echo'){ECF.st='predict';ECF.t=0;ECF.inp=[];say('Écho : « Je connais ta suite ! …suite ! » Trompe-le : frappe les cloches dans un AUTRE ordre !')}
    else{ECF.st='input';ECF.t=0;ECF.inp=[];if(ECF.fails>=2)ECF.hint=ecExpect();say(fight.ph===1?'À toi ! À l’envers : commence par la dernière cloche !':'À toi ! Frappe les cloches dans le même ordre !')}
    return}}
  // la cloche sonne quand Écho arrive au-dessus
  if(ECF.lk!=null&&ECF.t>=ECF.lt){ecLight(ECF.seq[ECF.lk]);ECM.talk(.6);ECF.lk=null}
  return}
 if(st==='echoWait'){if(ECF.t>1){ECF.st='echo';ECF.t=0;ECF.i=-1;ECF.lk=null;ECF.cur=null;say('Écho : « Je répète ! » Il chante ta suite…')}return}
 if(st==='oops'){if(ECF.t>2.2)ecShow();return}
 if(st==='input'&&ECF.fails>=2)ECF.hint=ecExpect();
}
// la question de la phase (au niveau normal ; elle reprend un mot ou un calcul raté s’il y en a)
EC.fightAsk=onOk=>ecAsk({kind:fight.ph===1?'sp':'m',title:'⚡ Recharge ton épée : réponds juste !'},onOk);
function showGoldSticker(then){
 const md=openModal(`<div class="card fact friend"><div class="ctop"><span class="tag">🏅 Le sticker doré !</span><button class="say" id="gSay">🔊</button></div>
  <div class="fcard"><img src="${ecGoldTex().toDataURL()}" alt="Sticker doré : Chevalier de la Lune" style="width:200px;height:200px;display:block;margin:6px auto;filter:drop-shadow(0 6px 14px rgba(0,0,0,.35))">
  <h2>${NOYAU.SAVE.name?esc(NOYAU.SAVE.name)+', ':''}Chevalier de la Lune !</h2><p>Écho rend l’album de Bip… avec le sticker doré, le plus rare de tous !</p><p>Tu as réussi le grand quiz de la Lune${ECT.rev?` : ${ECT.rev} mot${ECT.rev>1?'s':''} ou calcul${ECT.rev>1?'s':''} raté${ECT.rev>1?'s':''} avant, réussi${ECT.rev>1?'s':''} cette fois`:''} !</p><p class="rew">Montre ton album de stickers à tes parents !</p></div>
  <div class="btns"><button class="btn" id="gAlb">🏷️ Voir l’album</button><button class="btn main" id="gOk">Super ! ✓</button></div></div>`,'fcard');
 const txt=`Le sticker doré ! Tu deviens Chevalier de la Lune ! Écho rend l’album de Bip. ${ECT.rev?`Tu as réussi ${ECT.rev} ${ECT.rev>1?'questions':'question'} que tu avais ratées avant !`:''} Montre ton album à tes parents !`;
 speak(txt);md.querySelector('#gSay').onclick=()=>speak(txt);
 md.querySelector('#gAlb').onclick=()=>{NOYAU.SFX.tap();ecShowAlbum(()=>showGoldSticker(then))};
 md.querySelector('#gOk').onclick=()=>{NOYAU.SFX.ok();closeModal();then&&then()};
}
function ecRewardFilm(done){
 const v=ecV,E=ECM;const A=ecG(ECW.A[0],ECW.A[1]);const CP=A.clone().add(v(1,0,1));E.g.visible=true;E.g.position.copy(CP);E.g.scale.setScalar(1.5);E.g.rotation.y=Math.atan2(me.p.x-CP.x,me.p.z-CP.z);
 const AL=ECW.album;const bpos=()=>me.p.clone().add(v(0,2.4,1));let give=0;
 playFilm([
  {d:5,on(){say('Écho rend l’album à Bip : « Pardon, Bip ! …ip ! …ip ! » Bip le serre très fort. Toutes les pages sont là !');AL.visible=true;MSFX.squawk();setTimeout(()=>{give=1;MSFX.ding()},1500)},
   upd(k,dt){const t=performance.now()/1000;E.anim(dt,t,{happy:1,talk:k<.6,flap:k<.3});bip.position.copy(bpos()).add(v(0,Math.abs(Math.sin(t*8))*.2,0));
    AL.position.copy(give?bip.position.clone().add(v(0,.9,.5)):E.g.position.clone().add(v(0,2.3,.9)));AL.rotation.set(-.5,t,0)},
   cam:k=>{const m=CP.clone().lerp(me.p,.5);return[m.clone().add(v(-8,4,6)),m.add(v(0,1.8,0))]},snap:true},
  {d:5.4,on(){NOYAU.SFX.power();say(`Et dans l’album, un sticker tout doré : Chevalier de la Lune ! ${NOYAU.SAVE.name?esc(NOYAU.SAVE.name)+', tu':'Tu'} es Chevalier de la Lune !`);setTimeout(()=>{bigText('Chevalier de la Lune !');NOYAU.SFX.win();burst(me.p.clone().add(v(0,2.5,0)),0xffd23d,70,7)},1400)},
   upd(k,dt){const t=performance.now()/1000;E.anim(dt,t,{happy:1,hop:4,talk:k>.4});bip.position.copy(bpos());AL.position.copy(bip.position.clone().add(v(0,.9,.5)));AL.rotation.set(-.5,t,0)},
   cam:k=>[me.p.clone().add(v(-3.5,2.2,3.5)),me.p.clone().add(v(0,1.6,0))],snap:true},
  {d:3.6,on(){MSFX.squawk();say('Écho : « Chevalier de la Lune ! …une ! …une ! » Il est ton ami !')},
   upd(k,dt){const t=performance.now()/1000;E.anim(dt,t,{happy:1,hop:5,flap:1,talk:1});bip.position.copy(bpos())},
   cam:k=>[CP.clone().add(v(-6,3+k*2,5)),CP.clone().add(v(0,2,0))],snap:true}
 ],()=>{AL.visible=false;ecPlace();
  showGoldSticker(()=>showFriendCard(EC,()=>showTeaser(EC.next,()=>{done();
   say(WS.boss?'Écho est ton ami : il t’attend devant son perchoir, à l’ouest de la base de Grisaille. Ton album de stickers est à la machine à quiz !':'Écho est ton ami ! Il reste à trouver les trois cristaux de lune pour éteindre le bouclier du Capitaine Grisaille.')})))});
}

/* ---------- Mise à jour ---------- */
let ecIdle=0,ecSnoreT=0;
EC.upd=(dt,t)=>{
 if(!IS_MOON)return;const E=ECM;
 if(film.on)return;
 ec1Upd(dt,t);ec2Upd(dt,t);ec3Upd(dt,t);ecGatesUpd(dt,t);
 const fon=fight.on&&fight.m===EC;
 ECW.pillars.forEach(P=>{if(!fon){P.on=Math.max(0,P.on-dt*1.6);P.cr.rotation.y+=dt*.4;P.glow.material.opacity=.08+P.on*.4;P.cr.material.emissive.setHex(P.on>.05?P.col.c:0x111111)}});
 if(fon)return;
 const L=ECW.lair;if(!EC.s.friend)L.setSlots(monCrys(EC));L.glow.material.opacity=.18+Math.sin(t*3)*.08;
 if(EC.s.film&&!EC.s.friend){const se=monSession(EC);E.g.visible=true;
  if(se===1.5){E.anim(dt,t,{sleep:1});ecSnoreT+=dt;if(ecSnoreT>4&&ecNear(ECW.LR,40)){ecSnoreT=0;MSFX.snore();floatText('Z z z… z z z…',E.g.position.clone().add(ecV(0,4,0)),'#fff')}}
  else{E.anim(dt,t,{hop:2,tilt:1,talk:Math.sin(t*.7)>.8});if(Math.random()<dt*.1&&ecNear(ECW.LR,40)){MSFX.squawk();floatText(pick(['Mes stickers ! …ckers !','Grisaille a peur du noir ! …noir !','Coucou ! …ou !']),E.g.position.clone().add(ecV(0,4,0)),'#7fe3ff')}}}
 else if(EC.s.friend){E.anim(dt,t,{happy:1,hop:ecNear(ECW.LR,25)?3:0,talk:ecIdle<1.2});ecIdle+=dt;if(ecIdle>14&&NOYAU.state==='play'&&ecNear(ECW.LR,40)){ecIdle=0;ECM.talk(1.2);MSFX.squawk();floatText(pick(['Coucou ! …ou !','Chevalier ! …lier !','Bravo ! …avo !']),E.g.position.clone().add(ecV(0,4,0)),'#7fe3ff')}}
 // session 2 : une fois les Échotins réveillés, le duel commence au perchoir
 if(EC.s.film&&!EC.s.friend&&NOYAU.state==='play'&&!NOYAU.cut&&monSession(EC)===2&&!ecGateNext()&&!me.car&&ecNear(ECW.A,12))fightStart(EC);
};

/* ---------- Boss du jour : Écho rejoint les boss de la Lune (à tour de rôle) ---------- */
EC.daily={n:'Écho',e:'🦜',ball:0x2fc6b8,
 hello:'Écho : « Boss du jour ! …jour ! …jour ! » Frappe-le quand il a le tournis !',
 stun:['Écho a le tournis ! Vite, frappe !','« Ça tourne ! …tourne ! » Maintenant !','Il s’emmêle les plumes ! Vas-y !'],win:'Écho fait une pluie de plumes : « Bravo ! …avo ! …avo ! »',
 hitT:'Frappe Écho, il a le tournis !',waitT:'Écho : attends qu’il ait le tournis',goT:'Va jouer avec Écho, le boss du jour',stepT:'Bats Écho, le boss du jour : frappe-le quand il a le tournis',
 G:null,make(){if(!this.G){const E=makeEcho();E.g.scale.setScalar(.9);this.G=E}return this.G},
 upd(dt,t,phase){const E=this.G;if(!E)return;E.anim(dt,t,{dizzy:phase==='dizzy',fly:phase==='spin'||phase==='flee',talk:phase!=='dizzy'&&Math.sin(t*2)>.5});
  if(phase==='spin')E.g.rotation.y+=dt*9;else E.g.rotation.y=Math.atan2(me.p.x-tm.p.x,me.p.z-tm.p.z)}};
jeuTest({ECW,ECS,ECF,get ECM(){return ECM},get ecTrial(){return ecTrial()},ec1Catch,ec2Open,ec3Act,ec3Catch,ecGateHit,ecGateNext,ecPillarHit,ecExpect,ecReviewWord,ecReviewMath});
}
