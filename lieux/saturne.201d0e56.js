// Construit par outils/construire.mjs à partir de src/ (commentaires retirés) : ne pas modifier à la main. Lieu « saturne ».
export default async function(NOYAU){
const {$,AGE,AX,AXS,AXV,BM,BMB,BMS,BM_FL,BM_FLG,BM_FLM,COL,ENCE,EN_CR,EN_CW,EN_FLAT,EN_G,GR,GRAV,GRH,GRS,GS,GSS,GY,GYS,H,IS_SAT,ITEMS,MONS,MSFX,P,PLATS,PX,PXS,PX_BOX,PX_COLS,PX_FX,Q,SAT,SAT_CHUNKS,SAT_SLIDE,TB,TBH,TBS,THREE,TITAN,TI_LAKES,WS,addCol,angDiff,applyCostumes,askQ,axV,beam,bigText,bip,bmV,boss,burst,camera,car,cine,clamp,closeModal,cuLv,dayIdx,enC,encH,esc,fadeTo,fight,fightHit,fightPhase,fightStart,fightStun,film,floatText,gabEpreuve,giveCostume,glChain,glowM,gyV,hemi,hero,inputVec,isTouch,jeuTest,lam,lerp,mOptions,makeBoss,makeLair,makeRobot,makeSat,me,mesh,monAfter,monCrys,monGiveCrystal,monSession,monWaitMin,mount,onEnc,onTitan,openModal,parler,pick,playFilm,pxV,rint,save,say,scene,setObjective,shipG,showFriendCard,showTeaser,showUnlock,shuffle,skyGroup,smoothE,sp,spDefi,spLv,starGeo,starMat,sun,tbV,titanH,tm,today,tour,unlockMove,updCam,updHUD}=NOYAU;

function makeSeal(o={}){
 const g=new THREE.Group();const B=new THREE.Group();B.position.y=.9;g.add(B);
 const body=lam(o.col||0xa9b6e6,{flatShading:true}),belly=lam(0xf2f5ff),spot=lam(o.spot||0x8292c8),dark=lam(0x17151f),white=lam(0xffffff),hatM=lam(o.hat||0xff5a4f),pom=lam(0xfff7ea);
 const torso=mesh(new THREE.SphereGeometry(.9,18,14),body,0,0,0,B);torso.scale.set(1,.82,1.35);
 mesh(new THREE.SphereGeometry(.78,16,12),belly,0,-.3,.12,B).scale.set(.92,.55,1.2);
 for(const[x,y,z,r]of[[.35,.55,-.2,.16],[-.25,.6,.2,.12],[.05,.62,-.6,.14],[-.45,.4,-.5,.1],[.5,.3,.4,.09]])mesh(new THREE.SphereGeometry(r,8,6),spot,x,y,z,B).scale.y=.4;
 const head=new THREE.Group();head.position.set(0,.5,1.02);B.add(head);
 mesh(new THREE.SphereGeometry(.58,16,12),body,0,0,0,head);
 for(const s of[-1,1])mesh(new THREE.SphereGeometry(.2,10,8),white,.13*s,-.14,.45,head);
 mesh(new THREE.SphereGeometry(.1,8,6),dark,0,-.02,.57,head);
 const mouth=mesh(new THREE.SphereGeometry(.09,8,6),lam(0xff8fa8),0,-.3,.46,head);mouth.scale.set(1,.4,.6);
 for(const s of[-1,1])for(let k=0;k<3;k++){const w=mesh(new THREE.CylinderGeometry(.008,.008,.5,4),dark,.32*s,-.12+k*.06-.06,.5,head);w.rotation.z=Math.PI/2+(k-1)*.18*s}
 const eyes=[-1,1].map(s=>{const e=new THREE.Group();e.position.set(.22*s,.13,.43);head.add(e);const p=mesh(new THREE.SphereGeometry(.14,12,10),dark,0,0,0,e);
  mesh(new THREE.SphereGeometry(.045,6,6),glowM(0xffffff),.04,.05,.11,e);const lid=mesh(new THREE.SphereGeometry(.15,10,8,0,Math.PI*2,0,Math.PI/2),body,0,0,0,e);lid.rotation.x=-Math.PI/2;lid.visible=false;return{e,p,lid}});
 const hat=new THREE.Group();hat.position.set(.05,.42,-.05);hat.rotation.set(-.25,0,-.3);head.add(hat);
 mesh(new THREE.ConeGeometry(.36,.55,14),hatM,0,.22,0,hat);mesh(new THREE.TorusGeometry(.33,.07,6,16),pom,0,0,0,hat).rotation.x=Math.PI/2;const pp=mesh(new THREE.SphereGeometry(.12,10,8),pom,0,.52,0,hat);
 const fl=[-1,1].map(s=>{const f=new THREE.Group();f.position.set(.78*s,-.32,.45);B.add(f);const m=mesh(new THREE.SphereGeometry(.38,10,8),body,.18*s,-.05,0,f);m.scale.set(.85,.22,.55);return f});
 const tail=new THREE.Group();tail.position.set(0,-.3,-1.15);B.add(tail);
 const tf=[-1,1].map(s=>{const t=mesh(new THREE.SphereGeometry(.34,10,8),body,.22*s,0,-.25,tail);t.scale.set(.7,.18,1);t.rotation.y=-.5*s;return t});
 const stars=new THREE.Group();stars.position.y=2.4;g.add(stars);stars.visible=false;
 for(let i=0;i<4;i++){const st=new THREE.Mesh(starGeo,starMat);st.scale.setScalar(.3);const a=i*Math.PI/2;st.position.set(Math.sin(a)*1,0,Math.cos(a)*1);stars.add(st)}
 const E={g,B,head,eyes,fl,tail,hat,pp,mouth,stars,sq:0,shake:0,talkT:0};
 E.talk=(s=1.2)=>{E.talkT=s};
 E.anim=(dt,t,o={})=>{
  E.sq=Math.max(0,E.sq-dt*2.5);E.shake=Math.max(0,E.shake-dt);E.talkT=Math.max(0,E.talkT-dt);
  B.position.y=.9+(o.waddle?Math.abs(Math.sin(t*o.waddle))*.35:0)+(o.slide?-.12+Math.sin(t*9)*.03:0);
  B.rotation.x=o.stuck?1.75:o.slide?.12:0;B.position.z=o.stuck?.4:0;if(o.stuck)B.position.y=.55;
  B.rotation.z=o.dizzy?Math.sin(t*5)*.25:E.shake>0?Math.sin(t*40)*.3*E.shake:o.waddle?Math.sin(t*o.waddle*.5)*.15:0;
  head.rotation.z=o.dizzy?Math.sin(t*4)*.25:o.happy?Math.sin(t*6)*.15:0;head.rotation.x=o.slide?-.25:0;
  const flap=o.slide?-1.1:o.happy?Math.sin(t*14)*.6:o.waddle?Math.sin(t*o.waddle)*.4:Math.sin(t*2)*.08;
  fl[0].rotation.set(0,o.slide?.6:0,-.2-flap*(o.slide?0:1));fl[1].rotation.set(0,o.slide?-.6:0,.2+flap*(o.slide?0:1));if(o.slide)fl.forEach(f=>f.rotation.x=0);
  tail.rotation.x=o.stuck?Math.sin(t*22)*.5:Math.sin(t*3)*.12;tail.rotation.y=o.stuck?Math.sin(t*17)*.4:0;
  B.scale.set(1+E.sq*.22,1-E.sq*.25,1+E.sq*.22);
  const talking=o.talk||E.talkT>0;mouth.scale.y=talking?.4+Math.abs(Math.sin(t*14))*.9:.4;
  for(const e of eyes){e.lid.visible=!!(o.sleep||o.dizzy&&Math.sin(t*3)>.5);e.p.position.x=o.dizzy?Math.sin(t*8+e.e.position.x*9)*.04:0}
  pp.position.y=.52+Math.abs(Math.sin(t*(o.slide?14:4)))*.05;
  stars.visible=!!o.dizzy;stars.rotation.y+=dt*3;
 };
 return E;
}
function makeLuge(gold){
 const g=new THREE.Group();const red=lam(gold?0xffc23d:0xff5a4f,{flatShading:true}),run=lam(gold?0xff8a3d:0xffd23d),inner=lam(0x3b2f7a);
 const tub=mesh(new THREE.CapsuleGeometry(.55,1.3,6,12),red,0,0,0,g);tub.rotation.x=Math.PI/2;tub.scale.set(1,1,.62);
 mesh(new THREE.BoxGeometry(.8,.1,1.5),inner,0,.24,-.1,g);
 const nose=mesh(new THREE.TorusGeometry(.45,.12,8,14,Math.PI),red,0,.05,1.05,g);nose.rotation.y=Math.PI/2;nose.rotation.z=Math.PI/2;
 for(const s of[-1,1]){mesh(new THREE.BoxGeometry(.08,.06,2.6),run,.48*s,-.48,0,g);const c=mesh(new THREE.TorusGeometry(.25,.04,6,10,Math.PI/2),run,.48*s,-.23,1.3,g);c.rotation.y=Math.PI/2;
  for(const z of[-.8,.8])mesh(new THREE.CylinderGeometry(.04,.04,.4,5),run,.48*s,-.3,z,g);
  const st=new THREE.Mesh(starGeo,starMat);st.scale.setScalar(.35);st.position.set(.57*s,.05,.1);st.rotation.y=Math.PI/2*s;g.add(st)}
 return g;
}
const GST=GS.s.tr;
const glTrial=()=>!GS.s.film||GS.s.friend?0:!GS.s.crys[0]?1:!GS.s.crys[1]?2:!GS.s.crys[2]?3:0;
const glV=(x,y,z)=>new THREE.Vector3(x,y,z);
const glG=(x,z)=>glV(x,H(x,z),z);
const glNear=(p,r)=>Math.hypot(me.p.x-p[0],me.p.z-p[1])<r;
const glFree=()=>NOYAU.state==='play'&&!NOYAU.cut&&!me.car&&$('modal').classList.contains('hide');
function glAsk(o,done){askQ(Object.assign({easy:false},o,{done:first=>{NOYAU.SAVE.stars+=first?3:1;updHUD();done&&done(first)}}))}

const GSW={LR:[-30,120],A:[40,90],RX:24,RZ:16,TW:[[-8,-82],[9,-79],[1,-97]],DR:[[14,52],[22,66],[10,78]],PILE:[76,90],
 B:[[-44,-56],[-50,-62],[-56,-69],[-62,-75],[-68,-80],[-74,-86],[-80,-92]],blocks:[],towers:[],drifts:[],gates:[],crashB:[],kids:[]};
const GSF={p:new THREE.Vector3(),a:0,mode:'loop',t:0,from:new THREE.Vector3(),to:new THREE.Vector3(),pile:false,balls:[],shot:0,spd:0};
let GSM=null,GSC=null;
const glBH=i=>(AGE()<=6?.78:1)*[1.4,2.7,4,5.3,6.5,7.7,8.9][i];
let glCurve=null,glSL=0;
if(IS_SAT){
 GSM=makeSeal();GSM.g.scale.setScalar(1.4);scene.add(GSM.g);GSM.g.visible=false;
 GS.lair=GSW.lair=makeLair(GSW.LR[0],GSW.LR[1],Math.PI,0xbfe6ff);
 GSC=makeLuge();scene.add(GSC);GSC.visible=false;
 const iceM=new THREE.MeshLambertMaterial({color:0xdff3ff,emissive:0x2a5a78,emissiveIntensity:.35,flatShading:true});
 GSW.blocks=GSW.B.map(([x,z],i)=>{const GY=H(x,z);const g=new THREE.Group();scene.add(g);
  const rk=mesh(new THREE.DodecahedronGeometry(2.8,0),iceM,0,-1.1,0,g);rk.scale.set(1,.42,1);rk.rotation.y=i;
  const q=i===1||i===3||i===5;const ring=new THREE.Mesh(new THREE.TorusGeometry(2.5,.1,6,24),glowM(q?0xffd23d:0x9ff3ff,.55));ring.rotation.x=Math.PI/2;ring.position.y=-1.4;g.add(ring);
  let fl=null;if(q){fl=new THREE.Group();g.add(fl);fl.position.y=1.3;for(let k=0;k<3;k++){const b=mesh(new THREE.BoxGeometry(.12,1.1,.12),glowM(0xffe58a,.9),0,0,0,fl);b.rotation.z=k*Math.PI/3}}
  const P={x,z,r:2.7,top:-1e9};PLATS.push(P);return{g,rk,ring,fl,P,i,x,z,GY,top:GY+glBH(i),q,rise:-1}});
 {const L=GSW.blocks[6];const g=new THREE.Group();L.g.add(g);mesh(new THREE.ConeGeometry(.35,1,6),iceM,0,.5,0,g);
  const c=new THREE.Mesh(new THREE.OctahedronGeometry(.6,0),new THREE.MeshLambertMaterial({color:0x9fe0ff,emissive:0x3aa6d0,flatShading:true}));c.scale.y=1.4;c.position.y=1.7;g.add(c);
  const gl=new THREE.Mesh(new THREE.SphereGeometry(1.2,12,8),glowM(0x9fe0ff,.25));gl.position.y=1.7;g.add(gl);GSW.bcrys={g,c,gl}}
 {const R=makeRobot();const g=new THREE.Group();g.add(R.g);R.g.scale.setScalar(.9);
  const cube=new THREE.Mesh(new THREE.BoxGeometry(1.7,1.9,1.7),new THREE.MeshLambertMaterial({color:0xcfefff,transparent:true,opacity:.45,emissive:0x2a5a78,depthWrite:false}));cube.position.y=.9;g.add(cube);
  GSW.blocks[3].g.add(g);g.position.set(1.2,0,-.6);GSS.robo={g,R,cube,st:'frozen',t:0,v:glV(0,0,0)}}
 GSW.towers=GSW.TW.map(([x,z],i)=>{const base=new THREE.Group();base.position.copy(glG(x,z));scene.add(base);
  mesh(new THREE.CylinderGeometry(1.7,1.9,.4,12),lam(0x8ea4c0),0,.2,0,base);
  const piv=new THREE.Group();piv.position.y=.4;base.add(piv);let y=0;const sz=[1.5,1.25,1.05,.85];
  sz.forEach((s,k)=>{const b=mesh(new THREE.BoxGeometry(s,s*.9,s),iceM,0,y+s*.45,0,piv);b.rotation.y=k*.5;y+=s*.9});
  const sh=new THREE.Mesh(new THREE.OctahedronGeometry(.45,0),new THREE.MeshLambertMaterial({color:0x9fe0ff,emissive:0x3aa6d0,flatShading:true}));sh.scale.y=1.4;sh.position.y=y+.7;piv.add(sh);
  const top=new THREE.Mesh(new THREE.SphereGeometry(.9,12,8),glowM(0xff6f61,.3));top.position.y=y+.7;piv.add(top);
  const ring=new THREE.Mesh(new THREE.RingGeometry(2.1,2.6,28),glowM(0x52f06b,.4));ring.rotation.x=-Math.PI/2;ring.position.y=.06;base.add(ring);
  addCol(x,z,1.5);return{base,piv,sh,top,ring,x,z,i,ph:i*2.1,amp:.32,boost:0,st:'sway',t:0,ang:0,H:y}});
 const pts=SAT_SLIDE.map(([x,z])=>glV(x,H(x,z),z));glCurve=new THREE.CatmullRomCurve3(pts);glSL=glCurve.getLength();
 {const st=glG(...SAT_SLIDE[0]);const ring=new THREE.Mesh(new THREE.RingGeometry(2.2,2.9,30),glowM(0xffd23d,.5));ring.rotation.x=-Math.PI/2;ring.position.copy(st).add(glV(0,.1,0));scene.add(ring);GSW.slideRing=ring;
  const c=document.createElement('canvas');c.width=512;c.height=96;const x=c.getContext('2d');x.fillStyle='#1d2350';x.fillRect(0,0,512,96);x.fillStyle='#ffd23d';x.font='700 52px Fredoka,sans-serif';x.textAlign='center';x.fillText('LA LUGE GÉANTE',256,66);
  const a=new THREE.Group();a.position.copy(st);const tg=glCurve.getTangentAt(.02);a.rotation.y=Math.atan2(tg.x,tg.z);scene.add(a);
  for(const s of[-1,1])mesh(new THREE.BoxGeometry(.5,5.5,.5),iceM,3.6*s,2.75,0,a);
  const lab=new THREE.Mesh(new THREE.PlaneGeometry(7.6,1.4),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c)}));lab.position.set(0,5.6,0);a.add(lab);const lab2=lab.clone();lab2.rotation.y=Math.PI;a.add(lab2);GSW.slideArch=a}
 const GF=[.14,.29,.44,.59,.74,.88],GLAT=[-2.2,2,-2.4,2.2,-2,0];
 GSW.gates=GF.map((f,i)=>{const p=glCurve.getPointAt(f),tg=glCurve.getTangentAt(f);const yaw=Math.atan2(tg.x,tg.z);const rx=-Math.cos(yaw),rz=Math.sin(yaw);const gx=p.x+rx*GLAT[i],gz=p.z+rz*GLAT[i];
  const g=new THREE.Group();g.position.copy(glG(gx,gz));g.rotation.y=yaw;scene.add(g);const gold=i%2===1;const M=gold?lam(0xffd23d,{emissive:0x7a5a00}):iceM;
  for(const s of[-1,1])mesh(new THREE.CylinderGeometry(.22,.28,3.2,8),M,2*s,1.6,0,g);const top=mesh(new THREE.TorusGeometry(2,.2,8,20,Math.PI),M,0,3.1,0,g);
  const fl=new THREE.Mesh(new THREE.SphereGeometry(.5,10,8),glowM(gold?0xffd23d:0x9ff3ff,.6));fl.position.y=4.3;g.add(fl);
  return{g,fl,f,lat:GLAT[i],gold,i,done:false}});
 {const e=glG(SAT_SLIDE[6][0]+1,SAT_SLIDE[6][1]+8);const pile=mesh(new THREE.SphereGeometry(4,16,10,0,Math.PI*2,0,Math.PI/2),lam(0xffffff),e.x,e.y-.4,e.z,scene);pile.scale.y=.7;GSW.pileEnd={m:pile,p:e}}
 GSW.drifts=GSW.DR.map(([x,z],i)=>{const g=new THREE.Group();g.position.copy(glG(x,z));scene.add(g);
  const m=mesh(new THREE.SphereGeometry(2.2,14,10,0,Math.PI*2,0,Math.PI/2),lam(0xffffff),0,-.2,0,g);m.scale.set(1.2,.85,1);
  const K=makeSeal({col:[0xc9d6ff,0xffd0e6,0xcff7e0][i],hat:[0x52d36b,0x4fa8ff,0xffd23d][i]});K.g.scale.setScalar(.45);K.g.visible=false;g.add(K.g);
  const ring=new THREE.Mesh(new THREE.RingGeometry(2.8,3.3,28),glowM(0x9ff3ff,.45));ring.rotation.x=-Math.PI/2;ring.position.y=.08;g.add(ring);ring.visible=false;
  const col=addCol(x,z,2);return{g,m,K,ring,col,x,z,i,st:'snow',t:0,asking:false}});
 {const[ax,az]=GSW.A;const n=64;const pos=[];for(let k=0;k<=n;k++){const a=k/n*Math.PI*2;const x=ax+Math.sin(a)*GSW.RX,z=az+Math.cos(a)*GSW.RZ;pos.push(glV(x,H(x,z)+.08,z))}
  const tr=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pos,true),128,2.6,4,true),new THREE.MeshBasicMaterial({color:0xbfe9ff,transparent:true,opacity:.35,depthWrite:false}));tr.scale.y=.05;tr.position.y=0;
  GSW.track=new THREE.Group();scene.add(GSW.track);
  for(let k=0;k<n;k+=2){const a=k/n*Math.PI*2;for(const s of[.82,1.18]){const x=ax+Math.sin(a)*GSW.RX*s,z=az+Math.cos(a)*GSW.RZ*s;const d=new THREE.Mesh(new THREE.SphereGeometry(.22,6,4),glowM(0x9ff3ff,.6));d.position.copy(glG(x,z)).add(glV(0,.15,0));GSW.track.add(d)}}
  for(let k=0;k<6;k++){const a=k/6*Math.PI*2+.5;if(Math.abs(angDiff(a,Math.PI/2))<.6)continue;const x=ax+Math.sin(a)*GSW.RX*1.55,z=az+Math.cos(a)*GSW.RZ*1.55;
   const b=mesh(new THREE.DodecahedronGeometry(1.7,0),iceM,x,H(x,z)+1.1,z,scene);b.scale.set(1,1.3,1);addCol(x,z,1.5);GSW.crashB.push({x,z,b})}
  const[px,pz]=GSW.PILE;const pile=mesh(new THREE.SphereGeometry(4.2,16,10,0,Math.PI*2,0,Math.PI/2),lam(0xffffff),px,H(px,pz)-.3,pz,scene);pile.scale.y=.75;GSW.pile=pile;
  const c=document.createElement('canvas');c.width=256;c.height=64;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,256,64);x.fillStyle='#4fa8ff';x.font='700 30px Fredoka,sans-serif';x.textAlign='center';x.fillText('NEIGE MOLLE',128,44);
  const sign=new THREE.Group();sign.position.copy(glG(px-5,pz+4));scene.add(sign);mesh(new THREE.CylinderGeometry(.08,.08,2.4,6),lam(0x8a6a4a),0,1.2,0,sign);
  const pl=new THREE.Mesh(new THREE.PlaneGeometry(2,.5),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c),side:THREE.DoubleSide}));pl.position.y=2.3;sign.add(pl);sign.rotation.y=-Math.PI/2}
 sp.body.children.forEach(c=>c.visible=false);sp.under.visible=false;const LG=makeLuge();LG.position.y=-.05;sp.body.add(LG);GSW.luge=LG;sp.g.visible=false;
 {const m=mesh(new THREE.SphereGeometry(2.2,14,10,0,Math.PI*2,0,Math.PI/2),lam(0xffffff),36,H(36,-2)-.2,-2,scene);m.scale.y=.7}
 {const b=mesh(new THREE.DodecahedronGeometry(1.6,0),iceM,30,H(30,-28)+1,-28,scene);b.scale.set(1,1.4,1);addCol(30,-28,1.4);GSW.filmB=[30,-28]}
}

function glBlocksSet(){
 const up=GS.s.crys[0]||GS.s.friend?7:2+GST.bq*2;
 GSW.blocks.forEach(B=>{const on=B.i<Math.min(7,up)&&(glTrial()>=1||GS.s.crys[0]||GS.s.friend);B.g.visible=on;B.P.top=on?B.top:-1e9;B.rise=-1;B.g.position.set(B.x,on?B.top:B.GY-3,B.z);if(B.fl)B.fl.visible=on&&B.i===GST.bq*2+1&&glTrial()===1})}
function glRaise(i){const B=GSW.blocks[i];if(!B)return;B.g.visible=true;B.rise=0;B.g.position.set(B.x,B.GY-3,B.z);MSFX.crack();burst(glG(B.x,B.z).add(glV(0,1,0)),0x9ff3ff,30,6)}
function gl1Q(B){
 if(GSS.asking||glTrial()!==1)return;GSS.asking=true;const n=GST.bq;MSFX.freeze();
 say(n===0?'Ce bloc doré est gelé ! Réponds à la question pour faire monter les blocs suivants.':n===1?'Un bloc gelé… et un Ronchonbot coincé dans un glaçon ! Réponds pour le décoincer.':'Le dernier bloc gelé ! Encore une question, et le cristal est à toi !');
 setTimeout(()=>glAsk({kind:['m','sp','m'][n],title:`🧊 Les blocs flottants · bloc gelé ${n+1}/3`},()=>{GSS.asking=false;GST.bq=n+1;save();if(B.fl)B.fl.visible=false;
  if(n===1&&GSS.robo&&GSS.robo.st==='frozen'){GSS.robo.st='slide';GSS.robo.t=0;MSFX.crack();burst(GSS.robo.g.getWorldPosition(glV(0,0,0)).add(glV(0,1,0)),0xcfefff,40,6);
   setTimeout(()=>{MSFX.whee();say('Le glaçon se casse… et le Ronchonbot glisse sur les fesses : « Wiiiiii ! » Ha ha ! Il est parti tout au bout des anneaux !')},400)}
  else say(GST.bq>=3?'Bravo ! Le dernier bloc monte : le cristal t’attend tout en haut, en équilibre. Saute !':'Bravo ! Les blocs suivants montent. Saute de bloc en bloc !');
  glRaise(n*2+2);if(n<2)setTimeout(()=>glRaise(n*2+3),500);
  if(GSW.blocks[GST.bq*2+1]&&GSW.blocks[GST.bq*2+1].fl)GSW.blocks[GST.bq*2+1].fl.visible=GST.bq<3;setObjective()}),1700);
}
function gl1Upd(dt,t){
 const on=glTrial()===1;
 for(const B of GSW.blocks){if(B.rise>=0){B.rise+=dt/1.3;const k=Math.min(1,B.rise),e=1-Math.pow(1-k,3);B.g.position.y=lerp(B.GY-3,B.top,e);if(k>=1){B.rise=-1;B.P.top=B.top}}
  else if(B.g.visible)B.g.position.y=B.top+Math.sin(t*1.2+B.i)*.04;
  B.ring.material.opacity=(B.q&&on&&B.i===GST.bq*2+1?.5+Math.sin(t*5)*.3:.35);if(B.fl)B.fl.rotation.y+=dt*2}
 const C=GSW.bcrys;if(C){C.g.visible=!GS.s.crys[0];C.c.rotation.y+=dt*2;C.g.rotation.z=Math.sin(t*2.2)*.18;C.gl.material.opacity=.2+Math.sin(t*4)*.08}
 const R=GSS.robo;if(R){if(R.st==='frozen'){R.R.eyeM.color.setHex(Math.sin(t*2)>.7?0x333344:0xfff2b0);R.R.pu.position.x=Math.sin(t*1.3)*.1}
  else if(R.st==='slide'){R.t+=dt;R.cube.visible=false;R.g.position.x+=dt*7;R.g.position.z+=dt*3;R.g.position.y=Math.max(-1.3,R.g.position.y-dt*3);R.g.rotation.y+=dt*9;R.R.b.rotation.x=-.6;if(R.t>3.2){R.st='gone';R.g.visible=false;burst(R.g.getWorldPosition(glV(0,0,0)),0xffe14d,24,5)}}}
 if(!on||GSS.asking||!glFree())return;
 const n=GST.bq;
 if(n<3){const B=GSW.blocks[n*2+1];if(B.rise<0&&B.g.visible&&me.ground&&Math.abs(me.p.y-B.top)<.25&&Math.hypot(me.p.x-B.x,me.p.z-B.z)<B.P.r+.4)gl1Q(B)}
 else{const B=GSW.blocks[6];if(B.rise<0&&Math.abs(me.p.y-B.top)<1.2&&Math.hypot(me.p.x-B.x,me.p.z-B.z)<B.P.r+.6){
  say('Le cristal ! Il était en équilibre sur son pic de glace. Bravo !');monGiveCrystal(GS,0,glV(B.x,B.top+1.7,B.z),'Épreuve 2 : les tours de glace en équilibre, à l’est des blocs. Frappe-les quand elles sont bien droites !')}}
 if(me.ground&&me.p.y<H(me.p.x,me.p.z)+.3&&glNear(GSW.B[3],16)&&GST.bq>0&&performance.now()>GSS.saidT){GSS.saidT=performance.now()+15000;say('Wiii, ça glisse ! Pas grave : remonte par le premier bloc, tout près du sol.')}
}

const glTowerOk=T=>Math.abs(T.ang)<T.amp*(AGE()<=6?.45:.36);
function gl2Hit(T){
 if(!T||GSS.asking||GST.tw[T.i]||glTrial()!==2||T.st!=='sway')return;
 if(!glTowerOk(T)&&!(performance.now()-(T.okAt||0)<500)){T.boost=1.5;
 MSFX.swish();if(performance.now()>GSS.saidT){GSS.saidT=performance.now()+5000;floatText('Ouh là là !',T.base.position.clone().add(glV(0,T.H+2,0)),'#ffe14d');
   say('Ouh là là, elle penche ! Attends que la tour soit bien droite : la lumière devient verte. Là, frappe !')}return}
 T.st='frozen';T.ang=0;GSS.asking=true;MSFX.freeze();NOYAU.SFX.hit();burst(T.base.position.clone().add(glV(0,T.H*.6,0)),0x9ff3ff,46,7);floatText('Gel !',T.base.position.clone().add(glV(0,T.H+2,0)),'#9ff3ff');
 const n=GST.tw.filter(Boolean).length;
 say(n===0?'Gel ! La tour ne bouge plus. Pour faire descendre l’éclat de cristal, réponds à la question !':n===1?'Gelée ! Encore une question :':'La dernière tour est gelée ! Dernière question :');
 setTimeout(()=>glAsk({kind:['m','sp','m'][n],title:`⚖️ Les tours en équilibre · tour ${n+1}/3`},()=>{GSS.asking=false;GST.tw[T.i]=true;save();T.st='give';T.t=0;MSFX.whee();
  const k=GST.tw.filter(Boolean).length;
  if(k>=3){say('Les trois éclats glissent jusqu’à toi… et se collent ensemble : un cristal !');setTimeout(()=>monGiveCrystal(GS,1,me.p.clone().add(glV(0,2,0)),'Épreuve 3 : la luge géante ! Monte en haut de la colline de glace, juste à côté, et glisse sur le ventre comme Glissouille.'),1300)}
  else say(`L’éclat de cristal glisse le long de la tour jusqu’à toi ! Encore ${3-k} tour${3-k>1?'s':''} : attends qu’elle soit bien droite.`);setObjective()}),1400);
}
function gl2Upd(dt,t){
 const on=glTrial()===2;
 for(const T of GSW.towers){const done=GST.tw[T.i]||GS.s.crys[1]||GS.s.friend;T.boost=Math.max(0,T.boost-dt);
  if(T.st==='sway'&&!done){const w=AGE()<=6?.95:1.1;T.ang=T.amp*(1+T.boost*.4)*Math.sin(t*w+T.ph);T.piv.rotation.z=T.ang;T.piv.rotation.x=T.ang*.3}
  else{T.piv.rotation.z=lerp(T.piv.rotation.z,0,Math.min(1,dt*6));T.piv.rotation.x=0}
  const ok=on&&!done&&T.st==='sway'&&glTowerOk(T);if(ok)T.okAt=performance.now();
  T.top.material.color.setHex(done?0x9ff3ff:ok?0x52f06b:0xff6f61);T.top.material.opacity=done?.15:.3+(ok?.2:0);T.ring.visible=ok;T.sh.visible=!done||T.st==='give';T.sh.rotation.y+=dt*2;
  if(T.st==='give'){T.t+=dt;const k=Math.min(1,T.t/1.2);const from=glV(0,T.H+.7,0);const loc=T.piv.worldToLocal(me.p.clone().add(glV(0,1.4,0)));T.sh.position.lerpVectors(from,loc,k);if(k>=1){T.st='done';T.sh.visible=false;NOYAU.SFX.crystal&&NOYAU.SFX.crystal();burst(me.p.clone().add(glV(0,1.6,0)),0x9fe0ff,30,5)}}
  if(done&&T.st==='sway')T.st='done'}
}

function gl3Start(){
 if(GSS.slide||glTrial()!==3)return;NOYAU.cut=true;me.v.set(0,0,0);GSW.gates.forEach(G=>G.done=false);
 GSS.slide={s:0,lx:0,v:0,cd:2.6,gi:0,q:0,ok:0,end:0};MSFX.arf();
 say('Allonge-toi sur le ventre, comme Glissouille ! Pousse à gauche ou à droite pour passer dans les portes. 3… 2… 1…');setTimeout(()=>{if(GSS.slide)bigText('Wiiiii !')},2200);
}
function glPose(lying){const h=hero;h.g.rotation.order=lying?'YXZ':'XYZ';if(!lying){h.g.rotation.set(0,me.yaw,0);return}
 h.legL.rotation.x=h.legR.rotation.x=0;h.armL.rotation.x=h.armR.rotation.x=-2.9;h.armL.rotation.z=.2;h.armR.rotation.z=-.2;h.hips.rotation.x=0;h.torso.rotation.y=0}
function gl3Upd(dt,t){
 const S=GSS.slide;if(!S)return;
 if(S.end>0){
  S.end+=dt;const P=GSW.pileEnd.p;const h=hero;me.p.set(P.x,P.y,P.z);me.v.set(0,0,0);NOYAU.camPitch=lerp(NOYAU.camPitch,.28,dt*3);h.g.rotation.order='YXZ';h.g.rotation.set(Math.PI*.92,me.yaw,0);h.g.position.set(P.x,P.y+3.3,P.z);h.legL.rotation.x=Math.sin(t*18)*.6;h.legR.rotation.x=-Math.sin(t*18)*.6;
  if(S.end>2.6){GSS.slide=null;NOYAU.cut=false;glPose(false);me.p.copy(glG(P.x-1,P.z-5.5));me.v.set(0,0,0);burst(P.clone().add(glV(0,2,0)),0xffffff,40,6);MSFX.brr();
   say('Ha ha ! Tu étais planté dans la neige comme une carotte ! Et regarde ce qui brille dans la neige…');
   setTimeout(()=>monGiveCrystal(GS,2,P.clone().add(glV(0,2.5,0)),''),900)}
  return}
 if(NOYAU.state!=='play'){return}
 const iv=inputVec();
 if(S.cd>0){S.cd-=dt;S.lx=0}
 else{const f0=Math.min(.999,S.s/glSL),f1=Math.min(1,(S.s+1.5)/glSL);const y0=glCurve.getPointAt(f0).y,y1=glCurve.getPointAt(f1).y;const slope=(y0-y1)/1.5;
  const vmax=AGE()<=6?13:16;const want=clamp(8+slope*26,8,vmax);S.v=lerp(S.v,want,Math.min(1,dt*1.6));S.s+=S.v*dt;S.lx=clamp(S.lx+iv.x*7.5*dt,-4.5,4.5);
  if(Math.random()<dt*14)burst(me.p.clone().add(glV(0,.2,0)),0xffffff,3,2)}
 const f=Math.min(1,S.s/glSL);const p=glCurve.getPointAt(f),tg=glCurve.getTangentAt(Math.min(.999,f));const yaw=Math.atan2(tg.x,tg.z);const rx=-Math.cos(yaw),rz=Math.sin(yaw);
 const x=p.x+rx*S.lx,z=p.z+rz*S.lx;me.p.set(x,H(x,z),z);me.yaw=yaw;me.v.set(0,0,0);me.ground=true;
 const h=hero;glPose(true);h.g.rotation.set(Math.PI*.47,yaw,-S.lx*.04);h.g.position.set(x,H(x,z)+.32,z);h.armL.rotation.x=h.armR.rotation.x=-2.9+Math.sin(t*10)*.1;
 NOYAU.camYaw+=angDiff(NOYAU.camYaw,yaw+Math.PI+.45)*Math.min(1,dt*4);NOYAU.camPitch=lerp(NOYAU.camPitch,.62,dt*2);NOYAU.camIdle=0;
 if(S.cd<=0&&Math.random()<dt*1.5)MSFX.swish();
 const G=GSW.gates[S.gi];
 if(G&&S.s/glSL>=G.f){S.gi++;const okG=Math.abs(S.lx-G.lat)<2.2;G.done=true;
  if(okG){S.ok++;NOYAU.SAVE.stars++;updHUD();NOYAU.SFX.ring();burst(G.g.position.clone().add(glV(0,3,0)),G.gold?0xffd23d:0x9ff3ff,30,5);floatText(pick(['Bravo !','En plein dedans !','Wiii !']),me.p.clone().add(glV(0,2.4,0)),'#ffe14d')}
  else floatText('Raté… pas grave !',me.p.clone().add(glV(0,2.4,0)),'#fff');
  if(G.gold){const n=S.q;S.q++;GSS.asking=true;
   glAsk({kind:['sp','m','sp'][n],title:`🛷 La luge géante · porte dorée ${n+1}/3`,intro:'La luge s’arrête une seconde : réponds, puis ça repart !'},()=>{GSS.asking=false;say(n<2?'Et ça repart ! Wiiii !':'Dernière descente… attention, il y a de la neige molle tout en bas !')})}}
 if(S.s>=glSL){S.end=.01;MSFX.splouf();NOYAU.camShake=.5;burst(GSW.pileEnd.p.clone().add(glV(0,2,0)),0xffffff,70,8);floatText('SPLOUF !',GSW.pileEnd.p.clone().add(glV(0,4,0)),'#9ff3ff');GST.sl++;GST.best=Math.max(GST.best,S.ok);save();
  say(`SPLOUF ! Tout droit dans la neige molle ! ${S.ok>=5?'Et tu es passé dans presque toutes les portes !':S.ok>=3?`${S.ok} portes réussies, bravo !`:''}`)}
}

function glissIntro(){
 const v=glV,E=GSM;const BP=glG(20,-17).add(v(0,2.3,0));const CB=GSW.filmB;const CBp=glG(CB[0],CB[1]);
 const S0=glG(72,-46);const HIT=CBp.clone().add(v(2.2,0,-1.2));const SP=glG(36,-2);const OUT=glG(-20,60);
 const L=GSC;L.visible=true;let grab=false;E.g.visible=true;E.g.scale.setScalar(1.4);E.g.position.copy(S0);E.g.rotation.y=Math.atan2(HIT.x-S0.x,HIT.z-S0.z);
 const lugeAt=()=>grab?E.g.position.clone().add(v(0,.55,0)):BP.clone().add(v(1.4,-1.75,.4));
 const shout=(p,txt,c='#9ff3ff')=>floatText(txt,p.clone().add(v(0,3,0)),c);const SAT=window.__saturn;
 playFilm([
  {d:4.6,on(){say('Bip : « Regarde, chevalier ! Saturne et ses anneaux ! Et j’ai apporté une luge toute neuve pour glisser sur la glace ! »');MSFX.bipr&&MSFX.bipr()},
   upd(k,dt){const t=performance.now()/1000;bip.position.copy(BP).add(v(0,Math.abs(Math.sin(t*5))*.15,0));L.position.copy(lugeAt());L.rotation.set(0,t*.6,0);E.g.position.copy(S0)},
   cam:k=>{const dir=(SAT?SAT.getWorldPosition(v(0,0,0)).sub(BP):v(-360,330,-760)).normalize();const flat=v(dir.x,0,dir.z).normalize();const side=v(-flat.z,0,flat.x);
    return[BP.clone().addScaledVector(flat,-9+k*1.5).addScaledVector(side,2.2).add(v(0,.2,0)),BP.clone().addScaledVector(dir,9).add(v(0,-1.5,0))]},snap:true},
  {d:5,on(){MSFX.whee();say('« Wiiiiiz ! » Qui arrive en glissant sur le ventre ? C’est Glissouille, le phoque des anneaux ! Il veut tourner… il rate son virage !');setTimeout(()=>bigText('Glissouille !'),900)},
   upd(k,dt){const t=performance.now()/1000;const q=Math.min(1,k/.6);
    if(q<1){E.g.position.lerpVectors(S0,HIT,q*q*.4+q*.6);E.anim(dt,t,{slide:1,talk:1});if(Math.random()<dt*25)burst(E.g.position.clone(),0xffffff,4,2)}
    else{if(!E.hit){E.hit=1;MSFX.bonk();E.sq=1.4;NOYAU.camShake=.6;film.shake=.6;burst(HIT.clone().add(v(0,1.5,0)),0x9ff3ff,40,7);shout(HIT,'BONG !','#ffe14d')}E.anim(dt,t,{dizzy:1})}
    bip.position.copy(BP);L.position.copy(lugeAt())},
   cam:k=>[CBp.clone().add(v(9,3,10)),E.g.position.clone().add(v(0,1,0))],snap:true},
  {d:4.6,on(){MSFX.brr();say('Glissouille : « Brrr ! Ce bloc n’était pas là hier… Oh ! Une luge ! Avec ça, je ne raterai plus jamais mes virages ! »');setTimeout(()=>{MSFX.arf();shout(E.g.position,'Une luuuge !')},1800)},
   upd(k,dt){const t=performance.now()/1000;const to=BP.clone().add(v(2.5,-2.3,1.5));if(k>.35){const d=to.clone().sub(E.g.position);d.y=0;if(d.length()>.3)E.g.position.addScaledVector(d.normalize(),dt*5);E.g.rotation.y=Math.atan2(d.x,d.z)}
    E.g.position.y=H(E.g.position.x,E.g.position.z);E.anim(dt,t,k<.35?{dizzy:1}:{waddle:9,talk:1,happy:k>.8});bip.position.copy(BP).add(v(0,Math.abs(Math.sin(t*9))*.2,0));L.position.copy(lugeAt())},
   cam:k=>{const m=E.g.position.clone().lerp(BP,.5);return[m.clone().add(v(-6,3,7)),m.add(v(0,.5,0))]},snap:true},
  {d:4.4,on(){grab=true;MSFX.whee();say('Il saute sur la luge… « Wiiiii ! » et il rate encore son virage ! SPLOUF, la tête dans la neige ! Puis il repart vers sa grotte de glace, au nord.');setTimeout(()=>{MSFX.splouf();burst(SP.clone().add(v(0,1,0)),0xffffff,60,7);shout(SP,'SPLOUF !')},1500)},
   upd(k,dt){const t=performance.now()/1000;
    if(k<.34){const q=k/.34;E.g.position.lerpVectors(BP.clone().add(v(2.5,-2.3,1.5)),SP,q);E.g.rotation.y=Math.atan2(SP.x-E.g.position.x,SP.z-E.g.position.z)||E.g.rotation.y;E.anim(dt,t,{slide:1})}
    else if(k<.7){E.g.position.copy(SP);E.anim(dt,t,{stuck:1})}
    else{const d=OUT.clone().sub(E.g.position);d.y=0;E.g.position.addScaledVector(d.normalize(),dt*16);E.g.position.y=H(E.g.position.x,E.g.position.z);E.g.rotation.y=Math.atan2(d.x,d.z);E.anim(dt,t,{slide:1})}
    L.position.copy(lugeAt());L.rotation.set(0,E.g.rotation.y,0);bip.position.copy(BP)},
   cam:k=>[SP.clone().add(v(-8,4,-6)),E.g.position.clone().add(v(0,.8,0))],snap:true},
  {d:2.8,on(){say('Bip : « Ma luge ! » Épreuve 1 : les blocs de glace flottants, à l’ouest. Saute de bloc en bloc !')},
   upd(k,dt){const t=performance.now()/1000;bip.position.copy(BP).add(v(0,Math.abs(Math.sin(t*12))*.3,0));L.visible=false;E.g.visible=false},
   cam:k=>[BP.clone().add(v(-3,1.2,4)),BP.clone().add(v(0,.4,0))],snap:true}
 ],()=>{L.visible=false;E.hit=0;GS.s.film=true;save();GS.start();setObjective()});
}
GS.ready=()=>IS_SAT&&WS.intro&&glChain()&&!tour.on&&!boss.on&&!cine.on;
GS.intro=()=>glissIntro();

function glHome(){const L=GSW.lair;const p=new THREE.Vector3(L.front[0],0,L.front[1]).add(new THREE.Vector3(L.fwd.z*-4,0,L.fwd.x*4));p.y=H(p.x,p.z);return p}
function glPlace(){
 if(!IS_SAT)return;const E=GSM;E.g.scale.setScalar(1.4);E.stars.visible=false;
 if(!GS.s.film){E.g.visible=false;return}
 E.g.visible=true;const p=glHome();if(GS.s.friend)E.g.scale.setScalar(1.1);E.g.position.copy(p);E.g.rotation.y=GSW.lair.face;
}
function glLugePark(){
 if(!IS_SAT)return;const fr=GS.s.friend;const show=fr||monSession(GS)===2&&GST.gate[2];sp.g.visible=show;car.col.off=!show;
 if(me.car)return;const at=fr?[P.speeder[0],P.speeder[1]]:[GSW.DR[2][0]+3.5,GSW.DR[2][1]+1];car.p.set(at[0],H(at[0],at[1])+.6,at[1]);car.yaw=fr?-.6:Math.PI/2;car.spd=0;car.air=false;
 car.col.x=car.p.x;car.col.z=car.p.z;sp.g.position.copy(car.p);sp.g.rotation.set(0,car.yaw,0);sp.body.rotation.set(0,0,0)}
GS.start=()=>{
 if(!IS_SAT)return;const L=GSW.lair;
 GSS.asking=false;if(GSS.slide){GSS.slide=null;NOYAU.cut=false;glPose(false)}
 glBlocksSet();if(GSS.robo){const R=GSS.robo;R.st=GST.bq>=2||GS.s.crys[0]||GS.s.friend?'gone':'frozen';R.g.visible=R.st==='frozen';R.cube.visible=true;R.g.position.set(1.2,0,-.6);R.g.rotation.set(0,0,0)}
 GSW.towers.forEach(T=>{T.st=GST.tw[T.i]||GS.s.crys[1]||GS.s.friend?'done':'sway';T.boost=0;T.sh.position.set(0,T.H+.7,0)});
 GSW.drifts.forEach(D=>{D.asking=false;const g=GST.gate[D.i]||GS.s.friend;D.st=g?'gone':'snow';D.g.visible=!g;D.col.off=g;D.K.g.visible=false;D.m.visible=true});
 glClearFight();
 if(GS.s.friend)L.openDoor(true);else L.close();L.setSlots(monCrys(GS));
 glPlace();glLugePark();
};
GS.busy=()=>!!(GSS.asking||GSS.slide||GSW.drifts.some(D=>D.asking));

GS.trials=()=>[
 {d:GS.s.crys[0],e:'🧊',t:'Les blocs flottants : saute de bloc en bloc jusqu’au cristal (les blocs dorés posent une question)',p:`${GST.bq}/3`},
 {d:GS.s.crys[1],e:'⚖️',t:'Les tours en équilibre : frappe chaque tour quand elle est bien droite (lumière verte)',p:`${GST.tw.filter(Boolean).length}/3`},
 {d:GS.s.crys[2],e:'🛷',t:'La luge géante : glisse sur le ventre à travers les portes de neige',p:''}];
GS.target=()=>{
 const tr=glTrial();
 if(tr===1){if(GST.bq>=3){const B=GSW.blocks[6];return[B.x,B.z,'Épreuve 1 : saute jusqu’au cristal, tout en haut des blocs']}
  const B=GSW.blocks[GST.bq*2+1];const onB=me.p.y>H(me.p.x,me.p.z)+.5;return[B.x,B.z,onB?`Épreuve 1 : saute sur le bloc doré (${GST.bq}/3)`:`Épreuve 1 : saute sur les blocs de glace flottants (${GST.bq}/3)`]}
 if(tr===2){const T=GSW.towers.find(x=>!GST.tw[x.i]);return T?[T.x,T.z,`Épreuve 2 : frappe la tour quand la lumière est verte (${GST.tw.filter(Boolean).length}/3)`]:null}
 if(tr===3){if(GSS.slide)return[GSW.pileEnd.p.x,GSW.pileEnd.p.z,'Glisse ! Pousse à gauche ou à droite pour passer dans les portes'];const[x,z]=SAT_SLIDE[0];return[x,z,'Épreuve 3 : monte en haut de la colline de glace, dans le cercle doré']}
 return null;
};
const glGateNext=()=>GSW.drifts.find(D=>!GST.gate[D.i])||null;
GS.target2=()=>{const D=glGateNext();if(D)return[D.x,D.z,`Session 2 : frappe la congère où dort un Glissounet (${GST.gate.filter(Boolean).length}/3)`];
 if(!me.car)return[car.p.x,car.p.z,'Monte sur la luge de Bip !'];
 return[GSW.A[0],GSW.A[1],'Fonce sur la piste de glace : Glissouille veut sa revanche !']};
GS.map=(c,tx,tz)=>{
 if(!GS.s.film)return;c.font='20px sans-serif';const tr=glTrial();
 if(tr===1){const B=GSW.blocks[Math.min(6,GST.bq*2+1)];c.fillText('🧊',tx(B.x),tz(B.z))}
 if(tr===2)for(const T of GSW.towers)if(!GST.tw[T.i])c.fillText('⚖️',tx(T.x),tz(T.z));
 if(tr===3)c.fillText('🛷',tx(SAT_SLIDE[0][0]),tz(SAT_SLIDE[0][1]));
 if(monSession(GS)===2){for(const D of GSW.drifts)if(!GST.gate[D.i])c.fillText('💤',tx(D.x),tz(D.z));if(sp.g.visible&&!me.car)c.fillText('🛷',tx(car.p.x),tz(car.p.z))}
 if(GS.s.friend&&sp.g.visible&&!me.car)c.fillText('🛷',tx(car.p.x),tz(car.p.z));
 c.fillText(GS.s.friend?'😊':'🦭',tx(GSW.LR[0]),tz(GSW.LR[1]));
};

function glGateHit(D){
 if(!D||D.asking||GST.gate[D.i]||D!==glGateNext()||monSession(GS)!==2)return;D.asking=true;D.st='pop';D.t=0;NOYAU.SFX.hit();MSFX.splouf();
 burst(D.g.position.clone().add(glV(0,1.5,0)),0xffffff,50,7);D.m.visible=false;D.K.g.visible=true;D.K.g.position.set(0,0,0);D.K.sq=1;MSFX.arf();
 floatText('Coucou !',D.g.position.clone().add(glV(0,2.6,0)),'#9ff3ff');const k=GST.gate.filter(Boolean).length;
 say(k===0?'Un Glissounet, le bébé de Glissouille ! Il dormait dans la neige. Il te laisse passer si tu réponds à sa question.':k===1?'Encore un Glissounet tout ébouriffé ! Sa question :':'Le dernier Glissounet… il dormait sur quelque chose ! Sa question d’abord :');
 setTimeout(()=>glAsk({kind:['sp','m','sp'][k],title:`💤 La congère du Glissounet ${k+1}/3`},()=>{D.asking=false;GST.gate[D.i]=true;save();D.st='bye';D.t=0;MSFX.whee();D.col.off=true;
  floatText('Wiiii !',D.g.position.clone().add(glV(0,2.6,0)),'#9ff3ff');
  if(glGateNext())say(`Il s’en va en glissant sur le ventre. Encore ${3-GST.gate.filter(Boolean).length} congère${3-GST.gate.filter(Boolean).length>1?'s':''} !`);
  else{glLugePark();burst(car.p.clone().add(glV(0,1,0)),0xffd23d,50,6);NOYAU.SFX.unlock();say('La luge de Bip était cachée sous la neige ! Monte dessus et fonce sur la piste de glace : Glissouille t’attend pour une course-poursuite !')}
  setObjective()}),1800);
}
function glGatesUpd(dt,t){
 const on=IS_SAT&&monSession(GS)===2&&!fight.on;
 for(const D of GSW.drifts){const done=GST.gate[D.i];D.ring.visible=on&&!done&&D===glGateNext();if(D.ring.visible)D.ring.material.opacity=.3+Math.sin(t*4)*.15;
  if(D.st==='snow'){D.m.scale.set(1.2+Math.sin(t*2+D.i)*.03,.85+Math.sin(t*2+D.i)*.04,1);if(on&&!done&&Math.random()<dt*.3&&glNear([D.x,D.z],25))floatText('Z z z…',D.g.position.clone().add(glV(0,2.6,0)),'#fff')}
  else if(D.st==='pop'){D.t+=dt;D.K.g.rotation.y=Math.atan2(me.p.x-D.x,me.p.z-D.z);D.K.anim(dt,t,{waddle:8,talk:D.t<1.5,happy:1})}
  else if(D.st==='bye'){D.t+=dt;D.K.g.position.z+=dt*6;D.K.g.position.x+=dt*2;D.K.anim(dt,t,{slide:1});if(D.t>2.6){D.st='gone';D.g.visible=false}}}
}

GS.strike=R=>{
 if(!IS_SAT||me.monHit||fight.on)return false;const tr=glTrial();
 if(tr===2){let best=null,bd=1e9;for(const T of GSW.towers){if(GST.tw[T.i])continue;const d=Math.hypot(T.x-me.p.x,T.z-me.p.z);if(d<R+2.4&&d<bd){bd=d;best=T}}if(best){me.monHit=true;gl2Hit(best);return true}}
 if(monSession(GS)===2){const D=glGateNext();if(D&&!D.asking&&Math.hypot(D.x-me.p.x,D.z-me.p.z)<R+2.6){me.monHit=true;glGateHit(D);return true}}
 return false;
};
GS.force=p=>{if(!IS_SAT||fight.on||GSS.asking)return;if(glTrial()===2){for(const T of GSW.towers)if(!GST.tw[T.i]&&Math.hypot(T.x-p.x,T.z-p.z)<7){gl2Hit(T);return}}};

if(IS_SAT){
 ITEMS.push({pos:()=>GSM.g.position,r:6,icon:'🦭',label:'Glissouille',cond:()=>!me.car&&GS.s.film&&!GS.s.friend&&!fight.on&&monSession(GS)===1.5,act:()=>{
  say(`Chut… Glissouille fait la sieste sur le ventre, devant sa grotte. Il ronfle : « Rrrr… pfiou… ». Son repaire s’ouvrira dans ${monWaitMin(GS)} minute${monWaitMin(GS)>1?'s':''}, ou à ta prochaine visite.`);MSFX.snore()}});
 ITEMS.push({pos:()=>GSM.g.position,r:6,icon:'🦭',label:'Glissouille',cond:()=>!me.car&&GS.s.friend&&!fight.on&&!tour.on&&GSM.g.visible,act:()=>{
  GSM.sq=1;GSM.talk(2);MSFX.arf();
  say(pick(['Glissouille : « Tu savais ? Les anneaux de Saturne sont faits de milliards de morceaux de glace et de roche ! »','Glissouille : « Certains glaçons des anneaux sont gros comme une maison… et d’autres petits comme un grain de poussière ! »','Glissouille : « Les anneaux sont immenses, mais tout fins : souvent une dizaine de mètres d’épaisseur ! »','Glissouille : « Regarde, je tourne ! Je tourne ! … BONG. Bon, presque. »','Glissouille : « Merci de m’avoir appris à freiner avec la neige molle ! »']))}});
 ITEMS.push({pos:()=>car.p,r:4,icon:'🛷',label:'Luge',cond:()=>!me.car&&sp.g.visible&&!fight.on,act:()=>mount(true)});
}

function glClearFight(){for(const b of GSF.balls)scene.remove(b.m);GSF.balls=[];GSF.mode='loop';GSF.t=0;GSF.pile=false;GSF.shot=0}
const glLoopP=a=>glG(GSW.A[0]+Math.sin(a)*GSW.RX,GSW.A[1]+Math.cos(a)*GSW.RZ);
const glSpd=()=>(AGE()<=6?9:AGE()<=8?10.5:12)+fight.ph*1.2;
function glCatch(){
 const M=GSF;M.from.copy(M.p);M.t=0;MSFX.whee();
 if(fight.ph===2){M.to.copy(glG(GSW.PILE[0]-1,GSW.PILE[1]));M.mode='toPile';say('Il panique… et fonce tout droit vers la neige molle !')}
 else{let best=null,bd=1e9;const fw=glLoopP(M.a+.3).sub(M.p).normalize();for(const B of GSW.crashB){const d=glV(B.x-M.p.x,0,B.z-M.p.z);const L=d.length();const sc=L-d.normalize().dot(fw)*12;if(sc<bd){bd=sc;best=B}}
  M.to.copy(glG(best.x,best.z)).add(glV(M.p.x-best.x,0,M.p.z-best.z).normalize().multiplyScalar(2.4));M.mode='crash';say(pick(['Il veut tourner… il rate son virage !','Oh oh… il ne sait pas freiner !']))}
}
GS.fight={
 pos:()=>GSF.p,rad:()=>1.6,
 hint:()=>fight.mode==='stun'?'Vite, fonce sur Glissouille avec ta luge : il a le tournis !':fight.mode==='q'?'Réponds pour recharger ton épée':fight.mode==='intro'?'Glissouille sort de sa grotte en glissant…':GS.fight.phases[fight.ph].hint,
 start(){GSW.lair.openDoor();GSM.g.visible=true;GSM.g.scale.setScalar(1.4);GSF.p.copy(glHome());glClearFight();GSF.mode='intro';GSF.t=0;
  let a0=0,bd=1e9;for(let k=0;k<24;k++){const a=k/24*Math.PI*2;const d=glLoopP(a).distanceTo(GSF.p);if(d<bd){bd=d;a0=a}}GSF.a=a0;GSF.from.copy(GSF.p);
  say('Glissouille : « Ma luuuge ! Rends-moi ma luge ! » Il sort de sa grotte en glissant sur le ventre. Rattrape-le avec ta luge !',true);MSFX.arf()},
 stun(on){},
 ouch(){GSM.sq=1.3;GSM.shake=1;MSFX.arf();burst(GSF.p.clone().add(glV(0,1.5,0)),0x9ff3ff,40,7);floatText(pick(['Ouille !','Pouic !','Ma moustache !']),GSF.p.clone().add(glV(0,3.6,0)),'#9ff3ff')},
 upd(dt,t){
  if(fight.mode==='win')return;const E=GSM,M=GSF;
  for(const b of M.balls){b.life-=dt;b.m.position.addScaledVector(b.v,dt);b.m.position.y=H(b.m.position.x,b.m.position.z)+.5;b.m.rotation.x+=dt*8;
   if(!b.dead&&me.car&&b.m.position.distanceTo(car.p)<2){b.dead=true;car.spd*=.3;car.yaw+=(Math.random()<.5?-1:1)*1.1;MSFX.splouf();burst(car.p.clone().add(glV(0,1,0)),0xffffff,30,5);floatText('Pouf ! De la neige !',car.p.clone().add(glV(0,2.6,0)),'#fff')}
   if(b.life<=0)b.dead=true;if(b.dead)scene.remove(b.m)}
  M.balls=M.balls.filter(b=>!b.dead);
  if(fight.mode==='intro'){M.t+=dt;const to=glLoopP(M.a);M.p.lerpVectors(M.from,to,Math.min(1,M.t/4));M.p.y=H(M.p.x,M.p.z);E.g.position.copy(M.p);E.g.rotation.y=Math.atan2(to.x-M.from.x,to.z-M.from.z);E.anim(dt,t,{slide:1,talk:M.t<1.5});
   if(Math.random()<dt*20)burst(M.p.clone(),0xffffff,3,2);if(M.t>4.2){M.mode='loop';fightPhase()}return}
  if(fight.mode==='stun'||fight.mode==='q'){E.g.position.copy(M.p);E.anim(dt,t,M.pile?{stuck:1}:{dizzy:1});
   if(Math.random()<dt*.6)floatText(M.pile?pick(['Mmmf !','Glub ?','Au secours, j’ai froid au nez !']):pick(['Brrr…','Ça tourne…','BONG…']),M.p.clone().add(glV(0,3.4,0)),'#9ff3ff');
   if(fight.mode==='stun'&&me.car&&Math.abs(car.spd)>2.5&&car.p.distanceTo(M.p)<4.4){car.spd=-5;fightHit()}return}
  if(M.mode==='back'){M.t+=dt;const to=glLoopP(M.a);M.p.lerpVectors(M.from,to,Math.min(1,M.t/1.4));M.p.y=H(M.p.x,M.p.z);E.g.position.copy(M.p);E.anim(dt,t,{waddle:9});if(M.t>1.4){M.mode='loop';M.pile=false}return}
 },
 phases:[0,1,2].map(ph=>({
  intro:['Phase 1 : la course-poursuite ! Rattrape Glissouille avec ta luge : quand tu es tout près, il rate son virage !','Phase 2 : il lance des boules de neige derrière lui ! Évite-les et rattrape-le encore.','Phase 3 : la neige molle ! Rattrape-le : il va paniquer et foncer tête la première dans le gros tas de neige.'][ph],
  hint:['Rattrape Glissouille avec ta luge','Évite les boules de neige et rattrape-le','Rattrape-le : direction la neige molle !'][ph],nope:'Avec ta luge !',
  begin(){GSF.from.copy(GSF.p);GSF.mode='back';GSF.t=0;GSF.pile=false;GSF.shot=2.5},again(){GSF.from.copy(GSF.p);GSF.mode='back';GSF.t=0;GSF.pile=false;GSF.shot=2.5},
  upd(dt,t){const M=GSF,E=GSM;
   if(M.mode==='loop'){M.a+=glSpd()*dt/20;M.p.copy(glLoopP(M.a));const nx=glLoopP(M.a+.05);E.g.position.copy(M.p);E.g.rotation.y=Math.atan2(nx.x-M.p.x,nx.z-M.p.z);E.anim(dt,t,{slide:1,talk:Math.sin(t*1.3)>.7});
    if(Math.random()<dt*16)burst(M.p.clone(),0xffffff,3,2);if(Math.random()<dt*.25)MSFX.whee();
    if(ph===1&&NOYAU.state==='play'){M.shot-=dt;if(M.shot<=0&&me.car&&car.p.distanceTo(M.p)<30){M.shot=AGE()<=6?2.6:1.9;const m=new THREE.Mesh(new THREE.SphereGeometry(.6,10,8),lam(0xffffff));m.position.copy(M.p).add(glV(0,.6,0));scene.add(m);
     const v=car.p.clone().sub(m.position);v.y=0;v.setLength(AGE()<=6?7:9);M.balls.push({m,v,life:4.5});MSFX.arf();floatText('Boule de neige !',M.p.clone().add(glV(0,3,0)),'#fff')}}
    if(NOYAU.state==='play'&&me.car&&car.p.distanceTo(M.p)<(AGE()<=6?6:5))glCatch();
    if(me.car&&car.p.distanceTo(M.p)<2.6){car.spd*=.5;const d=car.p.clone().sub(M.p);d.y=0;car.p.addScaledVector(d.normalize(),.5)}return}
   if(M.mode==='crash'||M.mode==='toPile'){M.t+=dt;const k=Math.min(1,M.t/.9);M.p.lerpVectors(M.from,M.to,k);M.p.y=H(M.p.x,M.p.z);E.g.position.copy(M.p);E.g.rotation.y=Math.atan2(M.to.x-M.from.x,M.to.z-M.from.z);E.anim(dt,t,{slide:1});
    if(k>=1){if(M.mode==='toPile'){M.pile=true;MSFX.splouf();NOYAU.camShake=.5;burst(M.p.clone().add(glV(0,1.5,0)),0xffffff,70,8);floatText('SPLOUF !',M.p.clone().add(glV(0,4,0)),'#9ff3ff');
       fightStun('SPLOUF ! Glissouille est planté la tête dans la neige molle, les nageoires qui gigotent ! Vite, fonce sur lui avec ta luge !')}
     else{MSFX.bonk();E.sq=1.4;NOYAU.camShake=.5;burst(M.p.clone().add(glV(0,1.5,0)),0x9ff3ff,46,7);floatText('BONG !',M.p.clone().add(glV(0,4,0)),'#ffe14d');
       fightStun('BONG ! Il a raté son virage et s’est cogné dans un bloc de glace ! Il a le tournis : vite, fonce sur lui avec ta luge !')}}}
  }})),
 win(done){
  glClearFight();GSM.sq=1.6;MSFX.arf();NOYAU.camShake=.5;const hp=GSF.p.clone().add(glV(0,2.5,0));burst(hp,0x9ff3ff,90,9);
  setTimeout(()=>{bigText('Gagné !');burst(hp,0xffd23d,60,7)},700);
  GS.s.friend=true;GS.s.date=today();NOYAU.SAVE.stars+=25;save();updHUD();
  say('Glissouille (tout content) : « Arf arf ! Tu m’as eu ! Pardon pour la luge… Je voulais juste ne plus rater mes virages. »',true);
  setTimeout(()=>fadeTo(()=>{if(me.car)mount(false);const A=glG(GSW.A[0]-8,GSW.A[1]-6);me.p.copy(A);me.v.set(0,0,0);me.yaw=Math.atan2(8,6);hero.g.position.copy(me.p);hero.g.rotation.set(0,me.yaw,0);
   GSF.p.copy(glG(GSW.A[0]-3,GSW.A[1]-2));GSM.g.position.copy(GSF.p);GSM.g.rotation.y=Math.atan2(me.p.x-GSF.p.x,me.p.z-GSF.p.z)},()=>glRewardFilm(done)),6000);
 }
};
GS.fightAsk=onOk=>glAsk({kind:['m','sp','m'][fight.ph],title:'⚡ Recharge ton épée : réponds juste !'},onOk);
function glRewardFilm(done){
 const v=glV,E=GSM;const CP=GSF.p.clone();E.g.visible=true;E.g.scale.setScalar(1.4);
 const bpos=()=>me.p.clone().add(v(0,2.4,1));
 playFilm([
  {d:5,on(){say('Glissouille rend la luge à Bip : « Pardon, Bip ! » Bip lui fait un câlin… et lui montre comment freiner : on pose les mains dans la neige !');MSFX.arf();setTimeout(()=>MSFX.ding&&MSFX.ding(),1500)},
   upd(k,dt){const t=performance.now()/1000;E.anim(dt,t,{happy:1,talk:k<.6,waddle:k>.5?6:0});bip.position.copy(bpos()).add(v(0,Math.abs(Math.sin(t*8))*.2,0))},
   cam:k=>{const m=CP.clone().lerp(me.p,.5);return[m.clone().add(v(-7,3.5,7)),m.add(v(0,1.4,0))]},snap:true},
  {d:5.4,on(){NOYAU.SFX.power();giveCostume('scintillante');say(`Glissouille secoue ses nageoires : une pluie de poussière de glace des anneaux… et ${NOYAU.SAVE.name?esc(NOYAU.SAVE.name)+' porte':'tu portes'} la combinaison scintillante !`);setTimeout(()=>{bigText('Combinaison scintillante !');NOYAU.SFX.win();burst(me.p.clone().add(v(0,2,0)),0xdff2ff,80,7);burst(me.p.clone().add(v(0,2,0)),0xffd23d,40,6)},1300)},
   upd(k,dt){const t=performance.now()/1000;E.anim(dt,t,{happy:1,talk:k>.4});bip.position.copy(bpos());if(Math.random()<dt*20)burst(me.p.clone().add(v((Math.random()-.5)*2,2.5+Math.random(),(Math.random()-.5)*2)),0xffffff,3,1.5);
    hero.g.rotation.y+=dt*2.2},
   cam:k=>[me.p.clone().add(v(-3.5,2.2,3.5)),me.p.clone().add(v(0,1.3,0))],snap:true},
  {d:4,on(){MSFX.whee();say('Et Bip te donne sa luge : « Garde-la ! Glisse partout sur les anneaux, et appuie sur Turbo pour foncer ! » Glissouille est ton ami !')},
   upd(k,dt){const t=performance.now()/1000;E.anim(dt,t,{slide:1});E.g.position.copy(CP.clone().add(v(Math.sin(t*1.5)*4,0,Math.cos(t*1.5)*4)));E.g.position.y=H(E.g.position.x,E.g.position.z);E.g.rotation.y=t*1.5+Math.PI/2;bip.position.copy(bpos())},
   cam:k=>[CP.clone().add(v(-8,4+k*2,6)),CP.clone().add(v(0,1,0))],snap:true}
 ],()=>{hero.g.rotation.set(0,me.yaw,0);glPlace();glLugePark();
  showFriendCard(GS,()=>showTeaser(GS.next,()=>{done();
   say('Glissouille est ton ami : il t’attend devant sa grotte de glace. Ta luge est près de la Comète : glisse partout sur les anneaux ! Et regarde ta combinaison scintillante dans ta garde-robe.')}))});
}

let glIdle=0,glSnoreT=0;
GS.upd=(dt,t)=>{
 if(!IS_SAT)return;const E=GSM;
 if(me.car&&!film.on){hero.g.position.y=car.p.y-.05;hero.hips.position.y=.62}
 if(film.on)return;
 gl1Upd(dt,t);gl2Upd(dt,t);gl3Upd(dt,t);glGatesUpd(dt,t);
 GSW.slideRing.visible=glTrial()===3&&!GSS.slide;GSW.slideRing.material.opacity=.35+Math.sin(t*4)*.15;
 GSW.gates.forEach(G=>{G.fl.scale.setScalar(1+Math.sin(t*4+G.i)*.15);G.g.visible=glTrial()===3||GS.s.friend||GST.sl>0});
 GSW.track.visible=monSession(GS)>=2;
 if(glTrial()===3&&!GSS.slide&&glFree()&&!GSS.asking&&glNear(SAT_SLIDE[0],3.2)&&!GS.s.crys[2])gl3Start();
 const fon=fight.on&&fight.m===GS;
 if(fon)return;
 const L=GSW.lair;if(!GS.s.friend)L.setSlots(monCrys(GS));L.glow.material.opacity=.18+Math.sin(t*3)*.08;
 if(GS.s.film&&!GS.s.friend){const se=monSession(GS);E.g.visible=true;E.g.scale.setScalar(1.4);
  if(se===1.5){E.anim(dt,t,{sleep:1});glSnoreT+=dt;if(glSnoreT>4&&glNear(GSW.LR,40)){glSnoreT=0;MSFX.snore();floatText('Rrrr… pfiou…',E.g.position.clone().add(glV(0,3.4,0)),'#fff')}}
  else{E.anim(dt,t,{waddle:3,talk:Math.sin(t*.7)>.8});if(Math.random()<dt*.1&&glNear(GSW.LR,40)){MSFX.arf();floatText(pick(['Ma luge !','Arf arf !','Je tourne… BONG !']),E.g.position.clone().add(glV(0,3.4,0)),'#9ff3ff')}}}
 else if(GS.s.friend){E.anim(dt,t,{happy:glNear(GSW.LR,20),waddle:glNear(GSW.LR,25)?4:0,talk:glIdle<1.2});glIdle+=dt;if(glIdle>14&&NOYAU.state==='play'&&glNear(GSW.LR,40)){glIdle=0;GSM.talk(1.2);MSFX.arf();floatText(pick(['Arf arf !','Wiii !','Je sais freiner !']),E.g.position.clone().add(glV(0,3.4,0)),'#9ff3ff')}}
 if(GS.s.film&&!GS.s.friend&&NOYAU.state==='play'&&!NOYAU.cut&&monSession(GS)===2&&!glGateNext()&&me.car&&Math.hypot(car.p.x-GSW.A[0],car.p.z-GSW.A[1])<38)fightStart(GS);
 if(monSession(GS)===2&&GST.gate[2]&&!sp.g.visible)glLugePark();
};

GS.daily={n:'Glissouille',e:'🦭',ball:0xffffff,
 hello:'Glissouille : « Boss du jour ! Arf arf ! Attrape-moi si tu peux ! » Frappe-le quand il a le tournis !',
 stun:['Glissouille a raté son virage : BONG ! Vite, frappe !','Il a le tournis ! Maintenant !','« Ça tourne… » Vas-y !'],win:'Glissouille glisse sur le ventre en faisant des ronds : « Bravo, chevalier ! »',
 hitT:'Frappe Glissouille, il a le tournis !',waitT:'Glissouille : attends qu’il ait le tournis',goT:'Va jouer avec Glissouille, le boss du jour',stepT:'Bats Glissouille, le boss du jour : frappe-le quand il a le tournis',
 G:null,make(){if(!this.G){const E=makeSeal();E.g.scale.setScalar(1);this.G=E}return this.G},
 upd(dt,t,phase){const E=this.G;if(!E)return;E.anim(dt,t,{dizzy:phase==='dizzy',slide:phase==='spin'||phase==='flee',talk:phase!=='dizzy'&&Math.sin(t*2)>.5});
  if(phase==='spin')E.g.rotation.y+=dt*7;else E.g.rotation.y=Math.atan2(me.p.x-tm.p.x,me.p.z-tm.p.z)}};
jeuTest({GST,GSW,GSF,get GSM(){return GSM},get glTrial(){return glTrial()},gl1Q,gl2Hit,gl3Start,glGateHit,glGateNext,glCatch,glLugePark,glFree});

const axG=(x,z,h=0)=>axV(x,H(x,z)+h,z);
const axSide=n=>axV(n.z,0,-n.x).normalize();
function axHoop(N,C,n,r){const s=axSide(n),o=[];for(let i=0;i<N;i++){const a=Math.PI/2+i/(N-1)*Math.PI*2*.92;o.push(C.clone().addScaledVector(s,Math.cos(a)*r).add(axV(0,Math.sin(a)*r,0)))}return o}
function axKnot(N,C,n,sc){const s=axSide(n),o=[];for(let i=0;i<N;i++){const q=i/(N-1)*Math.PI*2*.97;const x=Math.sin(q)+2*Math.sin(2*q),y=Math.cos(q)-2*Math.cos(2*q),z=-Math.sin(3*q);
 o.push(C.clone().addScaledVector(s,x*sc).addScaledVector(n,z*sc).add(axV(0,y*sc,0)))}return o}
function axHelix(N,C,n,r,turns,L){const s=axSide(n),o=[];for(let i=0;i<N;i++){const u=i/(N-1),a=Math.PI/2+u*Math.PI*2*turns;o.push(C.clone().addScaledVector(n,(.5-u)*L).addScaledVector(s,Math.cos(a)*r).add(axV(0,Math.sin(a)*r,0)))}return o}
function axCoil(N,G,sc){
 const o=[];const top=v=>{const a=v*Math.PI*2*2.4,r=(2.3-1.1*v)*sc;return G.clone().add(axV(Math.cos(a)*r,(.5+v*1.9)*sc,Math.sin(a)*r))};
 const T=top(1),Hd=G.clone().add(axV(0,4.3*sc,.5*sc));
 for(let i=0;i<N;i++){if(i<4){o.push(Hd.clone().lerp(T,i/4));continue}o.push(top((N-1-i)/(N-5)))}return o}
function makeSnake(o={}){
 const N=o.n||40,sp=o.sp||1,R0=o.r||1,g=new THREE.Group();
 const cA=lam(o.col||0x8a5cf0,{flatShading:true}),cB=lam(o.band||0xffc84a,{flatShading:true}),dark=lam(0x17151f),white=lam(0xffffff),pink=lam(0xff8fb8),belly=lam(o.belly||0xd9c8ff);
 const segs=[],rad=[];rad[0]=R0*1.45;
 for(let i=1;i<N;i++){const u=i/(N-1);const r=R0*(1.02-.72*u)+.1*R0;rad[i]=r;const m=new THREE.Mesh(new THREE.SphereGeometry(r,10,8),i%4===2?cB:cA);g.add(m);segs[i]=m}
 const head=new THREE.Group();g.add(head);
 const sk=mesh(new THREE.SphereGeometry(R0*1.45,16,12),cA,0,0,0,head);sk.scale.set(1,.88,1.12);
 mesh(new THREE.SphereGeometry(R0*.95,12,10),belly,0,-R0*.45,R0*.55,head).scale.set(1.1,.5,1);
 for(const s of[-1,1])mesh(new THREE.SphereGeometry(R0*.32,8,6),pink,R0*.95*s,-R0*.2,R0*.9,head).scale.set(1,.6,.5);
 const mouth=mesh(new THREE.SphereGeometry(R0*.7,12,8),dark,0,-R0*.42,R0*1.28,head);mouth.scale.set(1.15,.12,.45);
 const tongue=new THREE.Group();tongue.position.set(0,-R0*.42,R0*1.45);head.add(tongue);
 for(const s of[-1,1]){const t=mesh(new THREE.BoxGeometry(R0*.1,R0*.05,R0*.7),lam(0xff4f7a),s*R0*.08,0,R0*.32,tongue);t.rotation.y=s*.25}tongue.visible=false;
 const eyes=[-1,1].map(s=>{const e=new THREE.Group();e.position.set(R0*.55*s,R0*.55,R0*.95);head.add(e);mesh(new THREE.SphereGeometry(R0*.42,12,10),white,0,0,0,e);
  const p=mesh(new THREE.SphereGeometry(R0*.22,10,8),dark,0,0,R0*.3,e);mesh(new THREE.SphereGeometry(R0*.07,6,6),glowM(0xffffff),R0*.07,R0*.08,R0*.48,e);
  const lid=mesh(new THREE.SphereGeometry(R0*.45,10,8,0,Math.PI*2,0,Math.PI/2),cA,0,0,0,e);lid.rotation.x=-Math.PI/2;lid.visible=false;return{e,p,lid}});
 const crown=new THREE.Mesh(new THREE.TorusGeometry(R0*1.9,R0*.12,6,28),glowM(0xffd23d,.9));crown.rotation.x=Math.PI/2-.35;crown.position.y=R0*.5;head.add(crown);
 const tip=new THREE.Mesh(new THREE.SphereGeometry(R0*.7,12,8),glowM(0xffe14d,.75));g.add(tip);tip.visible=false;
 const stars=new THREE.Group();head.add(stars);stars.position.y=R0*2.2;stars.visible=false;
 for(let i=0;i<4;i++){const st=new THREE.Mesh(starGeo,starMat);st.scale.setScalar(.35*R0);const a=i*Math.PI/2;st.position.set(Math.sin(a)*R0*1.2,0,Math.cos(a)*R0*1.2);stars.add(st)}
 const P=[];for(let i=0;i<N;i++)P.push(axV(0,0,-i*sp));
 const E={g,N,sp,R0,P,rad,segs,head,eyes,mouth,tongue,crown,tip,stars,mode:'trail',trail:P.map(p=>p.clone()),hp:P[0].clone(),tgt:null,k:4,bulge:-1,mo:0,talkT:0,sq:0};
 E.toTrail=()=>{E.trail=E.P.map(p=>p.clone());E.hp=E.P[0].clone();E.mode='trail'};
 E.shape=(arr,k)=>{E.mode='shape';E.tgt=arr;E.k=k||4};
 E.setNow=arr=>{arr.forEach((p,i)=>E.P[i].copy(p));E.toTrail()};
 E.moveHead=p=>{const h=E.trail[0];if(h.distanceToSquared(p)>.05){E.trail.unshift(p.clone());if(E.trail.length>N*5+30)E.trail.length=N*5+30}else h.copy(p)};
 E.swim=(dt,t,to,spd,wig=1)=>{if(E.mode!=='trail')E.toTrail();const h=E.hp;const d=to.clone().sub(h);const L=d.length();if(L>.05)h.addScaledVector(d,Math.min(1,spd*dt/L));
  const dir=d.lengthSq()>1e-4?d.clone().normalize():axV(0,0,1);const s=axSide(axV(dir.x,0,dir.z).lengthSq()>1e-4?axV(dir.x,0,dir.z).normalize():axV(0,0,1));
  E.moveHead(h.clone().addScaledVector(s,Math.sin(t*4.5)*.9*wig*Math.min(1,L/3)).add(axV(0,Math.sin(t*3.1)*.4*wig,0)));return L};
 E.step=dt=>{
  if(E.mode==='shape'&&E.tgt){const k=Math.min(1,dt*E.k);for(let i=0;i<N;i++)E.P[i].lerp(E.tgt[i],k);return}
  const T=E.trail;E.P[0].copy(T[0]);let j=0,acc=0;
  for(let i=1;i<N;i++){const want=i*sp;
   while(j<T.length-1){const L=T[j].distanceTo(T[j+1]);if(acc+L>=want){E.P[i].lerpVectors(T[j],T[j+1],(want-acc)/Math.max(1e-4,L));break}acc+=L;j++}
   if(j>=T.length-1){const a=T[Math.max(0,T.length-2)],b=T[T.length-1];const dd=b.clone().sub(a);if(dd.lengthSq()<1e-6)dd.set(0,0,-1);E.P[i].copy(E.P[i-1]).addScaledVector(dd.normalize(),sp)}}
 };
 E.anim=(dt,t,o={})=>{
  E.sq=Math.max(0,E.sq-dt*2.5);E.talkT=Math.max(0,E.talkT-dt);
  for(let i=1;i<N;i++){let sc=1;if(E.bulge>=0)sc+=.75*Math.exp(-((i-E.bulge)**2)/2.5);if(o.breath)sc*=1+Math.sin(t*2-i*.3)*.04;segs[i].position.copy(E.P[i]);segs[i].scale.setScalar(sc)}
  head.position.copy(E.P[0]);const d=E.P[0].clone().sub(E.P[1]);if(d.lengthSq()>1e-5){d.normalize();head.quaternion.setFromUnitVectors(axV(0,0,1),d)}
  head.scale.set(1+E.sq*.25,1-E.sq*.2,1+E.sq*.25);
  const open=o.mouth!=null?o.mouth:(o.talk||E.talkT>0)?.35+Math.abs(Math.sin(t*12))*.4:0;E.mo=lerp(E.mo,open,Math.min(1,dt*10));mouth.scale.y=.12+E.mo*1.1;
  tongue.visible=E.mo<.1&&!o.sleep&&Math.sin(t*2.3)>.75;tongue.scale.z=.6+Math.abs(Math.sin(t*20))*.5;
  for(const e of eyes){e.lid.visible=!!o.sleep;e.p.position.x=o.dizzy?Math.sin(t*9+e.e.position.x*7)*R0*.12:0;e.p.position.y=o.dizzy?Math.cos(t*9+e.e.position.x*7)*R0*.12:0}
  crown.rotation.z+=dt*(o.dizzy?9:1.5);stars.visible=!!o.dizzy;stars.rotation.y+=dt*3;
  tip.position.copy(E.P[N-1]);tip.visible=!!o.tip;if(o.tip)tip.scale.setScalar(1+Math.sin(t*8)*.25);
 };
 E.anim(0,0);return E;
}
const AXT=AX.s.tr;
const axTrial=()=>!AX.s.film||AX.s.friend?0:!AX.s.crys[0]?1:!AX.s.crys[1]?2:!AX.s.crys[2]?3:0;
AX.ready=()=>IS_SAT&&WS.intro&&monAfter(GS)&&!tour.on&&!boss.on&&!cine.on;
function axAsk(o,done){askQ(Object.assign({easy:false},o,{done:first=>{NOYAU.SAVE.stars+=first?3:1;updHUD();done&&done(first)}}))}

const AXW={PAD:[-14,12],LR:[-118,70],AC:[-92,70],CC:[20,-48],BIG:[70,25],ZONE:[-60,-15],
 HIDE:[[-38,-2,17],[-52,12,22],[-76,-8,19],[-45,-30,24],[-70,-36,18],[-90,-18,23],[-60,-56,20],[-30,-44,18]],PIECE:[1,4,6],
 KIDS:[[-50,58,20],[-78,24,24],[-74,98,19]],gates:[],hide:[],kids:[],big:null,lgate:null,crys:null};
const AXF={st:'swim',t:0,C:axV(0,0,0),n:axV(0,0,1),r:6,psd:null,base:axV(0,0,0),sp:axV(0,0,0)};
let AXM=null,AXFL=null,AXFLAME=null,AXTURBO=null,AXFG=null;
const axPad=()=>axG(AXW.PAD[0],AXW.PAD[1]);
const axAC=()=>axG(AXW.AC[0],AXW.AC[1],24);
const axBigC=()=>axG(AXW.BIG[0],AXW.BIG[1],28);
const AX_LR=12;
function axGateMesh(gold,r=4.5){const g=new THREE.Group();const M=gold?lam(0xffd23d,{emissive:0x8a6a00}):lam(0xbfe9ff,{emissive:0x2a6a9a});
 mesh(new THREE.TorusGeometry(r,.35,10,32),M,0,0,0,g);const gl=new THREE.Mesh(new THREE.TorusGeometry(r,.9,8,32),glowM(gold?0xffd23d:0x9ff3ff,.25));g.add(gl);
 for(let k=0;k<6;k++){const a=k/6*Math.PI*2;const st=new THREE.Mesh(starGeo,starMat);st.scale.setScalar(.5);st.position.set(Math.cos(a)*r,Math.sin(a)*r,0);g.add(st)}
 g.userData.gl=gl;return g}
if(IS_SAT){
 AXM=makeSnake();scene.add(AXM.g);AXM.g.visible=false;
 AX.lair=AXW.lair=makeLair(AXW.LR[0],AXW.LR[1],Math.PI/2,0xd9c6ff);
 AXFL=new THREE.Group();const sh=shipG.clone();sh.position.set(0,0,-2.05);sh.rotation.set(Math.PI/2,0,0);sh.scale.setScalar(.24);AXFL.add(sh);scene.add(AXFL);AXFL.visible=false;
 AXFLAME=new THREE.Group();AXFLAME.position.z=-2.5;AXFL.add(AXFLAME);
 {const f1=new THREE.Mesh(new THREE.ConeGeometry(.55,1.8,12),glowM(0xffb347,.85));f1.rotation.x=-Math.PI/2;f1.position.z=-.8;AXFLAME.add(f1);
  const f2=new THREE.Mesh(new THREE.ConeGeometry(.3,1.2,10),glowM(0xfff3b0,.95));f2.rotation.x=-Math.PI/2;f2.position.z=-.5;AXFLAME.add(f2)}
 for(let i=0;i<9;i++){const a=-.36+i/9*Math.PI*2;const x=AXW.CC[0]+Math.sin(a)*48,z=AXW.CC[1]+Math.cos(a)*32;const y=H(x,z)+15+Math.sin(i*1.3)*5;
  const tx=Math.cos(a)*48,tz=-Math.sin(a)*32;const gold=i%3===2;const g=axGateMesh(gold);g.position.set(x,y,z);g.rotation.y=Math.atan2(tx,tz);scene.add(g);
  AXW.gates.push({g,x,y,z,gold,i,c:g.position})}
 {const C=axG(AXW.CC[0],AXW.CC[1],18);const g=new THREE.Group();g.position.copy(C);scene.add(g);
  const c=new THREE.Mesh(new THREE.OctahedronGeometry(1,0),new THREE.MeshLambertMaterial({color:0xd9b8ff,emissive:0x7a4ad0,flatShading:true}));c.scale.y=1.4;g.add(c);
  g.add(new THREE.Mesh(new THREE.SphereGeometry(2,12,8),glowM(0xd9b8ff,.25)));g.visible=false;AXW.crys={g,c,p:C}}
 {const C=axBigC();const m=mesh(new THREE.DodecahedronGeometry(6,1),new THREE.MeshLambertMaterial({color:0xe3f6ff,emissive:0x2a5a78,emissiveIntensity:.4,flatShading:true}),C.x,C.y,C.z,scene);m.scale.set(1,.85,1.1);
  const c=new THREE.Mesh(new THREE.OctahedronGeometry(1,0),new THREE.MeshLambertMaterial({color:0xd9b8ff,emissive:0x7a4ad0,flatShading:true}));c.scale.y=1.4;c.position.copy(C).add(axV(0,6.4,0));c.visible=false;scene.add(c);
  const lg=axGateMesh(true,5);scene.add(lg);lg.visible=false;
  const c2=document.createElement('canvas');c2.width=256;c2.height=64;const x=c2.getContext('2d');x.fillStyle='#1d2350';x.fillRect(0,0,256,64);x.fillStyle='#ffd23d';x.font='700 38px Fredoka,sans-serif';x.textAlign='center';x.fillText('LOOPING',128,46);
  const lab=new THREE.Mesh(new THREE.PlaneGeometry(4.4,1.1),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c2),side:THREE.DoubleSide}));lab.position.y=6.2;lg.add(lab);
  AXW.big={m,C,c};AXW.lgate=lg;
  AXW.stars=[0,1,2].map(()=>{const s=new THREE.Mesh(starGeo,starMat);s.scale.setScalar(1.3);scene.add(s);s.visible=false;return s})}
 AXW.hide=AXW.HIDE.map(([x,z,h],i)=>{const g=new THREE.Group();g.position.copy(axG(x,z,h));scene.add(g);
  const m=mesh(new THREE.DodecahedronGeometry(2.6+(i%3)*.5,0),new THREE.MeshLambertMaterial({color:0xdff3ff,emissive:0x2a5a78,emissiveIntensity:.35,flatShading:true}),0,0,0,g);m.rotation.set(i,i*2,0);
  const has=AXW.PIECE.indexOf(i);let pc=null;if(has>=0){pc=axGateMesh(true,1.3);pc.visible=false;g.add(pc)}
  return{g,m,pc,has,i,x,z,y:g.position.y,st:'hid',t:0,said:false}});
 AXW.kids=AXW.KIDS.map(([x,z,h],i)=>{const C=axG(x,z,h);const K=makeSnake({n:22,r:.55,sp:1,col:[0x5fd3a8,0xff8fb8,0x6fb6ff][i],band:0xffe58a});scene.add(K.g);
  const n=axV(Math.sin(i*2.1),0,Math.cos(i*2.1));K.setNow(axHoop(22,C,n,3.4));K.shape(axHoop(22,C,n,3.4),3);K.anim(0,0,{sleep:1});
  const ring=new THREE.Mesh(new THREE.TorusGeometry(3.4,.9,8,28),glowM(0x9ff3ff,.18));ring.position.copy(C);ring.rotation.y=Math.atan2(n.x,n.z);scene.add(ring);
  return{K,C,n,ring,i,st:'sleep',t:0,to:null}});
 AXFG=axGateMesh(true,3.5);scene.add(AXFG);AXFG.visible=false;
 AXTURBO=new THREE.Group();{const b=new THREE.Mesh(new THREE.SphereGeometry(.9,14,10),glowM(0xff9a3d));AXTURBO.add(b);AXTURBO.add(new THREE.Mesh(new THREE.SphereGeometry(1.6,12,8),glowM(0xffd23d,.3)))}scene.add(AXTURBO);AXTURBO.visible=false;
}

function axFlyPose(){if(!AXFL)return;AXFL.up.set(0,1,0);AXFL.position.copy(AXV.p);AXFL.rotation.set(clamp(-AXV.vy*.05,-.6,.6),AXV.yaw,AXV.bank,'YXZ')}
function axHud(on){document.body.classList.toggle('car',on);$('jumpI').textContent=on?'🔥':'⤒';$('jumpL').textContent=on?'Turbo':'Sauter'}
function axTakeoff(free){
 if(AXV.on||!IS_SAT)return;AXV.free=!!free;NOYAU.cut=true;NOYAU.SFX.ignite&&NOYAU.SFX.ignite(true);
 fadeTo(()=>{AXV.on=true;NOYAU.cut=false;shipG.visible=false;hero.g.visible=false;AXFL.visible=true;axHud(true);
  AXV.p.copy(shipG.position).add(axV(0,12,0));const T=axAim()||axG(AXW.CC[0],AXW.CC[1],16);AXV.yaw=Math.atan2(T.x-AXV.p.x,T.z-AXV.p.z);AXV.vy=3;AXV.spd=7;AXV.bank=0;AXV.turbo=0;
  me.p.copy(AXV.p);me.v.set(0,0,0);me.yaw=AXV.yaw;NOYAU.camYaw=AXV.yaw+Math.PI;NOYAU.camPitch=.24;axFlyPose();updCam(0,true);setObjective()},
 ()=>{MSFX.zoom();bigText('Décollage !');
  say(free?'La Comète décolle ! Vole partout autour des anneaux. Le bouton Turbo fait foncer, le bouton Atterrir te ramène au sol.':
   `La Comète décolle ! ${isTouch?'Pousse ton doigt à gauche ou à droite pour tourner, en haut pour monter, en bas pour descendre.':'Les flèches gauche et droite tournent, haut pour monter, bas pour descendre.'} Suis le rayon de lumière !`)});
}
function axLandNow(){
 AXV.on=false;if(AXFL)AXFL.visible=false;shipG.visible=true;hero.g.visible=true;axHud(false);
 const p=axPad();me.p.set(p.x+2.5,0,p.z+2.5);me.p.y=H(me.p.x,me.p.z);me.v.set(0,0,0);me.yaw=Math.atan2(P.ship[0]-me.p.x,P.ship[1]-me.p.z)+Math.PI;NOYAU.camYaw=me.yaw+Math.PI;NOYAU.camPitch=.32;hero.g.position.copy(me.p);hero.g.rotation.set(0,me.yaw,0);
}
function axLand(then){if(!AXV.on)return;NOYAU.cut=true;fadeTo(()=>{NOYAU.cut=false;axLandNow();updCam(0,true);setObjective()},()=>{NOYAU.SFX.land&&NOYAU.SFX.land();then&&then()})}
function axTurbo(){
 if(!AXV.on||NOYAU.state!=='play'||film.on)return;
 if(!AX.s.friend){if(performance.now()>AXS.saidT){AXS.saidT=performance.now()+6000;MSFX.hic();say('Pfft… pas de turbo ! Anneaurex l’a avalé. Il faudra le récupérer dans sa grotte !')}return}
 if(AXV.turboCd>0)return;AXV.turbo=1.6;AXV.turboCd=2.8;NOYAU.SFX.turbo();MSFX.zoom();bigText('Turbo !');
}
$('bJump').addEventListener('pointerdown',()=>{if(AXV.on)axTurbo()});
addEventListener('keydown',e=>{if(AXV.on&&e.code==='Space')axTurbo()});
function axAim(){
 if(fight.on&&fight.m===AX){if(fight.mode==='stun')return AXM.P[AXM.N-1];if(fight.mode==='act'&&AXF.st==='form')return AXF.C;return null}
 const tr=axTrial();
 if(tr===1)return AXT.g<9?AXW.gates[AXT.g].c:AXW.crys.p;
 if(tr===2)return AXW.lgate.visible?AXW.lgate.position:null;
 if(tr===3)return AXS.find>=0?AXW.hide[AXS.find].g.position:null;
 if(monSession(AX)===2){const K=AXW.kids.find(k=>!AXT.kid[k.i]);return K?K.C:axAC()}
 return null;
}
function axFlyUpd(dt,t){
 const V=AXV,iv=inputVec(),kid=AGE()<=6;me.inv=2;
 V.turboCd-=dt;V.turbo=Math.max(0,V.turbo-dt);AXS.bump=Math.max(0,AXS.bump-dt);
 let turn=-iv.x*(kid?1.5:1.8),climb=iv.y*(kid?7:8.5);
 const A=axAim();
 if(A){const want=Math.atan2(A.x-V.p.x,A.z-V.p.z),d=angDiff(V.yaw,want),far=Math.hypot(A.x-V.p.x,A.z-V.p.z);
  if(Math.abs(d)<1.3&&far<38){turn+=clamp(d*2.4,-1.5,1.5)*(kid?1:.7);if(Math.abs(iv.y)<.35)climb+=clamp((A.y-V.p.y)*1.5,-7,7)*(kid?1:.75)}}
 const R=Math.hypot(V.p.x,V.p.z);
 if(R>140){const want=Math.atan2(-V.p.x,-V.p.z);turn+=clamp(angDiff(V.yaw,want)*2,-2,2);if(t>V.warnT){V.warnT=t+9;say('Demi-tour ! Plus loin, c’est le grand vide de l’espace. Reste près des anneaux.')}}
 V.yaw+=turn*dt;V.bank=lerp(V.bank,clamp(-turn*.35,-.6,.6),Math.min(1,dt*4));V.vy=lerp(V.vy,climb,Math.min(1,dt*3));
 const sT=(kid?11:13)*(V.turbo>0?2:1)*(AXS.bump>0?.45:1);V.spd=lerp(V.spd,sT,Math.min(1,dt*(V.turbo>0?3:1.5)));
 V.p.x+=Math.sin(V.yaw)*V.spd*dt;V.p.z+=Math.cos(V.yaw)*V.spd*dt;V.p.y+=V.vy*dt;
 const gy=H(V.p.x,V.p.z);if(V.p.y<gy+6){V.p.y=gy+6;V.vy=Math.max(0,V.vy)}if(V.p.y>gy+60){V.p.y=gy+60;V.vy=Math.min(0,V.vy)}
 axFlyPose();me.p.copy(V.p);me.yaw=V.yaw;me.v.set(0,0,0);me.ground=false;
 NOYAU.camYaw+=angDiff(NOYAU.camYaw,V.yaw+Math.PI)*Math.min(1,dt*3.5);NOYAU.camPitch=lerp(NOYAU.camPitch,clamp(.24-V.vy*.02,.06,.6),Math.min(1,dt*2));NOYAU.camIdle=0;
 AXFLAME.scale.setScalar((V.turbo>0?1.9:1)*(1+Math.sin(t*30)*.12));
 if(Math.random()<dt*(V.turbo>0?40:10)){const b=AXFL.localToWorld(axV(0,0,-3.6));burst(b,V.turbo>0?0xffd23d:0x9ff3ff,V.turbo>0?5:2,2)}
}

function axGatePass(G){
 const gi=G.i;AXT.g=gi+1;save();NOYAU.SFX.ring();burst(G.c.clone(),G.gold?0xffd23d:0x9ff3ff,40,7);NOYAU.SAVE.stars++;updHUD();
 floatText(pick(['Bravo !','En plein dedans !','Wiii !','Super pilote !']),AXV.p.clone().add(axV(0,2.5,0)),'#ffe14d');G.g.visible=false;
 if(G.gold){const n=(gi+1)/3-1;AXS.asking=true;
  axAsk({kind:['m','sp','m'][n],title:`🚪 Les portes des anneaux · porte dorée ${n+1}/3`,intro:'La Comète fait du surplace : réponds, puis ça repart !'},()=>{AXS.asking=false;
   say(AXT.g>=9?'La dernière porte ! Regarde : un cristal est apparu au milieu de la boucle. Fonce dessus !':pick(['Et ça repart ! Suis le rayon jusqu’à la porte suivante.','Bravo ! Porte suivante !']));setObjective()})}
 else if(AXT.g===1)say('Première porte ! Les portes dorées posent une question. Continue !');
 setObjective();
}
function ax1Upd(dt,t){
 const on=axTrial()===1;
 for(const G of AXW.gates){G.g.visible=on&&G.i>=AXT.g||AX.s.friend;G.g.rotation.z+=dt*(G.i===AXT.g?1.5:.3);G.g.userData.gl.material.opacity=on&&G.i===AXT.g?.3+Math.sin(t*6)*.2:.15}
 const C=AXW.crys;C.g.visible=on&&AXT.g>=9;C.c.rotation.y+=dt*2;
 if(!on||!AXV.on||AXS.asking||NOYAU.state!=='play')return;
 if(AXT.g<9){const G=AXW.gates[AXT.g];if(AXV.p.distanceTo(G.c)<5.6)axGatePass(G)}
 else if(AXV.p.distanceTo(C.p)<4.5){say('Le cristal des portes ! Bravo, pilote !');monGiveCrystal(AX,0,C.p.clone(),'Épreuve 2 : le looping ! Vole jusqu’au Gros Glaçon qui flotte, à l’est, et passe dans la porte du looping.')}
}
function axFreeGates(){if(!AX.s.friend||!AXV.on)return;for(const G of AXW.gates){if(AXV.p.distanceTo(G.c)<5.6&&performance.now()>(G.cd||0)){G.cd=performance.now()+4000;NOYAU.SFX.ring();burst(G.c.clone(),0xffd23d,24,5);NOYAU.SAVE.stars++;updHUD()}}}

const axLoopDir=k=>{const a=-.6+k*2.1;return axV(Math.sin(a),0,Math.cos(a))};
function axLGatePos(){const B=AXW.big,d=axLoopDir(AX.s.friend?0:AXT.lp);return{p:B.C.clone().add(axV(0,-AX_LR,0)).addScaledVector(d,-11),d}}
function axLoop(){
 const B=AXW.big,d=axLoopDir(AX.s.friend?0:AXT.lp),C=B.C,R=AX_LR,turns=!AX.s.friend&&AXT.lp===2?2:1;AXS.asking=true;
 const side=axSide(d);const pos=th=>C.clone().addScaledVector(d,R*Math.sin(th)).add(axV(0,-R*Math.cos(th),0));
 AXW.stars.forEach((s,i)=>{s.visible=true;s.position.copy(pos((i+1)*Math.PI/2))});MSFX.loop();
 say(turns>1?'Le double looping ! Accroche-toi… Wiiiiii !':'Looping ! Wiiiiii !');
 playFilm([{d:3.4*turns,on(){bigText(turns>1?'Double looping !':'Looping !')},
  upd(k){const th=k*Math.PI*2*turns;const p=pos(th);AXV.p.copy(p);AXFL.position.copy(p);
   const tg=d.clone().multiplyScalar(Math.cos(th)).add(axV(0,Math.sin(th),0));AXFL.up.copy(C.clone().sub(p).normalize());AXFL.lookAt(p.clone().add(tg));
   for(const s of AXW.stars)if(s.visible&&s.position.distanceTo(p)<2.5){s.visible=false;NOYAU.SFX.star();burst(s.position.clone(),0xffd23d,20,4);NOYAU.SAVE.stars++;updHUD()}
   if(Math.random()<.5)burst(AXFL.localToWorld(axV(0,0,-3.4)),0x9ff3ff,2,2)},
  cam:k=>[C.clone().addScaledVector(side,36).add(axV(0,5,0)),C.clone()],snap:true}],
 ()=>{AXW.stars.forEach(s=>s.visible=false);AXV.p.copy(pos(0)).addScaledVector(d,3);AXV.yaw=Math.atan2(d.x,d.z);AXV.vy=0;AXV.spd=9;AXFL.up.set(0,1,0);axFlyPose();updCam(0,true);
  if(AX.s.friend){AXS.asking=false;say('Bravo, pilote !');return}
  const n=AXT.lp;
  axAsk({kind:['sp','m','sp'][n],title:`🔄 Le looping · looping ${n+1}/3`,intro:'Tu as la tête qui tourne ? Réponds, et on continue !'},()=>{AXS.asking=false;AXT.lp=n+1;save();
   if(AXT.lp>=3){B.c.visible=true;MSFX.crack&&MSFX.crack();NOYAU.SFX.crack();burst(B.C.clone().add(axV(0,6,0)),0x9ff3ff,60,8);
    say('Crac ! Le Gros Glaçon se fend… il cachait un cristal !');setTimeout(()=>{B.c.visible=false;monGiveCrystal(AX,1,B.C.clone().add(axV(0,6.4,0)),'Épreuve 3 : cache-cache au radar ! Anneaurex a eu le hoquet et a recraché trois portes. Elles sont cachées dans les blocs de glace qui flottent, à l’ouest. Écoute le radar de Bip !')},1400)}
   else say(`Bravo ! La porte du looping a bougé : fais le tour du Gros Glaçon pour la trouver. Encore ${3-AXT.lp} looping${3-AXT.lp>1?'s':''} !`);setObjective()})});
}
function ax2Upd(dt,t){
 const on=axTrial()===2;const lg=AXW.lgate;lg.visible=on||AX.s.friend;
 if(lg.visible){const L=axLGatePos();lg.position.copy(L.p);lg.rotation.y=Math.atan2(L.d.x,L.d.z);lg.children[0].rotation.z+=dt;lg.userData.gl.material.opacity=.25+Math.sin(t*5)*.15}
 AXW.big.m.rotation.y+=dt*.05;
 if(!lg.visible||!AXV.on||AXS.asking||NOYAU.state!=='play'||film.on)return;
 if(AXV.p.distanceTo(lg.position)<5.8){const L=axLGatePos();if(Math.cos(angDiff(AXV.yaw,Math.atan2(L.d.x,L.d.z)))>-.2)axLoop();
  else if(performance.now()>AXS.saidT){AXS.saidT=performance.now()+5000;say('Oups, à l’envers ! Fais demi-tour : on entre par le côté où brillent les étoiles, en allant vers le Gros Glaçon.')}}
}

function axHeat(){let best=null,bd=1e9;for(const B of AXW.hide)if(B.has>=0&&!AXT.hd[B.has]){const d=AXV.on?AXV.p.distanceTo(B.g.position):Math.hypot(me.p.x-B.x,me.p.z-B.z);if(d<bd){bd=d;best=B}}return{B:best,d:bd}}
function axFound(B){
 AXS.asking=true;AXS.find=-1;B.st='pop';B.t=0;B.pc.visible=true;MSFX.hic();NOYAU.SFX.crack();burst(B.g.position.clone(),0xffd23d,50,7);floatText('HIC ! Coucou !',B.g.position.clone().add(axV(0,4,0)),'#ffd23d');
 const n=AXT.hd.filter(Boolean).length;
 say(n===0?'Trouvée ! Une porte recrachée par Anneaurex, toute collante… Pour la décoller du glaçon, réponds à la question !':n===1?'Encore une porte ! Elle sent la réglisse… Ta question :':'La dernière porte ! Une dernière question :');
 setTimeout(()=>axAsk({kind:['m','sp','m'][n],title:`📡 Cache-cache au radar · porte ${n+1}/3`},()=>{AXS.asking=false;AXT.hd[B.has]=true;save();B.st='fly';B.t=0;NOYAU.SFX.unlock();
  const k=AXT.hd.filter(Boolean).length;
  if(k>=3){say('Les trois portes sont retrouvées… et regarde : un cristal était collé dans la dernière !');setTimeout(()=>monGiveCrystal(AX,2,B.g.position.clone().add(axV(0,2,0)),''),1300)}
  else say(`La porte s’envole et retourne à sa place ! Encore ${3-k} porte${3-k>1?'s':''} à trouver. Écoute le radar : plus il bipe vite, plus c’est chaud !`);setObjective()}),1500);
}
function axBlockBump(){if(!AXV.on)return;const B=AXW.big;for(const X of[...AXW.hide.map(h=>({p:h.g.position,r:3.6})),{p:B.C,r:6.5}]){const d=AXV.p.clone().sub(X.p);if(d.length()<X.r){AXV.p.copy(X.p).addScaledVector(d.lengthSq()>1e-4?d.normalize():axV(1,0,0),X.r);AXV.spd*=.5;if(AXS.bump<=0){AXS.bump=.8;NOYAU.SFX.boing();floatText('Boing !',AXV.p.clone().add(axV(0,2.5,0)),'#fff')}}}}
function ax3Upd(dt,t){
 const on=axTrial()===3;
 for(const B of AXW.hide){B.m.rotation.y+=dt*.2;const bob=Math.sin(t*1.1+B.i)*.4;
  if(B.st==='hid'){B.g.position.y=B.y+bob;const near=on&&B.has>=0&&!AXT.hd[B.has]&&AXV.on&&AXV.p.distanceTo(B.g.position)<22;B.m.rotation.z=near?Math.sin(t*14)*.12:0}
  else if(B.st==='pop'){B.t+=dt;B.pc.position.y=Math.min(3.4,B.t*3);B.pc.rotation.y+=dt*3}
  else if(B.st==='fly'){B.t+=dt;B.pc.position.y=3.4+B.t*14;B.pc.rotation.y+=dt*6;if(B.t>2){B.st='done';B.pc.visible=false}}}
 if(!on){AXS.heat='';return}
 const{B,d}=axHeat();if(!B)return;
 AXS.heat=d<12?'Brûlant !':d<25?'Chaud':d<45?'Tiède':'Froid';
 if(AXV.on&&NOYAU.state==='play'&&!AXS.asking){AXS.radarT-=dt;if(AXS.radarT<=0){AXS.radarT=clamp(d/40,.14,1.3);MSFX.radar(d<12?1500:d<25?1200:d<45?950:750)}
  for(const X of AXW.hide){if(X.st!=='hid')continue;const dx=AXV.p.distanceTo(X.g.position);
   if(X===B&&dx<10){AXV.spd=Math.min(AXV.spd,3);axFound(X);return}
   if(X.has<0&&dx<7&&!X.said){X.said=true;floatText('Rien ici… froid !',X.g.position.clone().add(axV(0,3.5,0)),'#9ff3ff');NOYAU.SFX.no()}}
  AXS.find=d<14?AXW.hide.indexOf(B):-1;
  if(Math.random()<dt*.5&&d<25)floatText('HIC !',B.g.position.clone().add(axV(0,3.5,0)),'#ffd23d')}
}

function axIntro(){
 const v=axV,E=AXM;const BP=axG(10,9,2.3);const FG=axG(-6,-34,16);const S0=axG(-90,-40,32);const KN=axG(-14,-22,15);const SHIP=shipG.position.clone();const TB=SHIP.clone().add(v(5.5,2.2,4));const OUT=axG(-118,70,10);
 AXFG.visible=true;AXFG.position.copy(FG);AXFG.rotation.set(0,.4,0);AXFG.scale.setScalar(1);AXTURBO.visible=true;AXTURBO.position.copy(TB);
 E.g.visible=true;E.setNow(Array.from({length:E.N},(_,i)=>S0.clone().add(v(-i,0,0))));E.bulge=-1;
 const shout=(p,txt,c='#d9b8ff')=>floatText(txt,p.clone().add(v(0,3,0)),c);let gulp=0,turbo=0;
 for(const G of AXW.gates.slice(0,3))G.g.visible=true;
 playFilm([
  {d:4.6,on(){say('Bip : « Regarde, chevalier ! J’ai accroché des portes dorées dans le ciel des anneaux. Aujourd’hui, tu vas apprendre à piloter la Comète ! »');MSFX.bipr&&MSFX.bipr()},
   upd(k,dt){const t=performance.now()/1000;bip.position.copy(BP).add(v(0,Math.abs(Math.sin(t*5))*.15,0));AXTURBO.scale.setScalar(1+Math.sin(t*6)*.1)},
   cam:k=>[BP.clone().add(v(-4,1.2+k*2,7)),FG.clone().lerp(BP,.35).add(v(0,4,0))],snap:true},
  {d:5,on(){MSFX.hiss();say('« Sssssss… » Qui ondule entre les anneaux ? C’est Anneaurex, le serpent des anneaux ! Il adore les portes… GLOUP ! Il en avale une !');setTimeout(()=>bigText('Anneaurex !'),700)},
   upd(k,dt){const t=performance.now()/1000;const to=FG.clone().add(v(0,0,0));const L=E.swim(dt,t,to,gulp?3:34,1.2);E.step(dt);
    const near=L<9;E.anim(dt,t,{mouth:near&&!gulp?1:0});
    if(L<4&&!gulp){gulp=1;MSFX.gloup();E.sq=1;shout(FG,'GLOUP !','#ffd23d');}
    if(gulp){AXFG.scale.setScalar(Math.max(.01,AXFG.scale.x-dt*3));AXFG.position.lerp(E.P[0],Math.min(1,dt*8));if(AXFG.scale.x<.05)AXFG.visible=false;E.bulge=Math.min(E.N,(E.bulge<0?0:E.bulge)+dt*16)}},
   cam:k=>[FG.clone().add(v(10,3,14)),FG.clone().lerp(E.P[0],.5)],snap:true},
  {d:4.8,on(){say('Miam ! Il veut passer dans une autre porte… il tourne, il tourne… et oh non ! Il s’est fait un nœud avec lui-même !');setTimeout(()=>{MSFX.twang();shout(KN,'Encore un nœud !')},1600);setTimeout(()=>{MSFX.pop();shout(KN,'POP !','#ffe14d')},4000)},
   upd(k,dt){const t=performance.now()/1000;E.bulge=-1;
    if(k<.25){E.swim(dt,t,KN,10)}else if(k<.82){if(E.mode!=='shape')E.shape(axKnot(E.N,KN,v(0,0,1),1.7),3)}else if(E.mode==='shape')E.toTrail();
    if(k>=.82)E.swim(dt,t,KN.clone().add(v(14,4,16)),10);E.step(dt);E.anim(dt,t,{dizzy:k>.35&&k<.82,talk:k>.4&&k<.8})},
   cam:k=>[KN.clone().add(v(-2,4,15)),KN.clone()],snap:true},
  {d:4.4,on(){MSFX.hiss();say('Puis il voit le turbo de la Comète, qui brille comme un gros bonbon orange… GLOUP ! HIC ! Et il file vers sa grotte, à l’ouest !')},
   upd(k,dt){const t=performance.now()/1000;
    if(k<.45){const L=E.swim(dt,t,TB,22);if(L<3&&!turbo){turbo=1;MSFX.gloup();E.sq=1.2;shout(TB,'GLOUP !','#ff9a3d');setTimeout(()=>{MSFX.hic();shout(E.P[0],'HIC !','#ffd23d')},700)}}
    else E.swim(dt,t,OUT,26);
    if(turbo){AXTURBO.position.lerp(E.P[0],Math.min(1,dt*10));AXTURBO.scale.setScalar(Math.max(.01,AXTURBO.scale.x-dt*3));if(AXTURBO.scale.x<.05)AXTURBO.visible=false;E.bulge=Math.min(E.N,(E.bulge<0?0:E.bulge)+dt*14)}
    E.step(dt);E.anim(dt,t,{mouth:!turbo&&k<.4?1:0})},
   cam:k=>[SHIP.clone().add(v(16,9,18)),SHIP.clone().add(v(0,5,0)).lerp(E.P[0],.4)],snap:true},
  {d:2.8,on(){say('Bip : « Le turbo de la Comète ! » Épreuve 1 : les portes des anneaux. Va dans le cercle doré, à côté de la Comète, pour décoller !')},
   upd(k,dt){const t=performance.now()/1000;bip.position.copy(BP).add(v(0,Math.abs(Math.sin(t*12))*.3,0));E.g.visible=false},
   cam:k=>[BP.clone().add(v(-3,1.2,4)),BP.clone().add(v(0,.4,0))],snap:true}
 ],()=>{AXFG.visible=false;AXTURBO.visible=false;E.bulge=-1;AX.s.film=true;save();AX.start();setObjective()});
}
AX.intro=()=>axIntro();

function axHome(){const L=AXW.lair;return axG(L.front[0]+3,L.front[1]+5)}
function axPlace(){
 if(!IS_SAT)return;const E=AXM;E.g.visible=!!AX.s.film;E.bulge=-1;E.stars.visible=false;if(!AX.s.film)return;
 E.setNow(axCoil(E.N,axHome(),AX.s.friend?.85:1));E.shape(axCoil(E.N,axHome(),AX.s.friend?.85:1),3);
}
AX.start=()=>{
 if(!IS_SAT)return;AXS.asking=false;AXS.find=-1;if(AXV.on)axLandNow();
 for(const B of AXW.hide){const done=B.has>=0&&(AXT.hd[B.has]||AX.s.crys[2]||AX.s.friend);B.st=done?'done':'hid';if(B.pc){B.pc.visible=false;B.pc.position.set(0,0,0)}B.said=false}
 AXW.kids.forEach(K=>{const g=AXT.kid[K.i]||AX.s.friend;K.st=g?'gone':'sleep';K.K.g.visible=!g;K.ring.visible=false;if(!g){K.K.setNow(axHoop(22,K.C,K.n,3.4));K.K.shape(axHoop(22,K.C,K.n,3.4),3)}});
 AXW.big.c.visible=false;AXW.stars.forEach(s=>s.visible=false);
 if(AX.s.friend)AX.lair.openDoor(true);else AX.lair.close();AX.lair.setSlots(monCrys(AX));
 axPlace();
};
AX.busy=()=>!!AXS.asking;

AX.trials=()=>[
 {d:AX.s.crys[0],e:'🚪',t:'Les portes des anneaux : pilote la Comète à travers les 9 portes (les dorées posent une question)',p:`${Math.min(9,AXT.g)}/9`},
 {d:AX.s.crys[1],e:'🔄',t:'Le looping : passe dans la porte du looping et fais le tour du Gros Glaçon',p:`${AXT.lp}/3`},
 {d:AX.s.crys[2],e:'📡',t:'Cache-cache au radar : retrouve les 3 portes cachées dans les blocs de glace',p:`${AXT.hd.filter(Boolean).length}/3`}];
const axPadT=txt=>{const p=axPad();return[p.x,p.z,txt]};
AX.target=()=>{
 const tr=axTrial();if(!tr)return null;
 if(!AXV.on)return axPadT(`Épreuve ${tr} : va dans le cercle doré à côté de la Comète pour décoller !`);
 if(tr===1){if(AXT.g<9){const G=AXW.gates[AXT.g];return[G.x,G.z,`Épreuve 1 : passe dans les portes (${AXT.g}/9) — les dorées posent une question`]}const C=AXW.crys.p;return[C.x,C.z,'Épreuve 1 : fonce sur le cristal, au milieu des portes']}
 if(tr===2){const p=AXW.lgate.position;return[p.x,p.z,`Épreuve 2 : passe dans la porte du looping, sous le Gros Glaçon (${AXT.lp}/3)`]}
 return[AXW.ZONE[0],AXW.ZONE[1],`Épreuve 3 · radar : ${AXS.heat||'…'} Cherche les portes cachées dans les blocs de glace (${AXT.hd.filter(Boolean).length}/3)`];
};
AX.target2=()=>{const K=AXW.kids.find(k=>!AXT.kid[k.i]);
 if(!AXV.on)return axPadT('Session 2 : va dans le cercle doré pour décoller avec la Comète !');
 if(K)return[K.C.x,K.C.z,`Session 2 : passe dans l’anneau d’un Anneautin endormi pour le réveiller (${AXT.kid.filter(Boolean).length}/3)`];
 return[AXW.AC[0],AXW.AC[1],'Vole jusqu’à la grotte d’Anneaurex, à l’ouest : il t’attend dans le ciel !']};
AX.map=(c,tx,tz)=>{
 if(!AX.s.film)return;c.font='20px sans-serif';const tr=axTrial();
 if(tr>0&&!AXV.on)c.fillText('🛫',tx(AXW.PAD[0]),tz(AXW.PAD[1]));
 if(tr===1&&AXT.g<9){const G=AXW.gates[AXT.g];c.fillText('🚪',tx(G.x),tz(G.z))}
 if(tr===2)c.fillText('🔄',tx(AXW.BIG[0]),tz(AXW.BIG[1]));
 if(tr===3)c.fillText('📡',tx(AXW.ZONE[0]),tz(AXW.ZONE[1]));
 if(monSession(AX)===2)for(const K of AXW.kids)if(!AXT.kid[K.i])c.fillText('💤',tx(K.C.x),tz(K.C.z));
 c.fillText(AX.s.friend?'😊':'🐍',tx(AXW.LR[0]),tz(AXW.LR[1]));
};
AX.strike=()=>false;

function axKidPass(K){
 if(K.st!=='sleep'||AXS.asking)return;K.st='wake';K.t=0;AXS.asking=true;NOYAU.SFX.ring();MSFX.hiss();burst(K.C.clone(),0x9ff3ff,40,6);
 floatText('Coucou !',K.C.clone().add(axV(0,4.5,0)),'#9ff3ff');const k=AXT.kid.filter(Boolean).length;
 say(k===0?'Tu es passé dans l’anneau d’un Anneautin, le bébé d’Anneaurex ! Il se réveille… Il te laisse passer si tu réponds à sa question.':k===1?'Encore un Anneautin tout endormi ! Sa question :':'Le dernier Anneautin ! Sa question :');
 setTimeout(()=>axAsk({kind:['sp','m','sp'][k],title:`💤 L’Anneautin endormi ${k+1}/3`},()=>{AXS.asking=false;AXT.kid[K.i]=true;save();K.st='bye';K.t=0;K.to=axAC();MSFX.hiss();
  if(AXW.kids.some(x=>!AXT.kid[x.i]))say(`Il file rejoindre son papa en ondulant. Encore ${3-AXT.kid.filter(Boolean).length} Anneautin${3-AXT.kid.filter(Boolean).length>1?'s':''} !`);
  else{NOYAU.SFX.unlock();say('Les trois Anneautins sont réveillés ! Vole jusqu’à la grotte d’Anneaurex, à l’ouest : le grand combat dans le ciel commence !')}setObjective()}),1400);
}
function axKidsUpd(dt,t){
 const on=IS_SAT&&monSession(AX)===2&&!fight.on;
 for(const K of AXW.kids){const nxt=on&&K.st==='sleep';K.K.g.visible=K.st==='wake'||K.st==='bye'||K.st==='sleep'&&monSession(AX)===2;K.ring.visible=nxt;if(nxt)K.ring.material.opacity=.12+Math.sin(t*4+K.i)*.08;
  if(K.st==='sleep'){K.K.step(dt);K.K.anim(dt,t,{sleep:1,breath:1});if(on&&AXV.on&&NOYAU.state==='play'&&!AXS.asking&&AXV.p.distanceTo(K.C)<3.8)axKidPass(K);
   if(on&&Math.random()<dt*.3&&AXV.on&&AXV.p.distanceTo(K.C)<35)floatText('Z z z…',K.C.clone().add(axV(0,4.5,0)),'#fff')}
  else if(K.st==='wake'){K.t+=dt;if(K.t>.6&&K.K.mode==='shape')K.K.toTrail();if(K.K.mode==='trail')K.K.swim(dt,t,K.C.clone().add(axV(0,1.5,0)),2,.6);K.K.step(dt);K.K.anim(dt,t,{happy:1,talk:K.t<1.5})}
  else if(K.st==='bye'){K.t+=dt;K.K.swim(dt,t,K.to,12);K.K.step(dt);K.K.anim(dt,t,{});if(K.t>3){K.st='gone';K.K.g.visible=false;burst(K.K.P[0].clone(),0xffe14d,24,5)}}}
}

if(IS_SAT){
 ITEMS.push({pos:()=>me.p,r:99,icon:'🛬',label:'Atterrir',cond:()=>AXV.on&&!film.on&&!fight.on&&!AXS.asking,act:()=>axLand(()=>say(AX.s.friend?'Atterrissage parfait ! Touche 🚀 Piloter dans le cercle doré pour revoler.':'Atterrissage réussi ! Retourne dans le cercle doré pour redécoller.'))});
 ITEMS.push({pos:()=>axPad(),r:3.6,icon:'🚀',label:'Piloter',cond:()=>!me.car&&!AXV.on&&AX.s.friend&&!fight.on&&!tour.on,act:()=>axTakeoff(true)});
 ITEMS.push({pos:()=>AXM.P[0],r:7,icon:'🐍',label:'Anneaurex',cond:()=>!me.car&&!AXV.on&&AX.s.film&&!AX.s.friend&&!fight.on&&monSession(AX)===1.5,act:()=>{
  say(`Chut… Anneaurex fait la sieste, enroulé devant sa grotte : « Sssss… pfiou… ». Son repaire s’ouvrira dans ${monWaitMin(AX)} minute${monWaitMin(AX)>1?'s':''}, ou à ta prochaine visite.`);MSFX.snore()}});
 ITEMS.push({pos:()=>AXM.P[0],r:7,icon:'🐍',label:'Anneaurex',cond:()=>!me.car&&!AXV.on&&AX.s.friend&&!fight.on&&!tour.on,act:()=>{
  AXM.sq=1;AXM.talkT=2;MSFX.hiss();
  say(pick(['Anneaurex : « Tu savais ? Saturne est si légère qu’elle flotterait dans une baignoire géante ! Sssss… »','Anneaurex : « Saturne est faite surtout de gaz très légers : de l’hydrogène et de l’hélium ! »','Anneaurex : « Plus de 700 Terres tiendraient dans Saturne ! Et moi, je tiens dans un nœud. »','Anneaurex : « Regarde, je fais un anneau ! … Oh non, un nœud. »','Anneaurex : « Merci de m’avoir appris à passer DANS les portes, pas à les manger ! »']))}});
}

function axForm(ph){
 const M=AXF,A=axAC();const toP=AXV.p.clone().sub(A);toP.y=0;const n=toP.lengthSq()>1?toP.normalize():axV(1,0,0);
 M.n.copy(n);M.base.copy(A).addScaledVector(axSide(n),(Math.random()-.5)*10).add(axV(0,(Math.random()-.5)*4,0));M.C.copy(M.base);M.r=ph===2?3.4:AGE()<=6?7:6;M.psd=null;M.st='swim';M.t=0;
}
function axShapeFor(ph,t){const M=AXF,E=AXM;
 if(ph===1)M.C.copy(M.base).addScaledVector(axSide(M.n),Math.sin(t*.7)*7).add(axV(0,Math.sin(t*.9)*3,0));
 return ph===2?axHelix(E.N,M.C,M.n,M.r,2,13):axHoop(E.N,M.C,M.n,M.r)}
function axBodyTouch(){const E=AXM;for(let i=0;i<E.N;i+=2)if(AXV.p.distanceTo(E.P[i])<E.rad[i]+1.2)return E.P[i];return null}
function axBump(p){if(AXS.bump>0)return;AXS.bump=1;const d=AXV.p.clone().sub(p);d.y*=.5;AXV.p.addScaledVector(d.normalize(),1.6);NOYAU.SFX.boing();MSFX.hiss();
 floatText(pick(['Boing ! Sans le toucher !','Hé, ça chatouille !','Ssss ! Dans le trou !']),AXV.p.clone().add(axV(0,2.5,0)),'#ffe14d')}
AX.fight={
 pos:()=>fight.mode==='stun'?AXM.P[AXM.N-1]:fight.mode==='act'&&AXF.st==='form'?AXF.C:AXM.P[0],rad:()=>.1,
 hint:()=>fight.mode==='stun'?'Vite, touche le bout de sa queue qui brille !':fight.mode==='q'?'Réponds pour recharger ton épée':fight.mode==='intro'?'Anneaurex sort de sa grotte en ondulant…':AX.fight.phases[fight.ph].hint,
 start(){AX.lair.openDoor();const E=AXM;E.g.visible=true;const L=AX.lair;E.setNow(Array.from({length:E.N},(_,i)=>axV(L.x,L.y+1.5,L.z).add(axV(-i*.3,0,0))));
  AXF.st='intro';AXF.t=0;say('Anneaurex : « Ssssss ! Mes portes ! Mon turbo ! » Il sort de sa grotte en ondulant. Passe dans ses anneaux… mais sans le toucher !',true);MSFX.hiss()},
 stun(on){},
 ouch(){AXM.sq=1.3;MSFX.hiss();burst(AXM.P[AXM.N-1].clone(),0xffe14d,40,7);floatText(pick(['Hi hi, ça chatouille !','Ssss ! Ma queue !','Ouille !']),AXM.P[0].clone().add(axV(0,3,0)),'#d9b8ff')},
 upd(dt,t){
  if(fight.mode==='win')return;const E=AXM,M=AXF;
  if(fight.mode==='intro'){M.t+=dt;const to=axAC();E.swim(dt,t,to,9);E.step(dt);E.anim(dt,t,{talk:M.t<2});if(M.t>4.2){fightPhase()}return}
  if(fight.mode==='stun'||fight.mode==='q'){E.step(dt);E.anim(dt,t,{dizzy:1,tip:fight.mode==='stun'});
   if(Math.random()<dt*.6)floatText(pick(['Oh non, un nœud !','Je suis tout emmêlé…','Ssss… ça tourne…']),E.P[0].clone().add(axV(0,3,0)),'#d9b8ff');
   if(fight.mode==='stun'&&AXV.on&&NOYAU.state==='play'&&AXV.p.distanceTo(E.P[E.N-1])<4.8){fightHit()}return}
  E.step(dt);E.anim(dt,t,{talk:M.st==='swim',breath:1});
 },
 phases:[0,1,2].map(ph=>({
  intro:['Phase 1 : Anneaurex fait un grand anneau avec son corps. Passe dedans avec la Comète, sans le toucher !','Phase 2 : son anneau bouge ! Suis-le et passe dedans.','Phase 3 : il fait un ressort, trois anneaux à la suite ! Passe dans les trois d’un coup.'][ph],
  hint:['Passe dans l’anneau d’Anneaurex, sans le toucher','Passe dans son anneau qui bouge','Passe dans son ressort, tout droit dans le trou'][ph],nope:'Passe dans son anneau !',
  begin(){axForm(ph)},again(){AXM.toTrail();axForm(ph)},
  upd(dt,t){const M=AXF,E=AXM;M.t+=dt;
   if(M.st==='swim'){if(E.swim(dt,t,M.C,14)<2||M.t>4){M.st='form';M.t=0;E.shape(axShapeFor(ph,t),3);MSFX.twang();floatText(ph===2?'Boing-boing !':'Tadaa !',M.C.clone().add(axV(0,M.r+2,0)),'#ffd23d')}return}
   E.tgt=axShapeFor(ph,t);E.k=ph===1?6:3;
   if(!AXV.on||NOYAU.state!=='play')return;
   const rel=AXV.p.clone().sub(M.C),sd=rel.dot(M.n),rad=rel.clone().addScaledVector(M.n,-sd).length();
   if(M.psd!==null&&Math.sign(sd)!==Math.sign(M.psd)&&rad<M.r-.6&&M.t>.8){M.psd=null;
    MSFX.twang();E.sq=1.2;E.shape(axKnot(E.N,M.C,M.n,1.6),4);
    fightStun(pick(['Il te regarde passer… il tourne la tête… et se fait un nœud ! Vite, touche le bout de sa queue qui brille !','Wiii, en plein dedans ! Anneaurex s’est fait un nœud tout seul. Touche sa queue qui brille !']));return}
   M.psd=sd;const b=axBodyTouch();if(b&&rad>M.r-1.4)axBump(b)}})),
 win(done){
  const E=AXM;E.toTrail();burst(E.P[0].clone(),0xd9b8ff,90,9);setTimeout(()=>{bigText('Gagné !');burst(E.P[0].clone(),0xffd23d,60,7)},700);
  AX.s.friend=true;AX.s.date=today();NOYAU.SAVE.stars+=25;save();updHUD();
  say('Anneaurex (tout content) : « Ssss… Tu m’as eu ! Pardon pour les portes… je voulais juste jouer à passer dedans. »',true);
  setTimeout(()=>axRewardFilm(done),4500);
 }
};
AX.fightAsk=onOk=>axAsk({kind:['m','sp','m'][fight.ph],title:'⚡ Recharge ton épée : réponds juste !'},onOk);

function axRewardFilm(done){
 const v=axV,E=AXM;const A=axAC();const S=A.clone().add(v(14,0,10));const side=v(1,0,0);let spit=0;
 AXV.p.copy(S);AXV.yaw=Math.atan2(A.x-S.x,A.z-S.z);AXV.vy=0;axFlyPose();AXTURBO.visible=false;AXTURBO.scale.setScalar(1);
 playFilm([
  {d:5,on(){say('Anneaurex se dénoue tout doucement… « Pop ! » Puis il fait un câlin à la Comète, en s’enroulant autour sans serrer.');MSFX.pop()},
   upd(k,dt){const t=performance.now()/1000;E.swim(dt,t,S.clone().add(v(Math.sin(t*2)*4,2+Math.cos(t*2)*2,Math.cos(t*2)*4)),10);E.step(dt);E.anim(dt,t,{happy:1,talk:k<.5})},
   cam:k=>[S.clone().add(v(-10,4,12)),S.clone().add(v(0,1,0))],snap:true},
  {d:5.4,on(){say('« HIC ! » Il recrache le turbo… qui file droit dans la Comète ! Le turbo de la Comète est réparé !');setTimeout(()=>{MSFX.hic();spit=1;AXTURBO.visible=true;AXTURBO.position.copy(E.P[0])},900)},
   upd(k,dt){const t=performance.now()/1000;E.swim(dt,t,S.clone().add(v(-6,3,0)),6);E.step(dt);E.anim(dt,t,{mouth:spit&&k<.4?1:0});
    if(spit===1){AXTURBO.position.lerp(AXFL.localToWorld(v(0,0,-2.6)),Math.min(1,dt*4));if(AXTURBO.position.distanceTo(AXFL.localToWorld(v(0,0,-2.6)))<.8){spit=2;AXTURBO.visible=false;NOYAU.SFX.power();NOYAU.SFX.turbo();bigText('Turbo de la Comète !');burst(AXFL.position.clone(),0xff9a3d,80,8);burst(AXFL.position.clone(),0xffd23d,50,6)}}
    if(spit===2){AXFLAME.scale.setScalar(2+Math.sin(t*30)*.3);if(Math.random()<.6)burst(AXFL.localToWorld(v(0,0,-3.6)),0xffd23d,4,2)}},
   cam:k=>[S.clone().add(v(8,3,-8)),S.clone().lerp(E.P[0],.5)],snap:true},
  {d:4.6,on(){MSFX.zoom();say('Pour te dire merci, Anneaurex fait un grand anneau… et la Comète passe dedans avec le turbo ! Wiiiiz ! Anneaurex est ton ami !')},
   upd(k,dt){const t=performance.now()/1000;const n=v(Math.sin(AXV.yaw),0,Math.cos(AXV.yaw));const C=S.clone().addScaledVector(n,18);
    if(E.mode!=='shape')E.shape(axHoop(E.N,C,n,6),4);E.step(dt);E.anim(dt,t,{happy:1});
    AXV.p.copy(S).addScaledVector(n,k*40);axFlyPose();AXFLAME.scale.setScalar(2);if(Math.random()<.7)burst(AXFL.localToWorld(v(0,0,-3.6)),0xffd23d,4,2)},
   cam:k=>{const n=v(Math.sin(AXV.yaw),0,Math.cos(AXV.yaw));const C=S.clone().addScaledVector(n,18);return[C.clone().addScaledVector(axSide(n),22).add(v(0,4,0)),C]},snap:true}
 ],()=>{AXFLAME.scale.setScalar(1);fadeTo(()=>{axLandNow();fight.on=false;axPlace();AX.lair.openDoor(true);updCam(0,true)},()=>{
  showFriendCard(AX,()=>showTeaser(AX.next,()=>{done();
   say('Anneaurex est ton ami : il t’attend devant sa grotte. Touche 🚀 Piloter dans le cercle doré, à côté de la Comète, pour voler partout avec le turbo !')}))})});
}

let axIdle=0,axSnoreT=0;
AX.upd=(dt,t)=>{
 if(!IS_SAT)return;const E=AXM;
 if(AXV.on&&!film.on&&NOYAU.state==='play'){axFlyUpd(dt,t);axBlockBump();axFreeGates()}
 if(film.on)return;
 ax1Upd(dt,t);ax2Upd(dt,t);ax3Upd(dt,t);axKidsUpd(dt,t);
 const se=monSession(AX);
 if(AX.s.film&&!AX.s.friend&&!AXV.on&&(se===1||se===2)&&NOYAU.state==='play'&&!NOYAU.cut&&!me.car&&!tour.on&&$('modal').classList.contains('hide')){const p=axPad();if(Math.hypot(me.p.x-p.x,me.p.z-p.z)<3.2)axTakeoff(false)}
 const fon=fight.on&&fight.m===AX;if(fon)return;
 const L=AX.lair;if(!AX.s.friend)L.setSlots(monCrys(AX));L.glow.material.opacity=.18+Math.sin(t*3)*.08;
 if(AX.s.film){E.g.visible=true;E.step(dt);
  if(!AX.s.friend){if(se===1.5){E.anim(dt,t,{sleep:1,breath:1});axSnoreT+=dt;if(axSnoreT>4&&Math.hypot(me.p.x-AXW.LR[0],me.p.z-AXW.LR[1])<40){axSnoreT=0;MSFX.snore();floatText('Sssss… pfiou…',E.P[0].clone().add(axV(0,2.5,0)),'#fff')}}
   else{E.anim(dt,t,{talk:Math.sin(t*.7)>.8,breath:1});if(Math.random()<dt*.08&&Math.hypot(me.p.x-AXW.LR[0],me.p.z-AXW.LR[1])<40){MSFX.hiss();floatText(pick(['Mes portes !','Sssss !','HIC !']),E.P[0].clone().add(axV(0,2.5,0)),'#d9b8ff')}}}
  else{E.anim(dt,t,{happy:1,talk:axIdle<1.2,breath:1});axIdle+=dt;if(axIdle>14&&NOYAU.state==='play'&&Math.hypot(me.p.x-AXW.LR[0],me.p.z-AXW.LR[1])<40){axIdle=0;E.talkT=1.2;MSFX.hiss();floatText(pick(['Ssss !','Un anneau !','HIC !']),E.P[0].clone().add(axV(0,2.5,0)),'#d9b8ff')}}}
 if(AX.s.film&&!AX.s.friend&&AXV.on&&NOYAU.state==='play'&&!NOYAU.cut&&se===2&&AXT.kid.every(Boolean)&&AXV.p.distanceTo(axAC())<42)fightStart(AX);
};

AX.daily={n:'Anneaurex',e:'🐍',ball:0xd9b8ff,
 hello:'Anneaurex : « Boss du jour ! Sssss ! Attrape-moi si tu peux ! » Frappe-le quand il s’est fait un nœud !',
 stun:['Anneaurex s’est fait un nœud ! Vite, frappe !','Il est tout emmêlé ! Maintenant !','« Oh non, un nœud ! » Vas-y !'],win:'Anneaurex fait un grand anneau tout content : « Bravo, chevalier ! »',
 hitT:'Frappe Anneaurex, il s’est fait un nœud !',waitT:'Anneaurex : attends qu’il se fasse un nœud',goT:'Va jouer avec Anneaurex, le boss du jour',stepT:'Bats Anneaurex, le boss du jour : frappe-le quand il s’est fait un nœud',
 G:null,make(){if(!this.G){const E=makeSnake({n:26,r:.6,sp:.7});E.setNow(axCoil(26,axV(0,0,0),.7));this.G=E}return this.G},
 upd(dt,t,phase){const E=this.G;if(!E)return;
  const want=phase==='dizzy'?axKnot(E.N,axV(0,2.6,0),axV(0,0,1),.8):axCoil(E.N,axV(0,0,0),.7);if(E.ph!==phase){E.ph=phase;E.shape(want,4)}E.tgt=want;E.step(dt);
  E.anim(dt,t,{dizzy:phase==='dizzy',talk:phase!=='dizzy'&&Math.sin(t*2)>.5});
  if(phase==='spin')E.g.rotation.y+=dt*7;else E.g.rotation.y=Math.atan2(me.p.x-tm.p.x,me.p.z-tm.p.z)}};
jeuTest({AXT,AXW,AXF,get AXM(){return AXM},get axTrial(){return axTrial()},axTakeoff,axLand,axLandNow,axGatePass,axLoop,axFound,axKidPass,axAim,axHeat,axAC,axPad});

const pxG=(x,z,h=0)=>pxV(x,H(x,z)+h,z);
function makePixelor(o={}){
 const g=new THREE.Group(),B=new THREE.Group();g.add(B);const parts=[];
 const body=lam(o.col||0x4fd6a0,{flatShading:true}),dark=lam(o.dark||0x24946c,{flatShading:true}),white=lam(0xffffff),black=lam(0x15131c),pink=lam(0xff8fc4),tip=glowM(o.tip||0xff5fc8);
 const cube=(m,x,y,z,sx,sy,sz,par=B)=>{const c=new THREE.Mesh(PX_BOX,m);c.position.set(x,y,z);c.scale.set(sx,sy,sz);c.castShadow=true;par.add(c);
  c.userData.b=c.position.clone();c.userData.d=pxV(Math.random()-.5,Math.random()*.8+.1,Math.random()-.5).normalize();c.userData.r=pxV(Math.random()*6,Math.random()*6,0);parts.push(c);return c};
 cube(body,0,.95,0,.95,.85,.7);cube(dark,0,.75,.36,.55,.35,.05);
 for(const s of[-1,1]){cube(dark,.25*s,.22,0,.3,.44,.34);cube(body,.62*s,1.05,0,.26,.26,.26);cube(body,.8*s,.88,0,.2,.2,.2)}
 const head=new THREE.Group();head.position.y=1.85;B.add(head);
 cube(body,0,0,0,1.15,.95,.9,head);
 for(const s of[-1,1]){cube(body,.72*s,.15,0,.3,.3,.2,head);cube(body,.92*s,.38,0,.26,.26,.18,head);cube(dark,1.1*s,.6,0,.2,.2,.16,head)}
 const eyes=[-1,1].map(s=>{const w=cube(white,.27*s,.1,.46,.34,.38,.06,head);const p=cube(black,.27*s,.06,.5,.16,.18,.04,head);return{w,p,s}});
 for(const s of[-1,1])cube(pink,.47*s,-.22,.46,.14,.1,.04,head);
 const mouth=cube(black,0,-.3,.46,.34,.08,.05,head);
 cube(dark,0,.6,0,.08,.4,.08,head);const ant=cube(tip,0,.88,0,.2,.2,.2,head);
 const stars=new THREE.Group();stars.position.y=3.1;g.add(stars);stars.visible=false;
 for(let i=0;i<4;i++){const st=new THREE.Mesh(starGeo,starMat);st.scale.setScalar(.4);const a=i*Math.PI/2;st.position.set(Math.sin(a)*.8,0,Math.cos(a)*.8);stars.add(st)}
 const E={g,B,head,parts,eyes,mouth,ant,stars,px:0,flip:0,sq:0,talkT:0,hopT:0};
 E.anim=(dt,t,o={})=>{
  E.talkT=Math.max(0,E.talkT-dt);E.sq=Math.max(0,E.sq-dt*2.5);
  E.px=lerp(E.px,o.px||0,Math.min(1,dt*(o.px?5:3)));E.flip=lerp(E.flip,o.flip?1:0,Math.min(1,dt*4));
  const k=E.px;for(const c of parts){const u=c.userData;c.position.copy(u.b).addScaledVector(u.d,k*2.6);c.position.y+=Math.sin(t*9+u.r.x)*.12*k;c.rotation.set(u.r.x*k,u.r.y*k,0)}
  const hop=o.hop?Math.abs(Math.sin(t*o.hop))*.5:0;B.position.y=hop;B.rotation.z=E.flip*Math.PI;B.position.y+=E.flip*2.6;
  B.scale.set(1+E.sq*.2,1-E.sq*.2,1+E.sq*.2);
  const talk=o.talk||E.talkT>0;mouth.scale.y=talk?.08+Math.abs(Math.sin(t*14))*.18:o.happy?.14:.08;
  for(const e of eyes){const big=o.scared?1.35:1;e.w.scale.set(.34*big,.38*big,.06);
   e.p.position.x=e.p.userData.b.x*(1-k)+(o.dizzy?Math.sin(t*9+e.s)*.08:o.scared?Math.sin(t*40)*.03:0);e.p.position.y=e.p.userData.b.y*(1-k)+(o.dizzy?Math.cos(t*9+e.s)*.08:0)}
  head.rotation.z=o.dizzy?Math.sin(t*5)*.2:0;ant.material.color.setHex(Math.sin(t*6)>0?0xff5fc8:0xffe14d);
  stars.visible=!!o.dizzy;stars.rotation.y+=dt*3;
 };
 E.anim(0,0);return E;
}
const PX_FXM=PX_COLS.map(c=>new THREE.MeshBasicMaterial({color:c}));
function pxFire(pos,n=50,spd=7,up=1){for(let i=0;i<n;i++){if(PX_FX.length>220)break;const m=new THREE.Mesh(PX_BOX,PX_FXM[i%PX_FXM.length]);m.scale.setScalar(.22+Math.random()*.2);m.position.copy(pos);scene.add(m);
 const a=Math.random()*Math.PI*2,e=Math.random()*Math.PI*.5*up;PX_FX.push({m,v:pxV(Math.cos(a)*Math.cos(e)*spd,(Math.sin(e)*spd+2)*up,Math.sin(a)*Math.cos(e)*spd),t:0,life:1.2+Math.random()*.8})}}
const PXT=PX.s.tr;
const pxTrial=()=>!PX.s.film||PX.s.friend?0:!PX.s.crys[0]?1:!PX.s.crys[1]?2:!PX.s.crys[2]?3:0;
PX.ready=()=>IS_SAT&&WS.intro&&monAfter(AX)&&!tour.on&&!boss.on&&!cine.on;
function pxAsk(o,done){
 if(o.kind==='g')o=Object.assign({},o,{kind:'m',M:o.M||pxGeo(o.i||0)});
 askQ(Object.assign({easy:false},o,{done:first=>{NOYAU.SAVE.stars+=first?3:1;updHUD();done&&done(first)}}))}
function pxGeo(i){
 const lv=clamp(cuLv(),0,5),Q=(txt,say,ans,full)=>({txt,say,ans,full,cid:'ext'});i=((i%3)+3)%3;
 if(lv===0)return[Q('Un triangle a ? côtés','Compte bien : combien de côtés a un triangle ?',3,'Un triangle a 3 côtés : un, deux, trois !'),
  Q('Un carré a ? coins','Combien de coins a un carré ?',4,'Un carré a 4 coins, et 4 côtés tous pareils !'),Q('Un rectangle a ? côtés','Combien de côtés a un rectangle ?',4,'Un rectangle a 4 côtés : deux longs et deux courts !')][i];
 if(lv===1)return[Q('2 triangles : ? côtés','Deux triangles. Un triangle a 3 côtés. Combien de côtés en tout ?',6,'3 plus 3, ça fait 6 côtés !'),
  Q('1 carré et 1 triangle : ? coins','Un carré et un triangle. Combien de coins en tout ?',7,'4 coins plus 3 coins, ça fait 7 coins !'),Q('Un rond a ? coins','Combien de coins a un rond ?',0,'Un rond n’a aucun coin : 0 ! Il est tout rond.')][i];
 if(lv===2){const k=rint(2,5);return[Q(`${k} carrés : ? côtés`,`${k} carrés. Un carré a 4 côtés. Combien de côtés en tout ?`,4*k,`${k} fois 4, ça fait ${4*k} côtés !`),
  Q('Tour d’un carré de 3 cm : ? cm','Un carré a 4 côtés de 3 centimètres. Combien mesure son tour ?',12,'3 plus 3 plus 3 plus 3, ça fait 12 centimètres !'),Q('2 hexagones : ? côtés','Un hexagone a 6 côtés. Combien de côtés pour 2 hexagones ?',12,'6 plus 6, ça fait 12 côtés !')][i]}
 if(lv===3){const k=rint(4,9),a=rint(3,7),b=rint(2,5);return[Q(`Tour d’un carré de ${k} cm : ? cm`,`Un carré a 4 côtés de ${k} centimètres. Combien mesure son tour ?`,4*k,`4 fois ${k}, ça fait ${4*k} centimètres !`),
  Q(`Tour d’un rectangle ${a} cm sur ${b} cm : ? cm`,`Un rectangle mesure ${a} centimètres de long et ${b} de large. Combien mesure son tour ?`,2*(a+b),`${a} plus ${b} plus ${a} plus ${b}, ça fait ${2*(a+b)} centimètres !`),
  Q('4 triangles : ? côtés','4 triangles. Combien de côtés en tout ?',12,'4 fois 3, ça fait 12 côtés !')][i]}
 const a=rint(4,9),b=rint(3,6),k=rint(3,9);
 return[Q(`Panneau de ${a} sur ${b} : ? cases`,`Un panneau solaire a ${a} cases de long et ${b} cases de large. Combien de cases en tout ?`,a*b,`${a} fois ${b}, ça fait ${a*b} cases !`),
  Q(`Tour d’un hexagone de ${k} cm : ? cm`,`Un hexagone a 6 côtés de ${k} centimètres. Combien mesure son tour ?`,6*k,`6 fois ${k}, ça fait ${6*k} centimètres !`),
  Q(`Tour d’un rectangle ${a} cm sur ${b} cm : ? cm`,`Un rectangle mesure ${a} centimètres sur ${b}. Combien mesure son tour ?`,2*(a+b),`${a} plus ${b} plus ${a} plus ${b}, ça fait ${2*(a+b)} centimètres !`)][i];
}
function pxSymQ(k,W,R){const lv=clamp(cuLv(),0,5);
 if(lv>=3)return{txt:`${2*W} colonnes × ${R} rangées : ? cases`,say:`Le panneau a ${2*W} colonnes et ${R} rangées. Combien de cases en tout ?`,ans:2*W*R,full:`${2*W} fois ${R}, ça fait ${2*W*R} cases !`,cid:'ext'};
 return{txt:`${k} + ${k}`,say:`À gauche du miroir, il y a ${k} pixels allumés. À droite, les mêmes ! Combien de pixels allumés en tout ?`,ans:2*k,full:`${k} plus ${k}, ça fait ${2*k} : le miroir double les pixels !`,cid:'ext',dots:lv<1?[k,k]:undefined}}

const PXW={S1:[-84,-34],PCS:[[-77,-26],[-91,-27],[-76,-42],[-92,-41],[-80,-19]],SYM:[-112,-36],SAT2:[-124,-36],G:[-104,2],SAT3:[-95,19],LR:[-128,2],
 WALLS:[[-91,-12],[-91,16],[-117,-12]],SS:2.4,CS:3,sats:[],pieces:[],holes:[],sym:null,fsym:null,mounds:[],signs:[],walls:[],kids:[],parts:[],board:null};
const PXF={p:pxV(0,0,0),st:'wait',t:0,cell:null,miss:0,cubes:[],back:0,throwT:0};
const pxAgeK=()=>AGE()<=6?0:AGE()<=8?1:2;
const pxN=()=>[3,4,5][pxAgeK()];
const PX_LET='ABCDE',PX_COLN=['rouge','bleue','jaune','verte','violette'],PX_COLC=[0xff5a4f,0x4fa8ff,0xffd23d,0x52d36b,0xb06bff];
function pxLabel(txt,bg,fg='#fff',w=1.4,h=1){const c=document.createElement('canvas');c.width=128;c.height=Math.round(128*h/w);const x=c.getContext('2d');
 x.fillStyle=bg;x.fillRect(0,0,c.width,c.height);x.fillStyle=fg;x.font=`700 ${Math.round(c.height*.72)}px Fredoka,sans-serif`;x.textAlign='center';x.textBaseline='middle';x.fillText(txt,c.width/2,c.height/2+4);
 return new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c)}))}
const PX_SHAPES={triangle:3,carré:4,rond:0,étoile:-5,rectangle:-4,hexagone:6,pentagone:5,losange:-2};
function pxShapeGeo(n,r=.85){const s=new THREE.Shape();
 if(n===0){s.absarc(0,0,r,0,Math.PI*2,false)}
 else if(n===-5){for(let i=0;i<10;i++){const a=i*Math.PI/5+Math.PI/2,q=i%2?r*.45:r;i?s.lineTo(Math.cos(a)*q,Math.sin(a)*q):s.moveTo(Math.cos(a)*q,Math.sin(a)*q)}}
 else if(n===-4){s.moveTo(-r*1.1,-r*.6);s.lineTo(r*1.1,-r*.6);s.lineTo(r*1.1,r*.6);s.lineTo(-r*1.1,r*.6)}
 else if(n===-2){s.moveTo(0,-r*1.1);s.lineTo(r*.7,0);s.lineTo(0,r*1.1);s.lineTo(-r*.7,0)}
 else{const off=n===4?Math.PI/4:Math.PI/2;for(let i=0;i<n;i++){const a=off+i*Math.PI*2/n;i?s.lineTo(Math.cos(a)*r,Math.sin(a)*r):s.moveTo(Math.cos(a)*r,Math.sin(a)*r)}}
 s.closePath();return s}
const pxSet=()=>[['triangle','carré','rond','étoile','rectangle'],['triangle','rectangle','hexagone','carré','rond'],['losange','pentagone','hexagone','carré','triangle']][pxAgeK()];
function makeSymGrid(cx,cz){
 const g=new THREE.Group();scene.add(g);g.visible=false;const S=PXW.SS;
 const line=new THREE.Mesh(PX_BOX,glowM(0xffd23d,.9));g.add(line);
 const Y={g,line,cx,cz,tiles:[],W:2,R:3,pat:[],last:null,wrong:0,done:false,mis:0};
 const tile=()=>{const m=new THREE.Mesh(PX_BOX,new THREE.MeshLambertMaterial({color:0x2a3560,emissive:0x0a1030}));m.scale.set(S*.88,.16,S*.88);m.receiveShadow=true;g.add(m);return m};
 for(let i=0;i<6*4;i++)Y.tiles.push({m:tile(),on:0,red:0,tw:0});
 Y.at=(c,r)=>Y.tiles[r*6+c];
 Y.pos=(c,r)=>pxV(cx+((Y.R-1)/2-r)*S,0,cz+((2*Y.W-1)/2-c)*S);
 Y.cellOf=p=>{const c=Math.round((2*Y.W-1)/2-(p.z-cz)/S),r=Math.round((Y.R-1)/2-(p.x-cx)/S);return c>=0&&c<2*Y.W&&r>=0&&r<Y.R?[c,r]:null};
 Y.setup=(W,R,pat)=>{Y.W=W;Y.R=R;Y.pat=pat;Y.last=null;Y.done=false;Y.mis=0;
  Y.tiles.forEach((T,i)=>{const c=i%6,r=Math.floor(i/6);const use=c<2*W&&r<R;T.m.visible=use;T.on=0;T.red=0;T.tw=0;if(!use)return;const p=Y.pos(c,r);T.m.position.set(p.x,H(p.x,p.z)+.1,p.z);T.left=c<W;T.lit=T.left&&pat.some(([a,b])=>a===c&&b===r);T.need=!T.left&&pat.some(([a,b])=>2*W-1-a===c&&b===r)});
  {const k=Y.cellOf(me.p);Y.last=k?k.join(','):null}
  const a=Y.pos(W-.5,0),b=Y.pos(W-.5,R-1);line.position.set((a.x+b.x)/2,H(a.x,a.z)+.25,(a.z+b.z)/2);line.scale.set(R*S+.6,.12,.22)};
 Y.step=p=>{if(!g.visible||Y.done)return null;const k=Y.cellOf(p);const key=k?k.join(','):null;if(key===Y.last)return null;Y.last=key;if(!k)return null;
  const T=Y.at(k[0],k[1]);if(T.left||T.on)return null;
  if(T.need){T.on=1;NOYAU.SFX.ring();burst(T.m.position.clone().add(pxV(0,.4,0)),0xff5fc8,14,3);if(Y.tiles.every(x=>!x.m.visible||!x.need||x.on)){Y.done=true;return'done'}return'ok'}
  T.red=1;Y.mis++;NOYAU.SFX.no();return'bad'};
 Y.help=()=>{for(const T of Y.tiles)if(T.need&&!T.on)T.tw=1};
 Y.upd=(dt,t)=>{for(const T of Y.tiles){if(!T.m.visible)continue;T.red=Math.max(0,T.red-dt*1.3);const lit=T.lit||T.on;
  T.m.material.color.setHex(T.red>0?0xff4a5a:lit?0xff5fc8:T.tw&&Math.sin(t*8)>0?0x6a7ad0:0x2a3560);T.m.material.emissive.setHex(T.red>0?0x500010:lit?0x6a1050:0x0a1030);
  T.m.position.y=H(T.m.position.x,T.m.position.z)+.1+(lit?Math.sin(t*4+T.m.position.x)*.03:0)}};
 return Y;
}
function pxCellPos(c,r){const N=pxN(),S=PXW.CS;return pxV(PXW.G[0]+((N-1)/2-r)*S,0,PXW.G[1]+((N-1)/2-c)*S)}
function pxCellOf(p){const N=pxN(),S=PXW.CS;const c=Math.round((N-1)/2-(p.z-PXW.G[1])/S),r=Math.round((N-1)/2-(p.x-PXW.G[0])/S);return c>=0&&c<N&&r>=0&&r<N?[c,r]:null}
const pxCellName=([c,r])=>`colonne ${PX_LET[c]}, ligne ${r+1}`;
const pxCellSay=([c,r])=>`colonne ${PX_LET[c]}${pxAgeK()===0?', la '+PX_COLN[c]:''}, ligne ${r+1}`;
function pxGridLayout(){
 const N=pxN();PXW.mounds.forEach(M=>{const use=M.c<N&&M.r<N;M.use=use;if(!use){M.g.visible=false;return}const p=pxCellPos(M.c,M.r);M.g.position.copy(pxG(p.x,p.z));M.tile.position.copy(pxG(p.x,p.z,.05))});
 PXW.signs.forEach(S=>{const use=S.i<N;S.g.visible=use&&S.show;if(!use)return;const p=S.col?pxCellPos(S.i,-1.1):pxCellPos(-1.1,S.i);S.g.position.copy(pxG(p.x,p.z))});
}
function pxGridShow(on,mounds=on){PXW.signs.forEach(S=>{S.show=on;S.g.visible=on&&S.i<pxN()});PXW.mounds.forEach(M=>{M.tile.visible=on&&M.use;M.g.visible=mounds&&M.use&&!M.dug})}
if(IS_SAT){
 {const inZ=(x,z)=>Math.hypot(x-PXW.S1[0],z-PXW.S1[1])<14||Math.hypot(x-PXW.SYM[0],z-PXW.SYM[1])<14||Math.hypot(x-PXW.G[0],z-PXW.G[1])<14||Math.hypot(x-PXW.LR[0],z-PXW.LR[1])<10||PXW.WALLS.some(([a,b])=>Math.hypot(x-a,z-b)<4);
  for(const c of COL)if(inZ(c.x,c.z)&&!c.id)c.off=true;
  for(const im of scene.children.filter(o=>o.isInstancedMesh&&o.count===260)){const m=new THREE.Matrix4(),p=new THREE.Vector3(),q=new THREE.Quaternion(),sc=new THREE.Vector3();let ch=false;
   for(let i=0;i<im.count;i++){im.getMatrixAt(i,m);m.decompose(p,q,sc);if(sc.x>0&&inZ(p.x,p.z)){sc.set(0,0,0);m.compose(p,q,sc);im.setMatrixAt(i,m);ch=true}}if(ch)im.instanceMatrix.needsUpdate=true}}
 NOYAU.PXM=makePixelor();scene.add(NOYAU.PXM.g);NOYAU.PXM.g.visible=false;
 NOYAU.PXK=[0,1,2].map(i=>{const K=makePixelor({col:[0x7fc8ff,0xffb36b,0xc9a6ff][i],dark:[0x3a7ac0,0xc0702a,0x7a52c0][i],tip:0x52ff8a});K.g.scale.setScalar(.45);scene.add(K.g);K.g.visible=false;return{K,i,st:'hide',t:0,p:pxV(0,0,0)}});
 PX.lair=PXW.lair=makeLair(PXW.LR[0],PXW.LR[1],Math.PI/2,0xffb8ec);
 PXW.sats=[PXW.S1,PXW.SAT2,PXW.SAT3].map(([x,z],i)=>{const S=makeSat(1.2);S.g.position.copy(pxG(x,z,2.2));S.base=S.g.position.clone();S.g.rotation.y=Math.PI/2;scene.add(S.g);S.light(0);S.i=i;return S});
 {const[x,z]=PXW.S1;const g=new THREE.Group();g.position.copy(pxG(x+4,z));g.rotation.y=Math.PI/2;scene.add(g);
  mesh(PX_BOX,lam(0x2a3560),0,2,0,g).scale.set(6.4,2.6,.3);for(const s of[-1,1])mesh(new THREE.CylinderGeometry(.12,.12,2.4,6),lam(0xbfc6d6),s*2.8,.6,0,g);
  PXW.holes=[0,1,2].map(k=>{const h=new THREE.Mesh(new THREE.ShapeGeometry(pxShapeGeo(3)),new THREE.MeshBasicMaterial({color:0x0a0c18}));h.position.set((k-1)*2,2,.17);g.add(h);
   const glow=new THREE.Mesh(new THREE.RingGeometry(1,1.2,32),glowM(0xffe14d,.6));glow.position.set((k-1)*2,2,.18);g.add(glow);glow.visible=false;return{h,glow,k}});PXW.board=g}
 PXW.pieces=PXW.PCS.map(([x,z],i)=>{const g=new THREE.Group();g.position.copy(pxG(x,z,1));scene.add(g);
  const m=new THREE.Mesh(new THREE.ExtrudeGeometry(pxShapeGeo(3),{depth:.25,bevelEnabled:false}),lam(PX_COLS[i],{emissive:0x202020}));m.castShadow=true;g.add(m);
  const halo=new THREE.Mesh(new THREE.SphereGeometry(1.3,10,8),glowM(PX_COLS[i],.15));g.add(halo);return{g,m,halo,i,x,z,shape:'',st:'lie',t:0,to:null}});
 PXW.sym=makeSymGrid(PXW.SYM[0],PXW.SYM[1]);
 for(let c=0;c<5;c++)for(let r=0;r<5;r++){const g=new THREE.Group();scene.add(g);
  const mo=mesh(new THREE.SphereGeometry(1,10,6,0,Math.PI*2,0,Math.PI/2),lam(0xe8f6ff,{flatShading:true}),0,0,0,g);mo.scale.set(1.05,.55,1.05);
  for(let k=0;k<3;k++)mesh(PX_BOX,lam(PX_COLS[(c+r+k)%6]),(k-1)*.35,.5+k%2*.1,.2,g).scale.setScalar(.22);
  const tile=new THREE.Mesh(new THREE.PlaneGeometry(PXW.CS*.94,PXW.CS*.94),new THREE.MeshLambertMaterial({color:(c+r)%2?0x30406e:0x3a4c80,transparent:true,opacity:.85}));tile.rotation.x=-Math.PI/2;scene.add(tile);
  PXW.mounds.push({g,mo,tile,c,r,dug:false,use:false,wig:0})}
 for(let i=0;i<5;i++){for(const col of[true,false]){const g=new THREE.Group();scene.add(g);mesh(new THREE.CylinderGeometry(.09,.09,1.6,6),lam(0xbfc6d6),0,.8,0,g);
  const L=col?pxLabel(PX_LET[i],'#'+PX_COLC[i].toString(16).padStart(6,'0')):pxLabel(String(i+1),'#1d2350','#ffd23d');L.position.y=2;L.rotation.y=Math.PI/2;g.add(L);const L2=L.clone();L2.rotation.y=-Math.PI/2;L2.position.x=-.02;g.add(L2);
  const glow=new THREE.Mesh(new THREE.SphereGeometry(1.1,10,8),glowM(col?PX_COLC[i]:0xffd23d,.0));glow.position.y=2;g.add(glow);PXW.signs.push({g,L,glow,i,col,show:false,hl:0})}}
 pxGridLayout();pxGridShow(false);
 PXW.fsym=makeSymGrid(PXW.G[0],PXW.G[1]);
 PXW.parts=[0,1,2].map(k=>{const g=new THREE.Group();scene.add(g);g.visible=false;
  if(k===0){mesh(new THREE.CylinderGeometry(.06,.06,1.4,6),lam(0xbfc6d6),0,.7,0,g);mesh(new THREE.SphereGeometry(.18,8,6),glowM(0xff5fc8),0,1.45,0,g)}
  else if(k===1){const d=mesh(new THREE.SphereGeometry(.7,14,8,0,Math.PI*2,0,Math.PI/2.6),lam(0xf2f4ff,{side:THREE.DoubleSide}),0,.6,0,g);d.rotation.x=Math.PI}
  else{mesh(PX_BOX,lam(0x52d36b,{emissive:0x104020}),0,.5,0,g).scale.set(.9,.6,.9);mesh(PX_BOX,glowM(0xffe14d),0,.85,0,g).scale.set(.3,.1,.3)}
  return{g,k}});
 PXW.walls=PXW.WALLS.map(([x,z],i)=>{const g=new THREE.Group();g.position.copy(pxG(x,z));g.rotation.y=Math.atan2(PXW.G[0]-x,PXW.G[1]-z);scene.add(g);const cubes=[];
  for(let a=0;a<4;a++)for(let b=0;b<3;b++){const c=mesh(PX_BOX,lam(PX_COLS[(a+b+i)%6],{flatShading:true}),(a-1.5)*.9,.45+b*.9,0,g);c.scale.setScalar(.86);cubes.push(c)}
  return{g,cubes,i,x,z,st:'up',t:0}});
}

function pxIntro(){
 const v=pxV,E=NOYAU.PXM,[sx,sz]=PXW.S1;const C=pxG(sx+12,sz+4);const BP=C.clone().add(v(3,1.6,4));const SAT=[0,1,2].map(i=>C.clone().add(v(-2,3.2+i*.3,(i-1)*4.2)));const OUT=pxG(PXW.LR[0]+10,PXW.LR[1]);
 PXW.sats.forEach((S,i)=>{S.g.position.copy(SAT[i]);S.light(1);S.dish.visible=true;S.g.rotation.set(0,Math.PI/2,0)});
 E.g.visible=true;E.g.position.copy(C.clone().add(v(-14,0,-6)));E.g.scale.setScalar(1.4);E.px=0;E.flip=0;
 const shout=(p,txt,c='#ff8fdc')=>floatText(txt,p.clone().add(v(0,3.2,0)),c);let fell=0,boo=0,grab=0;const t0=()=>performance.now()/1000;
 const face=p=>{E.g.rotation.y=Math.atan2(p.x-E.g.position.x,p.z-E.g.position.z)};
 playFilm([
  {d:4.4,on(){say('Bip : « Regarde, chevalier ! Mes trois satellites tout neufs ! Ils vont parler avec la Terre, bip bip ! »');MSFX.bloup()},
   upd(k,dt){const t=t0();bip.position.copy(BP).add(v(0,Math.abs(Math.sin(t*5))*.15,0));PXW.sats.forEach((S,i)=>{S.g.position.y=SAT[i].y+Math.sin(t*2+i)*.2;S.g.rotation.y+=dt*.4})},
   cam:k=>[BP.clone().add(v(5,.6+k,3)),C.clone().add(v(-2,3,0))],snap:true},
  {d:5,on(){say('« Bloup-bloup ! » Qui sautille sur la glace ? C’est Pixelor, le lutin des satellites ! Il démonte une parabole… et CLAC ! les panneaux tombent !');setTimeout(()=>bigText('Pixelor !'),600);MSFX.bloup()},
   upd(k,dt){const t=t0();const S=PXW.sats[1];const to=S.g.position.clone().add(v(0,-3.2+.2,-1.6));to.y=H(to.x,to.z);
    if(k<.45){E.g.position.lerp(to,Math.min(1,dt*2.2));face(to);E.anim(dt,t,{hop:9,talk:1})}
    else{E.g.position.y=H(to.x,to.z)+2.2+Math.sin(t*9)*.1;E.anim(dt,t,{happy:1,talk:k<.7});if(!fell&&k>.6){fell=1;MSFX.clac();S.dish.visible=false;burst(S.g.position.clone(),0xffd23d,26,5);shout(S.g.position,'CLAC !','#ffe14d');PXW.sats.forEach(x=>x.light(0))}}
    PXW.sats.forEach((x,i)=>{x.g.position.y=SAT[i].y+(fell?Math.max(-1.2,-k*2):0)})},
   cam:k=>[C.clone().add(v(10,4,8)),C.clone().add(v(-2,2.5,0))],snap:true},
  {d:5,on(){say('Bip : « Hé ! » … Pixelor a si peur qu’il se pixelise : POUF ! Il se remonte… à l’envers ! « Oups ! »');setTimeout(()=>{boo=1;MSFX.pixel();shout(E.g.position,'POUF !')},900);setTimeout(()=>{boo=2;MSFX.regroup()},2300);setTimeout(()=>shout(E.g.position,'Oups !','#ffe14d'),3200);setTimeout(()=>{boo=3},4000)},
   upd(k,dt){const t=t0();bip.position.copy(BP).add(v(0,Math.abs(Math.sin(t*12))*.3,0));E.anim(dt,t,{px:boo===1?1:0,flip:boo===2,scared:boo>=1,talk:boo===2})},
   cam:k=>[E.g.position.clone().add(v(7,3,5)),E.g.position.clone().add(v(0,1.8,0))],snap:true},
  {d:4.2,on(){say('Il attrape les trois puces lumineuses des satellites, une, deux, trois… et file en sautillant vers sa grotte, à l’ouest !');MSFX.bloup()},
   upd(k,dt){const t=t0();if(!grab&&k>.15){grab=1;NOYAU.SFX.star();PXW.sats.forEach(S=>burst(S.g.position.clone(),0x52ff8a,14,4))}if(k>.35){E.g.position.lerp(OUT,Math.min(1,dt*.9));face(OUT)}E.anim(dt,t,{hop:k>.35?10:0,happy:1,talk:k<.4})},
   cam:k=>[C.clone().add(v(6,5,10)),E.g.position.clone().add(v(0,1.5,0))],snap:true},
  {d:3,on(){say('Bip : « Mes satellites ! » Épreuve 1 : les formes. Va réparer le satellite radio, à l’ouest !')},
   upd(k,dt){const t=t0();bip.position.copy(BP).add(v(0,Math.abs(Math.sin(t*12))*.3,0));E.g.visible=false},
   cam:k=>[BP.clone().add(v(3,.6,2)),BP.clone()],snap:true}
 ],()=>{PX.s.film=true;save();PX.start();setObjective()});
}
PX.intro=()=>pxIntro();

function pxHome(){const L=PXW.lair;return pxG(L.front[0]+3,L.front[1]+4)}
function pxPlace(){
 if(!IS_SAT)return;const E=NOYAU.PXM;E.g.visible=!!PX.s.film;E.px=0;E.flip=0;E.g.scale.setScalar(PX.s.friend?1.1:1.4);if(!PX.s.film)return;
 E.g.position.copy(pxHome());E.g.rotation.y=Math.PI/2;
}
function pxSatsPlace(){
 PXW.sats.forEach((S,i)=>{S.g.position.copy(S.base);S.g.rotation.set(0,Math.PI/2,PX.s.friend?0:.5);S.dish.visible=i!==2||PX.s.crys[2]||PX.s.friend;S.ant.visible=i!==2||PX.s.crys[2]||PX.s.friend;
  S.light(PX.s.friend?1:PX.s.crys[i]?.5:0);if(PX.s.friend){S.g.position.y+=9+i*2}})}
PX.start=()=>{
 if(!IS_SAT)return;PXS.asking=false;PXS.cell=null;PXS.miss=0;PXS.round=-1;PXS.ann=false;
 pxSatsPlace();
 for(const P of PXW.pieces){P.st='lie';P.g.position.copy(pxG(P.x,P.z,1));P.g.visible=false}
 for(const h of PXW.holes)h.glow.visible=false;
 PXW.sym.g.visible=false;PXW.fsym.g.visible=false;
 PXW.mounds.forEach(M=>{M.dug=false});pxGridLayout();pxGridShow(false);PXW.parts.forEach(p=>p.g.visible=false);
 PXW.walls.forEach(W=>{const down=PXT.wall[W.i]||PX.s.friend;W.st=down?'down':'up';W.g.visible=!down;W.cubes.forEach((c,k)=>{c.position.set((k%4-1.5)*.9,.45+Math.floor(k/4)*.9,0);c.rotation.set(0,0,0)})});
 NOYAU.PXK.forEach(k=>{k.st='hide';k.K.g.visible=false});
 if(PX.s.friend)PX.lair.openDoor(true);else PX.lair.close();PX.lair.setSlots(monCrys(PX));
 pxPlace();
};
PX.busy=()=>!!PXS.asking;

function px1Setup(){
 const set=pxSet();PXS.shape=set.slice(0,3);const order=[3,0,4,1,2];
 PXW.pieces.forEach((P,i)=>{P.shape=set[order[i]];P.m.geometry.dispose();P.m.geometry=new THREE.ExtrudeGeometry(pxShapeGeo(PX_SHAPES[P.shape]),{depth:.25,bevelEnabled:false});P.m.geometry.center();
  P.st=PXS.shape.indexOf(P.shape)>=0&&PXS.shape.indexOf(P.shape)<PXT.sh?'in':'lie';P.g.visible=true;P.g.position.copy(pxG(P.x,P.z,1));P.g.rotation.set(0,Math.PI/2,0)});
 PXW.holes.forEach((h,k)=>{h.h.geometry.dispose();h.h.geometry=new THREE.ShapeGeometry(pxShapeGeo(PX_SHAPES[PXS.shape[k]]));h.glow.visible=false});
 for(const P of PXW.pieces)if(P.st==='in'){const k=PXS.shape.indexOf(P.shape);P.g.position.copy(px1HolePos(k))}
}
function px1HolePos(k){return PXW.holes[k].h.getWorldPosition(new THREE.Vector3()).add(pxV(.2,0,0))}
function px1Hit(P){
 if(pxTrial()!==1||PXS.asking||P.st!=='lie')return;const want=PXS.shape[PXT.sh];me.monHit=true;
 if(P.shape!==want){P.st='bounce';P.t=0;NOYAU.SFX.boing();MSFX.bloup();PXS.miss++;
  floatText('Boing !',P.g.position.clone().add(pxV(0,1.6,0)),'#ffe14d');
  say(`Ce n’est pas ${want==='étoile'||want==='hexagone'?'une ':'un '}${want} : c’est ${P.shape==='étoile'?'une':'un'} ${P.shape} ! ${pxShapeTip(want)}`);
  if(PXS.miss>=2)for(const Q of PXW.pieces)if(Q.shape===want)Q.tw=1;return}
 PXS.asking=true;PXS.miss=0;P.st='fly';P.t=0;P.from=P.g.position.clone();P.to=px1HolePos(PXT.sh);NOYAU.SFX.swing&&NOYAU.SFX.swing();P.tw=0;
}
function pxShapeTip(s){return{triangle:'Un triangle a 3 côtés.',carré:'Un carré a 4 côtés tous pareils.',rond:'Un rond n’a pas de coin.',rectangle:'Un rectangle a 4 côtés : deux longs et deux courts.',hexagone:'Un hexagone a 6 côtés.',pentagone:'Un pentagone a 5 côtés.',losange:'Un losange a 4 côtés pareils, et il est penché comme un cerf-volant.',étoile:'Une étoile a 5 pointes.'}[s]||''}
function px1Placed(P){
 P.st='in';MSFX.clac();NOYAU.SFX.ring();burst(P.g.position.clone(),PX_COLS[P.i],30,5);floatText('CLAC !',P.g.position.clone().add(pxV(0,1.5,0)),'#ffe14d');PXW.holes[PXT.sh].glow.visible=false;
 const n=PXT.sh;
 say(['Pile dans le trou ! Le satellite radio fait « bip » de joie. Une question :','Encore une pièce bien placée ! Ta question :','La dernière pièce ! Une dernière question :'][n]);
 setTimeout(()=>pxAsk({kind:['g','sp','m'][n],i:n,title:`🔷 Les formes · pièce ${n+1}/3`},()=>{PXS.asking=false;PXT.sh=n+1;save();PXW.sats[0].light(PXT.sh/3*.6);
  if(PXT.sh>=3){PXW.sats[0].light(.5);NOYAU.SFX.unlock();say('Le satellite radio est réparé ! Regarde : un cristal sort de sa boîte.');setTimeout(()=>monGiveCrystal(PX,0,PXW.sats[0].g.position.clone(),'Épreuve 2 : le miroir ! Va sur la grille de pixels, plus à l’ouest, à côté du deuxième satellite.'),1200)}
  else px1Say();setObjective()}),1400);
}
function px1Say(){const w=PXS.shape[PXT.sh];say(`Trouve la pièce en forme de ${w} et touche-la avec ton épée : elle va s’envoler dans le trou qui brille ! ${pxShapeTip(w)}`)}
function px1Upd(dt,t){
 const on=pxTrial()===1;
 PXW.holes.forEach((h,k)=>{h.glow.visible=on&&k===PXT.sh&&!PXS.asking;if(h.glow.visible)h.glow.material.opacity=.35+Math.sin(t*6)*.25});
 for(const P of PXW.pieces){if(!on&&P.st!=='in'){P.g.visible=PX.s.crys[0]&&P.st==='in';continue}
  P.halo.material.opacity=P.tw&&Math.sin(t*8)>0?.45:.12;
  if(P.st==='lie'){P.g.position.y=H(P.x,P.z)+1+Math.sin(t*2+P.i)*.15;P.g.rotation.y+=dt*.6}
  else if(P.st==='bounce'){P.t+=dt;P.g.position.y=H(P.x,P.z)+1+Math.abs(Math.sin(P.t*9))*(1.2-P.t)*1.5;if(P.t>1.2)P.st='lie'}
  else if(P.st==='fly'){P.t+=dt;const k=Math.min(1,P.t/1.1);P.g.position.lerpVectors(P.from,P.to,k);P.g.position.y+=Math.sin(k*Math.PI)*3;P.g.rotation.y=lerp(P.g.rotation.y,Math.PI/2,Math.min(1,dt*6));if(k>=1)px1Placed(P)}}
}

const pxSymSize=()=>[[2,3],[3,3],[3,4]][pxAgeK()];
const pxSymK=n=>[[2,3,3],[3,4,4],[4,5,6]][pxAgeK()][n];
function pxPattern(W,R,k){const all=[];for(let c=0;c<W;c++)for(let r=0;r<R;r++)all.push([c,r]);let pat;
 for(let tries=0;tries<20;tries++){pat=shuffle(all.slice()).slice(0,k);if(pat.some(([c])=>c<W-1)||W===1)break}return pat}
function px2Setup(){const[W,R]=pxSymSize();PXW.sym.setup(W,R,pxPattern(W,R,pxSymK(Math.min(2,PXT.sy))));PXW.sym.g.visible=true}
function px2Say(){say(PXT.sy===0?'Le panneau solaire de ce satellite est une grille de pixels. La ligne dorée, c’est le miroir ! Marche sur les cases pour allumer, de l’autre côté, le même dessin… comme dans un miroir.':
 pick(['Un nouveau dessin ! Allume son reflet de l’autre côté du miroir.','Encore un dessin, plus grand ! Regarde bien la ligne dorée.']))}
function px2Upd(dt,t){
 const on=pxTrial()===2;const Y=PXW.sym;Y.g.visible=on;if(!on)return;Y.upd(dt,t);
 if(PXS.asking||NOYAU.state!=='play'||me.car)return;const r=Y.step(me.p);
 if(r==='bad'){floatText(pick(['Hi hi ! Pas dans le miroir !','Bloup ! Regarde le reflet !','Raté, hi hi !']),me.p.clone().add(pxV(0,2.6,0)),'#ff8fdc');
  if(Y.mis===1)say('Oups, cette case n’est pas le reflet. Regarde la case de l’autre côté : elle est à la même distance de la ligne dorée !');
  if(Y.mis>=(AGE()<=6?2:3)){Y.help();if(Y.mis===(AGE()<=6?2:3))say('Je t’aide : les cases à allumer clignotent !')}}
 else if(r==='done'){PXS.asking=true;const n=PXT.sy,k=Y.pat.length;NOYAU.SFX.unlock();MSFX.clac();PXW.sats[1].light((n+1)/3*.6);
  for(const T of Y.tiles)if(T.m.visible&&(T.lit||T.on))burst(T.m.position.clone().add(pxV(0,.5,0)),0xff5fc8,8,3);
  say(['Bravo ! Le dessin et son reflet sont pareils : c’est la symétrie ! Une question :','Super miroir ! Ta question :','Le dernier reflet ! Une dernière question :'][n]);
  setTimeout(()=>pxAsk(n===1?{kind:'sp',title:`🪞 Le miroir · dessin ${n+1}/3`}:{kind:'m',M:n===0?pxSymQ(k,Y.W,Y.R):undefined,title:`🪞 Le miroir · dessin ${n+1}/3`},()=>{PXS.asking=false;PXT.sy=n+1;save();
   if(PXT.sy>=3){Y.g.visible=false;PXW.sats[1].light(.5);say('Le panneau solaire brille de nouveau ! Et un cristal en sort…');setTimeout(()=>monGiveCrystal(PX,1,PXW.sats[1].g.position.clone(),'Épreuve 3 : les coordonnées ! Les pièces du troisième satellite sont cachées sous la neige, dans la grande grille, devant la grotte de Pixelor. Écoute bien la case que je te donne.'),1200)}
   else{px2Setup();px2Say()}setObjective()}),1500)}
}

function px3Setup(){pxGridLayout();PXW.mounds.forEach(M=>M.dug=false);pxGridShow(true);PXS.cell=null;PXS.boo=false;if(PXT.co<3)px3Next(false)}
function pxRandCell(avoid){const N=pxN();let c;do{c=[rint(0,N-1),rint(0,N-1)]}while(avoid&&avoid.some(a=>a&&a[0]===c[0]&&a[1]===c[1]));return c}
function px3Next(talk=true){PXS.cell=pxRandCell(PXW.mounds.filter(M=>M.dug).map(M=>[M.c,M.r]));PXS.miss=0;PXS.boo=false;PXW.signs.forEach(S=>S.hl=0);
 if(talk)say(`La pièce ${PXT.co+1} est cachée en ${pxCellSay(PXS.cell)}. Les lettres des colonnes sont sur les panneaux de couleur, les chiffres des lignes sur le côté. Creuse avec ton épée !`)}
function px3Dig(M){
 if(pxTrial()!==3||PXS.asking||!PXS.cell||M.dug||!M.use)return;me.monHit=true;MSFX.dig();burst(M.g.position.clone().add(pxV(0,.8,0)),0xe8f6ff,20,4);
 if(M.c===PXS.cell[0]&&M.r===PXS.cell[1]){M.dug=true;M.g.visible=false;PXS.asking=true;const n=PXT.co;const P=PXW.parts[n];P.g.visible=true;P.g.position.copy(M.g.position).add(pxV(0,.3,0));P.t=0;
  NOYAU.SFX.star();floatText(['L’antenne !','La parabole !','La boîte radio !'][n],M.g.position.clone().add(pxV(0,2.4,0)),'#ffe14d');
  say(['Trouvé ! L’antenne du satellite ! Pour la remettre, réponds à la question :','Bravo ! La parabole ! Ta question :','La boîte radio ! Une dernière question :'][n]);
  setTimeout(()=>pxAsk({kind:['m','sp','g'][n],i:n+1,title:`📍 Les coordonnées · pièce ${n+1}/3`},()=>{PXS.asking=false;PXT.co=n+1;save();P.g.visible=false;NOYAU.SFX.ring();
   const S=PXW.sats[2];if(n===0)S.ant.visible=true;if(n===1)S.dish.visible=true;S.light(PXT.co/3*.6);burst(S.g.position.clone(),0xffe14d,24,4);
   if(PXT.co>=3){S.light(.5);pxGridShow(false);say('Le troisième satellite est réparé ! Un cristal tombe de sa boîte radio…');setTimeout(()=>monGiveCrystal(PX,2,S.g.position.clone(),''),1200)}
   else px3Next();setObjective()}),1500);return}
 PXS.miss++;const here=[M.c,M.r];M.wig=1;
 if(!PXS.boo){PXS.boo=true;const K=NOYAU.PXK[n3()];K.st='boo';K.t=0;K.p.copy(M.g.position);K.K.g.visible=true;K.K.g.position.copy(M.g.position);MSFX.boo();floatText('BOUH !',M.g.position.clone().add(pxV(0,2,0)),'#ff8fdc');
  say(`« Bouh ! » Un Pixelinet ! Il a eu si peur de son propre « bouh »… qu’il se pixelise ! Hi hi ! Ici, c’est ${pxCellName(here)}. Il faut ${pxCellSay(PXS.cell)}.`)}
 else{NOYAU.SFX.no();say(`Rien ici : c’est ${pxCellName(here)}. Cherche ${pxCellSay(PXS.cell)}.`)}
 if(PXS.miss>=(AGE()<=6?1:2)){for(const S of PXW.signs)S.hl=(S.col&&S.i===PXS.cell[0])||(!S.col&&S.i===PXS.cell[1])?1:0}
}
const n3=()=>Math.min(2,PXT.co);
function px3Upd(dt,t){
 const on=pxTrial()===3;
 if(on){for(const S of PXW.signs){S.glow.material.opacity=S.hl?.25+Math.sin(t*6)*.2:0}
  for(const M of PXW.mounds){if(!M.use||M.dug)continue;M.wig=Math.max(0,M.wig-dt*2);const hint=PXS.cell&&PXS.miss>=(AGE()<=6?2:3)&&M.c===PXS.cell[0]&&M.r===PXS.cell[1];M.g.rotation.z=(M.wig+(hint?.5:0))*Math.sin(t*20)*.15}}
 for(const P of PXW.parts)if(P.g.visible){P.g.position.y+=dt*.6;P.g.rotation.y+=dt*3}
 for(const K of NOYAU.PXK){if(K.st==='boo'){K.t+=dt;K.K.g.position.y=K.p.y+Math.min(1.2,K.t*4);K.K.anim(dt,t,{px:K.t>.6&&K.t<1.8?1:0,scared:1,talk:K.t<.6});if(K.t>.7&&K.t<.75)MSFX.pixel();if(K.t>2.6){K.st='hide';K.K.g.visible=false;burst(K.K.g.position.clone(),0xff8fdc,16,4)}}}
}

PX.trials=()=>[
 {d:PX.s.crys[0],e:'🔷',t:'Les formes : envoie les bonnes pièces dans les trous du satellite radio',p:`${PXT.sh}/3`},
 {d:PX.s.crys[1],e:'🪞',t:'Le miroir : allume le reflet des dessins sur la grille de pixels',p:`${PXT.sy}/3`},
 {d:PX.s.crys[2],e:'📍',t:'Les coordonnées : creuse dans la bonne case de la grille pour trouver les pièces',p:`${PXT.co}/3`}];
PX.target=()=>{
 const tr=pxTrial();if(!tr)return null;
 if(tr===1){const w=PXS.shape[PXT.sh];const P=PXW.pieces.find(p=>p.shape===w&&p.st==='lie');const[x,z]=P&&P.tw?[P.x,P.z]:PXW.S1;return[x,z,`Épreuve 1 · les formes : trouve la pièce en forme de ${w||'…'} (${PXT.sh}/3)`]}
 if(tr===2)return[PXW.SYM[0],PXW.SYM[1],`Épreuve 2 · le miroir : allume le reflet du dessin (${PXT.sy}/3)`];
 return[PXW.G[0],PXW.G[1],`Épreuve 3 · coordonnées : creuse en ${PXS.cell?pxCellName(PXS.cell):'…'} (${PXT.co}/3)`];
};
const pxWallNext=()=>PXW.walls.find(W=>!PXT.wall[W.i]&&W.st==='up')||null;
PX.target2=()=>{const W=pxWallNext();if(W)return[W.x,W.z,`Session 2 : frappe le mur de pixels d’un Pixelinet (${PXT.wall.filter(Boolean).length}/3)`];
 return[PXW.G[0],PXW.G[1],'Va sur la grande grille, devant la grotte de Pixelor : le combat commence !']};
PX.map=(c,tx,tz)=>{
 if(!PX.s.film)return;c.font='20px sans-serif';const tr=pxTrial();
 if(tr===1)c.fillText('🔷',tx(PXW.S1[0]),tz(PXW.S1[1]));if(tr===2)c.fillText('🪞',tx(PXW.SYM[0]),tz(PXW.SYM[1]));if(tr===3)c.fillText('📍',tx(PXW.G[0]),tz(PXW.G[1]));
 if(monSession(PX)===2)for(const W of PXW.walls)if(!PXT.wall[W.i])c.fillText('🧱',tx(W.x),tz(W.z));
 c.fillText(PX.s.friend?'😊':'👾',tx(PXW.LR[0]),tz(PXW.LR[1]));
};
PX.strike=R=>{
 if(!IS_SAT||me.monHit||fight.on||PXS.asking)return false;const tr=pxTrial();
 const near=(x,z,r)=>Math.hypot(x-me.p.x,z-me.p.z)<R+r;
 if(tr===1){let best=null,bd=1e9;for(const P of PXW.pieces){if(P.st!=='lie')continue;const d=Math.hypot(P.g.position.x-me.p.x,P.g.position.z-me.p.z);if(d<R+1.4&&d<bd){bd=d;best=P}}if(best){px1Hit(best);return true}}
 if(tr===3){let best=null,bd=1e9;for(const M of PXW.mounds){if(!M.use||M.dug)continue;const d=Math.hypot(M.g.position.x-me.p.x,M.g.position.z-me.p.z);if(d<R+.9&&d<bd){bd=d;best=M}}if(best){px3Dig(best);return true}}
 if(monSession(PX)===2){const W=pxWallNext();if(W&&near(W.x,W.z,1.8)){me.monHit=true;pxWallHit(W);return true}}
 return false;
};
PX.force=p=>{if(!IS_SAT||fight.on||PXS.asking)return;if(pxTrial()===1){for(const P of PXW.pieces)if(P.st==='lie'&&Math.hypot(P.g.position.x-p.x,P.g.position.z-p.z)<5){px1Hit(P);return}}};

function pxWallHit(W){
 if(W.st!=='up'||PXS.asking)return;PXS.asking=true;W.st='ask';W.t=0;NOYAU.SFX.hit();MSFX.bloup();const k=PXT.wall.filter(Boolean).length;
 const K=NOYAU.PXK[W.i];K.st='peek';K.t=0;K.K.g.visible=true;K.K.g.position.copy(W.g.position).add(pxV(0,2.9,0));K.K.g.rotation.y=W.g.rotation.y;
 floatText('Toc toc !',W.g.position.clone().add(pxV(0,3.2,0)),'#ffe14d');
 say(k===0?'Toc toc ! Un Pixelinet, le bébé de Pixelor, a construit un mur de pixels. Il te laisse passer si tu réponds à sa question !':k===1?'Encore un mur de pixels ! Toc toc ! Sa question :':'Le dernier mur ! Sa question :');
 setTimeout(()=>pxAsk({kind:['sp','m','sp'][k],title:`🧱 Le mur de pixels ${k+1}/3`},()=>{PXS.asking=false;PXT.wall[W.i]=true;save();W.st='boom';W.t=0;MSFX.pixel();pxFire(W.g.position.clone().add(pxV(0,1.4,0)),30,6);
  K.st='run';K.t=0;
  if(pxWallNext())say(`Le mur explose en pixels ! Le Pixelinet file vers la grotte. Encore ${3-PXT.wall.filter(Boolean).length} mur${3-PXT.wall.filter(Boolean).length>1?'s':''} !`);
  else{NOYAU.SFX.unlock();say('Plus de murs ! Va sur la grande grille, devant la grotte de Pixelor : le grand combat commence !')}setObjective()}),1400);
}
function pxWallsUpd(dt,t){
 const s2=IS_SAT&&monSession(PX)===2&&!fight.on;
 for(const W of PXW.walls){
  if(W.st==='up'){W.g.visible=s2||monSession(PX)>=1.5&&!PX.s.friend;W.cubes.forEach((c,k)=>c.position.y=.45+Math.floor(k/4)*.9+(s2&&W===pxWallNext()?Math.sin(t*3+k)*.05:0))}
  else if(W.st==='boom'){W.t+=dt;W.cubes.forEach((c,k)=>{const a=k*2.4;c.position.x+=Math.cos(a)*dt*6;c.position.z+=Math.sin(a)*dt*6;c.position.y+=dt*(7-W.t*12);c.rotation.x+=dt*6});if(W.t>1.2){W.st='down';W.g.visible=false}}}
 for(const K of NOYAU.PXK){if(K.st==='peek'){K.t+=dt;K.K.anim(dt,t,{talk:1,hop:3})}
  else if(K.st==='run'){K.t+=dt;const L=PXW.lair;const to=pxG(L.front[0],L.front[1]);K.K.g.position.lerp(to,Math.min(1,dt*.8));K.K.g.position.y=H(K.K.g.position.x,K.K.g.position.z);K.K.g.rotation.y=Math.atan2(to.x-K.K.g.position.x,to.z-K.K.g.position.z);K.K.anim(dt,t,{hop:12,happy:1});if(K.t>3.5){K.st='hide';K.K.g.visible=false}}}
}

if(IS_SAT){
 ITEMS.push({pos:()=>NOYAU.PXM.g.position,r:6,icon:'👾',label:'Pixelor',cond:()=>!me.car&&PX.s.film&&!PX.s.friend&&!fight.on&&monSession(PX)===1.5,act:()=>{
  say(`Chut… Pixelor fait la sieste devant sa grotte, tout en petits cubes endormis. Son repaire s’ouvrira dans ${monWaitMin(PX)} minute${monWaitMin(PX)>1?'s':''}, ou à ta prochaine visite.`);MSFX.snore()}});
 ITEMS.push({pos:()=>NOYAU.PXM.g.position,r:6,icon:'👾',label:'Pixelor',cond:()=>!me.car&&PX.s.friend&&!fight.on&&!tour.on,act:()=>{
  NOYAU.PXM.sq=1;NOYAU.PXM.talkT=2;MSFX.bloup();MSFX.fire();pxFire(NOYAU.PXM.g.position.clone().add(pxV(0,6,0)),60,7);
  say(pick(['Pixelor : « Bloup-bloup ! Un feu d’artifice de pixels, rien que pour toi ! »','Pixelor : « Tu savais ? La Station spatiale fait le tour de la Terre en une heure et demie ! »','Pixelor : « Un satellite tombe tout le temps… mais il va si vite qu’il rate la planète ! »','Pixelor : « Saturne a plus de 270 lunes. Ce sont ses satellites naturels ! »','Pixelor : « Bouh ! … Aaah ! Je me suis fait peur tout seul ! »']))}});
}

function pxMoundAt(c){return PXW.mounds.find(M=>M.c===c[0]&&M.r===c[1])}
function pxHide(){PXF.cell=pxRandCell(PXF.cell?[PXF.cell]:null);PXF.miss=0;PXF.st='hide';PXF.t=0;PXW.signs.forEach(S=>S.hl=0);PXW.mounds.forEach(M=>{M.dug=false});pxGridShow(true);
 const M=pxMoundAt(PXF.cell);PXF.p.copy(M.g.position);NOYAU.PXM.g.visible=false;
 say(`Pixelor s’est caché sous un tas de neige, en ${pxCellSay(PXF.cell)} ! Frappe le bon tas avec ton épée.`,true)}
function pxCubeThrow(){const c=new THREE.Mesh(PX_BOX,lam(pick(PX_COLS),{flatShading:true}));c.scale.setScalar(1.1);c.castShadow=true;scene.add(c);c.position.copy(PXF.p).add(pxV(0,1.2,0));
 const d=me.p.clone().sub(PXF.p);d.y=0;d.normalize();PXF.cubes.push({m:c,v:d.multiplyScalar(AGE()<=6?3.6:4.6),st:'go',t:0});MSFX.bloup();NOYAU.PXM.sq=1}
function pxCubesClear(){for(const c of PXF.cubes)scene.remove(c.m);PXF.cubes.length=0}
function pxScare(txt){NOYAU.PXM.g.visible=true;PXF.st='px';PXF.t=0;MSFX.pixel();floatText('POUF !',PXF.p.clone().add(pxV(0,3,0)),'#ff8fdc');pxFire(PXF.p.clone().add(pxV(0,1.5,0)),18,4);fightStun(txt)}
PX.fight={
 pos:()=>PXF.p,rad:()=>fight.mode==='stun'||fight.mode==='q'?1.6:PXF.st==='hide'||PXF.st==='draw'?.05:1.2,
 hint:()=>fight.mode==='stun'?'Vite, touche Pixelor : il est tout pixelisé !':fight.mode==='q'?'Réponds pour recharger ton épée':fight.mode==='intro'?'Pixelor sort de sa grotte en sautillant…':
  fight.ph===0&&PXF.cell?`Frappe le tas de neige en ${pxCellName(PXF.cell)}`:PX.fight.phases[fight.ph].hint,
 start(){PX.lair.openDoor();NOYAU.PXM.g.visible=true;NOYAU.PXM.g.scale.setScalar(1.4);PXF.p.copy(pxG(PXW.LR[0]+6,PXW.LR[1]));PXF.st='intro';PXF.t=0;pxGridLayout();pxGridShow(false);
  say('Pixelor : « Bloup-bloup ! Mes puces lumineuses ! Elles clignotent si joliment… » Il saute sur sa grande grille. Attrape-le !',true);MSFX.bloup()},
 stun(on){},
 ouch(){NOYAU.PXM.sq=1.3;MSFX.bloup();pxFire(PXF.p.clone().add(pxV(0,1.8,0)),24,5);floatText(pick(['Bloup ! Ça chatouille !','Pixel-aïe !','Hi hi, mes cubes !']),PXF.p.clone().add(pxV(0,3.6,0)),'#ff8fdc')},
 upd(dt,t){
  if(fight.mode==='win')return;const E=NOYAU.PXM;E.g.position.copy(PXF.p);
  if(fight.mode==='intro'){PXF.t+=dt;const to=pxG(PXW.G[0]-5,PXW.G[1]);PXF.p.lerp(to,Math.min(1,dt*1.5));E.anim(dt,t,{hop:9,talk:PXF.t<2});if(PXF.t>3.6)fightPhase();return}
  if(fight.mode==='stun'||fight.mode==='q'){E.g.visible=true;PXF.t+=dt;E.anim(dt,t,{px:fight.mode==='stun'&&PXF.t<1.2?1:.15,dizzy:1});
   E.g.rotation.y+=dt*2;if(Math.random()<dt*.5)floatText(pick(['Je suis tout en pixels…','Bloup… ça tourne…','Mes cubes !']),PXF.p.clone().add(pxV(0,3.6,0)),'#ff8fdc');return}
  E.anim(dt,t,{hop:PXF.st==='throw'?0:6,talk:Math.sin(t*2)>.5,happy:1});E.g.rotation.y=Math.atan2(me.p.x-PXF.p.x,me.p.z-PXF.p.z);
 },
 phases:[
  {intro:'Phase 1 : cache-cache sur la grille ! Écoute la case où Pixelor se cache et frappe le bon tas de neige.',hint:'Frappe le tas de neige où se cache Pixelor',nope:'Il n’est pas là !',
   begin(){pxHide()},again(){pxHide()},
   strike(R){if(PXF.st!=='hide'||me.monHit)return false;let best=null,bd=1e9;for(const M of PXW.mounds){if(!M.use||M.dug||!M.g.visible)continue;const d=Math.hypot(M.g.position.x-me.p.x,M.g.position.z-me.p.z);if(d<R+.9&&d<bd){bd=d;best=M}}
    if(!best)return false;me.monHit=true;MSFX.dig();burst(best.g.position.clone().add(pxV(0,.8,0)),0xe8f6ff,20,4);
    if(best.c===PXF.cell[0]&&best.r===PXF.cell[1]){best.dug=true;best.g.visible=false;PXF.p.copy(best.g.position);MSFX.boo();floatText('BOUH !',PXF.p.clone().add(pxV(0,2.6,0)),'#ff8fdc');
     pxScare('« Bouh ! » … Pixelor a eu peur de son propre « bouh » : il se pixelise ! Vite, touche-le !');return true}
    PXF.miss++;best.wig=1;NOYAU.SFX.no();floatText(`${PX_LET[best.c]}${best.r+1} : raté, hi hi !`,best.g.position.clone().add(pxV(0,2.2,0)),'#ff8fdc');
    say(`Hi hi ! Ici, c’est ${pxCellName([best.c,best.r])}. Pixelor est en ${pxCellSay(PXF.cell)} !`,true);
    if(PXF.miss>=(AGE()<=6?1:2))for(const S of PXW.signs)S.hl=(S.col&&S.i===PXF.cell[0])||(!S.col&&S.i===PXF.cell[1])?1:0;return true},
   upd(dt,t){for(const S of PXW.signs)S.glow.material.opacity=S.hl?.25+Math.sin(t*6)*.2:0;for(const M of PXW.mounds){if(!M.use||M.dug)continue;M.wig=Math.max(0,M.wig-dt*2);const me_=PXF.cell&&M.c===PXF.cell[0]&&M.r===PXF.cell[1];
    M.g.rotation.z=(M.wig+(me_&&PXF.miss>=(AGE()<=6?2:3)?.6:0))*Math.sin(t*20)*.15;if(me_&&Math.random()<dt*(AGE()<=6?.35:.15))floatText('hi hi…',M.g.position.clone().add(pxV(0,1.6,0)),'#ff8fdc')}}},
  {intro:'Phase 2 : Pixelor lance des cubes rebondissants ! Renvoie-les-lui avec ton épée.',hint:'Frappe ses cubes pour les lui renvoyer',nope:'Renvoie-lui ses cubes !',
   begin(){pxGridShow(true,false);PXF.p.copy(pxG(PXW.G[0]-6,PXW.G[1]));NOYAU.PXM.g.visible=true;PXF.st='throw';PXF.back=0;PXF.throwT=1.5;pxCubesClear()},
   again(){PXF.st='throw';PXF.back=0;PXF.throwT=1.5;pxCubesClear()},
   strike(R){for(const c of PXF.cubes){if(c.st!=='go')continue;if(Math.hypot(c.m.position.x-me.p.x,c.m.position.z-me.p.z)<R+1.3){c.st='back';c.t=0;me.monHit=true;NOYAU.SFX.hit();floatText('Paf !',c.m.position.clone().add(pxV(0,1.5,0)),'#ffe14d');return true}}return false},
   upd(dt,t){PXF.throwT-=dt;if(PXF.throwT<=0&&PXF.cubes.filter(c=>c.st==='go').length<(AGE()<=6?1:2)){PXF.throwT=AGE()<=6?3.2:2.4;pxCubeThrow()}
    for(let i=PXF.cubes.length-1;i>=0;i--){const c=PXF.cubes[i];c.t+=dt;
     if(c.st==='go'){c.m.position.addScaledVector(c.v,dt);c.m.position.y=H(c.m.position.x,c.m.position.z)+.6+Math.abs(Math.sin(c.t*5))*1.2;c.m.rotation.x+=dt*4;
      if(Math.hypot(c.m.position.x-me.p.x,c.m.position.z-me.p.z)<1.1){const d=me.p.clone().sub(c.m.position);d.y=0;me.p.addScaledVector(d.normalize(),1.2);NOYAU.SFX.boing();floatText('Bloup !',me.p.clone().add(pxV(0,2.4,0)),'#ff8fdc');c.st='pop'}
      if(c.t>9)c.st='pop'}
     else if(c.st==='back'){const to=PXF.p.clone().add(pxV(0,1.6,0));c.m.position.lerp(to,Math.min(1,dt*5));c.m.rotation.y+=dt*10;
      if(c.m.position.distanceTo(to)<.8){c.st='pop';PXF.back++;NOYAU.PXM.sq=1;floatText('Bloup !',to.clone().add(pxV(0,1.5,0)),'#ffe14d');
       if(PXF.back>=(AGE()<=6?1:2)){pxCubesClear();pxScare('Son cube lui revient sur le nez ! Pixelor a si peur qu’il se pixelise. Vite, touche-le !');return}}}
     if(c.st==='pop'){pxFire(c.m.position.clone(),10,3);scene.remove(c.m);PXF.cubes.splice(i,1)}}}},
  {intro:'Phase 3 : Pixelor dessine la moitié de son portrait sur la grille. Complète-le dans le miroir !',hint:'Complète le portrait de Pixelor dans le miroir',nope:'Complète d’abord son portrait !',
   begin(){pxCubesClear();pxGridShow(false);NOYAU.PXM.g.visible=true;px3Portrait()},again(){px3Portrait()},
   upd(dt,t){const Y=PXW.fsym;Y.upd(dt,t);if(NOYAU.state!=='play')return;const r=Y.step(me.p);
    if(r==='bad'){floatText('Hi hi ! Pas le reflet !',me.p.clone().add(pxV(0,2.6,0)),'#ff8fdc');if(Y.mis>=(AGE()<=6?2:3))Y.help()}
    else if(r==='done'){NOYAU.SFX.unlock();for(const T of Y.tiles)if(T.m.visible&&(T.lit||T.on))burst(T.m.position.clone().add(pxV(0,.6,0)),0xff5fc8,8,3);
     setTimeout(()=>{if(fight.on&&fight.mode==='act')pxScare('Pixelor : « C’est moi ! Que je suis beau ! » Il rit tellement qu’il se pixelise ! Vite, touche-le !')},700)}}}
 ],
 win(done){
  pxCubesClear();PXW.fsym.g.visible=false;pxGridShow(false);NOYAU.PXM.g.visible=true;burst(PXF.p.clone().add(pxV(0,2,0)),0xff8fdc,90,9);setTimeout(()=>{bigText('Gagné !');pxFire(PXF.p.clone().add(pxV(0,3,0)),60,7)},700);
  PX.s.friend=true;PX.s.date=today();NOYAU.SAVE.stars+=25;save();updHUD();
  say('Pixelor (tout content) : « Bloup ! Tu m’as eu ! Pardon pour les satellites… je voulais juste jouer avec leurs petites lumières. »',true);
  setTimeout(()=>pxRewardFilm(done),4500);
 }
};
function px3Portrait(){const[W,R]=AGE()<=6?[2,3]:[3,4];const faces=W===2?[[[0,0],[1,1],[0,2]],[[1,0],[0,1],[1,2]]]:[[[1,3],[2,1],[0,0],[1,0]],[[2,3],[1,1],[0,1],[2,0]],[[0,3],[2,2],[1,0],[2,0]]];
 PXW.fsym.setup(W,R,pick(faces));PXW.fsym.g.visible=true;PXF.st='draw';PXF.p.copy(pxG(PXW.G[0]-8,PXW.G[1]));MSFX.bloup();
 say('Pixelor : « Regarde mon portrait ! » Il n’en a dessiné que la moitié. Allume le reflet de l’autre côté de la ligne dorée !',true)}
PX.fightAsk=onOk=>pxAsk({kind:['m','sp','g'][fight.ph],i:2,title:'⚡ Recharge ton épée : réponds juste !'},onOk);

function pxRewardFilm(done){
 const v=pxV,E=NOYAU.PXM;const C=pxG(PXW.G[0]+4,PXW.G[1]);E.g.position.copy(pxG(C.x-1,C.z-3.5));E.g.rotation.y=Math.atan2(9,8.5);E.px=0;E.flip=0;let fire=0,sat=0;
 PXW.sats.forEach((S,i)=>{S.g.position.copy(C.clone().add(v(-4,3+i*.4,(i-1)*4)));S.g.rotation.set(0,Math.PI/2,0);S.dish.visible=S.ant.visible=true;S.light(.5)});
 playFilm([
  {d:5,on(){say('Pixelor rend les trois puces lumineuses : une, deux, trois ! Les satellites se rallument… bip bip !');MSFX.bloup()},
   upd(k,dt){const t=performance.now()/1000;E.anim(dt,t,{hop:6,happy:1,talk:k<.5});PXW.sats.forEach((S,i)=>{if(k>.25+i*.2&&S.lit<1){S.light(1);NOYAU.SFX.star();burst(S.g.position.clone(),0x52ff8a,24,4)}S.g.rotation.y+=dt*.6})},
   cam:k=>[C.clone().add(v(8,3.5,5)),C.clone().add(v(-3,2.5,-1))],snap:true},
  {d:5,on(){MSFX.fire();say('Les satellites repartent tourner dans le ciel… et Pixelor lance un feu d’artifice de pixels pour toi !')},
   upd(k,dt){const t=performance.now()/1000;E.anim(dt,t,{hop:9,happy:1});PXW.sats.forEach((S,i)=>{S.g.position.y+=dt*(4+i)});
    if(fire<5&&k>fire*.18){fire++;MSFX.fire();pxFire(C.clone().add(v(-6+Math.random()*4,12+Math.random()*4,(Math.random()-.5)*10)),50,8)}},
   cam:k=>[C.clone().add(v(14,2,0)),C.clone().add(v(-6,6+k*6,0))],snap:true},
  {d:4.4,on(){say('Et un petit cadeau : un mini-satellite rien qu’à toi ! Il va tourner autour de toi, sur toutes les planètes. Pixelor est ton ami !');setTimeout(()=>{sat=1;NOYAU.SFX.power();NOYAU.PXSAT.g.visible=true},700)},
   upd(k,dt){const t=performance.now()/1000;E.anim(dt,t,{happy:1,talk:k<.6});if(sat){const to=me.p.clone().add(v(Math.cos(t*2)*1.4,2.6,Math.sin(t*2)*1.4));NOYAU.PXSAT.g.position.lerp(to,Math.min(1,dt*3));NOYAU.PXSAT.g.rotation.y+=dt*2}},
   cam:k=>[me.p.clone().add(v(-4,2.4,4)),me.p.clone().add(v(0,1.8,0))],snap:true}
 ],()=>{fight.on=false;pxPlace();pxSatsPlace();PX.lair.openDoor(true);
  showFriendCard(PX,()=>showTeaser(PX.next,()=>{done();
   say('Pixelor est ton ami : il t’attend devant sa grotte, à l’ouest. Touche-le pour un feu d’artifice de pixels ! Ton mini-satellite te suit partout.')}))});
}

let pxIdle=0,pxSnoreT=0;
PX.upd=(dt,t)=>{
 if(!IS_SAT)return;const E=NOYAU.PXM;
 if(film.on)return;
 const tr=pxTrial();if(tr!==PXS.round){PXS.round=tr;PXS.ann=false;if(tr===1)px1Setup();if(tr===2)px2Setup();if(tr===3)px3Setup();if(tr!==3&&!fight.on)pxGridShow(false)}
 if(tr&&!PXS.ann&&!PXS.asking&&NOYAU.state==='play'&&!NOYAU.cut){const c=[0,PXW.S1,PXW.SYM,PXW.G][tr];if(Math.hypot(me.p.x-c[0],me.p.z-c[1])<16){PXS.ann=true;if(tr===1)px1Say();if(tr===2)px2Say();if(tr===3)px3Next()}}
 px1Upd(dt,t);px2Upd(dt,t);px3Upd(dt,t);pxWallsUpd(dt,t);
 if(!PX.s.friend)PXW.sats.forEach(S=>{S.g.position.y=S.base.y+Math.sin(t*1.5+S.i)*.08});else PXW.sats.forEach(S=>{S.g.rotation.y+=dt*.3});
 const fon=fight.on&&fight.m===PX;if(fon)return;
 const L=PXW.lair;if(!PX.s.friend)L.setSlots(monCrys(PX));L.glow.material.opacity=.18+Math.sin(t*3)*.08;
 const near=Math.hypot(me.p.x-PXW.LR[0],me.p.z-PXW.LR[1])<40;
 if(PX.s.film&&!PX.s.friend){const se=monSession(PX);E.g.visible=true;E.g.position.copy(pxHome());
  if(se===1.5){E.anim(dt,t,{px:.08});pxSnoreT+=dt;if(pxSnoreT>4&&near){pxSnoreT=0;MSFX.snore();floatText('Z z z… bloup…',E.g.position.clone().add(pxV(0,3.6,0)),'#fff')}}
  else{E.anim(dt,t,{hop:4,talk:Math.sin(t*.7)>.8});if(Math.random()<dt*.08&&near){MSFX.bloup();floatText(pick(['Mes petites lumières !','Bloup-bloup !','Hi hi !']),E.g.position.clone().add(pxV(0,3.6,0)),'#ff8fdc')}}}
 else if(PX.s.friend){E.anim(dt,t,{happy:1,hop:near?4:0,talk:pxIdle<1.2});pxIdle+=dt;if(pxIdle>14&&NOYAU.state==='play'&&near){pxIdle=0;E.talkT=1.2;MSFX.bloup();floatText(pick(['Bloup !','Un feu d’artifice ?','Bip bip !']),E.g.position.clone().add(pxV(0,3.6,0)),'#ff8fdc')}}
 if(PX.s.film&&!PX.s.friend&&NOYAU.state==='play'&&!NOYAU.cut&&monSession(PX)===2&&!pxWallNext()&&!me.car&&Math.hypot(me.p.x-PXW.G[0],me.p.z-PXW.G[1])<10)fightStart(PX);
};

PX.daily={n:'Pixelor',e:'👾',ball:0xff8fdc,
 hello:'Pixelor : « Boss du jour ! Bloup-bloup ! » Frappe-le quand il se pixelise !',
 stun:['Pixelor se pixelise ! Vite, frappe !','Il est tout en cubes ! Maintenant !','« Bouh ! … Aaah ! » Il a peur de lui-même : vas-y !'],win:'Pixelor lance un feu d’artifice de pixels : « Bravo, chevalier ! »',
 hitT:'Frappe Pixelor, il se pixelise !',waitT:'Pixelor : attends qu’il se pixelise',goT:'Va jouer avec Pixelor, le boss du jour',stepT:'Bats Pixelor, le boss du jour : frappe-le quand il se pixelise',
 G:null,make(){if(!this.G){const E=makePixelor();E.g.scale.setScalar(1.1);this.G=E}return this.G},
 upd(dt,t,phase){const E=this.G;if(!E)return;E.anim(dt,t,{px:phase==='dizzy'?.35:0,dizzy:phase==='dizzy',hop:phase==='spin'?0:5,talk:phase!=='dizzy'&&Math.sin(t*2)>.5});
  if(phase==='spin')E.g.rotation.y+=dt*9;else E.g.rotation.y=Math.atan2(me.p.x-tm.p.x,me.p.z-tm.p.z)}};
jeuTest({PXT,PXW,PXF,get pxTrial(){return pxTrial()},px1Hit,px1Setup,px2Setup,px3Dig,px3Next,pxWallHit,pxWallNext,pxHide,pxCellPos,pxCellOf,pxGeo,pxSymQ,pxFire});

const bmG=(u,v,h=0)=>bmV(TITAN[0]+u,titanH(u,v)+h,TITAN[1]+v);
const bmD=(p,u,v)=>Math.hypot(p.x-TITAN[0]-u,p.z-TITAN[1]-v);
function makeBrumax(o={}){
 const g=new THREE.Group(),B=new THREE.Group();g.add(B);
 const fm=new THREE.MeshLambertMaterial({color:o.col||0xffb35c,emissive:o.em||0x7a3a08,transparent:true,opacity:1}),fd=new THREE.MeshLambertMaterial({color:o.dark||0xf08f3a,emissive:0x6a2c06,transparent:true,opacity:1});
 const white=lam(0xffffff,{emissive:0x555555}),black=lam(0x15131c),pink=new THREE.MeshLambertMaterial({color:0xff8f8f,transparent:true,opacity:1}),scarf=new THREE.MeshLambertMaterial({color:o.scarf||0x3f7fe0,transparent:true,opacity:1});
 const balls=[[0,1.5,0,1.35,fm],[-1.05,1.25,0,.95,fm],[1.05,1.25,0,.95,fm],[-.6,2.3,-.1,.85,fm],[.6,2.35,-.1,.9,fm],[0,2.75,-.2,.75,fm],[-1.5,.8,-.1,.6,fd],[1.5,.8,-.1,.6,fd],[0,.7,.2,.95,fd],[-.7,.55,-.3,.7,fd],[.7,.55,-.3,.7,fd]].map(([x,y,z,r,m],i)=>{const b=new THREE.Mesh(new THREE.SphereGeometry(r,14,11),m);b.position.set(x,y,z);b.castShadow=true;b.userData={x,y,z,i};B.add(b);return b});
 const eyes=[-1,1].map(s=>{const e=new THREE.Group();e.position.set(.48*s,1.95,1.12);B.add(e);const w=new THREE.Mesh(new THREE.SphereGeometry(.34,14,12),white);w.scale.set(1,1.2,.6);e.add(w);
  const p=new THREE.Mesh(new THREE.SphereGeometry(.17,10,8),black);p.position.z=.2;e.add(p);const gl=new THREE.Mesh(new THREE.SphereGeometry(.7,12,10),glowM(0xfff0a0,.35));e.add(gl);return{e,w,p,gl,s}});
 const cheeks=[-1,1].map(s=>{const c=new THREE.Mesh(new THREE.SphereGeometry(.26,10,8),pink);c.position.set(.95*s,1.45,1.02);c.scale.z=.5;B.add(c);return c});
 const mouth=new THREE.Mesh(new THREE.SphereGeometry(.2,12,8),black);mouth.position.set(0,1.38,1.28);B.add(mouth);
 const sc=new THREE.Mesh(new THREE.TorusGeometry(1.3,.17,8,24),scarf);sc.rotation.x=Math.PI/2-.05;sc.position.y=.62;B.add(sc);
 const tail=new THREE.Mesh(new THREE.BoxGeometry(.32,.9,.12),scarf);tail.position.set(.85,.25,1.1);tail.rotation.z=.2;B.add(tail);
 const stars=new THREE.Group();stars.position.y=4;g.add(stars);stars.visible=false;for(let i=0;i<4;i++){const s=new THREE.Mesh(starGeo,starMat);s.scale.setScalar(.45);const a=i*Math.PI/2;s.position.set(Math.sin(a)*1.1,0,Math.cos(a)*1.1);stars.add(s)}
 const E={g,B,balls,eyes,mouth,stars,k:1,sq:0,talkT:0,puff:0};
 E.anim=(dt,t,o={})=>{
  E.sq=Math.max(0,E.sq-dt*2.5);E.talkT=Math.max(0,E.talkT-dt);E.k=lerp(E.k,o.k==null?1:o.k,Math.min(1,dt*5));E.puff=lerp(E.puff,o.puff||0,Math.min(1,dt*4));
  for(const m of[fm,fd,pink,scarf]){m.opacity=.12+E.k*.88;m.depthWrite=E.k>.6}
  for(const b of balls){const u=b.userData;b.position.set(u.x*(1+E.puff*.12)+Math.sin(t*1.7+u.i)*.05,u.y+Math.sin(t*2.1+u.i*1.7)*.06,u.z);b.castShadow=E.k>.6}
  B.position.y=.25+Math.sin(t*1.8)*.15+(o.hop?Math.abs(Math.sin(t*o.hop))*.5:0);B.rotation.z=o.dizzy?Math.sin(t*5)*.16:Math.sin(t*1.3)*.03;
  B.scale.set(1+E.sq*.2+E.puff*.14,1-E.sq*.22+E.puff*.06,1+E.sq*.2+E.puff*.1);
  for(const c of cheeks)c.scale.set(1+E.puff*1.4,1+E.puff*1.4,.5+E.puff*.9);
  const talk=o.talk||E.talkT>0;mouth.scale.set(o.blow?1.5:1,o.blow?1.6:talk?.5+Math.abs(Math.sin(t*13))*.9:o.happy?.7:.45,.6);
  for(const e of eyes){const bl=Math.sin(t*.9+1)>.985?.15:1;e.e.scale.set(1,(o.sleep?.12:bl),1);e.gl.material.opacity=o.sleep?0:.18+(1-E.k)*.5+Math.sin(t*5)*.08;e.p.position.x=o.dizzy?Math.sin(t*9+e.s)*.12:0;e.p.position.y=o.dizzy?Math.cos(t*9+e.s)*.12:0}
  stars.visible=!!o.dizzy;stars.rotation.y+=dt*3;
 };
 E.anim(.01,0);return E;
}
function makeGivron(o={}){
 const g=new THREE.Group(),B=new THREE.Group();g.add(B);const s=o.kind==='petit'?.62:1;B.scale.setScalar(s);
 const ice=lam(o.col||0xbfeaff,{emissive:0x1f4a66,flatShading:true}),deep=lam(0x7cc4ec,{flatShading:true}),white=lam(0xffffff),black=lam(0x15131c),sc=lam(o.scarf||0xff6f61),nose=lam(0xff9ab0);
 const body=mesh(new THREE.IcosahedronGeometry(.62,1),ice,0,.85,0,B);body.scale.set(1,1.1,.9);
 for(const k of[-1,1]){mesh(new THREE.SphereGeometry(.17,8,6),deep,.24*k,.18,.05,B);const a=mesh(new THREE.CapsuleGeometry(.09,.3,3,6),deep,.66*k,.85,.05,B);a.rotation.z=.6*k}
 mesh(new THREE.TorusGeometry(.42,.1,6,14),sc,0,1.28,0,B).rotation.x=Math.PI/2;
 const head=new THREE.Group();head.position.y=1.65;B.add(head);mesh(new THREE.IcosahedronGeometry(.5,1),ice,0,0,0,head);
 for(const k of[-1,1]){mesh(new THREE.SphereGeometry(.13,10,8),white,.18*k,.06,.4,head);mesh(new THREE.SphereGeometry(.07,8,6),black,.18*k,.06,.5,head)}
 mesh(new THREE.SphereGeometry(.09,8,6),nose,0,-.09,.5,head);const mouth=mesh(new THREE.SphereGeometry(.07,8,6),black,0,-.24,.42,head);mouth.scale.z=.5;
 for(let i=0;i<4;i++){const c=mesh(new THREE.ConeGeometry(.1,.34,5),deep,Math.sin(i*1.57+.78)*.22,.52,Math.cos(i*1.57+.78)*.22,head);c.rotation.set(Math.cos(i*1.57+.78)*.4,0,-Math.sin(i*1.57+.78)*.4)}
 if(o.kind==='papa')for(const k of[-1,1]){const m=mesh(new THREE.ConeGeometry(.08,.42,5),white,.17*k,-.18,.46,head);m.rotation.z=Math.PI/2*k+.25*k}
 if(o.kind==='maman'){mesh(new THREE.SphereGeometry(.53,12,8,0,Math.PI*2,0,Math.PI/2),lam(0xc77dff),0,.1,-.03,head);mesh(new THREE.SphereGeometry(.15,8,6),white,0,.68,-.03,head)}
 const E={g,B,head,mouth,s,snz:0,hopT:0,p:g.position};
 E.sneeze=(quiet)=>{if(E.snz>0)return;E.snz=1.3;E.quiet=quiet};
 E.anim=(dt,t,o={})=>{
  if(E.snz>0){const a=E.snz;E.snz-=dt;const k=1.3-E.snz;head.rotation.x=k<.8?-k*.7:Math.max(0,1.1-(k-.8)*2.4);if(a>.5&&E.snz<=.5){const p=g.position.clone().add(bmV(Math.sin(g.rotation.y)*.8,1.6*s,Math.cos(g.rotation.y)*.8));burst(p,0xffffff,26,4);bmFlakes(p,12);if(!E.quiet)MSFX.tchoum();floatText('Atchoum !',p.clone().add(bmV(0,1,0)),'#dff4ff')}}
  else head.rotation.x=0;
  B.position.y=o.hop?Math.abs(Math.sin(t*o.hop+s))*.35:o.shiver?0:Math.sin(t*2+s*3)*.03;B.rotation.z=o.shiver?Math.sin(t*34)*.03:o.happy?Math.sin(t*6)*.08:0;
  mouth.scale.y=o.talk?.6+Math.abs(Math.sin(t*13)):E.snz>.5?1.8:.7};
 return E;
}
function bmFlakes(p,n=12,r=1.6){for(let i=0;i<n&&BM_FL.length<160;i++){const m=new THREE.Mesh(BM_FLG,BM_FLM);m.position.copy(p).add(bmV((Math.random()-.5)*r*2,Math.random()*1.4,(Math.random()-.5)*r*2));scene.add(m);BM_FL.push({m,t:0,life:2.4+Math.random()*1.4,a:Math.random()*6,g:p.y-2.2})}}
const BM_TEX=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),g=x.createRadialGradient(32,32,2,32,32,31);g.addColorStop(0,'rgba(255,255,255,.95)');g.addColorStop(.5,'rgba(255,255,255,.55)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,64,64);return new THREE.CanvasTexture(c)})();
function makePuff(s=1,col=0xffc27a){
 const g=new THREE.Group(),mat=new THREE.SpriteMaterial({map:BM_TEX,color:col,transparent:true,opacity:.92,depthWrite:false,fog:false});
 for(const[x,y,z,r]of[[0,1.7,0,5],[-1.3,1.2,.5,3.8],[1.3,1.3,-.4,3.9],[.2,2.9,.2,3.4],[0,.8,1,3.6]]){const q=new THREE.Sprite(mat);q.position.set(x*s,y*s,z*s);q.scale.setScalar(r*s);g.add(q)}
 const F={g,mat,s,st:'up',t:0,wig:0,u:0,v:0,dir:bmV(0,0,1)};
 F.place=(u,v)=>{F.u=u;F.v=v;F.st='up';F.t=0;F.wig=0;mat.opacity=.92;g.scale.setScalar(1);g.position.copy(bmG(u,v));g.visible=true};
 F.blow=from=>{F.st='go';F.t=0;F.dir.copy(g.position).sub(from).setY(0);if(F.dir.lengthSq()<.01)F.dir.set(0,0,1);F.dir.normalize();MSFX.brume()};
 F.upd=(dt,t)=>{if(!g.visible)return;F.wig=Math.max(0,F.wig-dt);
  if(F.st==='go'){F.t+=dt;g.position.addScaledVector(F.dir,dt*9);g.position.y+=dt*2;g.scale.setScalar(1+F.t*1.1);mat.opacity=Math.max(0,.92-F.t*1.1);if(F.t>.85)g.visible=false}
  else{const d=g.position.distanceTo(camera.position);mat.opacity=.92*clamp((d-3)/5,.12,1)}
  if(F.st==='up')g.position.x=TITAN[0]+F.u+Math.sin(t*.8+F.v)*.15+(F.wig>0?Math.sin(t*30)*.18:0)};
 return F;
}
function bmTag(w=2.2,h=1){const c=document.createElement('canvas');c.width=256;c.height=Math.round(256*h/w);const x=c.getContext('2d'),tx=new THREE.CanvasTexture(c);const s=new THREE.Sprite(new THREE.SpriteMaterial({map:tx,transparent:true,depthTest:false,fog:false}));s.scale.set(w,h,1);s.renderOrder=9;
 const T={s,txt:null,set(txt,bg='#26214d',fg='#fff'){if(T.txt===txt+bg)return;T.txt=txt+bg;x.clearRect(0,0,c.width,c.height);x.fillStyle=bg;x.beginPath();x.roundRect?x.roundRect(4,4,c.width-8,c.height-8,30):x.rect(4,4,c.width-8,c.height-8);x.fill();x.fillStyle=fg;x.textAlign='center';x.textBaseline='middle';
  let f=Math.round(c.height*.62);do{x.font=`700 ${f}px Fredoka,sans-serif`;f-=4}while(f>18&&x.measureText(txt).width>c.width-34);x.fillText(txt,c.width/2,c.height/2+4);tx.needsUpdate=true}};return T}
function makeBarque(){
 const g=new THREE.Group(),wood=lam(0xf4efe6),red=lam(0xff6f61),blue=lam(0x3b2f7a);
 const h=mesh(new THREE.SphereGeometry(1.5,18,10,0,Math.PI*2,Math.PI/2,Math.PI/2),red,0,1,0,g);h.scale.set(.85,.75,1.5);
 const rim=mesh(new THREE.TorusGeometry(1.5,.14,8,28),wood,0,1,0,g);rim.rotation.x=Math.PI/2;rim.scale.set(.85,1.5,1);
 const flo=mesh(new THREE.CircleGeometry(1.4,20),lam(0xd9bd90),0,.55,0,g);flo.rotation.x=-Math.PI/2;flo.scale.set(.85,1.5,1);
 const sail=new THREE.Group();g.add(sail);mesh(new THREE.CylinderGeometry(.07,.07,4,8),wood,0,2.5,.5,sail);
 const sh=new THREE.Shape();sh.moveTo(0,0);sh.lineTo(0,3);sh.quadraticCurveTo(1.9,1.2,2,0);sh.closePath();
 const sm=mesh(new THREE.ShapeGeometry(sh,8),lam(0xffe14d,{side:THREE.DoubleSide,emissive:0xa87c00}),.06,1.35,.5,sail);sm.rotation.y=Math.PI/2+.35;const st=new THREE.Mesh(starGeo,starMat);st.scale.setScalar(.9);st.position.set(.25,2.2,-.05);st.rotation.y=Math.PI/2+.35;sail.add(st);sail.visible=false;
 return{g,sail};
}
const BMT=BM.s.tr;
const bmTrial=()=>!BM.s.film||BM.s.friend?0:!BM.s.crys[0]?1:!BM.s.crys[1]?2:!BM.s.crys[2]?3:0;
BM.ready=()=>IS_SAT&&WS.intro&&monAfter(PX)&&!AXV.on&&!tour.on&&!boss.on&&!cine.on;
function bmAsk(o,done){BMS.asking=true;askQ(Object.assign({easy:false},o,{done:first=>{BMS.asking=false;NOYAU.SAVE.stars+=first?3:1;updHUD();done&&done(first)}}))}
const bmLv=()=>AGE()<=6?0:AGE()<=8?1:2;

const BMW={PAD:[12,14],SHIP:[0,-46],LAND:[0,-37],VIL:[0,-16],FOG:[-34,-14],L:TI_LAKES[0],DA:[10.5,6],DB:[49.5,6],RAIN:[-24,16],LR:[0,53],AR:[2,33],
 PUFFS:[[-40,-24],[-29,-26],[-45,-13],[-24,-12],[-37,-4],[-28,-1],[-35,-14]],TANKS:[[-31,10],[-17,11],[-24,25]],LANT:[[-6,-20],[6,-20],[0,-9]],CLOUDS:[[-13,29],[14,28],[1,18]],
 BUOYS:[[20,15],[30,-5],[40,14]],puffs:[],kids:[],crew:[],drops:[],tanks:[],lant:[],clouds:[],buoys:[],fp:[]};
const BMF={p:bmV(0,0,0),st:'',t:0,hid:0,miss:0,waves:[],back:0,slots:[0,1,2],swaps:[],good:0,fog:0};
let BMM=null,BMSAIL=null,BMSHIP=null,BMBALL=null,BMBUCK=null,BMTAG=null,BMDOCKT=null,BMAMB=null,BMR=null;
const bmSky={k:0,force:null};
if(IS_SAT){
 const u=window.__sky.material.uniforms;bmSky.h0=u.h.value.clone();bmSky.t0=u.t.value.clone();u.h.value=bmSky.h0.clone();u.t.value=bmSky.t0.clone();
 Object.assign(bmSky,{f0:scene.fog.color.clone(),n0:scene.fog.near,r0:scene.fog.far,he0:hemi.color.clone(),hg0:hemi.groundColor.clone(),hi0:hemi.intensity,s0:sun.color.clone(),si0:sun.intensity,O:new THREE.Color(0xdf9a4a),T:new THREE.Color(0xc27a34)});
 bmSky.OS=bmSky.O.clone().convertLinearToSRGB();bmSky.TS=bmSky.T.clone().convertLinearToSRGB();
}
function bmSkyUpd(dt,snap){
 if(!IS_SAT)return;const on=bmSky.force!=null?bmSky.force:onTitan();const k=on?1:0;if(bmSky.k===k&&!on)return;bmSky.k=k;
 const u=window.__sky.material.uniforms,S=bmSky;skyGroup.visible=!on;SAT_CHUNKS.visible=!on;
 if(!on){u.h.value.copy(S.h0);u.t.value.copy(S.t0);scene.fog.color.copy(S.f0);scene.fog.near=S.n0;scene.fog.far=S.r0;hemi.color.copy(S.he0);hemi.groundColor.copy(S.hg0);hemi.intensity=S.hi0;sun.color.copy(S.s0);sun.intensity=S.si0;return}
 u.h.value.copy(S.OS);u.t.value.copy(S.TS);scene.fog.color.copy(S.O);BMF.fog=lerp(BMF.fog,fight.on&&fight.m===BM&&fight.mode!=='win'?1:0,Math.min(1,(dt||0)*2));
 scene.fog.near=lerp(20,11,BMF.fog);scene.fog.far=lerp(86,48,BMF.fog);hemi.color.setHex(0xffdcae);hemi.groundColor.setHex(0x7a4a22);hemi.intensity=1.25;sun.color.setHex(0xffc98a);sun.intensity=1.15;
}
if(IS_SAT){
 {const n=96,sz=210,g=new THREE.PlaneGeometry(sz,sz,n,n);g.rotateX(-Math.PI/2);const p=g.attributes.position,col=new Float32Array(p.count*3),c=new THREE.Color(),a=new THREE.Color(0xd08a45),b=new THREE.Color(0xe9b06a),d=new THREE.Color(0x8f5426);
  for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i),h=titanH(x,z);p.setY(i,h);c.copy(a).lerp(b,.5+.5*Math.sin(x*.13+Math.sin(z*.1)*2));let q=0;for(const[u,v,r]of TI_LAKES){const e=Math.hypot(x-u,z-v);if(e<r+4)q=Math.max(q,clamp((r+4-e)/4,0,1))}c.lerp(d,q*.8);col.set([c.r,c.g,c.b],i*3)}
  g.setAttribute('color',new THREE.BufferAttribute(col,3));g.computeVertexNormals();const m=new THREE.Mesh(g,new THREE.MeshLambertMaterial({vertexColors:true,flatShading:true}));m.position.set(TITAN[0],0,TITAN[1]);m.receiveShadow=true;scene.add(m)}
 for(const[u,v,r]of TI_LAKES){const l=new THREE.Mesh(new THREE.CircleGeometry(r+.4,48),new THREE.MeshLambertMaterial({color:0x4a3550,emissive:0x2a1a34}));l.rotation.x=-Math.PI/2;l.position.set(TITAN[0]+u,-.28,TITAN[1]+v);l.receiveShadow=true;scene.add(l);
  for(let k=0;k<3;k++){const w=new THREE.Mesh(new THREE.RingGeometry(r*(.3+k*.22),r*(.3+k*.22)+.12,40),new THREE.MeshBasicMaterial({color:0xe9b27a,transparent:true,opacity:.18,depthWrite:false}));w.rotation.x=-Math.PI/2;w.position.set(TITAN[0]+u,-.25,TITAN[1]+v);scene.add(w)}}
 {const im=new THREE.InstancedMesh(new THREE.DodecahedronGeometry(.5,1),lam(0xf0d9b8),130),m=new THREE.Matrix4(),q=new THREE.Quaternion(),s=new THREE.Vector3();let i=0,sd=5;const rn=()=>(sd=(sd*9301+49297)%233280)/233280;
  while(i<130){const a=rn()*Math.PI*2,R=Math.sqrt(rn())*60,x=Math.cos(a)*R,z=Math.sin(a)*R;if(TI_LAKES.some(([u,v,r])=>Math.hypot(x-u,z-v)<r+.5)||Math.hypot(x,z+42)<6||Math.hypot(x-2,z-33)<11||Math.hypot(x+24,z-16)<9)continue;const k=.25+rn()*.9;s.set(k*1.3,k*.7,k);m.compose(bmG(x,z,.08),q,s);im.setMatrixAt(i++,m)}
  im.receiveShadow=true;scene.add(im)}
 BMSHIP=shipG.clone();BMSHIP.position.copy(bmG(...BMW.SHIP));BMSHIP.scale.setScalar(.62);scene.add(BMSHIP);{const c=bmG(...BMW.SHIP);addCol(c.x,c.z,3.8,'ship')}
 {const g=new THREE.Group();g.position.set(BMW.PAD[0],H(...BMW.PAD)+.3,BMW.PAD[1]);scene.add(g);const r=new THREE.Mesh(new THREE.RingGeometry(2.3,2.9,36),glowM(0xffa94a,.8));r.rotation.x=-Math.PI/2;g.add(r);
  const ball=new THREE.Mesh(new THREE.SphereGeometry(.8,18,14),lam(0xf0a040,{emissive:0x7a3a08}));ball.position.y=2.6;g.add(ball);const halo=new THREE.Mesh(new THREE.SphereGeometry(1,16,12),glowM(0xffb55a,.3));halo.position.y=2.6;g.add(halo);
  const T=bmTag(2.6,.9);T.set('Titan','#c05a10');T.s.position.y=4.1;g.add(T.s);g.visible=false;BMW.pad=g;BMW.ball=ball}
 for(const[u,v,r,a]of[[-8,-13,2.6,.7],[8,-13,2.6,-.7],[0,-26,3,0]]){const g=new THREE.Group();g.position.copy(bmG(u,v));g.rotation.y=a;scene.add(g);const d=mesh(new THREE.SphereGeometry(r,14,9,0,Math.PI*2,0,Math.PI/2),lam(0xd9f2ff,{emissive:0x24485e,flatShading:true}),0,-.1,0,g);d.scale.y=.85;
  const p=mesh(new THREE.CylinderGeometry(r*.4,r*.4,1.6,12,1,false,0,Math.PI*2),lam(0xbfe4f8,{flatShading:true}),0,.35,r*.85,g);p.rotation.x=Math.PI/2;const ho=new THREE.Mesh(new THREE.CircleGeometry(r*.3,14),new THREE.MeshBasicMaterial({color:0x2a2140}));ho.position.set(0,.4,r*.85+.82);g.add(ho);const c=bmG(u,v);addCol(c.x,c.z,r)}
 BMW.lant=BMW.LANT.map(([u,v],i)=>{const g=new THREE.Group();g.position.copy(bmG(u,v));scene.add(g);mesh(new THREE.CylinderGeometry(.1,.14,2.6,8),lam(0x5b4a8f),0,1.3,0,g);const cap=new THREE.Group();cap.position.y=2.9;g.add(cap);
  const gm=new THREE.MeshLambertMaterial({color:0x8a7a6a,emissive:0x000000}),l=mesh(new THREE.SphereGeometry(.42,14,10),gm,0,0,0,cap);mesh(new THREE.ConeGeometry(.5,.35,8),lam(0x3b2f7a),0,.5,0,cap);const gl=new THREE.Mesh(new THREE.SphereGeometry(.8,14,10),glowM(0xffd86a,.3));cap.add(gl);
  const L={g,cap,l,gl,i,lit:0};L.light=k=>{L.lit=k;gm.color.setHex(k?0xfff0a0:0x8a7a6a);gm.emissive.setHex(k?0xffc23d:0);gl.visible=!!k};L.light(0);return L});
 const mk=(kind,col,scarf)=>{const K=makeGivron({kind,col,scarf});scene.add(K.g);K.g.visible=false;return K};
 BMW.papa=mk('papa',0xaee2ff,0x3f7fe0);BMW.maman=mk('maman',0xcdf0ff,0xffc23d);
 BMW.kids=[[0xd6f4ff,0xff6f61],[0xc9e6ff,0x52d36b],[0xe6fbff,0xff8fdc]].map(([c,s],i)=>{const K=mk('petit',c,s);K.i=i;K.st='hide';K.t=0;return K});
 BMW.puffs=BMW.PUFFS.map(([u,v],i)=>{const F=makePuff(1.05);F.i=i;F.place(u,v);F.g.visible=false;scene.add(F.g);return F});
 for(const[u,v,a]of[[BMW.DA[0]+1.6,BMW.DA[1],0],[BMW.DB[0]-1.6,BMW.DB[1],Math.PI]]){const g=new THREE.Group();g.position.set(TITAN[0]+u,.02,TITAN[1]+v);g.rotation.y=a;scene.add(g);for(let k=0;k<5;k++)mesh(new THREE.BoxGeometry(.8,.12,2.6),lam(k%2?0xe8d2ae:0xd9bd90),-1.8+k*.9,0,0,g)}
 BMR=makeBarque();BMR.g.position.set(TITAN[0]+16,-.35,TITAN[1]+6);BMR.g.visible=false;scene.add(BMR.g);
 BMW.buoys=BMW.BUOYS.map(([u,v],i)=>{const g=new THREE.Group();g.position.set(TITAN[0]+u,-.1,TITAN[1]+v);scene.add(g);mesh(new THREE.TorusGeometry(1,.26,8,18),lam(0xff6f61),0,.1,0,g).rotation.x=Math.PI/2;mesh(new THREE.CylinderGeometry(.08,.08,2,6),lam(0xfff7ea),0,1.1,0,g);const s=new THREE.Mesh(starGeo,starMat);s.position.y=2.4;g.add(s);
  const gl=new THREE.Mesh(new THREE.CylinderGeometry(2.4,2.4,5,18,1,true),glowM(0xffe14d,.22));gl.position.y=2.4;g.add(gl);g.visible=false;return{g,s,gl,i,ok:false}});
 BMW.crew=[0,1,2,3,4].map(i=>{const K=mk(i===3?'papa':i===4?'maman':'petit',[0xd6f4ff,0xc9e6ff,0xe6fbff,0xaee2ff,0xcdf0ff][i],[0xff6f61,0x52d36b,0xff8fdc,0x3f7fe0,0xffc23d][i]);const T=bmTag(1.5,.68);K.tag=T;T.s.position.y=i<3?2.3:3.1;K.g.add(T.s);K.i=i;K.on=false;K.w=0;return K});
 BMDOCKT=bmTag(4.4,1.3);BMDOCKT.s.position.copy(bmG(BMW.DA[0]-1,BMW.DA[1]-4,3.6));scene.add(BMDOCKT.s);BMDOCKT.s.visible=false;
 {const gm=new THREE.MeshLambertMaterial({color:0x9fd8ff,emissive:0x2a6aa0,transparent:true,opacity:.9});BMW.drops=Array.from({length:12},(_,i)=>{const m=new THREE.Group();const s=new THREE.Mesh(new THREE.SphereGeometry(.36,12,10),gm);m.add(s);const c=new THREE.Mesh(new THREE.ConeGeometry(.27,.5,10),gm);c.position.y=.42;m.add(c);
   const sh=new THREE.Mesh(new THREE.CircleGeometry(.5,14),new THREE.MeshBasicMaterial({color:0x4a2a10,transparent:true,opacity:.35,depthWrite:false}));sh.rotation.x=-Math.PI/2;scene.add(m);scene.add(sh);m.visible=sh.visible=false;return{m,sh,i,v:0}})}
 BMW.tanks=BMW.TANKS.map(([u,v],i)=>{const g=new THREE.Group();g.position.copy(bmG(u,v));scene.add(g);mesh(new THREE.CylinderGeometry(1,1.15,1.7,16),lam([0xff8f61,0x52b8a0,0xb08aff][i]),0,.85,0,g);const w=mesh(new THREE.CylinderGeometry(.85,.85,.1,16),lam(0x9fd8ff,{emissive:0x2a6aa0}),0,.4,0,g);w.visible=false;
  const T=bmTag(3.4,1.1);T.s.position.y=3;g.add(T.s);T.s.visible=false;const r=new THREE.Mesh(new THREE.RingGeometry(1.7,2,28),glowM(0xffe14d,.6));r.rotation.x=-Math.PI/2;r.position.y=.12;g.add(r);r.visible=false;const c=bmG(u,v);const col=addCol(c.x,c.z,1.2);return{g,w,T,r,i,u,v,col}});
 BMBUCK=new THREE.Group();mesh(new THREE.CylinderGeometry(.55,.4,.6,14,1,true),lam(0xffc23d,{side:THREE.DoubleSide}),0,0,0,BMBUCK);mesh(new THREE.CircleGeometry(.4,14),lam(0xe0a020,{side:THREE.DoubleSide}),0,-.29,0,BMBUCK).rotation.x=Math.PI/2;scene.add(BMBUCK);BMBUCK.visible=false;
 BMTAG=bmTag(1.5,1);BMTAG.s.position.y=1.1;BMBUCK.add(BMTAG.s);
 BMW.clouds=BMW.CLOUDS.map(([u,v],i)=>{const K=makeBrumax({col:[0xffd08a,0xffc0a0,0xffe0a0][i],scarf:[0xff6f61,0x52d36b,0xc77dff][i]});K.g.scale.setScalar(.5);scene.add(K.g);K.g.visible=false;const F=makePuff(.75);scene.add(F.g);F.g.visible=false;return{K,F,i,u,v,st:'sleep',t:0}});
 {const c=bmG(...BMW.LR);BM.lair=BMW.lair=makeLair(c.x,c.z,Math.PI,0xffc98a)}
 BMM=makeBrumax();scene.add(BMM.g);BMM.g.visible=false;
 BMW.fp=[0,1,2,3,4].map(i=>{const F=makePuff(1.15);scene.add(F.g);F.g.visible=false;F.i=i;return F});
 BMBALL=new THREE.Group();{const b=new THREE.Mesh(new THREE.SphereGeometry(60,40,28),new THREE.MeshLambertMaterial({color:0xf0a040,emissive:0x5a2c08,fog:false}));BMBALL.add(b);for(const[r,o]of[[63,.28],[67,.14]])BMBALL.add(new THREE.Mesh(new THREE.SphereGeometry(r,32,20),new THREE.MeshBasicMaterial({color:0xffb55a,transparent:true,opacity:o,fog:false,depthWrite:false,blending:THREE.AdditiveBlending})))}scene.add(BMBALL);BMBALL.visible=false;
 {const n=160,p=new Float32Array(n*3);for(let i=0;i<n;i++)p.set([(Math.random()-.5)*50,Math.random()*16,(Math.random()-.5)*50],i*3);const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(p,3));BMAMB=new THREE.Points(g,new THREE.PointsMaterial({color:0xbfe6ff,size:.13,transparent:true,opacity:.7}));BMAMB.frustumCulled=false;scene.add(BMAMB);BMAMB.visible=false}
}

function bmLandNow(){const p=bmG(...BMW.LAND);me.p.copy(p);me.v.set(0,0,0);me.yaw=0;NOYAU.camYaw=Math.PI;NOYAU.camPitch=.3;bip.position.copy(p).add(bmV(1,2.3,0));hero.g.position.copy(me.p);bmSkyUpd(0)}
function bmGo(){
 if(onTitan()||BMS.moving||!IS_SAT)return;BMS.moving=true;NOYAU.cut=true;NOYAU.SFX.ignite&&NOYAU.SFX.ignite(true);MSFX.zoom&&MSFX.zoom();
 fadeTo(()=>{if(me.car)mount(false);bmLandNow();updCam(0,true);setObjective()},()=>{NOYAU.cut=false;BMS.moving=false;NOYAU.SFX.land&&NOYAU.SFX.land();bigText('Titan !');
  const suite=()=>say(BM.s.friend?'Bienvenue sur Titan ! La barque à voile t’attend au ponton, et Brumax devant sa grotte.':'Nous voilà sur Titan ! Suis le rayon de lumière dans la brume.');
  if(NOYAU.momentOk())askQ({title:'🛬 Atterrissage sur Titan ! Question du contrôle au sol',done:first=>{NOYAU.SAVE.stars+=first?3:1;save();updHUD();suite()}});else suite()});
}
function bmHome(){
 if(!onTitan()||BMS.moving||BMB.on||fight.on)return;BMS.moving=true;NOYAU.cut=true;NOYAU.SFX.ignite&&NOYAU.SFX.ignite(true);
 fadeTo(()=>{const p=BMW.PAD;me.p.set(p[0]+4.5,0,p[1]+1);me.p.y=H(me.p.x,me.p.z);me.v.set(0,0,0);me.yaw=-Math.PI/2;NOYAU.camYaw=me.yaw+Math.PI;bip.position.copy(me.p).add(bmV(1,2.3,0));hero.g.position.copy(me.p);bmSkyUpd(0);updCam(0,true);setObjective()},
  ()=>{NOYAU.cut=false;BMS.moving=false;NOYAU.SFX.land&&NOYAU.SFX.land();say('Retour sur les anneaux de Saturne ! Le cercle orange, près de la Comète, te ramène sur Titan quand tu veux.')});
}

function bmIntro(){
 const v=bmV,E=BMM,S=[-500,900,0],SP=v(...S),V=bmG(...BMW.VIL),t0=()=>performance.now()/1000;let sn=0,off=0;const FAM=[[BMW.papa,-2.2,-13],[BMW.maman,2.2,-13],[BMW.kids[0],-.9,-11.4],[BMW.kids[1],.9,-11.4],[BMW.kids[2],0,-12.6]];
 const fam=()=>{for(const[K,u,w]of FAM){K.g.visible=true;K.g.position.copy(bmG(u,w));K.g.rotation.y=0}};
 BMBALL.position.copy(SP).add(v(0,0,-190));const FL=AXFL;
 playFilm([
  {d:5.4,on(){bmSky.force=false;BMBALL.visible=true;FL.visible=true;FL.up.set(0,1,0);say('Bip bip ! Un message de Titan, la plus grande lune de Saturne : « Atchoum ! À l’aide ! » Vite, chevalier, la Comète décolle !');MSFX.zoom&&MSFX.zoom()},
   upd(k){const t=t0();FL.position.copy(SP).add(v(Math.sin(t*1.5)*1.2,Math.sin(t*2)*.5,28-k*95));FL.rotation.set(0,Math.PI,Math.sin(t*1.5)*.25,'YXZ');AXFLAME.scale.setScalar(1.5+Math.sin(t*30)*.2);BMBALL.rotation.y+=.001},
   cam:k=>[SP.clone().add(v(10-k*4,5,46-k*52)),SP.clone().add(v(0,0,-60-k*60))],snap:true},
  {d:5.4,on(){BMBALL.visible=false;FL.visible=false;bmSky.force=true;bmSkyUpd(0);fam();BMW.lant.forEach(L=>{L.cap.visible=true;L.light(1)});say('Voici la famille Givrons ! Sous le brouillard orange de Titan, ils ont trois lanternes pour retrouver leur maison. Comme elles brillent !');MSFX.givre()},
   upd(k,dt){const t=t0();FAM.forEach(([K],i)=>K.anim(dt,t+i,{happy:1,hop:i>1?6:0,talk:i===0}));bip.position.copy(V).add(v(-4.4,2.4+Math.sin(t*3)*.15,4))},
   cam:k=>[V.clone().add(v(7-k*3,3.4,13)),V.clone().add(v(0,1.7,1))],snap:true},
  {d:5.6,on(){E.g.visible=true;E.k=0;E.g.scale.setScalar(1.5);E.g.position.copy(bmG(0,-31,1.5));E.g.rotation.y=0;MSFX.brume();say('Oh ! Deux gros yeux s’allument dans la brume… C’est Brumax ! Fffouuu ! Il souffle les trois lanternes d’un coup !');setTimeout(()=>film.on&&bigText('Brumax !'),1700)},
   upd(k,dt){const t=t0();E.g.position.copy(bmG(0,-31+k*8,1.5+k*1.2));E.anim(dt,t,{k:k<.3?0:.9,puff:k>.45&&k<.66?1:0,blow:k>.66});
    if(k>.66&&off<3&&k>.66+off*.08){const L=BMW.lant[off++];L.light(0);MSFX.brume();burst(L.g.position.clone().add(v(0,3,0)),0xffc27a,30,5)}FAM.forEach(([K],i)=>K.anim(dt,t+i,{shiver:1}))},
   cam:k=>[V.clone().add(v(3,2.6+k,15)),V.clone().add(v(0,3,-4))],snap:true},
  {d:5.6,on(){say('Oh non, le brouillard leur chatouille le nez ! « Atchoum ! Atchoum ! » Quand un Givron éternue… il éternue des flocons !');[0,1,2,3,4].forEach(i=>setTimeout(()=>film.on&&FAM[i][0].sneeze(i%2),500+i*620));setTimeout(()=>film.on&&FAM.forEach(([K])=>K.sneeze(1)),4000)},
   upd(k,dt){const t=t0();FAM.forEach(([K],i)=>K.anim(dt,t+i,{shiver:1}));bip.position.copy(V).add(v(1.2,2.7+Math.sin(t*3)*.15,6.2));if(!sn&&k>.7){sn=1;bmFlakes(bip.position.clone().add(v(0,1.2,0)),40,2.2);floatText('Brrr !',bip.position.clone().add(v(0,1.4,0)),'#dff4ff')}
    E.g.position.y+=dt*.3;E.anim(dt,t,{talk:1,happy:1})},
   cam:k=>[V.clone().add(v(-5+k*3,2.8,12)),V.clone().add(v(.4,1.9,2))],snap:true},
  {d:4,on(){MSFX.brrou();BMW.lant.forEach(L=>L.cap.visible=false);say('Brumax attrape les trois lanternes et file dans sa grotte. Et trois petits Givrons ont disparu dans le brouillard… À toi de jouer !')},
   upd(k,dt){const t=t0();E.g.position.addScaledVector(v(.35,.25,1),dt*-9);E.anim(dt,t,{k:1-k,happy:1});if(k>.35)BMW.kids.forEach(K=>K.g.visible=false);[BMW.papa,BMW.maman].forEach((K,i)=>K.anim(dt,t+i,{shiver:1,talk:1}))},
   cam:k=>[V.clone().add(v(2,3+k*2,14)),V.clone().add(v(0,3,-6))],snap:true}
 ],()=>{bmSky.force=null;BMBALL.visible=false;FL.visible=false;BM.s.film=true;save();bmLandNow();BM.start();updCam(0,true);setObjective()});
}
BM.intro=()=>bmIntro();

const bmHomeP=()=>{const L=BMW.lair;return bmV(L.front[0]-3.4,H(L.front[0]-3.4,L.front[1]),L.front[1]+1.5)};
function bmBoatPark(){BMR.g.position.set(TITAN[0]+16.2,-.35,TITAN[1]+6);BMR.g.rotation.set(0,Math.PI/2,0);BMR.g.visible=!!BM.s.film;BMR.sail.visible=!!BM.s.friend}
function bmLamps(){const fr=BM.s.friend;BMW.lant.forEach((L,i)=>{L.cap.visible=fr;L.light(fr?1:0)});BMW.tanks.forEach((T,i)=>{T.w.visible=fr||BM.s.crys[2]||i<BMT.r;if(T.w.visible)T.w.position.y=1.72})}
function bmFamily(){
 const on=!!BM.s.film;BMW.papa.g.visible=BMW.maman.g.visible=on;BMW.papa.g.position.copy(bmG(-2.6,-14));BMW.maman.g.position.copy(bmG(2.6,-14));BMW.papa.g.rotation.y=BMW.maman.g.rotation.y=Math.PI;
 BMW.kids.forEach((K,i)=>{const h=on&&(BM.s.friend||BM.s.crys[0]||i<BMT.f);K.st=h?'home':'hide';K.g.visible=h;K.g.scale.setScalar(1);if(h)K.g.position.copy(bmG(-1.6+i*1.6,-11.5))})}
BM.start=()=>{
 if(!IS_SAT)return;Object.assign(BMS,{asking:false,round:-1,ann:false,hid:-1,miss:0,moving:false});BMF.waves.forEach(w=>scene.remove(w.g));BMF.waves.length=0;
 if(BMB.on)bmAshore();BMW.pad.visible=!!BM.s.film;bmFamily();bmLamps();bmBoatPark();BMW.fp.forEach(F=>F.g.visible=false);
 BMW.clouds.forEach((C,i)=>{C.st=BMT.cl[i]?'gone':'sleep';C.K.g.visible=C.F.g.visible=false});
 BMM.g.visible=!!BM.s.film;BMM.g.scale.setScalar(BM.s.friend?1.1:1.25);BMM.k=1;BMM.g.position.copy(bmHomeP());BMM.g.rotation.y=Math.PI;
 const L=BM.lair;L.setSlots(monCrys(BM));if(BM.s.friend||monSession(BM)===2)L.openDoor(true);else L.close();
};

function bmSide(p){
 const a=angDiff(NOYAU.camYaw+Math.PI,Math.atan2(p.x-me.p.x,p.z-me.p.z));return Math.abs(a)<.7?'devant toi':Math.abs(a)>2.4?'derrière toi':a>0?'à ta gauche':'à ta droite'}
function bm1Setup(){BMW.puffs.forEach(F=>F.place(...BMW.PUFFS[F.i]));bm1Hide()}
function bm1Hide(){const up=BMW.puffs.filter(F=>F.st==='up');if(up.length<3){BMW.puffs.forEach(F=>F.place(...BMW.PUFFS[F.i]));return bm1Hide()}
 const far=up.filter(F=>Math.hypot(F.g.position.x-me.p.x,F.g.position.z-me.p.z)>7);BMS.hid=pick(far.length?far:up).i;BMS.miss=0;BMS.snzT=1.5;const K=BMW.kids[Math.min(2,BMT.f)];K.st='lost';K.g.position.copy(BMW.puffs[BMS.hid].g.position);K.g.visible=false}
function bm1Say(){const F=BMW.puffs[BMS.hid];say(BMT.f===0?`Trois petits Givrons sont perdus dans le brouillard ! Écoute bien : ils éternuent. L’éternuement vient d’un nuage ${bmSide(F.g.position)}. Va tout près, et souffle le nuage avec ton Élan !`:`Un autre petit Givron ! Son éternuement vient d’un nuage ${bmSide(F.g.position)}.`)}
function bmPuffBlow(F){
 if(bmTrial()!==1||BMS.asking||!F||F.st!=='up')return;F.blow(me.p);
 if(F.i!==BMS.hid){BMS.miss++;NOYAU.SFX.no&&NOYAU.SFX.no();floatText('Vide !',F.g.position.clone().add(bmV(0,3,0)),'#ffe14d');const G=BMW.puffs[BMS.hid];
  setTimeout(()=>{if(bmTrial()===1&&!BMS.asking)say(`Pfiou, ce nuage était vide ! Le petit Givron est ${bmSide(G.g.position)}.${BMS.miss>1?' Regarde, son nuage remue !':''}`)},500);return}
 const n=BMT.f,K=BMW.kids[n];BMS.asking=true;K.st='found';K.t=0;K.g.visible=true;K.g.position.copy(bmG(F.u,F.v));K.g.rotation.y=Math.atan2(me.p.x-K.g.position.x,me.p.z-K.g.position.z);NOYAU.SFX.star();MSFX.givre();K.sneeze();bigText('Trouvé !');
 say(['Trouvé ! Un petit Givron tout tremblant ! Il connaît une question :','Et de deux ! Il veut te poser sa question :','Le dernier petit Givron ! Sa question :'][n]);
 setTimeout(()=>bmAsk({kind:['sp','m','sp'][n],title:`🌫️ Perdus dans le brouillard · petit Givron ${n+1}/3`},()=>{BMT.f=n+1;save();K.st='walk';K.t=0;MSFX.givre();
  if(BMT.f>=3){say('Les trois petits rentrent à la maison ! Maman Givron est si contente qu’elle en éternue un cristal !');BMW.maman.sneeze();setTimeout(()=>monGiveCrystal(BM,0,bmG(...BMW.FOG,1.5),'Épreuve 2 : le lac ! La famille veut aller chercher sa réserve de flocons de l’autre côté. Va au ponton, à l’est du village.'),1500)}
  else{bm1Hide();bm1Say()}setObjective()}),1700);
}
function bm1Upd(dt,t){
 const on=bmTrial()===1;for(const F of BMW.puffs){if(!on&&F.st==='up'){F.g.visible=false;continue}F.upd(dt,t)}
 if(on&&!BMS.asking&&BMS.hid>=0&&NOYAU.state==='play'){BMS.snzT-=dt;const F=BMW.puffs[BMS.hid];if(BMS.snzT<=0&&bmD(me.p,...BMW.FOG)<30){BMS.snzT=4;const p=F.g.position.clone().add(bmV(0,3.6,0));burst(p,0xffffff,22,4);bmFlakes(p,8);MSFX.tchoum();if(BMS.miss>1)F.wig=1.6;
   const to=F.g.position.clone().sub(me.p).setY(0),d=to.length();floatText('Atchoum !',d<9?p.add(bmV(0,1,0)):me.p.clone().addScaledVector(to.normalize(),5).add(bmV(0,2.6,0)),'#dff4ff')}}
 for(const K of BMW.kids){if(K.st==='lost')continue;if(K.st==='found')K.anim(dt,t,{shiver:1});
  else if(K.st==='walk'){K.t+=dt;const to=bmG(-1.6+K.i*1.6,-11.5);const d=to.clone().sub(K.g.position).setY(0);if(d.length()<.6||K.t>14){K.st='home';K.g.position.copy(to)}else{K.g.position.addScaledVector(d.normalize(),dt*4.5);K.g.position.y=titanH(K.g.position.x-TITAN[0],K.g.position.z-TITAN[1]);K.g.rotation.y=Math.atan2(d.x,d.z)}K.anim(dt,t,{hop:9,happy:1})}
  else if(K.st==='home')K.anim(dt,t+K.i,{hop:3,happy:1})}
}

function bmCrewSet(lv,n){
 const T=[[5,6,8],[10,15,20],[25,40,60]][lv][n],step=lv===2?5:1,lo=lv===0?1:lv===1?2:5;
 const cut2=lv===0?1+Math.floor(Math.random()*(T-1)):0;let a,b,c=0;
 if(lv===0){a=cut2;b=T-a}else{const u=T/step;const k=n===0?2:3;const m=lo/step;if(k===2){a=m+Math.floor(Math.random()*(u-2*m+1));b=u-a}else{a=m+Math.floor(Math.random()*(u-3*m+1));b=m+Math.floor(Math.random()*(u-a-2*m+1));c=u-a-b}a*=step;b*=step;c*=step}
 const w=c?[a,b,c]:[a,b];while(w.length<5){const x=(Math.floor(Math.random()*Math.max(2,Math.min(T/step-1,lv===0?5:12)))+lo/step)*step;w.push(x)}
 return{T,w:shuffle(w)};
}
const bmLoad=()=>BMW.crew.filter(K=>K.on).reduce((a,K)=>a+K.w,0);
function bm2Setup(){const q=bmCrewSet(bmLv(),Math.min(2,BMT.b));BMS.target=q.T;q.w.sort((a,b)=>a-b); BMW.crew.forEach((K,i)=>{K.on=false;K.w=q.w[i];K.tag.set(String(K.w)+' kg','#1d5a8a');K.tag.s.visible=true;K.g.visible=true;K.g.scale.setScalar(1);K.home=bmG(5.5-(i%2)*3.2,-1+i*3);K.g.position.copy(K.home);K.g.rotation.y=-Math.PI/2});
 bmBoatPark();BMDOCKT.s.visible=true;bm2Tag();BMW.buoys.forEach(b=>b.g.visible=false);BMS.go=false}
function bm2Tag(){const s=BMW.crew.filter(K=>K.on).map(K=>K.w),L=bmLoad();BMDOCKT.set(`${s.length>1?s.join(' + ')+' = ':''}${L} / ${BMS.target}`,L===BMS.target?'#1f8a5a':'#26214d')}
function bm2Say(){say(BMT.b===0?`La barque porte exactement ${BMS.target} kilos, pas un de plus, pas un de moins ! Chaque Givron a son poids écrit au-dessus de la tête. Approche-toi et fais monter ceux qu’il faut pour tomber pile sur ${BMS.target}.`:`Encore un voyage ! Cette fois, il faut exactement ${BMS.target} kilos.`)}
function bmBoard(K){
 if(bmTrial()!==2||BMS.asking||BMS.go||BMB.on||K.on)return;
 K.on=true;NOYAU.SFX.ring();MSFX.givre();bm2Tag();const L=bmLoad();
 if(L>BMS.target){NOYAU.SFX.no&&NOYAU.SFX.no();MSFX.vague();floatText('Trop lourd',BMR.g.position.clone().add(bmV(0,2.6,0)),'#ff8f8f');say(`${L} kilos, c’est trop lourd : la barque s’enfonce ! Va sur le ponton et touche Vider pour recommencer. Il faut ${BMS.target}.`);return}
 if(L===BMS.target){BMS.go=true;NOYAU.SFX.unlock();bigText('Pile !');const s=BMW.crew.filter(x=>x.on).map(x=>x.w);say(`${s.join(' plus ')}, ça fait ${L} : pile le bon poids ! Tout le monde est à bord, on largue les amarres !`);setTimeout(()=>{if(bmTrial()===2)bmSail(false)},3200);return}
 say(`${L} kilo${L>1?'s':''}. Il en manque ${BMS.target-L}.`);
}
function bmSail(free){
 if(BMB.on||!onTitan())return;NOYAU.cut=true;
 fadeTo(()=>{NOYAU.cut=false;BMB.on=true;BMB.free=!!free;BMB.trip=!free;BMB.n=0;BMB.spd=0;BMB.yaw=Math.PI/2;BMB.p.set(TITAN[0]+16.2,-.35,TITAN[1]+6);BMDOCKT.s.visible=false;
  const s=BMT.b%2?-1:1;BMW.buoys.forEach((b,i)=>{const[u,v]=BMW.BUOYS[i];b.ok=false;b.g.visible=!free;b.g.position.set(TITAN[0]+u,-.1,TITAN[1]+6+(v-6)*s)});bmBoatPose();NOYAU.camYaw=BMB.yaw+Math.PI;NOYAU.camPitch=.34;updCam(0,true);setObjective()},
 ()=>{MSFX.vague();say(free?'En barque ! Pousse vers où tu veux aller. Le bouton Accoster te ramène au ponton.':'Pousse vers où tu veux aller : passe par les trois bouées, puis rejoins l’autre ponton !')});
}
function bmBoatPose(){const t=performance.now()/1000,B=BMB;BMR.g.position.set(B.p.x,B.p.y+Math.sin(t*1.6)*.06,B.p.z);BMR.g.rotation.set(Math.sin(t*1.3)*.03,B.yaw,Math.sin(t*1.7)*.05);
 me.p.set(B.p.x,B.p.y+.6,B.p.z);me.v.set(0,0,0);me.yaw=B.yaw;me.ground=true;me.inv=1;hero.g.position.copy(me.p);hero.g.rotation.set(0,B.yaw,0);
 let i=0;for(const K of BMW.crew)if(K.on&&B.trip){const s=[[-.55,1.2],[.55,1.2],[0,-1.3],[-.6,-1],[.6,-1]][i++%5];const c=Math.cos(B.yaw),n=Math.sin(B.yaw);K.g.position.set(B.p.x+s[0]*c+s[1]*n,B.p.y+.6,B.p.z-s[0]*n+s[1]*c);K.g.rotation.y=B.yaw;K.g.scale.setScalar(.7);K.tag.s.visible=false}}
function bmAshore(){BMB.on=false;const p=bmG(BMW.DA[0]-2.5,BMW.DA[1]);me.p.copy(p);me.v.set(0,0,0);me.yaw=-Math.PI/2;NOYAU.camYaw=me.yaw+Math.PI;hero.g.position.copy(me.p);BMW.buoys.forEach(b=>b.g.visible=false);bmBoatPark()}
const bmSailAim=()=>{const b=BMW.buoys.find(b=>!b.ok);return BMB.free?null:b?b.g.position:bmV(TITAN[0]+BMW.DB[0]-3.6,0,TITAN[1]+BMW.DB[1])};
function bmBoatUpd(dt,t){
 const B=BMB;if(!B.on)return;if(NOYAU.state==='play'&&!NOYAU.cut){
  const iv=inputVec();let go=0;if(iv.m>.1){const fx=-Math.sin(NOYAU.camYaw),fz=-Math.cos(NOYAU.camYaw),rx=Math.cos(NOYAU.camYaw),rz=-Math.sin(NOYAU.camYaw);let w=Math.atan2(fx*iv.y+rx*iv.x,fz*iv.y+rz*iv.x);const A=bmSailAim();
    if(A){const a=Math.atan2(A.x-B.p.x,A.z-B.p.z),d=angDiff(w,a);if(Math.abs(d)<(AGE()<=6?1:.6))w+=d*(AGE()<=6?.8:.5)}
    B.yaw+=clamp(angDiff(B.yaw,w),-1,1)*Math.min(1,dt*3.2);go=Math.min(1,iv.m)*(BM.s.friend?8.5:7)}
  B.spd=lerp(B.spd,go,Math.min(1,dt*1.8));B.p.x+=Math.sin(B.yaw)*B.spd*dt;B.p.z+=Math.cos(B.yaw)*B.spd*dt;
  const[u,v,r]=BMW.L,dx=B.p.x-TITAN[0]-u,dz=B.p.z-TITAN[1]-v,d=Math.hypot(dx,dz);if(d>r-2){B.p.x=TITAN[0]+u+dx/d*(r-2);B.p.z=TITAN[1]+v+dz/d*(r-2);B.spd*=.96}
  NOYAU.camYaw+=angDiff(NOYAU.camYaw,B.yaw+Math.PI)*Math.min(1,dt*1.5);NOYAU.camIdle=0;B.wT-=dt;if(B.spd>2&&B.wT<0){B.wT=.35;burst(B.p.clone().add(bmV(-Math.sin(B.yaw)*2,.2,-Math.cos(B.yaw)*2)),0xcdb6ff,5,1.6)}
  if(B.trip){const b=BMW.buoys.find(b=>!b.ok);
   if(b){if(Math.hypot(b.g.position.x-B.p.x,b.g.position.z-B.p.z)<3.6){b.ok=true;b.g.visible=false;NOYAU.SFX.ring();NOYAU.SAVE.stars++;updHUD();burst(b.g.position.clone().add(bmV(0,1.5,0)),0xffe14d,30,5);floatText('Bravo !',b.g.position.clone().add(bmV(0,3,0)),'#ffe14d');setObjective();if(BMW.buoys.every(x=>x.ok))say('Les trois bouées ! Accoste au ponton d’en face.')}}
   else if(Math.hypot(TITAN[0]+BMW.DB[0]-3.6-B.p.x,TITAN[1]+BMW.DB[1]-B.p.z)<3.4)bmArrive()}
 }
 bmBoatPose();for(const K of BMW.crew)if(K.on&&B.trip)K.anim(dt,t+K.i,{happy:1});
}
function bmArrive(){
 const n=BMT.b;BMB.trip=false;BMB.spd=0;BMS.asking=true;NOYAU.SFX.win?NOYAU.SFX.win():NOYAU.SFX.ok();let i=0;const gone=BMW.crew.filter(K=>K.on);for(const K of gone){K.g.position.copy(bmG(BMW.DB[0]+2+(i%2)*1.6,BMW.DB[1]-2.6+i*1.7));K.g.scale.setScalar(1);K.g.rotation.y=-Math.PI/2;K.on=false;i++}
 if(gone[0])gone[0].sneeze();say(['Arrivés à bon port ! Ils te remercient… avec une question :','Deuxième voyage réussi ! Ta question :','Tout le monde est passé ! Une dernière question :'][n]);
 setTimeout(()=>bmAsk({kind:['m','sp','m'][n],title:`🚣 La barque des Givrons · voyage ${n+1}/3`},()=>{BMT.b=n+1;save();NOYAU.cut=true;
  fadeTo(()=>{NOYAU.cut=false;bmAshore();updCam(0,true);BMW.crew.forEach(K=>{K.g.visible=false});if(BMT.b<3)bm2Setup();setObjective()},()=>{
   if(BMT.b>=3){BMDOCKT.s.visible=false;say('Toute la réserve de flocons est rentrée ! Et regarde ce qui brillait au bord du lac…');setTimeout(()=>monGiveCrystal(BM,1,bmG(BMW.DA[0]-2,BMW.DA[1]+3,1.5),'Épreuve 3 : la pluie ! Les lanternes ont besoin de carburant. Va voir les trois réservoirs, à l’ouest du lac : il pleut !'),1500)}
   else bm2Say()})}),1700);
}
function bm2Upd(dt,t){
 const on=bmTrial()===2;if(!on){if(!BMB.on)for(const K of BMW.crew)K.g.visible=false;BMDOCKT.s.visible=false;return}
 for(const b of BMW.buoys)if(b.g.visible){const cur=b===BMW.buoys.find(x=>!x.ok);b.s.rotation.y+=dt*3;b.gl.material.opacity=cur?.3+Math.sin(t*5)*.12:.05}
 if(BMB.on||BMS.asking)return;let i=0;
 for(const K of BMW.crew){const to=K.on?bmV(BMR.g.position.x-.9+(i%3)*.9,.1,BMR.g.position.z-.5+Math.floor(i/3)):K.home;if(K.on)i++;K.g.position.lerp(to,Math.min(1,dt*4));K.anim(dt,t+K.i,{hop:K.on?0:2.5,happy:K.on});if(!K.on)K.g.rotation.y=Math.atan2(me.p.x-K.g.position.x,me.p.z-K.g.position.z)}
 BMR.g.position.y=lerp(BMR.g.position.y,-.35-Math.min(.35,bmLoad()/BMS.target*.16+(bmLoad()>BMS.target?.2:0))+Math.sin(t*1.6)*.03,Math.min(1,dt*3));
}

function bmDropQ(lv,n){
 const Q=(txt,say,ans)=>({txt,say,ans});
 if(lv===0){const a=[3,4,5][n];return Q(`${a} gouttes`,`${a} gouttes`,a)}
 if(lv===1){const a=rint(2,4),b=rint(1,4),k=rint(2,4),c=rint(2,5);return[Q(`${a} + ${b} gouttes`,`${a} plus ${b} gouttes`,a+b),Q(`le double de ${k}`,`le double de ${k}, en gouttes`,2*k),Q(`10 − ${c} gouttes`,`10 moins ${c} gouttes`,10-c)][n]}
 const a=rint(2,3),b=rint(3,4),h=rint(4,6),c=rint(5,8);return[Q(`${a} × ${b} gouttes`,`${a} fois ${b} gouttes`,a*b),Q(`la moitié de ${2*h}`,`la moitié de ${2*h}, en gouttes`,h),Q(`15 − ${c} gouttes`,`15 moins ${c} gouttes`,15-c)][n]}
function bm3Setup(){BMS.dq=bmDropQ(bmLv(),Math.min(2,BMT.r));BMS.drop=0;BMW.tanks.forEach((T,i)=>{T.T.s.visible=T.r.visible=i===BMT.r;if(i===BMT.r)T.T.set(BMS.dq.txt,'#1d5a8a')});BMW.drops.forEach((D,i)=>bmDropNew(D,2+i*.8))}
function bmDropNew(D,y){const a=Math.random()*Math.PI*2,r=1.5+Math.random()*6.5,[u,v]=BMW.RAIN;const p=bmG(u+Math.cos(a)*r,v+Math.sin(a)*r);D.m.position.set(p.x,p.y+(y||9+Math.random()*3),p.z);D.sh.position.set(p.x,p.y+.07,p.z);D.gy=p.y;D.v=(AGE()<=6?1.3:1.7)+Math.random()*.5}
function bm3Say(){say(BMT.r===0?`Il pleut ! Sur Titan, les gouttes sont énormes et tombent tout doucement, et c’est du méthane, pas de l’eau. Attrape ${BMS.dq.say} dans ton seau, puis va les verser dans le réservoir qui brille.`:`Réservoir suivant : il faut ${BMS.dq.say} !`)}
function bmPour(T){
 if(bmTrial()!==3||BMS.asking||!T||T.i!==BMT.r)return;const n=BMT.r,w=BMS.dq.ans,k=BMS.drop;
 if(k<w){NOYAU.SFX.no&&NOYAU.SFX.no();say(k===0?`Ton seau est vide ! Attrape ${BMS.dq.say}.`:`Tu as ${k} goutte${k>1?'s':''}. Il en manque ! Il faut ${BMS.dq.say}.${bmLv()&&BMS.miss++?` Ça fait ${w}.`:''}`);return}
 BMS.asking=true;BMS.drop=0;BMS.miss=0;T.w.visible=true;T.w.position.y=.4;T.fill=1;MSFX.splash();NOYAU.SFX.ring();T.T.s.visible=T.r.visible=false;
 say(k===w?`Pile ${w} gouttes ! Le réservoir est plein. Ta question :`:`Il en fallait ${w}, tu en avais ${k} : ${k-w} de trop, elles retournent dans le lac ! Ta question :`);if(k===w){NOYAU.SAVE.stars+=2;updHUD();bigText('Pile !')}
 setTimeout(()=>bmAsk({kind:['sp','m','sp'][n],title:`🌧️ La pluie de Titan · réservoir ${n+1}/3`},()=>{BMT.r=n+1;save();
  if(BMT.r>=3){BMBUCK.visible=false;say('Les trois réservoirs sont pleins ! Quand on aura retrouvé les lanternes, elles brilleront longtemps. Oh, un cristal au fond du dernier !');setTimeout(()=>monGiveCrystal(BM,2,T.g.position.clone().add(bmV(0,2,0)),''),1500)}
  else{bm3Setup();bm3Say()}setObjective()}),1700);
}
function bm3Upd(dt,t){
 const on=bmTrial()===3;for(const T of BMW.tanks){if(T.fill){T.w.position.y=Math.min(1.72,T.w.position.y+dt);if(T.w.position.y>=1.72)T.fill=0}if(T.r.visible)T.r.material.opacity=.45+Math.sin(t*5)*.25;if(!on)T.T.s.visible=T.r.visible=false}
 const near=on&&onTitan()&&!BMS.asking&&bmD(me.p,...BMW.RAIN)<16;BMBUCK.visible=near;for(const D of BMW.drops)D.m.visible=D.sh.visible=on;if(!on)return;
 if(near){BMBUCK.position.set(me.p.x,me.p.y+2.55,me.p.z);BMTAG.set(String(BMS.drop),'#1d5a8a')}
 if(NOYAU.state!=='play')return;
 for(const D of BMW.drops){D.m.position.y-=D.v*dt;const h=D.m.position.y-D.gy;D.sh.scale.setScalar(clamp(1.5-h*.12,.3,1.4));D.m.scale.set(1+Math.sin(t*4+D.i)*.08,1-Math.sin(t*4+D.i)*.08,1);
  if(near&&Math.hypot(D.m.position.x-me.p.x,D.m.position.z-me.p.z)<1.15&&Math.abs(D.m.position.y-me.p.y-2.7)<.55){BMS.drop++;MSFX.goutte();burst(D.m.position.clone(),0x9fd8ff,12,2.5);bmDropNew(D);if(BMS.drop===BMS.dq.ans&&bmLv()===0)say(`${BMS.drop} ! Tu en as assez : va les verser dans le réservoir !`)}
  else if(h<.2){burst(D.m.position.clone(),0x9fd8ff,6,1.8);bmDropNew(D)}}
}

BM.trials=()=>[
 {d:BM.s.crys[0],e:'🌫️',t:'Le brouillard : écoute les « Atchoum ! », souffle le bon nuage avec ton Élan et retrouve les petits Givrons',p:`${BMT.f}/3`},
 {d:BM.s.crys[1],e:'🚣',t:'Le lac : charge la barque avec exactement le bon poids, puis traverse le lac de méthane',p:`${BMT.b}/3`},
 {d:BM.s.crys[2],e:'🌧️',t:'La pluie : attrape le bon nombre de gouttes et remplis les réservoirs des lanternes',p:`${BMT.r}/3`}];
const bmW=(u,v,t)=>[TITAN[0]+u,TITAN[1]+v,t];
BM.target=()=>{
 if(!onTitan())return[BMW.PAD[0],BMW.PAD[1],'La famille Givrons t’attend : va dans le cercle orange pour voler vers Titan !'];const tr=bmTrial();if(!tr)return null;
 if(tr===1)return bmW(...BMW.FOG,`Épreuve 1 · le brouillard : souffle le nuage qui éternue avec ton Élan (${BMT.f}/3)`);
 if(tr===2){if(BMB.on){const a=bmSailAim();return a?[a.x,a.z,BMW.buoys.some(b=>!b.ok)?`Passe par les bouées (${BMW.buoys.filter(b=>b.ok).length}/3)`:'Accoste au ponton d’en face !']:bmW(...BMW.DA,'…')}return bmW(BMW.DA[0]-6,BMW.DA[1],`Épreuve 2 · la barque : fais monter exactement ${BMS.target||'…'} kg (voyage ${BMT.b+1}/3)`)}
 const T=BMW.TANKS[Math.min(2,BMT.r)],ok=BMS.dq&&BMS.drop>=BMS.dq.ans;return ok?bmW(...T,'Verse les gouttes dans le réservoir qui brille !'):bmW(...BMW.RAIN,`Épreuve 3 · la pluie : attrape ${BMS.dq?BMS.dq.txt:'…'} (réservoir ${BMT.r+1}/3)`);
};
const bmCloudNext=()=>BMW.clouds.find(C=>!BMT.cl[C.i])||null;
BM.target2=()=>{if(!onTitan())return[BMW.PAD[0],BMW.PAD[1],'Session 2 : va dans le cercle orange pour voler vers Titan !'];const C=bmCloudNext();
 return C?bmW(C.u,C.v,`Session 2 : réveille le Brumillon avec ton Élan (${BMT.cl.filter(Boolean).length}/3)`):bmW(...BMW.AR,'Va devant la grotte de Brumax : le combat commence !')};
BM.map=(c,tx,tz)=>{
 if(!BM.s.film)return;c.font='20px sans-serif';const X=(u)=>tx(TITAN[0]+u),Z=v=>tz(TITAN[1]+v);if(!onTitan()){c.fillText('🟠',tx(BMW.PAD[0]),tz(BMW.PAD[1]));return}
 const sc=tx(1)-tx(0);c.fillStyle='#5a4468';for(const[u,v,r]of TI_LAKES){c.beginPath();c.arc(X(u),Z(v),r*sc,0,7);c.fill()}
 c.fillText('🚀',X(BMW.SHIP[0]),Z(BMW.SHIP[1]));c.fillText('🏠',X(0),Z(-18));const tr=bmTrial();if(tr===1)c.fillText('🌫️',X(BMW.FOG[0]),Z(BMW.FOG[1]));if(tr===2&&!BMB.on||BM.s.friend)c.fillText('🚣',X(BMW.DA[0]),Z(BMW.DA[1]));if(tr===3)c.fillText('🌧️',X(BMW.RAIN[0]),Z(BMW.RAIN[1]));
 if(monSession(BM)===2)for(const C of BMW.clouds)if(!BMT.cl[C.i])c.fillText('💤',X(C.u),Z(C.v));c.fillText(BM.s.friend?'😊':'☁️',X(BMW.LR[0]),Z(BMW.LR[1]));
};
const bmNear=(L,r)=>{let b=null,bd=r;for(const F of L){if(F.st!=='up'||!F.g.visible)continue;const d=Math.hypot(F.g.position.x-me.p.x,F.g.position.z-me.p.z);if(d<bd){bd=d;b=F}}return b};
BM.strike=R=>{
 if(!IS_SAT||!onTitan()||me.monHit||fight.on||BMS.asking)return false;if(bmTrial()===1){const F=bmNear(BMW.puffs,R+1.6);if(F){me.monHit=true;floatText('Pschh…',F.g.position.clone().add(bmV(0,3,0)),'#ffe14d');if(performance.now()>BMS.saidT0){BMS.saidT0=performance.now()+7000;say('L’épée passe à travers le brouillard ! Souffle dessus avec ton Élan.')}return true}}
 return false};
BM.force=p=>{if(!IS_SAT||!onTitan()||fight.on||BMS.asking||BMB.on)return;
 if(bmTrial()===1){const F=bmNear(BMW.puffs,8.5);if(F)bmPuffBlow(F);return}
 if(monSession(BM)===2){const C=bmCloudNext();if(C&&bmD(p,C.u,C.v)<8.5)bmWake(C)}};

function bmWake(C){
 if(BMS.asking||C.st!=='sleep')return;BMS.asking=true;C.st='wake';C.t=0;C.F.blow(me.p);C.K.sq=1.2;MSFX.brrou();floatText('Bâille !',C.K.g.position.clone().add(bmV(0,2.6,0)),'#ffe14d');const k=BMT.cl.filter(Boolean).length;
 say(k===0?'Un Brumillon, un bébé nuage ! Il se réveille et s’étire. Il te laisse passer si tu réponds à sa question.':k===1?'Encore un Brumillon tout endormi ! Sa question :':'Le dernier Brumillon ! Sa question :');
 setTimeout(()=>bmAsk({kind:['sp','m','sp'][k],title:`☁️ Le Brumillon endormi ${k+1}/3`},()=>{BMT.cl[C.i]=true;save();C.st='fly';C.t=0;MSFX.brrou();
  const n=3-BMT.cl.filter(Boolean).length;if(n)say(`Il s’envole en faisant des loopings ! Encore ${n} Brumillon${n>1?'s':''}.`);else{NOYAU.SFX.unlock();say('Les Brumillons sont tous réveillés ! Va devant la grotte : Brumax t’attend dans la brume.')}setObjective()}),1700);
}
function bmCloudsUpd(dt,t){
 const s2=monSession(BM)===2&&!fight.on;for(const C of BMW.clouds){C.F.upd(dt,t);
  if(C.st==='sleep'){const v=s2;if(v&&!C.K.g.visible){C.K.g.visible=true;C.K.g.position.copy(bmG(C.u,C.v,.2));C.K.g.rotation.y=Math.PI;C.F.place(C.u,C.v-1.2)}C.K.g.visible=v;if(!v){C.F.g.visible=false;continue}C.K.anim(dt,t,{sleep:1,k:.85});if(Math.random()<dt*.25)floatText('Z z z',C.K.g.position.clone().add(bmV(0,2.6,0)),'#fff')}
  else if(C.st==='wake')C.K.anim(dt,t,{talk:1,hop:3});
  else if(C.st==='fly'){C.t+=dt;C.K.g.position.add(bmV(Math.cos(C.t*4)*dt*6,dt*3.2,dt*4));C.K.anim(dt,t,{happy:1});if(C.t>3.2){C.st='gone';C.K.g.visible=false}}
  else C.K.g.visible=C.F.g.visible=false}
}

if(IS_SAT){
 ITEMS.push({pos:()=>bmV(BMW.PAD[0],0,BMW.PAD[1]),r:3.4,icon:'🟠',label:'Titan',cond:()=>!me.car&&!!BM.s.film&&!AXV.on&&!tour.on&&!fight.on,act:()=>bmGo()});
 ITEMS.push({pos:()=>bmG(...BMW.SHIP),r:7.5,icon:'🚀',label:'Décoller',cond:()=>onTitan()&&!BMB.on&&!fight.on&&!BMS.asking,act:()=>bmHome()});
 for(const K of BMW.crew)ITEMS.push({pos:()=>K.g.position,r:K.i<3?2.6:2.8,icon:'🚣',label:'Embarquer',cond:()=>bmTrial()===2&&onTitan()&&!BMB.on&&!BMS.asking&&!BMS.go&&K.g.visible&&!K.on,act:()=>bmBoard(K)});
 ITEMS.push({pos:()=>bmG(BMW.DA[0]+.5,BMW.DA[1]),r:3.2,icon:'↩️',label:'Vider',cond:()=>bmTrial()===2&&onTitan()&&!BMB.on&&!BMS.asking&&!BMS.go&&bmLoad()>0,act:()=>{BMW.crew.forEach(K=>K.on=false);NOYAU.SFX.tap();bm2Tag();say(`Tout le monde redescend. Il faut exactement ${BMS.target} kilos.`)}});
 for(const T of BMW.tanks)ITEMS.push({pos:()=>T.g.position,r:3.4,icon:'💧',label:'Verser',cond:()=>bmTrial()===3&&onTitan()&&T.i===BMT.r&&!BMS.asking,act:()=>bmPour(T)});
 ITEMS.push({pos:()=>bmG(BMW.DA[0]+1,BMW.DA[1]),r:4.2,icon:'⛵',label:'Naviguer',cond:()=>BM.s.friend&&onTitan()&&!BMB.on&&!fight.on,act:()=>bmSail(true)});
 ITEMS.push({pos:()=>me.p,r:99,icon:'⚓',label:'Accoster',cond:()=>BMB.on&&BMB.free&&!NOYAU.cut,act:()=>{NOYAU.cut=true;fadeTo(()=>{NOYAU.cut=false;bmAshore();updCam(0,true);setObjective()},()=>say('Barque amarrée ! Reviens au ponton quand tu veux repartir.'))}});
 ITEMS.push({pos:()=>BMM.g.position,r:6,icon:'☁️',label:'Brumax',cond:()=>onTitan()&&!!BM.s.film&&!BM.s.friend&&!fight.on&&monSession(BM)===1.5,act:()=>{say(`Chut… Brumax fait la sieste, tout rond, devant sa grotte. Elle s’ouvrira dans ${monWaitMin(BM)} minute${monWaitMin(BM)>1?'s':''}, ou à ta prochaine visite.`);MSFX.snore()}});
 ITEMS.push({pos:()=>BMM.g.position,r:6,icon:'☁️',label:'Brumax',cond:()=>onTitan()&&BM.s.friend&&!fight.on,act:()=>{BMM.sq=1;BMM.talkT=2.5;MSFX.brrou();burst(BMM.g.position.clone().add(bmV(0,3,0)),0xffc27a,50,6);
  say(pick(['Brumax : « Fffouuu ! Un petit nuage rien que pour toi ! »','Brumax : « Tu savais ? Ici, la pluie tombe tout doucement, en grosses gouttes. »','Brumax : « Titan est plus grosse que la planète Mercure ! »','Brumax : « En 2005, une petite sonde, Huygens, s’est posée ici en parachute. »','Brumax : « Il fait si froid que l’eau est dure comme de la pierre ! »']))}});
 for(const K of[BMW.papa,BMW.maman])ITEMS.push({pos:()=>K.g.position,r:3,icon:'❄️',label:'Parler',cond:()=>onTitan()&&!fight.on&&!BMB.on&&K.g.visible,act:()=>{K.sneeze();
  say(K===BMW.papa?pick(['Papa Givron : « Nos lacs sont en méthane. Ne bois pas ça, hein ! »','Papa Givron : « Avec ce brouillard, on ne voit jamais Saturne dans le ciel ! »']):pick(['Maman Givron : « Couvre-toi bien, il fait 180 degrés sous zéro ! »','Maman Givron : « Un éternuement, dix flocons. C’est pratique pour les bonhommes de neige ! »']))}});
}

const bmAR=(a,r)=>[BMW.AR[0]+Math.sin(a)*r,BMW.AR[1]+Math.cos(a)*r];
function bmShow(txt){BMM.g.visible=true;BMM.k=.5;BMF.st='solid';BMF.t=0;BMM.sq=1.2;MSFX.brrou();burst(BMF.p.clone().add(bmV(0,2,0)),0xffc27a,40,6);fightStun(txt)}
function bmF1(){BMW.fp.forEach((F,i)=>F.place(...bmAR(i/5*Math.PI*2+.3,8)));BMF.hid=rint(0,4);BMF.miss=0;BMF.st='hide';const F=BMW.fp[BMF.hid];BMF.p.copy(bmG(F.u,F.v));BMM.g.visible=true}
function bmWaveNew(){const g=makePuff(.8,0xffa64a);scene.add(g.g);g.g.position.copy(BMF.p).add(bmV(0,.3,0));const d=me.p.clone().sub(BMF.p).setY(0).normalize();BMF.waves.push({g:g.g,m:g.mat,v:d.multiplyScalar(AGE()<=6?4:5.4),st:'go',t:0});MSFX.brume()}
function bmWavesClear(){for(const w of BMF.waves)scene.remove(w.g);BMF.waves.length=0}
const BM_SL=[-6,0,6];
function bmF3(){[0,1,2].forEach(i=>BMW.fp[i].place(BMW.AR[0]+BM_SL[i],BMW.AR[1]+3));BMW.fp[3].g.visible=BMW.fp[4].g.visible=false;BMF.slots=[0,1,2];BMF.good=rint(0,2);BMF.st='show';BMF.t=0;const n=[2,4,6][bmLv()];BMF.swaps=Array.from({length:n},()=>pick([[0,1],[1,2],[0,2]]));BMF.sw=null;BMF.p.copy(BMW.fp[BMF.good].g.position);
 say('Regarde bien le nuage où sont ses yeux… et ne le quitte pas du regard !',true)}
BM.fight={
 pos:()=>BMF.p,rad:()=>fight.mode==='stun'||fight.mode==='q'?1.9:.05,
 hint:()=>fight.mode==='stun'?'Vite, touche Brumax : il est devenu solide !':fight.mode==='q'?'Réponds pour recharger ton épée':fight.mode==='intro'?'Brumax sort de sa grotte…':BM.fight.phases[fight.ph].hint,
 start(){BM.lair.openDoor();BMM.g.visible=true;BMM.g.scale.setScalar(1.25);BMF.p.copy(bmHomeP());BMF.st='intro';BMF.t=0;BMF.waves.length=0;say('Brumax : « Fffouuu ! Mes lanternes ! Sans elles, il fait tout noir… » Il devient flou et disparaît dans la brume !',true);MSFX.brume()},
 stun(){},
 ouch(){BMM.sq=1.3;MSFX.brrou();burst(BMF.p.clone().add(bmV(0,2.4,0)),0xffc27a,34,6);floatText(pick(['Pouf !','Hi hi !','Pfiou !']),BMF.p.clone().add(bmV(0,4.6,0)),'#ffe14d')},
 upd(dt,t){
  for(const F of BMW.fp)F.upd(dt,t);if(fight.mode==='win')return;const E=BMM;E.g.position.copy(BMF.p);const face=()=>{E.g.rotation.y=Math.atan2(me.p.x-BMF.p.x,me.p.z-BMF.p.z)};
  if(fight.mode==='intro'){BMF.t+=dt;BMF.p.lerp(bmG(BMW.AR[0],BMW.AR[1]+7),Math.min(1,dt*1.4));face();E.anim(dt,t,{talk:BMF.t<2.6,k:BMF.t>3?.1:1});if(BMF.t>4.2)fightPhase();return}
  if(fight.mode==='stun'||fight.mode==='q'){E.g.visible=true;E.anim(dt,t,{k:1,dizzy:1});return}
  face();const hid=fight.ph===0||fight.ph===2&&BMF.st!=='show';E.anim(dt,t,{k:fight.ph===1?.75:0,puff:BMF.st==='puff'?1:0,blow:BMF.st==='blow'});
  if(fight.ph===0)E.g.visible=Math.sin(t*2.2)>-.35;else if(fight.ph===2)E.g.visible=!hid;else E.g.visible=true;
 },
 phases:[
  {intro:'Phase 1 : Brumax se cache dans un nuage. Cherche ses deux yeux qui brillent, va tout près, et souffle le nuage avec ton Élan !',hint:'Trouve ses yeux dans la brume et souffle le nuage (Élan)',nope:'Souffle !',
   begin(){bmF1()},again(){bmF1()},
   force(){if(BMF.st!=='hide')return;const F=bmNear(BMW.fp,8.5);if(!F)return;F.blow(me.p);
    if(F.i===BMF.hid){bmShow('Le brouillard s’envole : Brumax est tout solide ! Vite, touche-le !');return}
    BMF.miss++;floatText('Vide !',F.g.position.clone().add(bmV(0,3,0)),'#ffe14d');if(BMF.miss>1)say('Hi hi, raté ! Regarde : son nuage remue.',true)},
   upd(dt,t){if(BMF.miss>(AGE()<=6?0:1))BMW.fp[BMF.hid].wig=.3}},
  {intro:'Phase 2 : Brumax gonfle ses joues et souffle un nuage sur toi ! Quand le nuage arrive tout près, renvoie-le avec ton Élan.',hint:'Renvoie son souffle avec ton Élan quand il arrive tout près',nope:'Renvoie !',
   begin(){BMW.fp.forEach(F=>F.g.visible=false);bmWavesClear();BMF.p.copy(bmG(BMW.AR[0],BMW.AR[1]+7));BMF.st='wait';BMF.t=0;BMF.back=0},again(){bmWavesClear();BMF.p.copy(bmG(BMW.AR[0],BMW.AR[1]+7));BMF.st='wait';BMF.t=0;BMF.back=0},
   force(p){for(const w of BMF.waves)if(w.st==='go'&&Math.hypot(w.g.position.x-p.x,w.g.position.z-p.z)<7){w.st='back';w.t=0;NOYAU.SFX.hit();floatText('Retour !',w.g.position.clone().add(bmV(0,3,0)),'#ffe14d');return}},
   upd(dt,t){BMF.t+=dt;if(BMF.st==='wait'&&BMF.t>1.4&&!BMF.waves.length){BMF.st='puff';BMF.t=0;floatText('Il gonfle !',BMF.p.clone().add(bmV(0,5,0)),'#ffe14d')}else if(BMF.st==='puff'&&BMF.t>1.5){BMF.st='blow';BMF.t=0;bmWaveNew()}else if(BMF.st==='blow'&&BMF.t>.7){BMF.st='wait';BMF.t=0}
    for(let i=BMF.waves.length-1;i>=0;i--){const w=BMF.waves[i];w.t+=dt;if(w.st==='go'){w.g.position.addScaledVector(w.v,dt);const d=me.p.clone().sub(w.g.position).setY(0);if(d.length()<1.6){me.p.addScaledVector(w.v.clone().normalize(),1.4);bmFlakes(me.p.clone().add(bmV(0,2,0)),10);NOYAU.SFX.boing();floatText('Atchoum !',me.p.clone().add(bmV(0,2.6,0)),'#dff4ff');w.st='end'}else if(w.t>5)w.st='end'}
     else if(w.st==='back'){const to=BMF.p.clone().sub(w.g.position).setY(0);w.g.position.addScaledVector(to.clone().normalize(),dt*13);if(to.length()<1.6){w.st='end';BMF.back++;BMM.sq=1;NOYAU.SFX.hit();if(BMF.back>=(AGE()<=6?1:2)){bmWavesClear();bmShow('Son propre souffle lui revient dans le nez… Aaatchoum ! Brumax est solide : vite, touche-le !');return}floatText('Encore un !',BMF.p.clone().add(bmV(0,5,0)),'#ffe14d')}}
     if(w.st==='end'){burst(w.g.position.clone().add(bmV(0,1.4,0)),0xffc27a,18,4);scene.remove(w.g);BMF.waves.splice(i,1)}}}},
  {intro:'Phase 3 : trois nuages se mélangent ! Suis des yeux celui de Brumax, puis souffle dessus avec ton Élan.',hint:'Suis le bon nuage des yeux, puis souffle dessus',nope:'Souffle !',
   begin(){bmWavesClear();bmF3()},again(){bmF3()},
   force(){if(BMF.st!=='choose')return;const F=bmNear(BMW.fp.slice(0,3),8.5);if(!F)return;F.blow(me.p);if(F.i===BMF.good){BMF.p.copy(bmG(F.u,F.v));bmShow('C’était lui ! Tu ne l’as pas quitté des yeux. Vite, touche-le !')}
    else{NOYAU.SFX.no&&NOYAU.SFX.no();floatText('Vide !',F.g.position.clone().add(bmV(0,3,0)),'#ffe14d');BMF.st='wrong';BMF.t=0;say('Hi hi ! Pas dans celui-là. On recommence, regarde bien !',true)}},
   upd(dt,t){BMF.t+=dt;const G=BMW.fp[BMF.good];
    if(BMF.st==='show'){BMF.p.set(G.g.position.x,titanH(G.u,G.v),TITAN[1]+G.v-1.6);if(BMF.t>3.4){BMF.st='mix';BMF.t=0}}
    else if(BMF.st==='mix'){if(!BMF.sw){if(!BMF.swaps.length){BMF.st='choose';BMF.t=0;say('Stop ! Dans quel nuage est Brumax ? Va tout près et souffle dessus !',true);return}const[a,b]=BMF.swaps.shift();const A=BMW.fp.findIndex((F,i)=>i<3&&BMF.slots[i]===a),B=BMW.fp.findIndex((F,i)=>i<3&&BMF.slots[i]===b);BMF.sw={A,B,a,b,k:0};MSFX.vague()}
     const S=BMF.sw;S.k=Math.min(1,S.k+dt/[1.5,1.05,.8][bmLv()]);const e=smoothE(S.k),X=(f,x,y,s)=>{const F=BMW.fp[f];F.u=BMW.AR[0]+lerp(BM_SL[x],BM_SL[y],e);F.v=BMW.AR[1]+3+Math.sin(e*Math.PI)*3*s;F.g.position.copy(bmG(F.u,F.v))};X(S.A,S.a,S.b,1);X(S.B,S.b,S.a,-1);if(S.k>=1){BMF.slots[S.A]=S.b;BMF.slots[S.B]=S.a;BMF.sw=null}}
    else if(BMF.st==='wrong'&&BMF.t>2.2)bmF3()}}
 ],
 win(done){
  bmWavesClear();BMW.fp.forEach(F=>{if(F.g.visible&&F.st==='up')F.blow(me.p)});BMM.g.visible=true;burst(BMF.p.clone().add(bmV(0,2.4,0)),0xffd23d,90,9);setTimeout(()=>bigText('Gagné !'),700);
  BM.s.friend=true;BM.s.date=today();NOYAU.SAVE.stars+=25;save();updHUD();say('Brumax (tout petit, tout doux) : « Pardon… j’ai peur du noir. Je voulais juste garder un peu de lumière avec moi. »',true);setTimeout(()=>bmRewardFilm(done),5200);
 }
};
BM.fightAsk=onOk=>bmAsk({kind:['m','sp','m'][fight.ph],title:'⚡ Recharge ton épée : réponds juste !'},onOk);

function bmRewardFilm(done){
 const v=bmV,E=BMM,V=bmG(...BMW.VIL),t0=()=>performance.now()/1000;let lit=0;bmFamily();const FAM=[BMW.papa,BMW.maman,...BMW.kids];E.k=1;E.g.scale.setScalar(1.1);BMW.lant.forEach(L=>{L.cap.visible=true;L.light(0)});const D=bmG(BMW.DA[0],BMW.DA[1]);
 FAM.forEach(K=>K.g.rotation.y=0);BMW.papa.g.position.copy(bmG(-4,-14));BMW.maman.g.position.copy(bmG(4,-14));
 playFilm([
  {d:5.6,on(){say('Brumax rend les trois lanternes. Une, deux, trois… elles se rallument ! Et la famille lui en offre une petite, pour ses nuits toutes noires.');MSFX.givre()},
   upd(k,dt){const t=t0();E.g.position.copy(bmG(0,-19,.4));E.g.rotation.y=0;E.anim(dt,t,{happy:1,talk:k<.4});if(lit<3&&k>.2+lit*.2){BMW.lant[lit].light(1);NOYAU.SFX.star();burst(BMW.lant[lit].g.position.clone().add(v(0,3,0)),0xffe14d,30,5);lit++}FAM.forEach((K,i)=>K.anim(dt,t+i,{happy:1,hop:5}))},
   cam:k=>[V.clone().add(v(5-k*2,4,14)),V.clone().add(v(0,2,0))],snap:true},
  {d:5,on(){say('Ils sont si contents que… « Atchoum ! » Toute la famille éternue en même temps : il neige sur Titan !');setTimeout(()=>film.on&&FAM.forEach((K,i)=>K.sneeze(i>0)),900);setTimeout(()=>film.on&&FAM.forEach(K=>K.sneeze(1)),2900)},
   upd(k,dt){const t=t0();E.anim(dt,t,{happy:1,hop:4});FAM.forEach((K,i)=>K.anim(dt,t+i,{happy:1}));if(k>.35&&Math.random()<dt*9)bmFlakes(V.clone().add(v((Math.random()-.5)*8,4,(Math.random()-.5)*6)),8,3)},
   cam:k=>[V.clone().add(v(-6+k*5,3,12)),V.clone().add(v(0,2,0))],snap:true},
  {d:4.6,on(){BMR.g.visible=true;BMR.sail.visible=true;NOYAU.SFX.power();say('Et voici ton cadeau : une barque à voile, pour te promener sur le lac de Titan quand tu veux. Brumax soufflera dans la voile !')},
   upd(k,dt){const t=t0();BMR.g.position.set(TITAN[0]+18+k*6,-.35+Math.sin(t*1.6)*.06,TITAN[1]+6);BMR.g.rotation.set(0,Math.PI/2,Math.sin(t*1.7)*.05);E.g.position.copy(bmG(12,1,1));E.g.rotation.y=1.2;E.anim(dt,t,{puff:k<.4?1:0,blow:k>=.4})},
   cam:k=>[D.clone().add(v(4+k*3,4,-10)),D.clone().add(v(10+k*4,1,0))],snap:true}
 ],()=>{fight.on=false;BM.start();BM.lair.openDoor(true);showFriendCard(BM,()=>showTeaser(BM.next,()=>{done();say('Brumax est ton ami ! Ta barque à voile t’attend au ponton, à l’est du village. Pour rentrer sur les anneaux, retourne à la Comète.')}))});
}

let bmSnT=6,bmGoT=0;
BM.upd=(dt,t)=>{
 if(!IS_SAT)return;bmSkyUpd(dt);if(film.on)return;const T=onTitan(),E=BMM;
 if(BMW.pad.visible){BMW.ball.rotation.y+=dt;BMW.ball.position.y=2.6+Math.sin(t*2)*.12}
 if(!T){if(BMB.on)BMB.on=false;if(BM.s.film&&!BM.s.friend&&!BMS.moving&&NOYAU.state==='play'&&!NOYAU.cut&&!me.car&&!tour.on&&!AXV.on&&monSession(BM)!==1.5&&Math.hypot(me.p.x-BMW.PAD[0],me.p.z-BMW.PAD[1])<2.4){bmGoT+=dt;if(bmGoT>.25){bmGoT=0;bmGo()}}else bmGoT=0;return}
 if(!BMB.on)for(const[u,v,r]of TI_LAKES){const dx=me.p.x-TITAN[0]-u,dz=me.p.z-TITAN[1]-v,d=Math.hypot(dx,dz);const pont=Math.abs(dz)<1.3&&u===BMW.L[0]&&dx<0&&d>r-4.6;if(d<r&&!pont){me.p.x=TITAN[0]+u+dx/d*r;me.p.z=TITAN[1]+v+dz/d*r}}
 const tr=bmTrial();if(tr!==BMS.round){BMS.round=tr;BMS.ann=false;if(tr===1)bm1Setup();if(tr===2)bm2Setup();if(tr===3)bm3Setup()}
 if(tr&&!BMS.ann&&!BMS.asking&&NOYAU.state==='play'&&!NOYAU.cut&&!NOYAU.voixParle()){const c=[0,BMW.FOG,[BMW.DA[0]-6,BMW.DA[1]],BMW.RAIN][tr];if(bmD(me.p,...c)<16){BMS.ann=true;[0,bm1Say,bm2Say,bm3Say][tr]()}}
 bm1Upd(dt,t);bm2Upd(dt,t);bm3Upd(dt,t);bmBoatUpd(dt,t);bmCloudsUpd(dt,t);
 if(BM.s.friend&&!BMB.on)BMR.g.position.y=-.35+Math.sin(t*1.6)*.05;
 for(const K of[BMW.papa,BMW.maman])K.anim(dt,t+K.s,BM.s.friend?{happy:1}:{shiver:1});bmSnT-=dt;if(bmSnT<0){bmSnT=7+Math.random()*8;if(NOYAU.state==='play'&&bmD(me.p,...BMW.VIL)<18)pick([BMW.papa,BMW.maman]).sneeze()}
 {const on=tr===3||BM.s.friend;BMAMB.visible=on;if(on){BMAMB.position.set(me.p.x,0,me.p.z);const a=BMAMB.geometry.attributes.position;for(let i=0;i<a.count;i++){let y=a.getY(i)-dt*1.6;if(y<0)y=16;a.setY(i,y)}a.needsUpdate=true}}
 if(fight.on&&fight.m===BM)return;const L=BM.lair;if(!BM.s.friend)L.setSlots(monCrys(BM));L.glow.material.opacity=.18+Math.sin(t*3)*.08;
 const near=bmD(me.p,...BMW.LR)<26;E.g.visible=!!BM.s.film;E.g.position.copy(bmHomeP());
 if(!BM.s.friend){const se=monSession(BM);E.anim(dt,t,{sleep:se===1.5,k:se===1.5?1:.6});if(se===1.5&&near&&Math.random()<dt*.3){MSFX.snore();floatText('Z z z…',E.g.position.clone().add(bmV(0,4.6,0)),'#fff')}}
 else{E.g.rotation.y=near?Math.atan2(me.p.x-E.g.position.x,me.p.z-E.g.position.z):Math.PI;E.anim(dt,t,{happy:1,talk:false})}
 if(BM.s.film&&!BM.s.friend&&NOYAU.state==='play'&&!NOYAU.cut&&monSession(BM)===2&&!bmCloudNext()&&!BMS.asking&&bmD(me.p,...BMW.AR)<9)fightStart(BM);
};

BM.daily={n:'Brumax',e:'☁️',ball:0xffb35c,
 hello:'Brumax : « Boss du jour ! Fffouuu ! » Frappe-le quand il a le tournis et qu’il devient solide !',
 stun:['Brumax a le tournis : il est tout solide ! Vite, frappe !','Il ne peut plus se cacher ! Maintenant !','Aaatchoum ! Il a éternué son brouillard : vas-y !'],win:'Brumax souffle un nuage en forme de cœur : « Bravo, chevalier ! »',
 hitT:'Frappe Brumax, il est solide !',waitT:'Brumax : attends qu’il ait le tournis',goT:'Va jouer avec Brumax, le boss du jour',stepT:'Bats Brumax, le boss du jour : frappe-le quand il a le tournis',
 G:null,make(){if(!this.G){const E=makeBrumax();E.g.scale.setScalar(1);this.G=E}return this.G},
 upd(dt,t,phase){const E=this.G;if(!E)return;E.anim(dt,t,{k:phase==='dizzy'?1:.6,dizzy:phase==='dizzy',puff:phase==='spin'?.8:0,talk:phase!=='dizzy'&&Math.sin(t*2)>.5});
  if(phase==='spin')E.g.rotation.y+=dt*9;else E.g.rotation.y=Math.atan2(me.p.x-tm.p.x,me.p.z-tm.p.z)}};
jeuTest({BMT,BMW,BMF,get BMR(){return BMR},get BMM(){return BMM},get bmTrial(){return bmTrial()},bmGo,bmHome,bmCrewSet,bmPuffBlow,bmPour,bmBoard,bmSail});

const TB_COL=[0xff5a4f,0x4fa8ff,0xffd23d],TB_NOM=['rouge','bleu','jaune'];
const tbSound=c=>[MSFX.tbBoum,MSFX.tbTac,MSFX.tbDing][c]();
const tbG=(x,z,h=0)=>tbV(x,H(x,z)+h,z);
function makeTambourix(o={}){
 const g=new THREE.Group(),B=new THREE.Group();g.add(B);
 const body=lam(o.col||0x8f5bd8),dark=lam(o.dark||0x5a2f9a),gold=lam(0xffc23d,{emissive:0x4a3000}),wood=lam(0xe8c88a),red=lam(0xff5a4f),white=lam(0xffffff),black=lam(0x15131c),pink=lam(0xff8fb0);
 mesh(new THREE.CylinderGeometry(1.25,1.25,1.7,24),body,0,1.35,0,B);
 for(const y of[.52,2.18])mesh(new THREE.TorusGeometry(1.27,.12,8,28),gold,0,y,0,B).rotation.x=Math.PI/2;
 for(let i=0;i<10;i++){const a=i/10*Math.PI*2;const c=mesh(new THREE.CylinderGeometry(.035,.035,1.75,5),gold,Math.sin(a)*1.28,1.35,Math.cos(a)*1.28,B);c.rotation.y=a;c.rotation.x=.45}
 const belly=new THREE.Group();belly.position.set(0,1.35,1.16);B.add(belly);
 const skin=mesh(new THREE.CircleGeometry(.78,26),new THREE.MeshLambertMaterial({color:0xfff1d0,emissive:0x2a2010}),0,0,.1,belly);
 mesh(new THREE.TorusGeometry(.8,.08,8,26),gold,0,0,.1,belly);
 const glow=new THREE.Mesh(new THREE.RingGeometry(.9,1.2,32),glowM(0xffe14d,.0));glow.position.z=.14;belly.add(glow);
 const head=new THREE.Group();head.position.y=2.95;B.add(head);
 mesh(new THREE.SphereGeometry(.85,18,14),body,0,0,0,head);
 const eyes=[-1,1].map(s=>{const w=mesh(new THREE.SphereGeometry(.26,12,10),white,.3*s,.15,.66,head);const p=mesh(new THREE.SphereGeometry(.12,10,8),black,.3*s,.15,.89,head);return{w,p,s}});
 const lids=[-1,1].map(s=>{const l=mesh(new THREE.SphereGeometry(.28,12,8,0,Math.PI*2,0,Math.PI/2),body,.3*s,.16,.67,head);l.rotation.x=.25;l.visible=false;return l});
 for(const s of[-1,1])mesh(new THREE.SphereGeometry(.12,8,6),pink,.55*s,-.16,.62,head);
 const mouth=mesh(new THREE.TorusGeometry(.22,.05,6,16,Math.PI),black,0,-.28,.77,head);
 const brows=[-1,1].map(s=>mesh(new THREE.BoxGeometry(.3,.07,.06),dark,.3*s,.5,.74,head));
 for(const s of[-1,1]){const a=mesh(new THREE.CylinderGeometry(.04,.04,.75,6),wood,.3*s,.95,0,head);a.rotation.z=-.3*s;mesh(new THREE.SphereGeometry(.13,8,6),red,.42*s,1.3,0,head)}
 const arms=[-1,1].map(s=>{const A=new THREE.Group();A.position.set(1.22*s,1.95,.15);B.add(A);mesh(new THREE.CapsuleGeometry(.16,.45,4,8),body,0,-.32,0,A);
  const st=new THREE.Group();st.position.set(0,-.7,0);A.add(st);const sk=mesh(new THREE.CylinderGeometry(.05,.05,1.1,6),wood,0,0,.5,st);sk.rotation.x=Math.PI/2;mesh(new THREE.SphereGeometry(.13,8,6),red,0,0,1.05,st);A.stick=st;return A});
 const legs=[-1,1].map(s=>{const L=new THREE.Group();L.position.set(.55*s,.5,0);B.add(L);mesh(new THREE.CylinderGeometry(.2,.22,.45,8),dark,0,-.2,0,L);mesh(new THREE.SphereGeometry(.3,10,8),dark,0,-.42,.15,L).scale.set(1,.5,1.4);return L});
 const stars=new THREE.Group();stars.position.y=4.3;g.add(stars);stars.visible=false;
 for(let i=0;i<4;i++){const st=new THREE.Mesh(starGeo,starMat);st.scale.setScalar(.45);const a=i*Math.PI/2;st.position.set(Math.sin(a)*1,0,Math.cos(a)*1);stars.add(st)}
 const E={g,B,head,belly,skin,glow,eyes,lids,mouth,brows,arms,legs,stars,beat:0,side:0,sq:0,talkT:0};
 E.hit=side=>{E.beat=1;E.side=side===undefined?1-E.side:side};
 E.anim=(dt,t,o={})=>{
  E.beat=Math.max(0,E.beat-dt*5);E.sq=Math.max(0,E.sq-dt*2.5);E.talkT=Math.max(0,E.talkT-dt);const b=E.beat;
  belly.scale.set(1+b*.14,1+b*.14,1);skin.position.z=.1+b*.14;
  arms.forEach((A,i)=>{const s=i?1:-1,m=E.side===i?b:0,dn=o.dance?Math.sin(t*8+i*Math.PI):0;
   A.rotation.x=o.dance?-1.6+dn*.8:-.45-m*1.2;A.rotation.z=o.dance?s*(.9+dn*.3):s*.2;A.rotation.y=o.dance?0:-s*.55});
  const hop=o.hop?Math.abs(Math.sin(t*o.hop))*.45:0;
  B.position.y=hop;B.rotation.z=(o.dance?Math.sin(t*6)*.18:0)+(o.tilt||0);B.scale.set(1+E.sq*.15,1-E.sq*.15,1+E.sq*.15);
  legs.forEach((L,i)=>L.rotation.x=o.dance||o.walk?Math.sin(t*(o.walk?11:8)+i*Math.PI)*.55:0);
  const talk=o.talk||E.talkT>0,happy=o.happy||talk||o.dance;
  mouth.rotation.z=happy?Math.PI:0;mouth.scale.set(1,talk?.6+Math.abs(Math.sin(t*14))*1.2:1,1);
  for(const e of eyes){e.p.position.x=.3*e.s+(o.dizzy?Math.sin(t*9+e.s)*.07:0);e.p.position.y=.15+(o.dizzy?Math.cos(t*9+e.s)*.07:0)}
  lids.forEach(l=>l.visible=!!o.sleep);brows.forEach((br,i)=>br.rotation.z=(happy?.08:-.32)*(i?1:-1));
  stars.visible=!!o.dizzy;stars.rotation.y+=dt*3;
  glow.material.opacity=o.gold?.55+Math.sin(t*16)*.3:0;
 };
 E.anim(0,0);return E;
}
function makeDrumT(c,r=1.1,h=1){
 const g=new THREE.Group();
 mesh(new THREE.CylinderGeometry(r,r*1.06,h,22),lam(c,{emissive:0x141010}),0,h/2,0,g);
 for(const y of[.08,h-.04])mesh(new THREE.TorusGeometry(r*1.03,.07,6,24),lam(0xffc23d),0,y,0,g).rotation.x=Math.PI/2;
 const skin=mesh(new THREE.CylinderGeometry(r*.97,r*.97,.06,22),new THREE.MeshLambertMaterial({color:0xfff1d0,emissive:0x000000}),0,h+.02,0,g);
 const ring=new THREE.Mesh(new THREE.RingGeometry(1,1.16,40),glowM(0xffe14d,.8));ring.rotation.x=-Math.PI/2;ring.position.y=h+.12;g.add(ring);ring.visible=false;
 const halo=new THREE.Mesh(new THREE.SphereGeometry(r*1.6,12,8),glowM(c,0));halo.position.y=h*.6;g.add(halo);
 const lamps=[0,1,2,3].map(i=>{const l=new THREE.Mesh(new THREE.SphereGeometry(.16,8,6),new THREE.MeshBasicMaterial({color:0x40405a}));const a=-Math.PI*.35+i*Math.PI*.23;l.position.set(Math.sin(a)*(r+.45),h+.25,Math.cos(a)*(r+.45));g.add(l);l.visible=false;return l});
 const D={g,skin,ring,halo,lamps,r,h,c,sq:0,lit:0,tw:0};
 D.hit=()=>{D.sq=1;D.lit=1};
 D.setLamps=(n,of)=>lamps.forEach((l,i)=>{l.visible=i<of;l.material.color.setHex(i<n?0x52ff8a:0x40405a)});
 D.upd=(dt,t)=>{D.sq=Math.max(0,D.sq-dt*4);D.lit=Math.max(0,D.lit-dt*2.5);skin.scale.set(1,1-D.sq*.6,1);g.scale.set(1+D.sq*.06,1-D.sq*.08,1+D.sq*.06);
  skin.material.emissive.setHex(D.lit>.05?0x806020:0);halo.material.opacity=D.lit*.35+(D.tw?(.18+Math.sin(t*8)*.12):0)};
 return D;
}
function makeNoteT(c){const g=new THREE.Group();const m=glowM(c);
 const hd=new THREE.Mesh(new THREE.SphereGeometry(.26,10,8),m);hd.scale.set(1.25,.9,1);g.add(hd);
 const st=new THREE.Mesh(new THREE.CylinderGeometry(.04,.04,.8,6),m);st.position.set(.27,.4,0);g.add(st);
 const fl=new THREE.Mesh(new THREE.BoxGeometry(.3,.1,.06),m);fl.position.set(.4,.74,0);fl.rotation.z=-.5;g.add(fl);return g}
function makeBoardT(){
 const g=new THREE.Group();scene.add(g);g.visible=false;
 const bg=mesh(new THREE.BoxGeometry(1,1,.2),lam(0x1d2350),0,0,0,g),fr=mesh(new THREE.BoxGeometry(1,1,.1),lam(0xffc23d),0,0,-.08,g);
 const legs=[-1,1].map(()=>mesh(new THREE.CylinderGeometry(.1,.1,2.8,6),lam(0xbfc6d6),0,-1.9,-.05,g));
 const slots=[];for(let i=0;i<15;i++){const d=new THREE.Mesh(new THREE.CircleGeometry(.24,18),new THREE.MeshBasicMaterial({color:0xffffff}));d.position.z=.12;g.add(d);
  const r=new THREE.Mesh(new THREE.RingGeometry(.19,.27,20),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.85}));r.position.z=.12;g.add(r);slots.push({d,r,sh:0,col:0})}
 const Bd={g,slots,n:0,L:0,unit:[],shown:0,filled:0};
 Bd.setup=unit=>{const L=unit.length,N=3*L,sp=.62,gap=.32,W=N*sp+2*gap+.9;Bd.unit=unit;Bd.L=L;Bd.n=N;Bd.shown=0;Bd.filled=0;
  bg.scale.set(W,1.3,1);fr.scale.set(W+.3,1.6,1);legs[0].position.x=-W/2+.5;legs[1].position.x=W/2-.5;
  slots.forEach((S,i)=>{S.d.visible=S.r.visible=false;S.sh=0;if(i>=N)return;const x=(i-(N-1)/2)*sp+(Math.floor(i/L)-1)*gap;S.d.position.x=S.r.position.x=x;S.col=unit[i%L];S.d.material.color.setHex(TB_COL[S.col])})};
 Bd.upd=(dt,t)=>{if(!g.visible)return;const L=Bd.L;slots.forEach((S,i)=>{if(i>=Bd.n)return;S.sh=Math.max(0,S.sh-dt*3);const y=Math.sin(S.sh*30)*S.sh*.15;S.d.position.y=S.r.position.y=y;
  if(i<2*L){S.d.visible=i<Bd.shown;S.r.visible=false}else{const j=i-2*L;S.d.visible=j<Bd.filled;S.r.visible=!S.d.visible&&Bd.shown>=2*L;S.r.material.opacity=j===Bd.filled?.55+Math.sin(t*8)*.35:.5}})};
 return Bd;
}
function makeGlaco(){
 const g=new THREE.Group();scene.add(g);
 for(const s of[-1,1])mesh(new THREE.BoxGeometry(.16,.7,2.6),lam(0x8a5a2a),s*.9,.35,0,g);
 const bars=[0,1,2,3,4].map(i=>{const b=mesh(new THREE.BoxGeometry(2.2-i*.25,.14,.38),new THREE.MeshLambertMaterial({color:[0xcfefff,0xbfe6ff,0xd6f0ff,0xb8e2ff,0xe6f7ff][i],emissive:0x2a5a78,transparent:true,opacity:.92}),0,.76,-1+i*.5,g);return b});
 const sticks=[0,1,2].map(i=>{const s=new THREE.Group();s.position.set(-.6+i*.6,.92,1.35);g.add(s);const k=mesh(new THREE.CylinderGeometry(.04,.04,.9,6),lam(0xe8c88a),0,0,0,s);k.rotation.x=Math.PI/2;mesh(new THREE.SphereGeometry(.11,8,6),glowM(TB_COL[i]),0,0,.45,s);return s});
 return{g,bars,sticks};
}
const TBT=TB.s.tr;
const tbTrial=()=>!TB.s.film||TB.s.friend?0:!TB.s.crys[0]?1:!TB.s.crys[1]?2:!TB.s.crys[2]?3:0;
TB.ready=()=>IS_SAT&&WS.intro&&monAfter(BM)&&!onTitan()&&!AXV.on&&!tour.on&&!boss.on&&!cine.on;
const tbLv=()=>AGE()<=6?0:AGE()<=8?1:2;
function tbAsk(o,done){TBS.asking=true;askQ(Object.assign({easy:false},o,{done:first=>{TBS.asking=false;NOYAU.SAVE.stars+=first?3:1;updHUD();done&&done(first)}}))}
function tbCountQ(lv,n){
 n=clamp(n,0,2);
 if(lv<=0){const k=[rint(3,4),rint(4,5),rint(5,6)][n];
  return{seq:Array(k).fill(0),gap:0,M:{txt:'Coups de tambour : ?',say:'Combien de coups de tambour as-tu entendus ?',ans:k,full:`${k} coups de tambour ! Bien compté !`,cid:'ext'}}}
 if(lv===1){const a=rint(2,3)+(n>1?1:0),b=rint(1,2)+(n>0?1:0);
  return{seq:[...Array(a).fill(0),...Array(b).fill(1)],gap:a,M:{txt:'Coups en tout : ?',say:'Il a joué des BOUM, puis des TAC. Combien de coups en tout ?',ans:a+b,full:`${a} BOUM et ${b} TAC : ${a} plus ${b}, ça fait ${a+b} coups !`,cid:'ext'}}}
 const m=n===0?3:n===1?4:pick([3,4]),k=n===0?rint(2,3):rint(3,4);const seq=[];for(let i=0;i<k;i++)for(let j=0;j<m;j++)seq.push(j?1:0);
 return{seq,gap:m,M:{txt:`${k} mesures de ${m} temps : ? temps`,say:`Il a joué ${k} mesures. Chaque mesure a ${m} temps : un BOUM, puis des TAC. Combien de temps en tout ?`,ans:k*m,full:`${k} fois ${m}, ça fait ${k*m} temps !`,cid:'ext'}};
}
function tbMotif(lv,n){
 const base=[[[0,1],[0,0,1],[0,1,1]],[[0,1,1],[0,1,2],[0,0,1,2]],[[0,1,2,1],[0,0,1,2],[0,1,1,2,2]]][clamp(lv,0,2)][clamp(n,0,2)];
 const map=lv<=0?(Math.random()<.5?[0,1,2]:[1,0,2]):shuffle([0,1,2]);return base.map(c=>map[c]);
}

const TBW={T1:[-62,108],T2:[-100,104],T3:[-80,141],AR:[-101,124],LR:[-124,124],GLA:[-56,100],
 D1:[[-67,106],[-62,111],[-57,106]],BAND:[[-104,98],[-98,104],[-104,110]],D3:[[-85,139],[-80,139],[-75,139]],FD:[[-105,118],[-101,130],[-96,119]],
 KIDS:[[-75,120],[-90,112],[-90,134]],
 drums1:[],band:[],drums3:[],fdrums:[],board:null,fboard:null,kids:[],dancers:[],gla:null};
const TB1={t:0,beats:0,last:-1,good:0,miss:0};
const TB2={B:null,seq:[],i:0,t:0,pp:.6,Q:null,notes:[],gap:0};
const TB3={unit:[],st:'idle',i:0,t:0,pos:0,wrong:0};
const TBF={p:tbV(0,0,0),t:0,bt:0,beat:0,gold:false,notes:[],back:0,throwT:0,unit:[],st:'idle',i:0,pos:0,wrong:0,show:0};
let TBM=null;
const tbNear=([x,z],r)=>Math.hypot(me.p.x-x,me.p.z-z)<r;
if(IS_SAT){
 {const inZ=(x,z)=>[TBW.T1,TBW.T2,TBW.T3,TBW.AR,TBW.GLA].some(([a,b])=>Math.hypot(x-a,z-b)<12)||Math.hypot(x-TBW.LR[0],z-TBW.LR[1])<10||TBW.KIDS.some(([a,b])=>Math.hypot(x-a,z-b)<4);
  for(const c of COL)if(inZ(c.x,c.z)&&!c.id)c.off=true;
  for(const im of scene.children.filter(o=>o.isInstancedMesh&&o.count===260)){const m=new THREE.Matrix4(),p=new THREE.Vector3(),q=new THREE.Quaternion(),sc=new THREE.Vector3();let ch=false;
   for(let i=0;i<im.count;i++){im.getMatrixAt(i,m);m.decompose(p,q,sc);if(sc.x>0&&inZ(p.x,p.z)){sc.set(0,0,0);m.compose(p,q,sc);im.setMatrixAt(i,m);ch=true}}if(ch)im.instanceMatrix.needsUpdate=true}}
 TBM=makeTambourix();scene.add(TBM.g);TBM.g.visible=false;
 TB.lair=TBW.lair=makeLair(TBW.LR[0],TBW.LR[1],Math.PI/2,0xe0c8ff);
 TBW.gla=makeGlaco();TBW.gla.g.position.copy(tbG(...TBW.GLA));TBW.gla.g.rotation.y=Math.PI/2;
 TBW.drums1=TBW.D1.map(([x,z],i)=>{const D=makeDrumT(0xcfefff,1.15,1.1);D.g.position.copy(tbG(x,z));scene.add(D.g);D.col=addCol(x,z,1.2);D.x=x;D.z=z;D.i=i;return D});
 TBW.band=TBW.BAND.map(([x,z],i)=>{const R=makeRobot();R.g.position.copy(tbG(x,z));R.g.rotation.y=Math.PI/2;scene.add(R.g);
  const D=makeDrumT(TB_COL[0],.42,.45);D.g.rotation.x=Math.PI/2;D.g.position.set(0,.95,.78);R.g.add(D.g);
  return{R,D,i,x,z,st:'sleep',t:0,col:addCol(x,z,1)}});
 TBW.drums3=TBW.D3.map(([x,z],i)=>{const D=makeDrumT(TB_COL[i],1,1);D.g.position.copy(tbG(x,z));scene.add(D.g);D.col=addCol(x,z,1.05);D.x=x;D.z=z;D.i=i;return D});
 TBW.board=makeBoardT();TBW.board.g.position.copy(tbG(TBW.T3[0],TBW.T3[1]+5,3.3));TBW.board.g.rotation.y=Math.PI;
 TBW.fdrums=TBW.FD.map(([x,z],i)=>{const D=makeDrumT(TB_COL[i],1,1);D.g.position.copy(tbG(x,z));scene.add(D.g);D.g.visible=false;D.x=x;D.z=z;D.i=i;return D});
 TBW.fboard=makeBoardT();TBW.fboard.g.position.copy(tbG(TBW.AR[0]-6,TBW.AR[1]+8,4.2));TBW.fboard.g.rotation.y=Math.PI*.75;
 TBW.kids=TBW.KIDS.map(([x,z],i)=>{const K=makeTambourix({col:[0xff8fb0,0x6fc8ff,0x9be07a][i],dark:[0xc0507a,0x2a7ac0,0x4a9a3a][i]});K.g.scale.setScalar(.42);K.g.position.copy(tbG(x,z));K.g.rotation.y=Math.PI/2;scene.add(K.g);K.g.visible=false;return{K,i,x,z,st:'sleep',t:0}});
 TBW.dancers=[0,1,2].map(i=>{const R=makeRobot();scene.add(R.g);R.g.visible=false;return{R,i,st:'idle',t:0,home:tbV(0,0,0),rot:tbV(0,0,0)}});
}
const tbDancerSpot=()=>{const tr=tbTrial();return tr===2?[TBW.T2[0]+8,TBW.T2[1]-6,Math.PI]:tr===3?[TBW.T3[0]+10,TBW.T3[1]+1,-Math.PI/2]:[TBW.T1[0]-2,TBW.T1[1]-8,Math.PI]};
function tbDancersAt(x,z,face=Math.PI){const px=Math.cos(face),pz=-Math.sin(face);
 TBW.dancers.forEach((d,i)=>{d.home.copy(tbG(x+px*(i-1)*2.4,z+pz*(i-1)*2.4));d.face=face;d.R.g.position.copy(d.home);d.R.g.rotation.set(0,face,0);d.st='idle';d.t=0;d.at=null;d.R.g.visible=true})}
function tbDance(fall,at){for(const d of TBW.dancers){d.st='dance';d.t=-d.i*.12;d.fall=fall;d.stay=3.2;d.at=at||null}}
function tbDancersUpd(dt,t){
 for(const d of TBW.dancers){if(!d.R.g.visible)continue;const g=d.R.g;d.t+=dt;
  if(d.st==='idle'){g.position.y=d.home.y+Math.abs(Math.sin(t*3+d.i))*.12;g.rotation.z=Math.sin(t*2+d.i)*.06;g.rotation.x=0}
  else if(d.st==='dance'){const k=Math.max(0,d.t);g.position.y=d.home.y+Math.abs(Math.sin(k*7))*.7;g.rotation.y+=dt*(d.i===1?-6:6);g.rotation.z=Math.sin(k*9)*.3;
   if(k>2.3&&d.fall){d.st='fall';d.t=0;d.from=g.position.clone();if(d.i===0){MSFX.tbPile();setTimeout(()=>floatText('BADABOUM !',TBW.dancers[1].R.g.position.clone().add(tbV(0,2.8,0)),'#ffe14d'),450)}}
   else if(k>2.6&&!d.fall){d.st='idle';MSFX.tbYay()}}
  else if(d.st==='fall'){const k=Math.min(1,d.t/.6);const to=(d.at||TBW.dancers[1].home).clone().add(tbV((d.i-1)*.5,d.at?3.4+d.i*.6:d.i===1?0:.8+d.i*.35,0));g.position.lerpVectors(d.from,to,k);g.position.y+=Math.sin(k*Math.PI)*1.2;
   g.rotation.x=lerp(0,[1.4,-1.6,2.6][d.i],k);g.rotation.z=lerp(g.rotation.z,[.6,-.4,1.2][d.i],k);if(k>=1){d.st='pile';d.t=0;if(d.i===2)burst(to.clone(),0xd9d4ea,30,5)}}
  else if(d.st==='pile'){if(d.t>(d.stay||3.2)){d.st='idle';g.position.copy(d.home);g.rotation.set(0,d.face,0);if(d.i===0)floatText('On se relève !',d.home.clone().add(tbV(0,2.6,0)),'#fff')}}}
}

function tbIntro(){
 const v=tbV,E=TBM,G=TBW.gla;const C=tbG(TBW.GLA[0]-3,TBW.GLA[1]+2);const BP=tbG(TBW.GLA[0]+1.6,TBW.GLA[1]+1.5,1.7);const OUT=tbG(TBW.LR[0]+10,TBW.LR[1]);
 G.sticks.forEach(s=>s.visible=true);E.g.visible=true;E.g.scale.setScalar(1.2);E.g.position.copy(C.clone().add(v(-14,0,6)));E.g.position.y=H(E.g.position.x,E.g.position.z);
 tbDancersAt(C.x-4,C.z-3.5,0);
 let bt=0,piled=0,grab=0;const t0=()=>performance.now()/1000;const face=p=>{E.g.rotation.y=Math.atan2(p.x-E.g.position.x,p.z-E.g.position.z)};
 const drumWalk=(dt,to,spd)=>{bt+=dt;if(bt>.42){bt=0;E.hit();(E.side?MSFX.tbBoum:MSFX.tbTac)()}E.g.position.lerp(to,Math.min(1,dt*spd));E.g.position.y=H(E.g.position.x,E.g.position.z);face(to)};
 playFilm([
  {d:4.6,on(){E.g.visible=false;say('Bip : « Écoute, chevalier ! Mon glaçophone, un xylophone en glace : ding, ding, ding ! »');MSFX.tbGla()},
   upd(k,dt){const t=t0();bip.position.copy(BP).add(v(0,Math.abs(Math.sin(t*5))*.15,0));G.bars.forEach((b,i)=>b.position.y=.76+(Math.sin(t*8-i)>.85?.05:0))},
   cam:k=>[BP.clone().add(v(4,.8+k*.6,4)),tbG(TBW.GLA[0],TBW.GLA[1],.9)],snap:true},
  {d:5,on(){E.g.visible=true;say('« Boum, boum, tac ! » Qui arrive en tapant sur son ventre ? C’est Tambourix, le monstre-tambour !');setTimeout(()=>bigText('Tambourix !'),700);MSFX.tbCry()},
   upd(k,dt){const t=t0();drumWalk(dt,C.clone().add(v(-3,0,1)),1.4);E.anim(dt,t,{walk:1,talk:k>.3&&k<.6})},
   cam:k=>[C.clone().add(v(6,3.5,8)),E.g.position.clone().add(v(0,2.2,0))],snap:true},
  {d:5.6,on(){say('Il veut faire danser les Ronchonbots. Ils essaient sa danse, ils tournent, ils sautent… et BADABOUM ! Ils tombent tous en tas !');tbDance(true);TBW.dancers.forEach(d=>d.stay=9)},
   upd(k,dt){const t=t0();bt+=dt;if(bt>.4){bt=0;E.hit();(E.side?MSFX.tbBoum:MSFX.tbTac)()}E.anim(dt,t,{dance:k>.55?0:1,happy:1,talk:k>.6});face(TBW.dancers[1].R.g.position);tbDancersUpd(dt,t)},
   cam:k=>[C.clone().add(v(3,4,-9)),TBW.dancers[1].R.g.position.clone().add(v(0,1,0))],snap:true},
  {d:4.4,on(){say('Il chipe les trois baguettes du glaçophone… et file en dansant vers sa grotte, au nord-ouest !');MSFX.tbCry()},
   upd(k,dt){const t=t0();tbDancersUpd(dt,t);if(!grab&&k>.2){grab=1;NOYAU.SFX.star();G.sticks.forEach(s=>{burst(s.getWorldPosition(v(0,0,0)),0xffe14d,12,3);s.visible=false})}
    if(k<.25){E.g.position.lerp(tbG(TBW.GLA[0]-1.6,TBW.GLA[1]),Math.min(1,dt*3));E.g.position.y=H(E.g.position.x,E.g.position.z);E.anim(dt,t,{walk:1,happy:1})}
    else{drumWalk(dt,OUT,.7);E.anim(dt,t,{dance:1,happy:1})}},
   cam:k=>[C.clone().add(v(7,5,6)),E.g.position.clone().add(v(0,2,0))],snap:true},
  {d:3.2,on(){say('Bip : « Mes baguettes ! » Épreuve 1 : les tambours de glace, juste à côté. Frappe-les en rythme !')},
   upd(k,dt){const t=t0();bip.position.copy(BP).add(v(0,Math.abs(Math.sin(t*12))*.3,0));E.g.visible=false;tbDancersUpd(dt,t)},
   cam:k=>[BP.clone().add(v(3,.6,2)),BP.clone()],snap:true}
 ],()=>{TB.s.film=true;save();TB.start();setObjective()});
}
TB.intro=()=>tbIntro();

function tbHome(){const L=TBW.lair;return tbG(L.front[0]+2,L.front[1]+5)}
function tbPlace(){
 if(!IS_SAT)return;const E=TBM;E.g.visible=!!TB.s.film;E.g.scale.setScalar(TB.s.friend?1:1.2);if(!TB.s.film)return;
 E.g.position.copy(tbHome());E.g.rotation.y=Math.PI/2;
}
TB.start=()=>{
 if(!IS_SAT)return;TBS.asking=false;TBS.play=false;TBS.round=-1;TBS.ann=false;TB2.B=null;tb2NotesClear();TB3.st='idle';tbFNotesClear();
 TBW.gla.sticks.forEach(s=>s.visible=!TB.s.film||TB.s.friend);
 TBW.drums1.forEach(D=>{D.ring.visible=false;D.setLamps(0,0)});
 TBW.band.forEach(b=>{const done=b.i<TBT.ct||TB.s.crys[1];b.st=done?'down':'sleep';b.t=0;b.R.g.position.copy(tbG(b.x,b.z));b.R.g.rotation.set(done?-1.45:0,Math.PI/2,0)});
 TBW.board.g.visible=false;TBW.fboard.g.visible=false;TBW.fdrums.forEach(D=>D.g.visible=false);
 TBW.kids.forEach(k=>{k.st=TBT.kid[k.i]||TB.s.friend?'gone':'sleep';k.K.g.visible=false});
 if(TB.s.friend)TB.lair.openDoor(true);else TB.lair.close();TB.lair.setSlots(monCrys(TB));
 const[dx,dz,df]=TB.s.friend?[TBW.LR[0]+14,TBW.LR[1]-4,-Math.PI/2]:tbDancerSpot();if(TB.s.film)tbDancersAt(dx,dz,df);else TBW.dancers.forEach(d=>d.R.g.visible=false);
 tbPlace();
};
TB.busy=()=>!!(TBS.asking||TBS.play);

const tb1Per=()=>[1.35,1.15,1][tbLv()];
const tb1Need=()=>[3,4,4][tbLv()];
const tb1Win=()=>[.36,.29,.25][tbLv()]+(TB1.miss>=8?.1:0);
function tb1Setup(){TB1.t=0;TB1.beats=0;TB1.last=-1;TB1.good=0;TB1.miss=0;TBW.drums1.forEach((D,i)=>D.setLamps(i<TBT.ry?tb1Need():0,i<=TBT.ry?tb1Need():0))}
function tb1Say(){say(TBT.ry===0?'Les tambours de glace ! Sur les anneaux, il n’y a pas d’air pour porter le son : la musique arrive par la radio de ton casque. Regarde l’anneau doré : il se resserre… Frappe le tambour juste quand il le touche. BOUM !':
 pick(['Le tambour suivant ! Attends que l’anneau doré touche le tambour… et BOUM !','Encore un tambour ! Écoute le tic-tac et frappe en rythme.']))}
function tb1Hit(){
 if(tbTrial()!==1||TBS.asking||TBT.ry>=3)return;const D=TBW.drums1[TBT.ry];D.hit();me.monHit=true;MSFX.tbBoum();
 const P=tb1Per(),off=Math.min(TB1.t,P-TB1.t),id=TB1.beats+(TB1.t>P/2?1:0),top=D.g.position.clone().add(tbV(0,2.2,0));
 if(off<=tb1Win()&&id!==TB1.last){TB1.last=id;TB1.good++;burst(top,0xffe14d,24,4);floatText(pick(['En rythme !','Pile !','BOUM !']),top.clone().add(tbV(0,.6,0)),'#ffe14d');D.setLamps(TB1.good,tb1Need());
  if(TB1.good>=tb1Need())tb1Done();return}
 TB1.miss++;floatText(id===TB1.last?'Une fois par temps !':TB1.t<P/2?'Trop tard !':'Trop tôt !',top,'#ff8fdc');
 if(performance.now()-TBS.missSaid>9000){TBS.missSaid=performance.now();say(pick(['Presque ! Attends que l’anneau doré touche le tambour, et frappe à ce moment-là.','Écoute le tic-tac : tic… tic… et BOUM quand l’anneau touche !']))}
}
function tb1Done(){
 TBS.asking=true;const n=TBT.ry,D=TBW.drums1[n];D.ring.visible=false;MSFX.tbRoll();burst(D.g.position.clone().add(tbV(0,2,0)),0xffe14d,40,6);tbDance(n===2);
 say(['Bravo, tu joues en rythme ! Les Ronchonbots essaient de danser… Ta question :','Super rythme ! Une question :','Le dernier tambour ! Regarde les Ronchonbots… BADABOUM ! Une dernière question :'][n]);
 setTimeout(()=>tbAsk({kind:['m','sp','m'][n],title:`🥁 Les tambours de glace · tambour ${n+1}/3`},()=>{TBT.ry=n+1;save();tb1Setup();
  if(TBT.ry>=3){NOYAU.SFX.unlock();say('Les trois tambours chantent ! Et regarde : un cristal sort du dernier tambour…');setTimeout(()=>monGiveCrystal(TB,0,TBW.drums1[2].g.position.clone().add(tbV(0,2,0)),'Épreuve 2 : l’orchestre des Ronchonbots ! Ils dorment avec leurs tambours, un peu plus à l’ouest. Réveille-les avec ton épée et compte bien les coups.'),1200)}
  else tb1Say();setObjective()}),1500);
}
function tb1Upd(dt,t){
 const on=tbTrial()===1;
 TBW.drums1.forEach((D,i)=>{D.upd(dt,t);D.tw=on&&i===TBT.ry&&!TBS.asking;if(!on||i!==TBT.ry||TBS.asking)D.ring.visible=false});
 if(!on||TBS.asking||NOYAU.state!=='play'||NOYAU.cut||TBT.ry>=3)return;
 const D=TBW.drums1[TBT.ry];if(Math.hypot(me.p.x-D.x,me.p.z-D.z)>12){D.ring.visible=false;return}
 TBS.hush=.5;const P=tb1Per();TB1.t+=dt;if(TB1.t>=P){TB1.t-=P;TB1.beats++;MSFX.tbTick()}
 const k=TB1.t/P,s=D.r*(1+(1-k)*1.8);D.ring.visible=true;D.ring.scale.set(s,s,1);D.ring.material.opacity=.3+.65*k;
 const hot=Math.min(TB1.t,P-TB1.t)<=tb1Win();D.ring.material.color.setHex(hot?0x52ff8a:0xffe14d);
}

function tb2NotesClear(){for(const n of TB2.notes)scene.remove(n.g);TB2.notes.length=0}
function tb2Wake(b){
 if(tbTrial()!==2||TBS.asking||TBS.play||b.st!=='sleep')return;me.monHit=true;NOYAU.SFX.hit();
 const n=TBT.ct,Q=tbCountQ(tbLv(),n);TB2.B=b;TB2.seq=Q.seq;TB2.Q=Q.M;TB2.gap=Q.gap;TB2.i=-1;TB2.t=-1.6;TB2.pp=[.75,.62,.48][tbLv()];TBS.play=true;tb2NotesClear();
 b.st='play';b.t=0;floatText('Bip ?',b.R.g.position.clone().add(tbV(0,2.6,0)),'#fff');
 say(n===0?'Un Ronchonbot batteur se réveille ! Écoute bien ce qu’il joue, et compte les coups de tambour.':pick(['Chut… il va jouer. Compte bien !','Écoute et compte !']));
}
function tb2Upd(dt,t){
 for(const b of TBW.band){b.D.upd(dt,t);const g=b.R.g;b.t+=dt;
  if(b.st==='sleep'){g.rotation.z=Math.sin(t*1.2+b.i)*.08;if(tbTrial()===2&&Math.random()<dt*.25&&tbNear([b.x,b.z],30))floatText('Z z z…',g.position.clone().add(tbV(0,2.4,0)),'#fff');b.D.tw=tbTrial()===2&&!TBS.play&&!TBS.asking}
  else if(b.st==='play'){g.rotation.z=0;b.D.tw=0}
  else if(b.st==='dance'){g.position.y=H(b.x,b.z)+Math.abs(Math.sin(b.t*7))*.6;g.rotation.y=Math.PI/2+b.t*7;if(b.t>2){b.st='fall';b.t=0}}
  else if(b.st==='fall'){const k=Math.min(1,b.t/.5);g.position.y=H(b.x,b.z);g.rotation.set(-1.45*k,Math.PI/2+.3,0);if(k>=1){b.st='down';MSFX.thud&&MSFX.thud();burst(g.position.clone().add(tbV(0,.5,0)),0xd9d4ea,20,4);floatText('BADABOUM !',g.position.clone().add(tbV(0,2,0)),'#ffe14d')}}
  else if(b.st==='down'){b.D.tw=0}}
 for(const n of TB2.notes){n.g.position.y=lerp(n.g.position.y,n.y,Math.min(1,dt*6));n.g.rotation.y+=dt*.8}
 if(!TB2.B||!TBS.play)return;
 TBS.hush=1;TB2.t+=dt;const B=TB2.B;
 while(TB2.t>=TB2.pp&&TB2.i<TB2.seq.length){TB2.t-=TB2.pp;TB2.i++;if(TB2.i>=TB2.seq.length)break;
  const c=TB2.seq[TB2.i];B.D.hit();tbSound(c);
  const g=makeNoteT(TB_COL[c]);const gp=TB2.gap?Math.floor(TB2.i/TB2.gap):0,N=TB2.seq.length,ng=TB2.gap?Math.ceil(N/TB2.gap):1;
  const x=(TB2.i-(N-1)/2)*.62+(gp-(ng-1)/2)*.45;const base=B.R.g.position;g.position.set(base.x+1.2,base.y+2.2,base.z-x);scene.add(g);TB2.notes.push({g,y:base.y+3.2})}
 if(TB2.i>=TB2.seq.length&&TB2.t>.9){TBS.play=false;const n=TBT.ct;TBS.asking=true;
  tbAsk({kind:'m',M:TB2.Q,title:`🔢 L’orchestre des Ronchonbots · batteur ${n+1}/3`},()=>{TBT.ct=n+1;save();B.st='dance';B.t=0;MSFX.tbYay();tb2NotesClear();TB2.B=null;
   say(n<2?pick(['Il essaie de danser… il tourne, il tourne… BADABOUM ! Ha ha ! Réveille le batteur suivant.','Bravo ! Il danse… et patatras, il tombe sur les fesses ! Au suivant !']):'Le dernier batteur danse… BADABOUM ! L’orchestre est fini !');
   if(TBT.ct>=3)setTimeout(()=>{NOYAU.SFX.unlock();monGiveCrystal(TB,1,B.R.g.position.clone().add(tbV(0,2,0)),'Épreuve 3 : le motif ! Va voir la partition de Tambourix, au nord, et continue sa musique sur les tambours de couleur.')},2600);
   setObjective()})}
}

function tb3New(){const n=Math.min(2,TBT.mo);TB3.unit=tbMotif(tbLv(),n);TB3.st='show';TB3.i=-1;TB3.t=-1;TB3.pos=0;TB3.wrong=0;TBW.board.setup(TB3.unit);TBW.board.g.visible=true;TBW.drums3.forEach(D=>D.tw=0)}
function tb3Say(){say(TBT.mo===0?'La partition de Tambourix ! Il joue un motif deux fois : regarde les couleurs et écoute. Ensuite, c’est à toi : continue le motif en frappant les tambours de couleur, dans l’ordre.':pick(['Un motif plus long ! Écoute, regarde… puis continue-le.','Nouveau motif ! Regarde bien la partition.']))}
function tb3Hit(D){
 if(tbTrial()!==3||TBS.asking)return;me.monHit=true;D.hit();tbSound(D.i);
 if(TB3.st!=='play'){if(TB3.st==='show')floatText('Écoute d’abord !',D.g.position.clone().add(tbV(0,2.2,0)),'#ff8fdc');return}
 const want=TB3.unit[TB3.pos];const Bd=TBW.board;
 if(D.i===want){TB3.pos++;Bd.filled=TB3.pos;burst(D.g.position.clone().add(tbV(0,1.6,0)),TB_COL[D.i],16,3);TBW.drums3.forEach(x=>x.tw=0);
  if(TB3.pos>=TB3.unit.length)tb3Done();return}
 TB3.wrong++;NOYAU.SFX.no();const S=Bd.slots[2*Bd.L+TB3.pos];if(S)S.sh=1;floatText('Boing !',D.g.position.clone().add(tbV(0,2.2,0)),'#ff8fdc');
 if(TB3.wrong===1)say('Hi hi ! Regarde la partition : le motif recommence toujours pareil. Quelle couleur va dans la case qui clignote ?');
 if(TB3.wrong>=2){TBW.drums3[want].tw=1;if(TB3.wrong===2)say(`Je t’aide : c’est le tambour ${TB_NOM[want]}, il brille !`)}
}
function tb3Done(){
 TB3.st='done';TBS.asking=true;const n=TBT.mo;MSFX.tbRoll();TBW.board.slots.forEach((S,i)=>{if(i<TBW.board.n)S.sh=.6});tbDance(n!==1);
 say(['Bravo, tu as continué le motif ! Les Ronchonbots dansent dessus… Ta question :','Super motif ! Cette fois, ils réussissent leur danse ! Une question :','Le motif est complet ! Une dernière question :'][n]);
 setTimeout(()=>tbAsk({kind:['sp','m','sp'][n],title:`🎶 Le motif · motif ${n+1}/3`},()=>{TBT.mo=n+1;save();
  if(TBT.mo>=3){TBW.board.g.visible=false;TB3.st='idle';NOYAU.SFX.unlock();say('Les trois motifs sont joués ! La partition s’envole… et un cristal tombe !');setTimeout(()=>monGiveCrystal(TB,2,TBW.board.g.position.clone(),''),1200)}
  else{tb3New();tb3Say()}setObjective()}),1500);
}
function tb3Upd(dt,t){
 TBW.drums3.forEach(D=>D.upd(dt,t));TBW.board.upd(dt,t);
 const on=tbTrial()===3;if(!on){TBW.board.g.visible=false;return}
 if(TB3.st==='show'){if(!TBS.ann||TBS.asking||NOYAU.state!=='play')return;TBS.play=true;TBS.hush=1;TB3.t+=dt;
 const pp=[.7,.6,.5][tbLv()];
  while(TB3.t>=pp){TB3.t-=pp;TB3.i++;const L=TB3.unit.length;if(TB3.i>=2*L){TB3.st='play';TBS.play=false;say(pick(['À toi ! Continue le motif.','À toi de jouer la suite !']));break}
   const c=TB3.unit[TB3.i%L];const D=TBW.drums3[c];D.hit();tbSound(c);TBW.board.shown=TB3.i+1;if(TBM&&TBM.g.visible&&TB3.i%L===0)TBM.hit()}}
 if(TB3.st==='play'&&tbNear(TBW.T3,14))TBS.hush=.5;
}

TB.trials=()=>[
 {d:TB.s.crys[0],e:'🥁',t:'Les tambours de glace : frappe le tambour quand l’anneau doré le touche',p:`${TBT.ry}/3`},
 {d:TB.s.crys[1],e:'🔢',t:'L’orchestre des Ronchonbots : réveille les batteurs et compte les coups',p:`${TBT.ct}/3`},
 {d:TB.s.crys[2],e:'🎶',t:'Le motif : continue la musique de Tambourix sur les tambours de couleur',p:`${TBT.mo}/3`}];
TB.target=()=>{
 const tr=tbTrial();if(!tr)return null;
 if(tr===1){const D=TBW.drums1[Math.min(2,TBT.ry)];return[D.x,D.z,`Épreuve 1 · les tambours de glace : frappe en rythme (${TBT.ry}/3)`]}
 if(tr===2){const b=TBW.band.find(x=>x.st==='sleep')||TBW.band[0];return[b.x,b.z,`Épreuve 2 · l’orchestre : réveille un batteur et compte les coups (${TBT.ct}/3)`]}
 return[TBW.T3[0],TBW.T3[1]-3,`Épreuve 3 · le motif : continue la musique de Tambourix (${TBT.mo}/3)`];
};
const tbKidNext=()=>TBW.kids.find(k=>!TBT.kid[k.i]&&k.st==='sleep')||null;
TB.target2=()=>{const k=tbKidNext();if(k)return[k.x,k.z,`Session 2 : réveille le Tambourinet qui dort (${TBT.kid.filter(Boolean).length}/3)`];
 return[TBW.AR[0],TBW.AR[1],'Va devant la grotte de Tambourix : le duel de rythme commence !']};
TB.map=(c,tx,tz)=>{
 if(!TB.s.film)return;c.font='20px sans-serif';const tr=tbTrial();
 if(tr===1)c.fillText('🥁',tx(TBW.T1[0]),tz(TBW.T1[1]));if(tr===2)c.fillText('🔢',tx(TBW.T2[0]),tz(TBW.T2[1]));if(tr===3)c.fillText('🎶',tx(TBW.T3[0]),tz(TBW.T3[1]));
 if(monSession(TB)===2)for(const k of TBW.kids)if(!TBT.kid[k.i])c.fillText('💤',tx(k.x),tz(k.z));
 c.fillText(TB.s.friend?'😊':'🥁',tx(TBW.LR[0]),tz(TBW.LR[1]));
};
TB.strike=R=>{
 if(!IS_SAT||me.monHit||fight.on||TBS.asking)return false;const tr=tbTrial();
 const near=(x,z,r)=>Math.hypot(x-me.p.x,z-me.p.z)<R+r;
 if(tr===1){const D=TBW.drums1[TBT.ry];if(D&&near(D.x,D.z,1.4)){tb1Hit();return true}}
 if(tr===2&&!TBS.play){let best=null,bd=1e9;for(const b of TBW.band){if(b.st!=='sleep')continue;const d=Math.hypot(b.x-me.p.x,b.z-me.p.z);if(d<R+1.3&&d<bd){bd=d;best=b}}if(best){tb2Wake(best);return true}}
 if(tr===3){let best=null,bd=1e9;for(const D of TBW.drums3){const d=Math.hypot(D.x-me.p.x,D.z-me.p.z);if(d<R+1.2&&d<bd){bd=d;best=D}}if(best){tb3Hit(best);return true}}
 if(monSession(TB)===2){const k=tbKidNext();if(k&&near(k.x,k.z,1.4)){me.monHit=true;tbKidWake(k);return true}}
 return false;
};
TB.force=p=>{if(!IS_SAT||fight.on||TBS.asking)return;if(tbTrial()===1){const D=TBW.drums1[TBT.ry];if(D&&Math.hypot(D.x-p.x,D.z-p.z)<5)tb1Hit()}};

function tbKidWake(k){
 if(k.st!=='sleep'||TBS.asking)return;TBS.asking=true;k.st='ask';k.t=0;NOYAU.SFX.hit();MSFX.tbCry();k.K.sq=1;const n=TBT.kid.filter(Boolean).length;
 floatText('Toc toc !',k.K.g.position.clone().add(tbV(0,2.4,0)),'#ffe14d');
 say(n===0?'Toc toc ! Un Tambourinet, le bébé de Tambourix, dormait là. Il te laisse passer si tu réponds à sa question !':n===1?'Encore un Tambourinet tout ensommeillé ! Sa question :':'Le dernier Tambourinet ! Sa question :');
 setTimeout(()=>tbAsk({kind:['sp','m','sp'][n],title:`💤 Le Tambourinet ${n+1}/3`},()=>{TBT.kid[k.i]=true;save();k.st='run';k.t=0;MSFX.tbYay();
  if(tbKidNext())say(`Le Tambourinet file en dansant vers la grotte ! Encore ${3-TBT.kid.filter(Boolean).length} à réveiller.`);
  else{NOYAU.SFX.unlock();say('Tous les Tambourinets sont réveillés ! Va devant la grotte de Tambourix : le duel de rythme commence !')}setObjective()}),1400);
}
function tbKidsUpd(dt,t){
 const s2=IS_SAT&&monSession(TB)===2&&!fight.on;
 for(const k of TBW.kids){const E=k.K;k.t+=dt;
  if(k.st==='sleep'){E.g.visible=s2;if(!s2)continue;E.anim(dt,t,{sleep:1});if(Math.random()<dt*.3&&tbNear([k.x,k.z],30))floatText('Z z z…',E.g.position.clone().add(tbV(0,2,0)),'#fff')}
  else if(k.st==='ask'){E.g.visible=true;E.anim(dt,t,{talk:1,hop:3});if(Math.random()<dt*2.5)E.hit()}
  else if(k.st==='run'){const L=TBW.lair,to=tbG(L.front[0],L.front[1]);E.g.position.lerp(to,Math.min(1,dt*.7));E.g.position.y=H(E.g.position.x,E.g.position.z);E.g.rotation.y=Math.atan2(to.x-E.g.position.x,to.z-E.g.position.z);E.anim(dt,t,{dance:1,hop:9});if(k.t>4){k.st='gone';E.g.visible=false}}
  else E.g.visible=false}
}

if(IS_SAT){
 ITEMS.push({pos:()=>TBM.g.position,r:6,icon:'🥁',label:'Tambourix',cond:()=>!me.car&&!AXV.on&&TB.s.film&&!TB.s.friend&&!fight.on&&monSession(TB)===1.5,act:()=>{
  say(`Chut… Tambourix fait la sieste devant sa grotte, sa baguette sur le ventre. Son repaire s’ouvrira dans ${monWaitMin(TB)} minute${monWaitMin(TB)>1?'s':''}, ou à ta prochaine visite.`);MSFX.snore()}});
 ITEMS.push({pos:()=>TBM.g.position,r:6,icon:'💃',label:'Danser',cond:()=>!me.car&&!AXV.on&&TB.s.friend&&!fight.on&&!tour.on,act:()=>{tbParty();
  say(pick(['Tambourix : « Boum, boum, tac ! La danse de victoire ! »','Tambourix : « Tu savais ? Saturne envoie des ondes radio : transformées en sons, on dirait une chanson ! »','Tambourix : « Dans l’espace, pas d’air : mon tambour serait muet ! Ici, Bip met la musique dans ton casque. »','Tambourix : « Un, deux, trois, quatre : une mesure à quatre temps ! »','Tambourix : « Les Ronchonbots dansent… presque bien ! BADABOUM ! »']))}});
}
function tbParty(){TBH.t=4.2;TBM.talkT=2;TBM.party=4.2;MSFX.tbCry();setTimeout(()=>MSFX.tbYay(),600);tbDance(Math.random()<.6);for(let k=0;k<3;k++)setTimeout(()=>burst(me.p.clone().add(tbV(0,2.5,0)),TB_COL[k],24,5),k*500)}

function tbFNotesClear(){for(const n of TBF.notes)scene.remove(n.m);TBF.notes.length=0}
function tbNoteThrow(){const m=makeNoteT(pick(TB_COL));m.scale.setScalar(1.6);scene.add(m);m.position.copy(TBF.p).add(tbV(0,2.4,0));
 const d=me.p.clone().sub(TBF.p);d.y=0;d.normalize();TBF.notes.push({m,v:d.multiplyScalar([3.4,4.3,5][tbLv()]),st:'go',t:0});TBM.hit();(TBM.side?MSFX.tbBoum:MSFX.tbTac)()}
function tbF3New(){TBF.unit=tbMotif(tbLv(),[0,1,2][tbLv()]);TBF.st='show';TBF.i=-1;TBF.t=-1;TBF.pos=0;TBF.wrong=0;TBW.fboard.setup(TBF.unit);TBW.fboard.g.visible=true;TBW.fdrums.forEach(D=>{D.g.visible=true;D.tw=0});
 say('Tambourix joue son motif, deux fois. Regarde la partition… puis continue-le sur ses tambours !',true)}
TB.fight={
 pos:()=>TBF.p,rad:()=>1.8,
 hint:()=>fight.mode==='stun'?'Vite, touche Tambourix : il a le tournis !':fight.mode==='q'?'Réponds pour recharger ton épée':fight.mode==='intro'?'Tambourix arrive en jouant du tambour…':TB.fight.phases[fight.ph].hint,
 start(){TB.lair.openDoor();TBM.g.visible=true;TBM.g.scale.setScalar(1.2);TBF.p.copy(tbG(TBW.LR[0]+8,TBW.LR[1]));TBF.t=0;TBF.gold=false;tbFNotesClear();
  tbDancersAt(TBW.AR[0]-5,TBW.AR[1],Math.PI/2);
  say('Tambourix : « Boum, boum, tac ! Personne ne veut danser avec moi… alors on fait un duel de rythme ! »',true);MSFX.tbCry()},
 stun(on){},
 ouch(){TBM.sq=1.3;MSFX.tbBoum();burst(TBF.p.clone().add(tbV(0,2.5,0)),0xffc23d,26,5);floatText(pick(['Bouboum !','Aïe, mon ventre !','Ça résonne !']),TBF.p.clone().add(tbV(0,4.6,0)),'#ffe14d')},
 upd(dt,t){
  if(fight.mode==='win')return;const E=TBM;E.g.position.copy(TBF.p);TBS.hush=1;
  TBW.fdrums.forEach(D=>D.upd(dt,t));TBW.fboard.upd(dt,t);tbDancersUpd(dt,t);
  if(fight.mode==='intro'){TBF.t+=dt;const to=tbG(...TBW.AR);TBF.p.lerp(to,Math.min(1,dt*1.2));TBF.p.y=H(TBF.p.x,TBF.p.z);if(Math.random()<dt*3)E.hit();E.anim(dt,t,{walk:1,talk:TBF.t<2});E.g.rotation.y=Math.atan2(me.p.x-TBF.p.x,me.p.z-TBF.p.z);if(TBF.t>3.6)fightPhase();return}
  if(fight.mode==='stun'||fight.mode==='q'){E.anim(dt,t,{dizzy:1});E.g.rotation.y+=dt*2;if(Math.random()<dt*.5)floatText(pick(['Ça tourne…','Boum… boum… ouille…','Mes baguettes !']),TBF.p.clone().add(tbV(0,4.6,0)),'#ffe14d');return}
  E.anim(dt,t,{gold:TBF.gold,happy:1,dance:fight.ph===2&&TBF.st==='play'});E.g.rotation.y=Math.atan2(me.p.x-TBF.p.x,me.p.z-TBF.p.z);
 },
 phases:[
  {intro:'Manche 1, tout doux : Tambourix compte un, deux, trois… et au quatrième temps, son ventre devient doré. Frappe-le sur le BOUM doré !',hint:'Frappe Tambourix quand son ventre est doré (le 4e temps)',nope:'Attends le BOUM doré !',
   begin(){TBF.bt=0;TBF.beat=0;TBF.gold=false;TBW.fdrums.forEach(D=>D.g.visible=false);TBW.fboard.g.visible=false},again(){TBF.bt=0;TBF.beat=0;TBF.gold=false},
   strike(R){if(me.monHit||Math.hypot(TBF.p.x-me.p.x,TBF.p.z-me.p.z)>R+2.2)return false;me.monHit=true;
    if(TBF.gold){TBF.gold=false;floatText('En rythme !',TBF.p.clone().add(tbV(0,4.6,0)),'#52ff8a');MSFX.tbBoum();fightStun('Pile sur le BOUM ! Tambourix a le tournis. Vite, touche-le !')}
    else{NOYAU.SFX.no();TBM.sq=1;MSFX.tbTac();floatText('Pas en rythme !',TBF.p.clone().add(tbV(0,4.6,0)),'#ff8fdc');if(Math.random()<.4)say('Hi hi ! Boum, boum, tac, raté ! Attends le BOUM doré.',true)}return true},
   upd(dt,t){const P=[.85,.72,.62][tbLv()];TBF.bt+=dt;if(TBF.bt>=P){TBF.bt-=P;TBF.beat=(TBF.beat+1)%4;TBM.hit();const top=TBF.p.clone().add(tbV(0,4.4,0));
     if(TBF.beat===3){MSFX.tbBoum();floatText('BOUM !',top,'#ffe14d')}else{MSFX.tbTac();floatText(String(TBF.beat+1),top,'#fff')}}
    TBF.gold=TBF.beat===3}},
  {intro:'Manche 2, plus vite ! Tambourix lance des notes de musique en rythme. Renvoie-les-lui avec ton épée !',hint:'Frappe ses notes pour les lui renvoyer',nope:'Renvoie-lui ses notes !',
   begin(){TBF.gold=false;TBF.back=0;TBF.throwT=1.4;tbFNotesClear()},again(){TBF.back=0;TBF.throwT=1.4;tbFNotesClear()},
   strike(R){for(const n of TBF.notes){if(n.st!=='go')continue;if(Math.hypot(n.m.position.x-me.p.x,n.m.position.z-me.p.z)<R+1.3){n.st='back';n.t=0;me.monHit=true;NOYAU.SFX.hit();tbSound(rint(0,2));floatText('Paf !',n.m.position.clone().add(tbV(0,1.3,0)),'#ffe14d');return true}}return false},
   upd(dt,t){TBF.throwT-=dt;if(TBF.throwT<=0&&TBF.notes.filter(n=>n.st==='go').length<(AGE()<=6?1:2)){TBF.throwT=[2.7,2.1,1.7][tbLv()];tbNoteThrow()}
    for(let i=TBF.notes.length-1;i>=0;i--){const n=TBF.notes[i];n.t+=dt;
     if(n.st==='go'){n.m.position.addScaledVector(n.v,dt);n.m.position.y=H(n.m.position.x,n.m.position.z)+1+Math.abs(Math.sin(n.t*4.5))*1.3;n.m.rotation.y+=dt*3;
      if(Math.hypot(n.m.position.x-me.p.x,n.m.position.z-me.p.z)<1.1){const d=me.p.clone().sub(n.m.position);d.y=0;me.p.addScaledVector(d.normalize(),1.1);NOYAU.SFX.boing();floatText('Tsoing !',me.p.clone().add(tbV(0,2.4,0)),'#ff8fdc');n.st='pop'}
      if(n.t>9)n.st='pop'}
     else if(n.st==='back'){const to=TBF.p.clone().add(tbV(0,2.6,0));n.m.position.lerp(to,Math.min(1,dt*5));n.m.rotation.z+=dt*10;
      if(n.m.position.distanceTo(to)<.9){n.st='pop';TBF.back++;TBM.sq=1;MSFX.tbBoum();floatText('BOÏNG !',to.clone().add(tbV(0,1.5,0)),'#ffe14d');
       if(TBF.back>=(AGE()<=6?1:2)){tbFNotesClear();fightStun('Sa note lui revient sur le nez : BOÏNG ! Tambourix a le tournis. Vite, touche-le !');return}}}
     if(n.st==='pop'){burst(n.m.position.clone(),0xffe14d,10,3);scene.remove(n.m);TBF.notes.splice(i,1)}}}},
  {intro:'Manche 3, très vite ! Tambourix joue un motif sur ses tambours. Continue-le… et ses Ronchonbots vont essayer de danser.',hint:'Continue le motif de Tambourix sur ses tambours',nope:'Continue d’abord son motif !',
   begin(){TBF.gold=false;tbFNotesClear();tbF3New()},again(){tbF3New()},
   strike(R){if(me.monHit)return false;let best=null,bd=1e9;for(const D of TBW.fdrums){const d=Math.hypot(D.x-me.p.x,D.z-me.p.z);if(d<R+1.2&&d<bd){bd=d;best=D}}if(!best)return false;me.monHit=true;best.hit();tbSound(best.i);
    if(TBF.st!=='play'){floatText('Écoute d’abord !',best.g.position.clone().add(tbV(0,2.2,0)),'#ff8fdc');return true}
    const want=TBF.unit[TBF.pos],Bd=TBW.fboard;
    if(best.i===want){TBF.pos++;Bd.filled=TBF.pos;TBW.fdrums.forEach(x=>x.tw=0);burst(best.g.position.clone().add(tbV(0,1.6,0)),TB_COL[best.i],16,3);
     if(TBF.pos>=TBF.unit.length){TBF.st='done';tbDance(true,TBF.p.clone());TBW.dancers.forEach(d=>d.stay=6);MSFX.tbRoll();
      setTimeout(()=>{if(!fight.on||fight.mode!=='act')return;TBM.sq=1.5;burst(TBF.p.clone().add(tbV(0,3,0)),0xd9d4ea,40,6);fightStun('Les Ronchonbots dansent sur ta musique… et BADABOUM ! Ils tombent tous sur Tambourix ! Vite, touche-le !')},2900)}
     return true}
    TBF.wrong++;NOYAU.SFX.no();const S=Bd.slots[2*Bd.L+TBF.pos];if(S)S.sh=1;floatText('Boing !',best.g.position.clone().add(tbV(0,2.2,0)),'#ff8fdc');
    if(TBF.wrong>=2){TBW.fdrums[want].tw=1;if(TBF.wrong===2)say(`Je t’aide : c’est le tambour ${TB_NOM[want]}, il brille !`,true)}else say('Hi hi ! Regarde la partition : la case qui clignote, quelle couleur ?',true);return true},
   upd(dt,t){if(TBF.st!=='show')return;TBF.t+=dt;const pp=[.62,.5,.42][tbLv()];
    while(TBF.t>=pp){TBF.t-=pp;TBF.i++;const L=TBF.unit.length;if(TBF.i>=2*L){TBF.st='play';say('À toi ! Continue le motif sur ses tambours.',true);break}
     const c=TBF.unit[TBF.i%L];TBW.fdrums[c].hit();tbSound(c);TBW.fboard.shown=TBF.i+1;TBM.hit()}}}
 ],
 win(done){
  tbFNotesClear();TBW.fboard.g.visible=false;TBW.fdrums.forEach(D=>D.g.visible=false);burst(TBF.p.clone().add(tbV(0,2.5,0)),0xffc23d,90,9);setTimeout(()=>bigText('Gagné !'),700);
  TB.s.friend=true;TB.s.date=today();NOYAU.SAVE.stars+=25;unlockMove('tambour',true);save();updHUD();
  say('Tambourix (tout content) : « Boum… tac ! Tu as le rythme, chevalier ! Pardon pour les baguettes… je voulais juste quelqu’un pour danser avec moi. »',true);
  setTimeout(()=>tbRewardFilm(done),4500);
 }
};
TB.fightAsk=onOk=>tbAsk({kind:['m','sp','m'][fight.ph],title:'⚡ Recharge ton épée : réponds juste !'},onOk);
function tbRewardFilm(done){
 const v=tbV,E=TBM,G=TBW.gla;const C=tbG(TBW.GLA[0]-2.5,TBW.GLA[1]);E.g.position.copy(tbG(C.x-3,C.z+2.5));E.g.scale.setScalar(1.1);const BP=tbG(TBW.GLA[0]+1.6,TBW.GLA[1]+1.5,1.7);
 const KP=tbG(C.x-.5,C.z-3);let back=0,bt=0;tbDancersAt(C.x-5,C.z-4,0);TBW.dancers.forEach(d=>d.stay=3);
 const face=p=>{E.g.rotation.y=Math.atan2(p.x-E.g.position.x,p.z-E.g.position.z)};
 playFilm([
  {d:5,on(){say('Tambourix rend les trois baguettes : une, deux, trois ! Bip rejoue de son glaçophone : ding, ding, ding !');setTimeout(()=>{back=1;G.sticks.forEach(s=>{s.visible=true;burst(s.getWorldPosition(v(0,0,0)),0xffe14d,14,3)});NOYAU.SFX.star()},1200);setTimeout(()=>MSFX.tbGla(),2200)},
   upd(k,dt){const t=performance.now()/1000;E.anim(dt,t,{happy:1,talk:k<.4});face(BP);bip.position.copy(BP).add(v(0,Math.abs(Math.sin(t*6))*.15,0))},
   cam:k=>[C.clone().add(v(7,3.5,6)),C.clone().add(v(0,1.8,0))],snap:true},
  {d:6,on(){say('Et maintenant… la danse de victoire ! Tambourix joue, le chevalier danse, et les Ronchonbots aussi… presque ! BADABOUM !');TBH.t=6;tbDance(true);MSFX.tbCry()},
   upd(k,dt){const t=performance.now()/1000;bt+=dt;if(bt>.4){bt=0;E.hit();(E.side?MSFX.tbBoum:MSFX.tbTac)()}E.anim(dt,t,{dance:1,happy:1});face(KP);
    me.p.copy(KP);hero.g.position.copy(KP);tbDancersUpd(dt,t);if(Math.random()<dt*3)burst(KP.clone().add(v((Math.random()-.5)*4,2+Math.random()*2,(Math.random()-.5)*4)),pick(TB_COL),10,3)},
   cam:k=>[KP.clone().add(v(7,3,-4+k*6)),KP.clone().add(v(-1.5,1.6,1))],snap:true},
  {d:4.4,on(){NOYAU.SFX.win();bigText('Tambourix est ton ami !');say('Tu gagnes la danse de victoire, et un nouveau coup : le coup Tambour ! Boum, boum, tac !')},
   upd(k,dt){const t=performance.now()/1000;E.anim(dt,t,{happy:1,hop:6});tbDancersUpd(dt,t)},
   cam:k=>[C.clone().add(v(-6,4+k*2,7)),E.g.position.clone().add(v(0,2.2,0))],snap:true}
 ],()=>{TBH.t=0;tbPlace();TB.start();
  showFriendCard(TB,()=>showTeaser(TB.next,()=>{done();showUnlock('tambour');
   say('Tambourix est ton ami : il t’attend devant sa grotte, au nord-ouest. Touche-le pour la danse de victoire ! Et essaie ton coup Tambour : trois fois Épée.')}))});
}

let tbIdle=0,tbSnoreT=0,tbBeatT=0;
TB.upd=(dt,t)=>{
 if(!IS_SAT)return;const E=TBM;
 if(film.on)return;
 const tr=tbTrial();if(tr!==TBS.round){TBS.round=tr;TBS.ann=false;if(tr===1)tb1Setup();if(tr===3){tb3New()}if(tr&&TB.s.film&&!fight.on){const[x,z,f]=tbDancerSpot();tbDancersAt(x,z,f)}}
 if(tr&&!TBS.ann&&!TBS.asking&&NOYAU.state==='play'&&!NOYAU.cut&&!me.car){const c=[0,TBW.T1,TBW.T2,TBW.T3][tr];if(tbNear(c,15)){TBS.ann=true;if(tr===1)tb1Say();if(tr===2)say(TBT.ct===0?'L’orchestre des Ronchonbots ! Ils dorment, leur tambour sur le ventre. Touche un batteur avec ton épée : il va jouer. Compte bien les coups !':'Réveille le batteur suivant !');if(tr===3)tb3Say()}}
 tb1Upd(dt,t);tb2Upd(dt,t);tb3Upd(dt,t);tbKidsUpd(dt,t);
 const fon=fight.on&&fight.m===TB;if(fon)return;tbDancersUpd(dt,t);
 const L=TBW.lair;if(!TB.s.friend)L.setSlots(monCrys(TB));L.glow.material.opacity=.18+Math.sin(t*3)*.08;
 const near=tbNear(TBW.LR,40);
 if(TB.s.film&&!TB.s.friend){const se=monSession(TB);E.g.visible=true;E.g.position.copy(tbHome());E.g.rotation.y=Math.PI/2;
  if(se===1.5){E.anim(dt,t,{sleep:1});tbSnoreT+=dt;if(tbSnoreT>4&&near){tbSnoreT=0;MSFX.snore();floatText('Z z z… boum…',E.g.position.clone().add(tbV(0,4.6,0)),'#fff')}}
  else{tbBeatT+=dt;if(tbBeatT>.5){tbBeatT=0;E.hit()}E.anim(dt,t,{happy:1,hop:4});if(Math.random()<dt*.08&&near){MSFX.tbCry();floatText(pick(['Boum, boum, tac !','Qui veut danser ?','Mes baguettes !']),E.g.position.clone().add(tbV(0,4.6,0)),'#ffe14d')}}}
 else if(TB.s.friend){const party=(E.party||0)>0;if(party){E.party-=dt;tbBeatT+=dt;if(tbBeatT>.4){tbBeatT=0;E.hit();(E.side?MSFX.tbBoum:MSFX.tbTac)()}}
  E.anim(dt,t,{happy:1,dance:party,hop:near&&!party?3:0,talk:tbIdle<1.2});tbIdle+=dt;if(tbIdle>14&&NOYAU.state==='play'&&near){tbIdle=0;E.talkT=1.2;E.hit();MSFX.tbCry();floatText(pick(['Boum, boum, tac !','On danse ?','Un, deux, trois, quatre !']),E.g.position.clone().add(tbV(0,4.6,0)),'#ffe14d')}}
 if(TB.s.film&&!TB.s.friend&&NOYAU.state==='play'&&!NOYAU.cut&&monSession(TB)===2&&!tbKidNext()&&!TBS.asking&&!me.car&&tbNear(TBW.AR,9))fightStart(TB);
};

TB.daily={n:'Tambourix',e:'🥁',ball:0xffc23d,
 hello:'Tambourix : « Boss du jour ! Boum, boum, tac ! » Frappe-le quand il a le tournis !',
 stun:['Tambourix a le tournis ! Vite, frappe !','Il s’est emmêlé les baguettes ! Maintenant !','Boum… boum… il tourne : vas-y !'],win:'Tambourix joue un roulement de tambour : « Bravo, chevalier ! »',
 hitT:'Frappe Tambourix, il a le tournis !',waitT:'Tambourix : attends qu’il ait le tournis',goT:'Va jouer avec Tambourix, le boss du jour',stepT:'Bats Tambourix, le boss du jour : frappe-le quand il a le tournis',
 G:null,make(){if(!this.G){const E=makeTambourix();E.g.scale.setScalar(.8);this.G=E}return this.G},
 upd(dt,t,phase){const E=this.G;if(!E)return;if(phase!=='dizzy'&&Math.random()<dt*2.5)E.hit();E.anim(dt,t,{dizzy:phase==='dizzy',dance:phase==='spin',happy:phase!=='dizzy',talk:phase!=='dizzy'&&Math.sin(t*2)>.5});
  if(phase==='spin')E.g.rotation.y+=dt*9;else E.g.rotation.y=Math.atan2(me.p.x-tm.p.x,me.p.z-tm.p.z)}};
jeuTest({TBT,TBW,TBF,TB1,TB2,TB3,get TBM(){return TBM},get tbTrial(){return tbTrial()},tb1Hit,tb2Wake,tb3Hit,tbKidWake,tbKidNext,tbCountQ,tbMotif,tbParty});

const gyG=(u,v,h=0)=>gyV(ENCE[0]+u,encH(u,v)+h,ENCE[1]+v);
const gyD=(p,u,v)=>Math.hypot(p.x-ENCE[0]-u,p.z-ENCE[1]-v);

function makeChapeau(){const g=new THREE.Group(),v=lam(0x7d4fd6,{emissive:0x2e1660}),r=lam(0xffc23d,{emissive:0x5a3a00});mesh(new THREE.CylinderGeometry(.95,.95,.1,24),v,0,0,0,g);mesh(new THREE.CylinderGeometry(.62,.55,1,20),v,0,.52,0,g);mesh(new THREE.CylinderGeometry(.58,.57,.2,20),r,0,.17,0,g);return g}
function makeBonnet(){const g=new THREE.Group();const c=mesh(new THREE.ConeGeometry(.34,.55,16),lam(0xff4f5e),0,.26,0,g);c.rotation.z=-.12;mesh(new THREE.TorusGeometry(.32,.09,8,18),lam(0xffffff),0,.02,0,g).rotation.x=Math.PI/2;mesh(new THREE.SphereGeometry(.12,10,8),lam(0xffffff),.07,.56,0,g);return g}
function makeGeysor(o={}){
 const g=new THREE.Group(),B=new THREE.Group();g.add(B);
 const body=lam(o.col||0x3fdcd6,{emissive:o.emi||0x0e5f60}),dark=lam(o.dark||0x1d9fa3,{emissive:0x0a3a3c}),ice=lam(0xeafcff,{emissive:0x4a7a88}),white=lam(0xffffff,{emissive:0x6a6a72}),black=lam(0x15131c),pink=lam(0xff9fb8);
 const pts=[[0,.1],[1.15,.12],[1.55,.5],[1.6,1.1],[1.38,1.8],[1.05,2.5],[.8,3.05],[.72,3.2]].map(([r,y])=>new THREE.Vector2(r,y));
 mesh(new THREE.LatheGeometry(pts,26),body,0,0,0,B);
 mesh(new THREE.TorusGeometry(.72,.2,10,22),ice,0,3.2,0,B).rotation.x=Math.PI/2;const ho=mesh(new THREE.CircleGeometry(.66,18),lam(0x17555e),0,3.16,0,B);ho.rotation.x=-Math.PI/2;
 for(let i=0;i<7;i++){const a=i/7*Math.PI*2+.3;if(Math.cos(a)>.75)continue;const c=mesh(new THREE.SphereGeometry(.2,8,6),ice,Math.sin(a)*1.02,2.65-(i%2)*.4,Math.cos(a)*1.02,B);c.scale.set(1,1.9,.6)}
 const eyes=[-1,1].map(s=>{const w=mesh(new THREE.SphereGeometry(.31,14,12),white,.4*s,1.98,1.12,B);w.scale.z=.7;const p=mesh(new THREE.SphereGeometry(.15,10,8),black,.4*s,1.98,1.32,B);return{w,p,s}});
 const lids=[-1,1].map(s=>{const l=mesh(new THREE.SphereGeometry(.33,12,8,0,Math.PI*2,0,Math.PI/2),body,.4*s,1.98,1.13,B);l.rotation.x=.35;l.visible=false;return l});
 const brows=[-1,1].map(s=>mesh(new THREE.CapsuleGeometry(.06,.34,3,6),dark,.42*s,2.42,1.12,B));brows.forEach(b=>b.rotation.z=Math.PI/2);
 mesh(new THREE.SphereGeometry(.17,10,8),pink,0,1.7,1.5,B);for(const s of[-1,1])mesh(new THREE.SphereGeometry(.2,8,6),pink,.88*s,1.58,1.18,B).scale.z=.5;
 const mouth=mesh(new THREE.SphereGeometry(.2,12,8),black,0,1.16,1.5,B);mouth.scale.set(1,.5,.5);
 const mous=[-1,1].map(s=>{const m=new THREE.Group();m.position.set(.1*s,1.46,1.55);B.add(m);[[.14,.2],[.38,.23],[.62,.19],[.82,.12]].forEach(([x,r],i)=>mesh(new THREE.SphereGeometry(r,10,8),white,x*s,i===3?.1:i===2?.02:0,-i*.05,m));return m});
 const arms=[-1,1].map(s=>{const A=new THREE.Group();A.position.set(1.42*s,1.6,.15);B.add(A);mesh(new THREE.CapsuleGeometry(.17,.4,4,8),body,0,-.3,0,A);mesh(new THREE.SphereGeometry(.29,12,10),ice,0,-.7,0,A);return A});
 const legs=[-1,1].map(s=>{const l=mesh(new THREE.SphereGeometry(.4,12,8),dark,.6*s,.12,.3,B);l.scale.set(1,.55,1.3);return l});
 const hat=makeChapeau();hat.position.set(0,3.42,0);B.add(hat);hat.visible=false;const bon=makeBonnet();bon.scale.setScalar(1.5);bon.position.set(.1,3.42,0);B.add(bon);bon.visible=false;
 const smM=new THREE.SpriteMaterial({map:BM_TEX,color:0xffffff,transparent:true,opacity:.5,depthWrite:false});const sm=[0,1,2,3].map(()=>{const s=new THREE.Sprite(smM);B.add(s);return s});
 const stars=new THREE.Group();stars.position.y=4.6;g.add(stars);stars.visible=false;for(let i=0;i<4;i++){const s=new THREE.Mesh(starGeo,starMat);s.scale.setScalar(.45);const a=i*Math.PI/2;s.position.set(Math.sin(a)*1.1,0,Math.cos(a)*1.1);stars.add(s)}
 const E={g,B,hat,bon,mouth,stars,sq:0,talkT:0,blow:0};
 E.anim=(dt,t,o={})=>{
  E.sq=Math.max(0,E.sq-dt*2.5);E.talkT=Math.max(0,E.talkT-dt);const talk=o.talk||E.talkT>0;
  B.position.y=(o.hop?Math.abs(Math.sin(t*o.hop))*.5:0)+(o.shake?Math.random()*.06:0);B.rotation.z=o.dizzy?Math.sin(t*5)*.18:o.happy?Math.sin(t*5)*.07:Math.sin(t*1.4)*.02;B.rotation.x=o.fly?t*7%(Math.PI*2):0;
  const br=Math.sin(t*2)*.015;B.scale.set(1+E.sq*.2+br+(o.shake?.05:0),1-E.sq*.24-br,1+E.sq*.2+br);
  sm.forEach((s,i)=>{const k=(t*(o.steam?1.6:.45)+i/4)%1;s.position.set(Math.sin(i*2.1+t)*.15*k,3.3+k*(o.steam?3.4:1.3),0);s.scale.setScalar((o.steam?1:.6)*(.6+k*1.6))});smM.opacity=o.sleep?.25:.5;sm.forEach(s=>s.visible=!hat.visible||!!o.steam);
  arms.forEach((A,i)=>{const s=i?1:-1;A.rotation.z=o.salute&&i?2.6:o.wave||o.fly?s*(2.3+Math.sin(t*9+i)*.35):o.cross?s*-.5:s*(.35+Math.sin(t*2+i)*.06);A.rotation.x=o.cross?-1.1:o.walk?Math.sin(t*9+i*3)*.7:0});
  legs.forEach((l,i)=>{l.position.y=.12+(o.walk?Math.max(0,Math.sin(t*9+i*Math.PI))*.35:0)});
  mous.forEach((m,i)=>m.rotation.z=(i?1:-1)*(Math.sin(t*(talk?15:2))*(talk?.16:.05)+(o.happy?.18:-.1)));
  mouth.scale.y=talk?.4+Math.abs(Math.sin(t*13))*.8:o.fly?1.4:.4;brows.forEach((b,i)=>b.rotation.z=Math.PI/2+(i?1:-1)*(o.angry?.4:-.12));
  for(const e of eyes){const c=o.dizzy;e.p.position.x=.4*e.s+(c?Math.sin(t*9+e.s)*.1:0);e.p.position.y=1.98+(c?Math.cos(t*9+e.s)*.1:0)}lids.forEach(l=>l.visible=!!o.sleep);
  stars.visible=!!o.dizzy;stars.rotation.y+=dt*3};
 E.anim(0,0);return E;
}
function makeJet(h=9,r=1,n=11){
 const g=new THREE.Group(),mat=new THREE.SpriteMaterial({map:BM_TEX,color:0xe8fbff,transparent:true,opacity:.8,depthWrite:false});scene.add(g);
 const S=Array.from({length:n},(_,i)=>{const s=new THREE.Sprite(mat);g.add(s);return{s,o:i/n,a:i*2.4}});
 const core=new THREE.Mesh(new THREE.CylinderGeometry(r*.75,r*.35,1,14,1,true),glowM(0xaeeaff,.35));g.add(core);
 const J={g,k:0,to:0,h,r};J.upd=(dt,t)=>{J.k=lerp(J.k,J.to,Math.min(1,dt*(J.to>J.k?7:3)));g.visible=J.k>.03;if(!g.visible)return;const H1=h*J.k;core.scale.y=H1;core.position.y=H1/2;core.material.opacity=.16*J.k;
  for(const p of S){const q=(t*.9+p.o)%1;p.s.position.set(Math.sin(p.a+t)*r*.5*q,q*H1,Math.cos(p.a+t)*r*.5*q);p.s.scale.setScalar(r*(1.1+q*2.4)*(.5+J.k*.5))}mat.opacity=.75*Math.min(1,J.k*1.3)};
 return J;
}
function makeVent(p,r=1.5){
 const g=new THREE.Group();g.position.copy(p);scene.add(g);mesh(new THREE.TorusGeometry(r*.8,r*.3,8,20),lam(0xbfe6fb,{flatShading:true,emissive:0x1c4a60}),0,.06,0,g).rotation.x=Math.PI/2;
 const h=new THREE.Mesh(new THREE.CircleGeometry(r*.75,20),new THREE.MeshBasicMaterial({color:0x1b5a8a}));h.rotation.x=-Math.PI/2;h.position.y=.16;g.add(h);
 const ring=new THREE.Mesh(new THREE.RingGeometry(r*1.3,r*1.55,32),glowM(0x6fe0ff,.6));ring.rotation.x=-Math.PI/2;ring.position.y=.14;g.add(ring);return{g,h,ring};
}
function makeCork(){const g=new THREE.Group();scene.add(g);mesh(new THREE.CylinderGeometry(1.15,.8,1.5,12),lam(0xd9f4ff,{flatShading:true,emissive:0x24506a}),0,.8,0,g);mesh(new THREE.CylinderGeometry(1.2,1.2,.22,12),lam(0x35c3c1),0,1.6,0,g);
 const T=bmTag(2.4,1.3);T.s.position.y=3.1;g.add(T.s);g.visible=false;return{g,T,n:0,st:'off',t:0}}
const GYT=GY.s.tr;
const gyTrial=()=>!GY.s.film||GY.s.friend?0:!GY.s.crys[0]?1:!GY.s.crys[1]?2:!GY.s.crys[2]?3:0;
GY.ready=()=>IS_SAT&&WS.intro&&monAfter(TB)&&!onTitan()&&!AXV.on&&!tour.on&&!boss.on&&!cine.on;
const gyLv=()=>AGE()<=6?0:AGE()<=8?1:2;
function gyAsk(o,done){GYS.asking=true;askQ(Object.assign({easy:false},o,{done:first=>{GYS.asking=false;NOYAU.SAVE.stars+=first?3:1;updHUD();done&&done(first)}}))}
GY.busy=()=>GYS.asking;

function gyFlocQ(lv,n){
 n=clamp(n,0,2);const N=[[3,4,5],[5,6,7],[4,6,7]][lv][n],a=rint(1,N-1),b=N-a;
 if(lv===0||lv===1&&n===0)return{a,b,M:{txt:`${a} + ${b} = ?`,say:`Tu as attrapé ${a} flocon${a>1?'s':''} doré${a>1?'s':''} et ${b} flocon${b>1?'s':''} bleu${b>1?'s':''}. Combien en tout ?`,ans:N,full:`${a} plus ${b}, ça fait ${N} flocons !`,cid:'ext'}};
 if(lv===1&&n===1)return{a,b,M:{txt:`${N} + ? = 10`,say:`Tu as attrapé ${N} flocons. Combien en faut-il encore pour en avoir 10 ?`,ans:10-N,full:`${N} plus ${10-N}, ça fait 10 !`,cid:'ext'}};
 if(lv===1)return{a,b,M:{txt:`${N} + ${N} = ?`,say:`Tu as attrapé ${N} flocons. Bip en a ramassé autant ! Combien en tout ?`,ans:2*N,full:`Le double de ${N}, c’est ${2*N} !`,cid:'ext'}};
 return{a,b,M:{txt:`${N} × 6 = ?`,say:`Un flocon a 6 branches. Tu as attrapé ${N} flocons. Combien de branches en tout ?`,ans:N*6,full:`${N} fois 6, ça fait ${N*6} branches !`,cid:'ext'}};
}
function gyOrdre(lv,k){const max=[10,99,999][lv],min=[1,10,100][lv];const s=new Set();while(s.size<k)s.add(rint(min,max));return shuffle([...s])}

const GY_POSTS=[[-30,18],[-30,32],[-14,32]],GY_LAMP=[-43,18],GY_BLOC=[[-30,30],[-18,32],[-14,20]];
const GY_SOL=[[1],[1,0],[1,0,3]],GY_IN=[0,1,0];
const gyTurns=lv=>lv>=2?8:4;
function gyBeam(dirs,bloc){
 let[x,z]=GY_LAMP,a=0,hit=false;const pts=[[x,z]],seen=new Set();
 for(let k=0;k<6;k++){const dx=Math.cos(a),dz=Math.sin(a);let best=null,bd=26;
  dirs.forEach((d,i)=>{if(seen.has(i))return;const[px,pz]=GY_POSTS[i],f=(px-x)*dx+(pz-z)*dz,s=Math.abs((px-x)*dz-(pz-z)*dx);if(f>.6&&s<.9&&f<bd){bd=f;best=i}});
  {const f=(bloc[0]-x)*dx+(bloc[1]-z)*dz,s=Math.abs((bloc[0]-x)*dz-(bloc[1]-z)*dx);if(f>.6&&s<1.2&&f<bd){bd=f;best=-1}}
  if(best===null){pts.push([x+dx*14,z+dz*14]);break}if(best===-1){pts.push(bloc);hit=true;break}
  [x,z]=GY_POSTS[best];pts.push([x,z]);seen.add(best);a=dirs[best]}
 return{pts,hit};
}

const GYW={PAD:[-1,21],SHIP:[0,-55],LAND:[0,-45],GU:[-8,10,-4],T2:[-28,25],T3:[30,26],LR:[0,54],AR:[0,33],FV:[[0,-8],[8,0],[-8,0],[0,8.5]],KC:[[-22,40],[22,42],[20,14]],
 hops:[],curt:[],bridges:[],stars:[],mir:[],flocs:[],kids:[],vents:[],corks:[]};
const GYF={p:gyV(0,0,0),order:[],i:0,desc:false,st:'',t:0,act:0,miss:0,wrong:0,jy:0};
let GYM=null,GYBALL=null,GYHAT=null,GYBON=null,GYBEAM=null,GYBLOC=null,GYLAMP=null,GYBIG=null,GYBV=null,GYSIT=null,GYTAG=null;
if(IS_SAT){
 {const n=120,sz=200,g=new THREE.PlaneGeometry(sz,sz,n,n);g.rotateX(-Math.PI/2);const p=g.attributes.position,col=new Float32Array(p.count*3),c=new THREE.Color(),a=new THREE.Color(0xf4faff),b=new THREE.Color(0xd3e8f8),d=new THREE.Color(0x3fa3dc);
  for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i);p.setY(i,encH(x,z));c.copy(a).lerp(b,.5+.5*Math.sin(x*.15+Math.sin(z*.12)*2));let q=0;for(let k=0;k<3;k++)q=Math.max(q,clamp(1-Math.abs(z-enC(k,x))/(EN_CW+1),0,1));c.lerp(d,Math.min(1,q*1.5));col.set([c.r,c.g,c.b],i*3)}
  g.setAttribute('color',new THREE.BufferAttribute(col,3));g.computeVertexNormals();const m=new THREE.Mesh(g,new THREE.MeshLambertMaterial({vertexColors:true,flatShading:true}));m.position.set(ENCE[0],0,ENCE[1]);m.receiveShadow=true;scene.add(m)}
 {const im=new THREE.InstancedMesh(new THREE.OctahedronGeometry(.6,0),lam(0xcdeeff,{flatShading:true,emissive:0x16384c}),70),m=new THREE.Matrix4(),q=new THREE.Quaternion(),e=new THREE.Euler(),s=new THREE.Vector3();let i=0,sd=11;const rn=()=>(sd=(sd*9301+49297)%233280)/233280;
  while(i<70){const a=rn()*Math.PI*2,R=30+rn()*31,x=Math.cos(a)*R,z=Math.sin(a)*R;if([0,1,2].some(k=>Math.abs(z-enC(k,x))<EN_CW+1)||EN_FLAT.some(([u,v,r])=>Math.hypot(x-u,z-v)<r*.9)||Math.abs(x)<14&&z<12)continue;const k=.5+rn()*1.8;e.set(rn()*.5,rn()*3,rn()*.5);q.setFromEuler(e);s.set(k*.6,k*1.5,k*.6);m.compose(gyG(x,z,.3),q,s);im.setMatrixAt(i++,m)}im.castShadow=true;scene.add(im)}
 {const s=shipG.clone();s.position.copy(gyG(...GYW.SHIP));s.scale.setScalar(.62);scene.add(s);const c=gyG(...GYW.SHIP);addCol(c.x,c.z,3.8,'ship')}
 {const g=new THREE.Group();g.position.set(GYW.PAD[0],H(...GYW.PAD)+.3,GYW.PAD[1]);scene.add(g);const r=new THREE.Mesh(new THREE.RingGeometry(2.3,2.9,36),glowM(0x3fc8ff,.8));r.rotation.x=-Math.PI/2;g.add(r);
  const ball=new THREE.Mesh(new THREE.SphereGeometry(.7,18,14),lam(0xf4fbff,{emissive:0x3a6a80}));ball.position.y=2.6;g.add(ball);const halo=new THREE.Mesh(new THREE.SphereGeometry(.95,16,12),glowM(0x8fe6ff,.3));halo.position.y=2.6;g.add(halo);
  const T=bmTag(3,.9);T.set('Encelade','#1678b0');T.s.position.y=4.1;g.add(T.s);g.visible=false;GYW.pad=g;GYW.ball=ball}
 GYW.hops=GYW.GU.map((u,i)=>{const v=enC(i,u)-EN_CW-2.6,p=gyG(u,v);return{V:makeVent(p),J:(()=>{const j=makeJet(10,1.1);j.g.position.copy(p);return j})(),i,u,v,t:i*.9,st:'calme'}});
 GYW.curt=[0,1,2].map(i=>{const n=190,a=new Float32Array(n*3),sp=[];for(let k=0;k<n;k++){const u=-58+116*k/n+Math.random();sp.push([u,Math.random(),.5+Math.random()*.7]);a.set([u,0,enC(i,u)+(Math.random()-.5)*2.4],k*3)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(a,3));const m=new THREE.Points(g,new THREE.PointsMaterial({map:BM_TEX,color:0xd6f4ff,size:2.6,transparent:true,opacity:.42,depthWrite:false}));m.position.set(ENCE[0],0,ENCE[1]);m.frustumCulled=false;scene.add(m);return{m,sp,i,a:g.attributes.position}});
 GYW.bridges=GYW.GU.map((u,i)=>{const c=enC(i,u),g=new THREE.Group();g.position.copy(gyV(ENCE[0]+u,0,ENCE[1]+c));scene.add(g);mesh(new THREE.BoxGeometry(3.6,.5,EN_CW*2+2.4),new THREE.MeshLambertMaterial({color:0xaee6ff,emissive:0x1f5a7a,transparent:true,opacity:.92}),0,-.2,0,g);
  for(const s of[-1,1])for(let k=0;k<4;k++)mesh(new THREE.OctahedronGeometry(.35),lam(0xe8fbff,{emissive:0x2a5a70}),1.8*s,.35,-4.2+k*2.8,g);
  const P=[-4,-2,0,2,4].map(d=>{const p={x:ENCE[0]+u,z:ENCE[1]+c+d,r:1.5,top:-1e9};PLATS.push(p);return p});g.visible=false;return{g,P,i}});
 GYW.stars=[0,1,2].map(()=>{const s=new THREE.Mesh(starGeo,starMat);s.scale.setScalar(1.3);scene.add(s);s.visible=false;return{s,on:false}});
 GYLAMP=new THREE.Group();GYLAMP.position.copy(gyG(...GY_LAMP));scene.add(GYLAMP);mesh(new THREE.CylinderGeometry(.6,.9,1.1,10),lam(0x6a7ea8),0,.5,0,GYLAMP);{const b=new THREE.Mesh(new THREE.SphereGeometry(.75,18,14),new THREE.MeshBasicMaterial({color:0xffe27a}));b.position.y=1.7;GYLAMP.add(b);const h=new THREE.Mesh(new THREE.SphereGeometry(1.3,16,12),glowM(0xffd23d,.3));h.position.y=1.7;GYLAMP.add(h);const c=gyG(...GY_LAMP);GYW.lampCol=addCol(c.x,c.z,1)}
 GYW.mir=GY_POSTS.map(([u,v],i)=>{const g=new THREE.Group();g.position.copy(gyG(u,v));scene.add(g);mesh(new THREE.CylinderGeometry(.85,1,.35,16),lam(0x35c3c1),0,.17,0,g);mesh(new THREE.CylinderGeometry(.12,.12,1,8),lam(0x6a7ea8),0,.7,0,g);
  const P=new THREE.Group();P.position.y=1.7;g.add(P);mesh(new THREE.BoxGeometry(2,1.7,.12),lam(0xffc23d),0,0,-.05,P);const gl=new THREE.Mesh(new THREE.PlaneGeometry(1.75,1.45),new THREE.MeshBasicMaterial({color:0xd9f6ff}));gl.position.z=.03;P.add(gl);
  const ar=new THREE.Group();ar.position.y=.42;g.add(ar);const a1=new THREE.Mesh(new THREE.ConeGeometry(.42,1,3),glowM(0xff8a3d));a1.rotation.z=-Math.PI/2;a1.position.x=1.7;ar.add(a1);
  const c=gyG(u,v),col=addCol(c.x,c.z,1);return{g,P,ar,i,u,v,k:0,ang:0,vis:0,col}});
 GYBEAM=[0,1,2,3].map(()=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(.13,.13,1,8),new THREE.MeshBasicMaterial({color:0xffd84a}));m.rotation.z=Math.PI/2;const h=new THREE.Mesh(new THREE.CylinderGeometry(.34,.34,1,10,1,true),glowM(0xffd23d,.3));m.add(h);scene.add(m);m.visible=false;return m});
 GYBLOC=new THREE.Group();scene.add(GYBLOC);{const m=mesh(new THREE.IcosahedronGeometry(1.35,0),new THREE.MeshLambertMaterial({color:0xa8e4ff,emissive:0x1a5a80,transparent:true,opacity:.75,flatShading:true}),0,1.3,0,GYBLOC);const s=new THREE.Mesh(starGeo,starMat);s.scale.setScalar(1.2);s.position.set(0,1.3,0);GYBLOC.add(s);GYBLOC.ice=m}
 {const p=gyG(...GYW.T3);GYBV=makeVent(p,2.4);GYBIG=makeJet(14,2.1,16);GYBIG.g.position.copy(p)}
 {const mk=c=>{const g=new THREE.Group(),m=new THREE.MeshBasicMaterial({color:c});for(let k=0;k<3;k++){const b=new THREE.Mesh(new THREE.BoxGeometry(1.5,.17,.17),m);b.rotation.z=k*Math.PI/3;g.add(b)}const h=new THREE.Mesh(new THREE.SphereGeometry(1,12,10),new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:.22,depthWrite:false}));g.add(h);return g};
  GYW.flocs=Array.from({length:14},(_,i)=>{const g=mk(i<7?0xffa51f:0x2f6fe8);scene.add(g);g.visible=false;return{g,i,a:0,R:0,y:0,sp:0,on:false}})}
 GYTAG=bmTag(3.4,1.2);scene.add(GYTAG.s);GYTAG.s.visible=false;
 GYW.kids=GYW.KC.map(([u,v],i)=>{const K=makeGeysor({col:[0xff9fd0,0xffc23d,0x9be07a][i],dark:[0xc0507a,0xc07a1a,0x4a9a3a][i],emi:[0x6a2a4a,0x6a4400,0x2a5a1a][i]});K.g.scale.setScalar(.42);scene.add(K.g);K.g.visible=false;return{K,i,u,v,a:i*2,st:'run',t:0,dir:1}});
 GYW.vents=GYW.FV.map(([a,b],i)=>{const u=GYW.AR[0]+a,v=GYW.AR[1]+b,p=gyG(u,v),V=makeVent(p),J=makeJet(9,1.1);J.g.position.copy(p);V.g.visible=false;return{V,J,u,v,i}});
 GYW.corks=GYW.vents.map(v=>{const C=makeCork();C.g.position.copy(gyG(v.u,v.v));C.u=v.u;C.v=v.v;C.i=v.i;return C});
 GYSIT=makeVent(gyG(...GYW.AR),1.8);GYSIT.g.visible=false;{const J=makeJet(12,1.7,13);J.g.position.copy(gyG(...GYW.AR));GYSIT.J=J}
 {const c=gyG(...GYW.LR);GY.lair=GYW.lair=makeLair(c.x,c.z,Math.PI,0xbdeaff)}
 GYM=makeGeysor();scene.add(GYM.g);GYM.g.visible=false;
 GYHAT=makeChapeau();GYHAT.scale.setScalar(2.2);scene.add(GYHAT);GYHAT.visible=false;
 GYBON=makeBonnet();GYBON.position.set(0,.33,0);bip.add(GYBON);GYBON.visible=false;
 GYBALL=new THREE.Group();{const c=document.createElement('canvas');c.width=512;c.height=256;const x=c.getContext('2d');x.fillStyle='#f3f9ff';x.fillRect(0,0,512,256);x.strokeStyle='#bcd9ee';x.lineWidth=2;for(let i=0;i<16;i++){x.beginPath();x.moveTo(i*36,40+i*7%90);x.quadraticCurveTo(i*36+60,90,i*36+40,170);x.stroke()}x.strokeStyle='#38a0e0';x.lineWidth=6;for(let i=0;i<4;i++){x.beginPath();x.moveTo(0,196+i*13);for(let k=0;k<=8;k++)x.lineTo(k*64,196+i*13+Math.sin(k*2+i)*4);x.stroke()}
  GYBALL.add(new THREE.Mesh(new THREE.SphereGeometry(42,40,28),new THREE.MeshLambertMaterial({map:new THREE.CanvasTexture(c),emissive:0x33424e,fog:false})));
  for(let i=0;i<7;i++)for(let j=0;j<7;j++){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:BM_TEX,color:0xdaf5ff,transparent:true,opacity:.5*(1-j/8),fog:false,depthWrite:false}));const a=(i-3)*.17,R=41+j*(5+i%3*2);s.position.set(Math.sin(a)*R,-Math.cos(a)*R,8);s.scale.setScalar(5+j*3);GYBALL.add(s)}}
 scene.add(GYBALL);GYBALL.visible=false;
}

function gyLandNow(){const p=gyG(...GYW.LAND);me.p.copy(p);me.v.set(0,0,0);me.padFly=0;me.yaw=0;NOYAU.camYaw=Math.PI;NOYAU.camPitch=.3;bip.position.copy(p).add(gyV(1,2.3,0));hero.g.position.copy(me.p)}
function gyGo(){
 if(onEnc()||onTitan()||GYS.moving||!IS_SAT)return;GYS.moving=true;NOYAU.cut=true;NOYAU.SFX.ignite&&NOYAU.SFX.ignite(true);MSFX.zoom&&MSFX.zoom();
 fadeTo(()=>{if(me.car)mount(false);gyLandNow();updCam(0,true);setObjective()},()=>{NOYAU.cut=false;GYS.moving=false;NOYAU.SFX.land&&NOYAU.SFX.land();bigText('Encelade !');
  const suite=()=>say(GY.s.friend?'Bienvenue sur Encelade ! Le grand geyser est débouché : saute dedans, il te porte tout en haut !':'Nous voilà sur Encelade ! Ici, on est léger comme une plume : saute, pour voir ! Suis le rayon de lumière.');
  if(NOYAU.momentOk())askQ({title:'🛬 Atterrissage sur Encelade ! Question du contrôle au sol',done:first=>{NOYAU.SAVE.stars+=first?3:1;save();updHUD();suite()}});else suite()});
}
function gyHome(){
 if(!onEnc()||GYS.moving||fight.on||GYS.asking)return;GYS.moving=true;NOYAU.cut=true;NOYAU.SFX.ignite&&NOYAU.SFX.ignite(true);
 fadeTo(()=>{const p=GYW.PAD;me.p.set(p[0]+4.5,0,p[1]+2);me.p.y=H(me.p.x,me.p.z);me.v.set(0,0,0);me.padFly=0;me.yaw=-Math.PI/2;NOYAU.camYaw=me.yaw+Math.PI;bip.position.copy(me.p).add(gyV(1,2.3,0));hero.g.position.copy(me.p);updCam(0,true);setObjective()},
  ()=>{NOYAU.cut=false;GYS.moving=false;NOYAU.SFX.land&&NOYAU.SFX.land();say('Retour sur les anneaux de Saturne ! Le cercle bleu, près de la Comète, te ramène sur Encelade quand tu veux.')});
}
function gySky(){const on=GYS.force!=null?GYS.force:onEnc();if(on)SAT_CHUNKS.visible=false;else if(GYS.sk&&!onTitan())SAT_CHUNKS.visible=true;GYS.sk=on}

function gyHatUpd(t){const on=!!GY.s.film&&!GY.s.friend&&onEnc();GYHAT.visible=on;if(!on)return;const a=t*.22;GYHAT.position.set(ENCE[0]+Math.sin(a)*46,25+Math.sin(a*2)*4,ENCE[1]+Math.cos(a)*46+5);GYHAT.rotation.set(t*1.1,t*.7,0);
 if(!GYS.hatSaid&&NOYAU.state==='play'&&!NOYAU.cut&&!GYS.asking&&!NOYAU.voixParle()&&!fight.on&&gyD(GYHAT.position,me.p.x-ENCE[0],me.p.z-ENCE[1])<40&&GYS.ann){GYS.hatSaid=true;say('Oh, regarde là-haut ! Le chapeau de Geysor passe dans le ciel. Il fait le tour d’Encelade, comme une petite lune !')}}

function gyIntro(){
 const v=gyV,E=GYM,SP=v(-500,900,0),C=gyG(0,-16+EN_CW+4.6+2),t0=()=>performance.now()/1000;const Z=GYW.AR,K=gyG(...Z);let bang=0,steal=0,plug=0;const FL=AXFL;const HT=v(0,0,0);
 GYBALL.position.copy(SP).add(v(0,4,-150));
 playFilm([
  {d:5.6,on(){GYS.force=true;gySky();GYBALL.visible=true;FL.visible=true;FL.up.set(0,1,0);say('Bip bip ! Regarde cette petite lune toute blanche : c’est Encelade ! De grands jets d’eau gelée en sortent. Allons voir !');MSFX.zoom&&MSFX.zoom()},
   upd(k){const t=t0();FL.position.copy(SP).add(v(Math.sin(t*1.5)*1.2-4,Math.sin(t*2)*.5+6,24-k*66));FL.rotation.set(0,Math.PI,Math.sin(t*1.5)*.25,'YXZ');AXFLAME.scale.setScalar(1.5+Math.sin(t*30)*.2);GYBALL.rotation.y=Math.sin(k)*.2},
   cam:k=>[SP.clone().add(v(12-k*4,6,44-k*34)),SP.clone().add(v(0,-6,-70))],snap:true},
  {d:5.2,on(){GYBALL.visible=false;FL.visible=false;E.g.visible=true;E.g.scale.setScalar(1.2);E.hat.visible=true;E.bon.visible=false;E.g.position.copy(K);E.g.rotation.y=Math.PI;GYSIT.g.visible=true;GYBON.visible=true;MSFX.gyPetit();say('Voici Geysor, le monstre des geysers ! Il est très, très fier de son beau chapeau. « Bonjour ! »');setTimeout(()=>film.on&&bigText('Geysor !'),900)},
   upd(k,dt){const t=t0();E.anim(dt,t,{happy:1,talk:k>.5,salute:k>.45,hop:k<.4?4:0});bip.position.copy(K).add(v(-3.6,2.2+Math.sin(t*3)*.15,-2.6));bip.lookAt(K.x,bip.position.y,K.z)},
   cam:k=>[K.clone().add(v(2.5-k*3,2.6,-9.5)),K.clone().add(v(0,2.4,0))],snap:true},
  {d:6.2,on(){MSFX.gyGrum();say('Oh oh… ça gronde sous ses pieds… Pschhh ! Et voilà le chapeau parti dans l’espace !')},
   upd(k,dt){const t=t0();if(k<.42){E.anim(dt,t,{shake:1});if(Math.random()<dt*2)MSFX.gyGrum()}
    else{if(!bang){bang=1;MSFX.gyPsch();film.shake=1;E.hat.visible=false;GYHAT.visible=true;HT.copy(K).add(v(0,4.4,0));burst(K.clone().add(v(0,2,0)),0xffffff,60,9);floatText('PSCHHHT !',K.clone().add(v(0,7,0)),'#9ff3ff')}
     GYSIT.J.to=1;const q=(k-.42)/.58;HT.y+=dt*(4.5+Math.min(q,1)*3);GYHAT.position.copy(HT);GYHAT.scale.setScalar(1.3);GYHAT.rotation.set(t*5,t*3,0);E.g.position.y=K.y+Math.min(2.6,q*9)+Math.sin(t*14)*.15;E.anim(dt,t,{fly:0,wave:1,talk:1,steam:1})}GYSIT.J.upd(dt,t)},
   cam:k=>[K.clone().add(v(4,1.8,-12-k*3)),(k<.5?K.clone().add(v(0,2.6,0)):K.clone().lerp(HT,clamp((k-.5)*2.4,0,.8)).add(v(0,2.6*(1-clamp((k-.5)*2.4,0,.8)),0)))],snap:true},
  {d:5.6,on(){GYSIT.J.to=0;GYHAT.scale.setScalar(2.2);say('« Mon chapeau ! Mon beau chapeau ! » Geysor est furieux. Il s’assoit sur le geyser pour le boucher… et il prend le bonnet de Bip !')},
   upd(k,dt){const t=t0();GYSIT.J.upd(dt,t);E.g.position.lerp(K,Math.min(1,dt*4));if(!plug&&k>.18){plug=1;E.sq=1.6;MSFX.thud&&MSFX.thud();MSFX.pop();floatText('Bouché !',K.clone().add(v(0,5.4,0)),'#ffe14d')}
    if(!steal&&k>.6){steal=1;GYBON.visible=false;E.bon.visible=true;E.sq=1;NOYAU.SFX.star();burst(bip.position.clone(),0xff4f5e,20,4);floatText('Hé ! Mon bonnet !',bip.position.clone().add(v(0,1.2,0)),'#ffe14d')}
    E.anim(dt,t,{angry:!steal,cross:k>.2&&k<.55,talk:k<.4||k>.8,happy:steal,steam:!steal});bip.position.copy(K).add(v(-2.9,2.2+Math.abs(Math.sin(t*(steal?11:3)))*.25,-2.2))},
   cam:k=>[K.clone().add(v(-1.5-k,3,-9)),K.clone().add(v(-.6,2.6,0))],snap:true},
  {d:4.2,on(){say('Il est bien trop petit pour lui ! Et hop, il file dans sa grotte, derrière les trois grandes fissures. À nous de sauter !');MSFX.gyPsch()},
   upd(k,dt){const t=t0(),L=GYW.lair;const to=gyV(L.front[0],K.y,L.front[1]);E.g.position.lerp(to,Math.min(1,dt*1.1));E.g.rotation.y=k<.9?0:Math.PI;E.anim(dt,t,{walk:1,hop:7,happy:1});GYW.curt.forEach(c=>gyCurtUpd(c,dt,t,true));bip.position.copy(K).add(v(-2.9,2.2,-2.2))},
   cam:k=>[gyG(0,-46,7-k*2),gyG(0,8,3)],snap:true}
 ],()=>{GYS.force=null;GYBALL.visible=false;FL.visible=false;GYSIT.g.visible=false;GYSIT.J.to=0;GYSIT.J.k=0;GYSIT.J.g.visible=false;GYBON.visible=false;GY.s.film=true;save();gyLandNow();GY.start();gySky();updCam(0,true);setObjective()});
}
GY.intro=()=>gyIntro();

const gyHomeP=()=>{const L=GYW.lair;return gyV(L.front[0]-3.6,H(L.front[0]-3.6,L.front[1]-1),L.front[1]-1)};
const gyBridgeSet=(B,on)=>{B.g.visible=on;B.g.scale.setScalar(1);for(const p of B.P)p.top=on?.06:-1e9};
const gyOpen=i=>GY.s.friend||GY.s.crys[0]||i<GYT.h;
GY.start=()=>{
 if(!IS_SAT)return;Object.assign(GYS,{asking:false,round:-1,ann:false,moving:false,hop:-1,melt:0,landQ:0});me.padFly=0;
 GYW.pad.visible=!!GY.s.film;GYW.bridges.forEach(B=>gyBridgeSet(B,!!GY.s.film&&gyOpen(B.i)));GYW.stars.forEach(s=>s.s.visible=s.on=false);
 GYW.mir.forEach(M=>{M.g.visible=false;M.col.off=true});GYLAMP.visible=false;GYW.lampCol.off=true;GYBLOC.visible=false;GYBEAM.forEach(b=>b.visible=false);GYW.flocs.forEach(f=>f.g.visible=f.on=false);GYTAG.s.visible=false;
 GYW.kids.forEach(k=>{k.st=GYT.kid[k.i]?'gone':'run';k.K.g.visible=false});gyArena(false);
 GYM.g.visible=!!GY.s.film;GYM.g.scale.setScalar(GY.s.friend?1.05:1.2);GYM.g.position.copy(gyHomeP());GYM.g.rotation.set(0,Math.PI,0);GYM.hat.visible=!!GY.s.friend;GYM.bon.visible=!GY.s.friend;
 const L=GY.lair;L.setSlots(monCrys(GY));if(GY.s.friend||monSession(GY)===2)L.openDoor(true);else L.close();
};
function gyArena(on){GYW.vents.forEach(v=>{v.V.g.visible=on;v.J.to=0;if(!on){v.J.k=0;v.J.g.visible=false}});GYW.corks.forEach(c=>{c.g.visible=false;c.st='off'});GYSIT.g.visible=on;if(!on){GYSIT.J.to=GYSIT.J.k=0;GYSIT.J.g.visible=false}}

function gyCurtUpd(C,dt,t,force){const on=force||!!GY.s.film&&!gyOpen(C.i);C.m.visible=on;if(!on)return;const a=C.a;for(let k=0;k<C.sp.length;k++){const s=C.sp[k],q=(t*s[2]*.55+s[1])%1;a.setY(k,-1+q*(6+3*Math.sin(s[0]*.5+C.i)))}a.needsUpdate=true}
function gyLaunch(G){
 const g=GRAV*EN_G,vy=Math.sqrt(2*g*9),T=2*vy/g,to=gyG(G.u,enC(G.i,G.u)+EN_CW+2.6);
 me.v.set((to.x-me.p.x)/T,vy,(to.z-me.p.z)/T);me.padFly=T+.2;me.ground=false;me.dj=true;GYS.hop=G.i;GYS.hopT=0;MSFX.gyPsch();NOYAU.camShake=.35;burst(me.p.clone().add(gyV(0,.5,0)),0xffffff,40,7);floatText('Pschhht !',me.p.clone().add(gyV(0,2.6,0)),'#9ff3ff');
 const sd=[-2.4,2.4,0];GYW.stars.forEach((s,i)=>{const k=(i+1)/4,tt=k*T;s.s.position.set(lerp(me.p.x,to.x,k)+sd[i],me.p.y+vy*tt-g*tt*tt/2+1.2,lerp(me.p.z,to.z,k));s.on=s.s.visible=true});
}
function gyHopsUpd(dt,t){
 const tr=gyTrial();
 for(const G of GYW.hops){const on=!!GY.s.film&&(tr!==1||G.i<=GYT.h);G.V.g.visible=true;G.J.upd(dt,t);if(!on){G.J.to=0;G.V.ring.visible=false;continue}
  G.t+=dt;const c=G.t%5.2,near=Math.hypot(me.p.x-ENCE[0]-G.u,me.p.z-ENCE[1]-G.v);const st=c<2?'calme':c<3.4?'gronde':'jet';
  if(st!==G.st){G.st=st;if(near<22&&NOYAU.state==='play'){if(st==='gronde')MSFX.gyGrum();if(st==='jet')MSFX.gyPetit()}}
  G.J.to=st==='jet'?1:st==='gronde'?.12:0;G.V.ring.visible=true;G.V.ring.material.color.setHex(st==='gronde'?0xffb03d:st==='jet'?0x52ff8a:0x6fe0ff);G.V.ring.scale.setScalar(st==='gronde'?1+Math.sin(t*22)*.08:1);
  if(st==='jet'&&near<1.9&&me.p.y<1.6&&!(me.padFly>0)&&NOYAU.state==='play'&&!GYS.asking&&!me.car&&!fight.on)gyLaunch(G);
 }
 if(me.padFly>0){me.padFly-=dt;GYS.hopT+=dt;const iv=inputVec();me.p.x+=(Math.cos(NOYAU.camYaw)*iv.x-Math.sin(NOYAU.camYaw)*iv.y)*dt*3.2;
  for(const s of GYW.stars)if(s.on&&s.s.position.distanceTo(me.p.clone().add(gyV(0,1.2,0)))<2.1){s.on=s.s.visible=false;NOYAU.SAVE.stars++;updHUD();NOYAU.SFX.star();burst(s.s.position.clone(),0xffe14d,14,4)}
  if(me.ground&&GYS.hopT>.5)me.padFly=0;
  if(!(me.padFly>0)){me.padFly=0;GYW.stars.forEach(s=>s.on=s.s.visible=false);const i=GYS.hop;GYS.hop=-1;burst(me.p.clone(),0xffffff,20,3);if(tr===1&&i===GYT.h)gyHopDone(i)}}
 for(const s of GYW.stars)if(s.on)s.s.rotation.y+=dt*3;
 for(const C of GYW.curt)gyCurtUpd(C,dt,t);
 if(!(me.padFly>0)&&GY.s.film)for(let i=0;i<3;i++){if(gyOpen(i))continue;const u=me.p.x-ENCE[0],c=enC(i,u),d=me.p.z-ENCE[1]-c,W=EN_CW+.3;if(Math.abs(d)<W){const s=d<0?-1:1;me.p.z=ENCE[1]+c+s*W;me.v.z=s*7;if(me.ground){me.v.y=3;me.ground=false}
   GYS.wallT-=1;if(performance.now()>GYS.saidT){GYS.saidT=performance.now()+9000;MSFX.gyPetit();floatText('Pschitt !',me.p.clone().add(gyV(0,2.6,0)),'#9ff3ff');if(i===GYT.h&&tr===1)say('Le rideau de glace te repousse ! Va sur le geyser qui brille, attends qu’il gronde… et envole-toi !')}}}
}
function gyHopDone(i){
 GYS.asking=true;me.v.set(0,0,0);bigText(['Wouah !','Youpi !','Super vol !'][i]);
 say(['Tu as volé par-dessus la fissure ! Ta question pour geler le geyser en pont :','Encore un beau vol ! Une question :','La dernière fissure est passée ! Une dernière question :'][i]);
 setTimeout(()=>gyAsk({kind:['sp','m','sp'][i],title:`⛲ Les rayures de tigre · fissure ${i+1}/3`},()=>{GYT.h=i+1;save();const B=GYW.bridges[i];gyBridgeSet(B,true);B.grow=.01;MSFX.ice();MSFX.gyFonte();burst(B.g.position.clone().add(gyV(0,1.5,0)),0x9ff3ff,50,7);
  if(GYT.h>=3){NOYAU.SFX.unlock();say('Crac ! Un pont de glace ! Les trois fissures sont passées… et un cristal gelé tombe du jet !');setTimeout(()=>monGiveCrystal(GY,0,me.p.clone().add(gyV(0,2.5,0)),'Épreuve 2 : les miroirs de glace, sur la gauche. Fais arriver le rayon de soleil jusqu’au bloc gelé !'),1500)}
  else say(pick(['Crac ! Le jet gèle et devient un pont. Au geyser suivant !','Un beau pont de glace ! Vite, le prochain geyser !']));setObjective()}),1500);
}

function gy2Setup(){
 const n=Math.min(2,GYT.m),N=gyTurns(gyLv()),q=N/4;GYS.melt=0;GYLAMP.visible=true;GYW.lampCol.off=false;GYBLOC.visible=true;GYBLOC.scale.setScalar(1);GYBLOC.position.copy(gyG(...GY_BLOC[n]));
 GYW.mir.forEach((M,i)=>{const on=i<=n;M.g.visible=on;M.col.off=!on;if(!on)return;const sol=GY_SOL[n][i]*q;do M.k=rint(0,N-1);while(M.k===sol);M.ang=M.vis=M.k*2*Math.PI/N;gyMirPose(M)});gyRay();
}
const gyIn=i=>GY_IN[i]*Math.PI/2;
function gyMirPose(M){const a=gyIn(M.i),o=M.vis;let nx=Math.cos(o)-Math.cos(a),nz=Math.sin(o)-Math.sin(a);if(Math.hypot(nx,nz)<.05){nx=-Math.sin(a);nz=Math.cos(a)}M.P.rotation.y=Math.atan2(nx,nz);M.ar.rotation.y=-o}
function gyRay(){
 const n=Math.min(2,GYT.m),R=gyBeam(GYW.mir.filter(M=>M.i<=n).map(M=>M.ang),GY_BLOC[n]);
 GYBEAM.forEach((b,i)=>{const p=R.pts[i],q=R.pts[i+1];b.visible=!!q;if(!q)return;const L=Math.hypot(q[0]-p[0],q[1]-p[1]);b.position.set(ENCE[0]+(p[0]+q[0])/2,encH(...GY_LAMP)+1.7,ENCE[1]+(p[1]+q[1])/2);b.scale.y=L;b.rotation.set(0,-Math.atan2(q[1]-p[1],q[0]-p[0]),Math.PI/2,'YXZ')});
 return R.hit;
}
function gy2Say(){say(GYT.m===0?'Encelade est si blanche qu’elle renvoie presque toute la lumière du Soleil, comme un miroir ! Tourne le miroir de glace avec ton épée, pour envoyer le rayon sur le bloc gelé.':GYT.m===1?'Deux miroirs, maintenant ! Le premier doit viser le deuxième, et le deuxième vise le bloc.':'Trois miroirs ! Suis le rayon, un miroir après l’autre.')}
function gyTurn(M){
 if(gyTrial()!==2||GYS.asking||GYS.melt>0)return;me.monHit=true;const N=gyTurns(gyLv());M.k=(M.k+1)%N;M.ang=M.k*2*Math.PI/N;while(M.vis>M.ang)M.vis-=2*Math.PI;MSFX.gyTic();NOYAU.SFX.hit();GYS.n++;
 floatText(N===8?'Un huitième de tour !':'Un quart de tour !',M.g.position.clone().add(gyV(0,3.4,0)),'#ffe14d');
 if(gyRay()){GYS.melt=.01;MSFX.gyFonte();say(pick(['Le rayon touche la glace ! Elle fond !','En plein dedans ! La glace fond !']))}
}
function gy2Upd(dt,t){
 if(gyTrial()!==2){if(GYLAMP.visible){GYLAMP.visible=GYBLOC.visible=false;GYW.lampCol.off=true;GYBEAM.forEach(b=>b.visible=false);GYW.mir.forEach(M=>{M.g.visible=false;M.col.off=true})}return}
 for(const M of GYW.mir)if(M.g.visible){M.vis=lerp(M.vis,M.ang,Math.min(1,dt*9));gyMirPose(M)}
 GYBLOC.children[1].rotation.y+=dt*2;
 if(GYS.melt>0&&!GYS.asking){GYS.melt+=dt;GYBLOC.ice.scale.setScalar(Math.max(.05,1-GYS.melt/1.8));if(Math.random()<dt*14)burst(GYBLOC.position.clone().add(gyV(0,1.3,0)),0xffe14d,4,3);
  if(GYS.melt>1.9){GYS.asking=true;const n=GYT.m;gyAsk({kind:['sp','m','sp'][n],title:`🪞 Les miroirs de glace · bloc ${n+1}/3`},()=>{GYT.m=n+1;save();GYBLOC.ice.scale.setScalar(1);NOYAU.SFX.star();burst(GYBLOC.position.clone().add(gyV(0,1.5,0)),0xffe14d,40,6);
   if(GYT.m>=3){NOYAU.SFX.unlock();const p=GYBLOC.position.clone().add(gyV(0,2,0));GYS.asking=true;say('Le dernier bloc a fondu ! Et dedans… un cristal !');setTimeout(()=>{GYS.asking=false;monGiveCrystal(GY,1,p,'Épreuve 3 : le grand geyser, de l’autre côté ! Saute dedans, il te portera tout en haut pour attraper les flocons.')},1300)}
   else{gy2Setup();gy2Say()}setObjective()})}}
}

function gy3Setup(){const q=gyFlocQ(gyLv(),Math.min(2,GYT.f));GYS.Q=q;GYS.got=0;GYS.need=q.a+q.b;
 const L=[...Array(q.a).fill(0).map((_,i)=>GYW.flocs[i]),...Array(q.b).fill(0).map((_,i)=>GYW.flocs[7+i])];GYW.flocs.forEach(f=>f.g.visible=f.on=false);
 shuffle(L).forEach((f,i)=>{f.on=f.g.visible=true;f.a=i/L.length*Math.PI*2;f.R=4.6+(i%3)*1.3;f.y=4+(i*3.7)%7.5;f.sp=(i%2?1:-1)*(.12+Math.random()*.12)});gy3Tag()}
function gy3Tag(){GYTAG.set(`❄ ${GYS.got} / ${GYS.need}`,'#1678b0')}
function gy3Say(){say(GYT.f===0?`Le grand geyser ! Marche dedans : il te porte tout en haut. Puis plane doucement et attrape les ${GYS.need} flocons, les dorés et les bleus.`:`Encore ! Cette fois, attrape ${GYS.need} flocons.`)}
function gy3Upd(dt,t){
 const tr=gyTrial(),p=GYBV.g.position,open=tr===3||GY.s.friend;GYBIG.to=open?1:.0;GYBIG.upd(dt,t);GYBV.ring.visible=open;
 const d=Math.hypot(me.p.x-p.x,me.p.z-p.z);if(open&&d<2.5&&NOYAU.state==='play'&&!me.car&&!fight.on&&!(me.padFly>0)&&me.p.y<p.y+13){if(me.ground){MSFX.gyPsch();burst(me.p.clone(),0xffffff,30,6);floatText('Pschhh !',me.p.clone().add(gyV(0,2.6,0)),'#9ff3ff')}me.ground=false;me.dj=false;me.v.y=lerp(me.v.y,me.p.y>p.y+11.6?1.5:9.5,Math.min(1,dt*5))}
 GYTAG.s.visible=tr===3&&d<30;if(GYTAG.s.visible)GYTAG.s.position.set(me.p.x,me.p.y+3.4,me.p.z);
 if(tr!==3)return;
 for(const f of GYW.flocs){if(!f.on)continue;f.a+=f.sp*dt;f.g.position.set(p.x+Math.cos(f.a)*f.R,p.y+f.y+Math.sin(t*1.3+f.i)*.4,p.z+Math.sin(f.a)*f.R);f.g.rotation.z+=dt;f.g.rotation.y=Math.sin(t+f.i)*.6;
  if(NOYAU.state==='play'&&!GYS.asking&&f.g.position.distanceTo(me.p.clone().add(gyV(0,1,0)))<(AGE()<=6?2.4:2)){f.on=f.g.visible=false;GYS.got++;MSFX.gyFloc();burst(f.g.position.clone(),f.i<7?0xffc23d:0x3f9dff,20,4);floatText(String(GYS.got),f.g.position.clone(),'#ffe14d');gy3Tag();
   if(GYS.got>=GYS.need)gy3Done()}}
}
function gy3Done(){
 GYS.asking=true;const n=GYT.f;NOYAU.SFX.power();bigText('Tous les flocons !');say(['Bravo ! Regarde bien ta récolte :','Quel vol ! Alors :','Tu voles comme un flocon ! Le dernier calcul :'][n]);
 setTimeout(()=>gyAsk({kind:['m','m','m'][n],M:GYS.Q.M,title:`❄️ Le grand geyser · vol ${n+1}/3`},()=>{GYT.f=n+1;save();
  if(GYT.f>=3){NOYAU.SFX.unlock();GYS.asking=true;say('Le grand geyser est si content qu’il crache un cristal !');MSFX.gyPsch();setTimeout(()=>{GYS.asking=false;monGiveCrystal(GY,2,GYBV.g.position.clone().add(gyV(0,4,0)),'')},1200)}
  else{gy3Setup();gy3Say()}setObjective()}),1500);
}

GY.trials=()=>[
 {d:GY.s.crys[0],e:'⛲',t:'Les rayures de tigre : monte sur le geyser qui brille et vole par-dessus les fissures',p:`${GYT.h}/3`},
 {d:GY.s.crys[1],e:'🪞',t:'Les miroirs de glace : tourne-les avec ton épée pour envoyer le rayon sur le bloc gelé',p:`${GYT.m}/3`},
 {d:GY.s.crys[2],e:'❄️',t:'Le grand geyser : laisse-toi porter tout en haut et attrape les flocons',p:`${GYT.f}/3`}];
const gyW=(u,v,t)=>[ENCE[0]+u,ENCE[1]+v,t];
function gyVia(u,v,t){const mv=me.p.z-ENCE[1],mu=me.p.x-ENCE[0];for(let k=0;k<3;k++){const i=mv<v?k:2-k,c=EN_CR[i];if((mv<c-EN_CW)&&v>c)return gyW(GYW.GU[i],c-(Math.abs(mu-GYW.GU[i])<2.2?-EN_CW-2:EN_CW+2),t);if((mv>c+EN_CW)&&v<c)return gyW(GYW.GU[i],c+(Math.abs(mu-GYW.GU[i])<2.2?-EN_CW-2:EN_CW+2),t)}return gyW(u,v,t)}
GY.target=()=>{
 if(!onEnc())return[GYW.PAD[0],GYW.PAD[1],'Le cercle bleu, près de la Comète : vole vers Encelade !'];const tr=gyTrial();if(!tr)return null;
 if(tr===1){const G=GYW.hops[Math.min(2,GYT.h)];return gyVia2(G)}
 if(tr===2){const n=Math.min(2,GYT.m);return gyVia(GY_POSTS[n][0],GY_POSTS[n][1]-2,`Épreuve 2 · les miroirs : tourne-les avec ton épée jusqu’au bloc gelé (${GYT.m}/3)`)}
 return gyVia(...GYW.T3,`Épreuve 3 · le grand geyser : attrape les flocons ${GYS.got}/${GYS.need||'…'} (vol ${Math.min(3,GYT.f+1)}/3)`);
};
function gyVia2(G){const t=`Épreuve 1 · les rayures de tigre : monte sur le geyser qui brille (${GYT.h}/3)`;const w=gyVia(G.u,G.v,t);return w}
const gyKidNext=()=>{let b=null,bd=1e9;for(const k of GYW.kids){if(k.st!=='run')continue;const d=gyD(me.p,k.K.g.position.x-ENCE[0],k.K.g.position.z-ENCE[1]);if(d<bd){bd=d;b=k}}return b};
GY.target2=()=>{if(!onEnc())return[GYW.PAD[0],GYW.PAD[1],'Session 2 : le cercle bleu, pour voler vers Encelade !'];const k=gyKidNext();
 return k?gyVia(k.K.g.position.x-ENCE[0],k.K.g.position.z-ENCE[1],`Session 2 : attrape le Pschitt qui sautille (${GYT.kid.filter(Boolean).length}/3)`):gyVia(GYW.AR[0],GYW.AR[1]-3,'Va devant la grotte de Geysor : le combat commence !')};
GY.map=(c,tx,tz)=>{
 if(!GY.s.film)return;c.font='20px sans-serif';const X=u=>tx(ENCE[0]+u),Z=v=>tz(ENCE[1]+v);if(!onEnc()){if(!onTitan())c.fillText('🔵',tx(GYW.PAD[0]),tz(GYW.PAD[1]));return}
 const sc=tx(1)-tx(0);for(let i=0;i<3;i++){c.strokeStyle='#3fa3dc';c.lineWidth=EN_CW*1.7*sc;c.beginPath();for(let u=-58;u<=58;u+=6)c.lineTo(X(u),Z(enC(i,u)));c.stroke();if(gyOpen(i)){c.fillStyle='#fff';c.fillRect(X(GYW.GU[i]-2),Z(EN_CR[i]-5),4*sc,10*sc)}}
 const tr=gyTrial();c.fillText('🚀',X(GYW.SHIP[0]),Z(GYW.SHIP[1]));if(tr===1){const G=GYW.hops[Math.min(2,GYT.h)];c.fillText('⛲',X(G.u),Z(G.v))}if(tr===2)c.fillText('🪞',X(GYW.T2[0]),Z(GYW.T2[1]));if(tr===3||GY.s.friend)c.fillText('❄️',X(GYW.T3[0]),Z(GYW.T3[1]));
 if(monSession(GY)===2)for(const k of GYW.kids)if(k.st==='run'&&k.K.g.visible)c.fillText('💨',tx(k.K.g.position.x),tz(k.K.g.position.z));c.fillText(GY.s.friend?'😊':'🎩',X(GYW.LR[0]),Z(GYW.LR[1]));
};
GY.strike=R=>{
 if(!IS_SAT||!onEnc()||me.monHit||fight.on||GYS.asking)return false;
 if(gyTrial()===2){let b=null,bd=R+1.7;for(const M of GYW.mir){if(!M.g.visible)continue;const d=gyD(me.p,M.u,M.v);if(d<bd){bd=d;b=M}}if(b){gyTurn(b);return true}}
 if(monSession(GY)===2){const k=gyKidNext();if(k&&k.K.g.visible&&k.K.g.position.distanceTo(me.p)<R+1.2){gyCatch(k);return true}}
 return false};

function gyCatch(k){
 if(k.st!=='run'||GYS.asking)return;GYS.asking=true;me.monHit=true;k.st='ask';k.t=0;k.K.sq=1.2;MSFX.gyPetit();NOYAU.SFX.hit();const n=GYT.kid.filter(Boolean).length;floatText('Attrapé !',k.K.g.position.clone().add(gyV(0,2.4,0)),'#ffe14d');
 say(n===0?'Hi hi ! Tu as attrapé un Pschitt, un bébé geyser ! Il te pose une question :':n===1?'Encore un Pschitt attrapé ! Sa question :':'Le dernier Pschitt ! Sa question :');
 setTimeout(()=>gyAsk({kind:['sp','m','sp'][n],title:`💨 Le Pschitt ${n+1}/3`},()=>{GYT.kid[k.i]=true;save();k.st='fly';k.t=0;MSFX.gyPsch();const r=3-GYT.kid.filter(Boolean).length;
  if(r)say(`Pschitt ! Il s’envole vers la grotte. Encore ${r} à attraper !`);else{NOYAU.SFX.unlock();say('Les trois Pschitts sont rentrés ! Va devant la grotte : Geysor t’attend, assis sur son geyser.')}setObjective()}),1400);
}
function gyKidsUpd(dt,t){
 const s2=monSession(GY)===2&&!fight.on;
 for(const k of GYW.kids){const E=k.K;k.t+=dt;
  if(k.st==='run'){E.g.visible=s2;if(!s2)continue;const near=E.g.position.distanceTo(me.p);if(near<7&&k.t>1.2){
     const a2=Math.atan2(me.p.z-ENCE[1]-k.v,me.p.x-ENCE[0]-k.u);k.dir=angDiff(a2,k.a)>0?1:-1;k.t=0}
   const sp=(near<9?[.75,.95,1.1][gyLv()]:.35);k.a+=k.dir*sp*dt;const u=k.u+Math.cos(k.a)*5,v=k.v+Math.sin(k.a)*5;const p=gyG(u,v);E.g.rotation.y=Math.atan2(p.x-E.g.position.x,p.z-E.g.position.z);E.g.position.copy(p);E.anim(dt,t+k.i,{hop:6,happy:1,walk:1});
   if(near<1.7&&NOYAU.state==='play')gyCatch(k);else if(Math.random()<dt*.35&&near<25){floatText(pick(['Hi hi !','Pschitt !','Attrape-moi !']),p.clone().add(gyV(0,2.2,0)),'#fff')}}
  else if(k.st==='ask'){E.g.visible=true;E.g.rotation.y=Math.atan2(me.p.x-E.g.position.x,me.p.z-E.g.position.z);E.anim(dt,t,{talk:1,happy:1})}
  else if(k.st==='fly'){const L=GYW.lair;E.g.position.x=lerp(E.g.position.x,L.front[0],dt*1.4);E.g.position.z=lerp(E.g.position.z,L.front[1],dt*1.4);E.g.position.y=Math.sin(Math.min(1,k.t/2.4)*Math.PI)*9;E.anim(dt,t,{fly:1,steam:1});if(k.t>2.4){k.st='gone';E.g.visible=false}}
  else E.g.visible=false}
}

function gyCorks(k,desc){const N=gyOrdre(gyLv(),k),V=k===3?[0,1,2]:[0,1,2,3];GYF.desc=desc;GYF.order=N.map((n,i)=>({n,i:V[i]})).sort((a,b)=>desc?b.n-a.n:a.n-b.n);GYF.i=0;GYF.wrong=0;GYF.st='corks';
 GYW.corks.forEach((C,i)=>{const j=V.indexOf(i);C.st=j<0?'off':'on';C.g.visible=j>=0;C.g.rotation.set(0,0,0);C.g.scale.setScalar(1);C.g.position.copy(gyG(C.u,C.v));if(j>=0){C.n=N[j];C.T.set(String(C.n),'#26214d')}});GYW.vents.forEach(v=>v.J.to=0);GYSIT.J.to=0}
function gyUncork(C){
 if(C.st!=='on'||GYF.st!=='corks')return;me.monHit=true;const w=GYF.order[GYF.i];
 if(C.i!==w.i){GYF.wrong++;NOYAU.SFX.no();C.sh=1;floatText('Coincé !',C.g.position.clone().add(gyV(0,4.2,0)),'#ff8fdc');if(GYF.wrong>=2){const D=GYW.corks[w.i];D.T.set(String(D.n),'#1f8a5a')}
  say(GYF.wrong>=2?`Je t’aide : c’est le ${w.n}, en vert !`:GYF.desc?'Celui-là est coincé ! Cherche le plus grand nombre qui reste.':'Celui-là est coincé ! Cherche le plus petit nombre qui reste.',true);return}
 C.st='pop';C.t=0;GYF.i++;GYF.wrong=0;MSFX.gyPop();burst(C.g.position.clone().add(gyV(0,1.5,0)),0x9ff3ff,36,7);floatText('POP !',C.g.position.clone().add(gyV(0,4,0)),'#ffe14d');GYW.vents[C.i].J.to=.75;
 if(GYF.i>=GYF.order.length)gyPression('Tous débouchés ! La pression monte sous ses fesses… et pschhht ! Geysor décolle !');
}
function gyPression(txt){GYF.st='gronde';GYF.t=0;GYF.txt=txt;MSFX.gyGrum()}
function gyFlyUpd(dt){
 if(GYF.st==='gronde'){GYF.t+=dt;if(Math.random()<dt*3)MSFX.gyGrum();if(GYF.t>1.1){GYF.st='vol';GYF.t=0;MSFX.gyPsch();NOYAU.camShake=.6;GYSIT.J.g.position.copy(gyG(GYF.p.x-ENCE[0],GYF.p.z-ENCE[1]));GYSIT.J.to=1;burst(GYF.p.clone().add(gyV(0,1,0)),0xffffff,70,9);bigText('Pschhht !');say(GYF.txt,true)}return}
 if(GYF.st!=='vol')return;GYF.t+=dt;const k=Math.min(1,GYF.t/2.8);GYF.jy=Math.sin(k*Math.PI)*11;if(k>.5)GYSIT.J.to=0;
 if(k>=1){GYF.jy=0;GYF.st='sol';MSFX.pop();GYM.sq=1.6;NOYAU.camShake=.4;burst(GYF.p.clone(),0xdff6ff,40,6);fightStun('Boum ! Il retombe sur les fesses, tout étourdi. Vite, touche-le !')}
}
function gyNextVent(){let k;do k=rint(0,3);while(k===GYF.act);GYF.act=k;GYF.vt=0;GYF.went=false}
GY.fight={
 pos:()=>GYF.p,rad:()=>GYF.st==='vol'?.4:1.7,
 hint:()=>fight.mode==='stun'?'Vite, touche Geysor : il a le tournis !':fight.mode==='q'?'Réponds pour recharger ton épée':fight.mode==='intro'?'Geysor s’assoit sur son geyser…':GY.fight.phases[fight.ph].hint,
 start(){GY.lair.openDoor();gyArena(true);GYM.g.visible=true;GYM.g.scale.setScalar(1.2);GYF.p.copy(gyHomeP());GYF.t=0;GYF.jy=0;GYF.st='';say('Geysor : « Pschhh ! Plus aucun chapeau ne s’envolera ! Je bouche TOUS les geysers ! »',true);GYM.talkT=3;MSFX.gyPetit()},
 stun(on){},
 ouch(){GYM.sq=1.4;MSFX.gyPetit();burst(GYF.p.clone().add(gyV(0,3.4,0)),0xffffff,40,7);floatText(pick(['Pouic !','Ouille, ma moustache !','Pschitt !']),GYF.p.clone().add(gyV(0,5.4,0)),'#ffe14d')},
 upd(dt,t){
  if(fight.mode==='win')return;const E=GYM;GYW.vents.forEach(v=>v.J.upd(dt,t));GYSIT.J.upd(dt,t);
  for(const C of GYW.corks){if(!C.g.visible)continue;C.sh=Math.max(0,(C.sh||0)-dt*2);if(C.st==='on')C.g.rotation.z=Math.sin(C.sh*26)*C.sh*.2;else if(C.st==='pop'){C.t+=dt;C.g.position.y+=dt*(20-C.t*6);C.g.rotation.x+=dt*7;if(C.t>1.5){C.g.visible=false;C.st='off'}}}
  GYW.vents.forEach(v=>v.V.ring.visible=false);
  const face=()=>{E.g.rotation.y=Math.atan2(me.p.x-GYF.p.x,me.p.z-GYF.p.z)};
  if(fight.mode==='intro'){GYF.t+=dt;const to=gyG(...GYW.AR);GYF.p.lerp(to,Math.min(1,dt*1.5));GYF.p.y=0;E.g.position.copy(GYF.p);face();E.anim(dt,t,{walk:GYF.t<2,hop:GYF.t<2?6:0,angry:1});if(GYF.t>3.6)fightPhase();return}
  if(fight.mode==='act')gyFlyUpd(dt);
  E.g.position.set(GYF.p.x,H(GYF.p.x,GYF.p.z)+GYF.jy,GYF.p.z);
  if(fight.mode==='stun'||fight.mode==='q'){E.anim(dt,t,{dizzy:1,steam:1});E.g.rotation.y+=dt*2;return}
  if(GYF.st==='vol'){E.anim(dt,t,{fly:1,steam:1});return}face();
  E.anim(dt,t,GYF.st==='gronde'?{shake:1}:fight.ph===1?{walk:1,hop:7,angry:1}:{cross:1,angry:1,talk:Math.sin(t*.9)>.7});
 },
 phases:[
  {intro:'Phase 1 : Geysor est assis sur son geyser. Débouche les trois autres avec ton épée, du plus petit nombre au plus grand !',hint:'Débouche les geysers : du plus petit au plus grand',nope:'Débouche d’abord les geysers !',
   begin(){GYF.p.copy(gyG(...GYW.AR));gyCorks(3,false)},again(){GYF.p.copy(gyG(...GYW.AR));gyCorks(3,false)},strike:R=>gyCorkStrike(R),upd(){}},
  {intro:'Phase 2 : il se lève pour t’attraper ! Un geyser gronde et devient orange : va te mettre derrière, pour que Geysor passe dessus !',hint:'Attire Geysor sur le geyser orange',nope:'Attire-le sur le geyser orange !',
   begin(){GYW.corks.forEach(C=>{C.g.visible=false;C.st='off'});GYW.vents.forEach(v=>v.J.to=0);GYF.st='suit';GYF.miss=0;GYF.act=-1;gyNextVent()},again(){GYF.st='suit';gyNextVent()},strike:()=>false,
   upd(dt,t){
    if(GYF.st!=='suit')return;const V=GYW.vents[GYF.act],p=gyG(V.u,V.v);GYF.vt+=dt;const RUM=5,dv=()=>Math.hypot(GYF.p.x-p.x,GYF.p.z-p.z);
    V.V.ring.visible=true;V.V.ring.material.color.setHex(GYF.vt<RUM?0xffa02d:0x52ff8a);V.V.ring.scale.setScalar(1.35+Math.sin(t*16)*.12);if(GYF.vt<RUM&&Math.random()<dt*1.2)MSFX.gyGrum();V.J.to=GYF.vt<RUM?.14:1;
    const aim=GYF.miss>=2?p:me.p,dx=aim.x-GYF.p.x,dz=aim.z-GYF.p.z,d=Math.hypot(dx,dz),sp=[3,3.6,4][gyLv()];if(d>1.6){GYF.p.x+=dx/d*sp*dt;GYF.p.z+=dz/d*sp*dt}
    if(d<2.1&&aim===me.p&&me.ground&&fight.t>1){const n=me.p.clone().sub(GYF.p).setY(0).normalize();me.v.x=n.x*9;me.v.z=n.z*9;me.v.y=5;me.ground=false;NOYAU.SFX.boing();floatText('Tu-tuut !',me.p.clone().add(gyV(0,2.6,0)),'#ff8fdc')}
    if(GYF.vt>=RUM&&!GYF.went){GYF.went=true;MSFX.gyPetit()}
    if(GYF.vt>RUM*.35&&dv()<2.3){V.J.to=0;GYF.p.x=p.x;GYF.p.z=p.z;gyPression('Bien joué ! Il a mis les pieds sur le geyser… et pschhht !');return}
    if(GYF.vt>RUM+1.6){V.J.to=0;GYF.miss++;if(GYF.miss===1)say('Presque ! Place-toi de l’autre côté du geyser orange : Geysor passera dessus pour te rejoindre.',true);gyNextVent()}}},
  {intro:'Phase 3 : quatre bouchons ! Cette fois, à l’envers : du plus grand nombre au plus petit !',hint:'Débouche les geysers : du plus grand au plus petit',nope:'Débouche d’abord les geysers !',
   begin(){GYF.p.copy(gyG(...GYW.AR));gyCorks(4,true)},again(){GYF.p.copy(gyG(...GYW.AR));gyCorks(4,true)},strike:R=>gyCorkStrike(R),upd(){}}
 ],
 win(done){
  gyArena(false);burst(GYF.p.clone().add(gyV(0,2.5,0)),0x9ff3ff,90,9);setTimeout(()=>bigText('Gagné !'),700);
  GY.s.friend=true;GY.s.date=today();NOYAU.SAVE.stars+=25;if(!Q.cos.own.includes('bottesgeyser'))Q.cos.own.push('bottesgeyser');save();updHUD();
  say('Geysor (tout penaud) : « Pschhh… Pardon, chevalier. J’aimais tellement mon chapeau… »',true);setTimeout(()=>gyRewardFilm(done),4500);
 }
};
function gyCorkStrike(R){if(me.monHit)return false;let b=null,bd=R+1.7;for(const C of GYW.corks){if(C.st!=='on')continue;const d=gyD(me.p,C.u,C.v);if(d<bd){bd=d;b=C}}if(!b)return false;gyUncork(b);return true}
GY.fightAsk=onOk=>gyAsk({kind:['m','sp','m'][fight.ph],title:'⚡ Recharge ton épée : réponds juste !'},onOk);
function gyBoots(on){Q.cos.feet=on?'bottesgeyser':null;applyCostumes();save()}
function gyRewardFilm(done){
 const v=gyV,E=GYM,K=gyG(...GYW.AR),t0=()=>performance.now()/1000;let f1=0,f2=0,f3=0;const BP=()=>K.clone().add(v(-3,2.2,-2.4)),KP=gyG(GYW.AR[0]+3.4,GYW.AR[1]-2);E.g.position.copy(K);E.g.rotation.set(0,Math.PI,0);E.g.scale.setScalar(1.05);E.bon.visible=true;E.hat.visible=false;me.p.copy(KP);me.v.set(0,0,0);me.yaw=Math.PI;hero.g.position.copy(KP);hero.g.rotation.y=Math.PI;
 const H1=v(0,0,0);
 playFilm([
  {d:6,on(){GYHAT.visible=true;GYHAT.scale.setScalar(1.2);say('Oh ! Regarde ! Le chapeau a fait tout le tour d’Encelade… et il retombe ! Il arrive, il arrive… sur la tête de Bip !')},
   upd(k,dt){const t=t0();const B=BP();bip.position.copy(B);bip.lookAt(B.x,B.y,B.z-5);H1.copy(B).add(v(0,.5,0));if(k<.75){const q=1-k/.75;GYHAT.position.copy(H1).add(v(q*14,q*26,q*10));GYHAT.rotation.set(t*4,t*3,0)}else{if(!f1){f1=1;MSFX.pop();floatText('Plop !',B.clone().add(v(0,2.2,0)),'#ffe14d');burst(B,0xffc23d,24,4)}GYHAT.position.copy(B).add(v(0,.12,0));GYHAT.rotation.set(0,0,Math.sin(t*3)*.08);GYHAT.scale.setScalar(1.05)}E.anim(dt,t,{happy:1,wave:k>.3})},
   cam:k=>[K.clone().add(v(1,3,-11)),K.clone().add(v(-1,k<.6?5-k*3:3,0))],snap:true},
  {d:5.6,on(){say('Bip rend le chapeau, et Geysor rend le bonnet. Échange ! Chacun est content.');MSFX.gyPetit()},
   upd(k,dt){const t=t0();bip.position.copy(BP()).add(v(0,Math.abs(Math.sin(t*6))*.2,0));bip.lookAt(K.x-3,bip.position.y,K.z-8);if(k<.3)GYHAT.position.copy(bip.position).add(v(0,.12,0));else{const q=Math.min(1,(k-.3)/.25);const to=K.clone().add(v(0,3.6,0));GYHAT.position.lerpVectors(bip.position,to,q);GYHAT.position.y+=Math.sin(q*Math.PI)*2.4;if(q>=1&&!f2){f2=1;GYHAT.visible=false;E.hat.visible=true;E.bon.visible=false;GYBON.visible=true;E.sq=1;NOYAU.SFX.star();burst(to,0xffe14d,34,5);floatText('Mon chapeau !',to.clone().add(v(0,2,0)),'#ffe14d')}}E.anim(dt,t,{happy:1,hop:f2?5:0,talk:f2,salute:k>.75})},
   cam:k=>[K.clone().add(v(-2+k*2,2.8,-9.5)),K.clone().add(v(-1,2.6,0))],snap:true},
  {d:5.6,on(){gyBoots(true);NOYAU.SFX.power();say('Et voici ton cadeau : les bottes-geyser ! Tu les as aux pieds : tu sautes deux fois plus haut, sur toutes les planètes !')},
   upd(k,dt){const t=t0();E.anim(dt,t,{happy:1,hop:4});const c=(k*2.2)%1,y=Math.sin(c*Math.PI)*5;if(f3!==Math.floor(k*2.2)+1){f3=Math.floor(k*2.2)+1;MSFX.gyPsch();burst(KP.clone(),0xffffff,30,6)}hero.g.position.copy(KP).add(v(0,y,0));hero.armL.rotation.x=hero.armR.rotation.x=-2.6;hero.g.rotation.y=Math.PI+k*6},
   cam:k=>[KP.clone().add(v(3-k*2,2.6,-9)),KP.clone().add(v(-1.4,2.8,0))],snap:true}
 ],()=>{GYBON.visible=false;fight.on=false;GY.start();GY.lair.openDoor(true);gyLandHere(KP);showFriendCard(GY,()=>showTeaser(GY.next,()=>{done();say('Geysor est ton ami ! Essaie tes bottes : appuie sur Sauter ! Et le grand geyser te porte tout en haut quand tu veux. Pour rentrer, retourne à la Comète.')}))});
}
function gyLandHere(p){me.p.copy(p);me.v.set(0,0,0);me.padFly=0;hero.g.position.copy(p)}

if(IS_SAT){
 ITEMS.push({pos:()=>gyV(GYW.PAD[0],0,GYW.PAD[1]),r:3.4,icon:'🔵',label:'Encelade',cond:()=>!me.car&&!!GY.s.film&&!AXV.on&&!tour.on&&!fight.on&&me.p.x<600,act:()=>gyGo()});
 ITEMS.push({pos:()=>gyG(...GYW.SHIP),r:10,icon:'🚀',label:'Décoller',cond:()=>onEnc()&&!fight.on&&!GYS.asking,act:()=>gyHome()});
 ITEMS.push({pos:()=>GYM.g.position,r:6,icon:'⛲',label:'Geysor',cond:()=>onEnc()&&!!GY.s.film&&!GY.s.friend&&!fight.on&&monSession(GY)===1.5,act:()=>{say(`Chut… Geysor fait la sieste, le bonnet de Bip sur la tête. Sa grotte s’ouvrira dans ${monWaitMin(GY)} minute${monWaitMin(GY)>1?'s':''}, ou à ta prochaine visite.`);MSFX.snore()}});
 ITEMS.push({pos:()=>GYM.g.position,r:6,icon:'👢',label:'Bottes',cond:()=>onEnc()&&GY.s.friend&&!fight.on,act:()=>{GYM.sq=1;GYM.talkT=2.5;MSFX.gyPetit();const on=Q.cos.feet!=='bottesgeyser';gyBoots(on);
  say(on?'Geysor te remet tes bottes-geyser : « Pschitt ! Saute bien haut ! »':pick(['Geysor garde tes bottes au frais. Reviens les chercher quand tu veux !','Geysor : « Je range tes bottes ! Tu savais ? Sous mes pieds, il y a tout un océan caché sous la glace. »']))}});
}

GY.upd=(dt,t)=>{
 if(!IS_SAT)return;if(film.on)return;gySky();gyHatUpd(t);if(onEnc())beam.material.opacity*=.35;

 if(GYW.pad.visible){GYW.ball.rotation.y+=dt;GYW.ball.position.y=2.6+Math.sin(t*2)*.12}
 if(!onEnc()){if(GY.s.film&&!GY.s.friend&&!GYS.moving&&NOYAU.state==='play'&&!NOYAU.cut&&!me.car&&!tour.on&&!AXV.on&&!onTitan()&&monSession(GY)!==1.5&&Math.hypot(me.p.x-GYW.PAD[0],me.p.z-GYW.PAD[1])<2.4){GYS.goT+=dt;if(GYS.goT>.25){GYS.goT=0;gyGo()}}else GYS.goT=0;return}
 const tr=gyTrial();if(tr!==GYS.round){GYS.round=tr;GYS.ann=false;if(tr===2)gy2Setup();if(tr===3)gy3Setup();if(tr!==3)GYW.flocs.forEach(f=>f.g.visible=f.on=false)}
 if(tr&&!GYS.ann&&!GYS.asking&&NOYAU.state==='play'&&!NOYAU.cut&&!NOYAU.voixParle()){const c=[0,GYW.LAND,GYW.T2,GYW.T3][tr];if(tr===1||gyD(me.p,...c)<17){GYS.ann=true;if(tr===1)say(GYT.h===0?'Trois grandes fissures barrent la route : les savants les appellent les rayures de tigre ! Va sur le geyser qui brille, attends qu’il gronde… et envole-toi !':'On continue ! Le geyser suivant brille.');else[gy2Say,gy3Say][tr-2]()}}
 gyHopsUpd(dt,t);gy2Upd(dt,t);gy3Upd(dt,t);gyKidsUpd(dt,t);
 for(const B of GYW.bridges)if(B.grow){B.grow=Math.min(1,B.grow+dt*1.2);B.g.scale.set(1,1,B.grow);if(B.grow>=1)B.grow=0}
 if(fight.on&&fight.m===GY)return;const L=GY.lair,E=GYM;if(!GY.s.friend)L.setSlots(monCrys(GY));L.glow.material.opacity=.18+Math.sin(t*3)*.08;
 const near=gyD(me.p,...GYW.LR)<28;E.g.visible=!!GY.s.film;E.g.position.copy(gyHomeP());E.g.rotation.y=near?Math.atan2(me.p.x-E.g.position.x,me.p.z-E.g.position.z):Math.PI;
 if(!GY.s.friend){const se=monSession(GY);E.anim(dt,t,{sleep:se===1.5,cross:se!==1.5,angry:se!==1.5});if(se===1.5&&near&&Math.random()<dt*.3){MSFX.snore();floatText('Z z z…',E.g.position.clone().add(gyV(0,5,0)),'#fff')}}
 else E.anim(dt,t,{happy:1,salute:near&&Math.sin(t*.8)>.4});
 if(GY.s.film&&!GY.s.friend&&NOYAU.state==='play'&&!NOYAU.cut&&monSession(GY)===2&&!gyKidNext()&&!GYS.asking&&!(me.padFly>0)&&!GYW.kids.some(k=>k.st==='fly')&&gyD(me.p,...GYW.AR)<9)fightStart(GY);
};

GY.daily={n:'Geysor',e:'⛲',ball:0x9ff3ff,
 hello:'Geysor : « Boss du jour ! Pschhh ! » Frappe-le quand il a le tournis !',
 stun:['Geysor a le tournis ! Vite, frappe !','Son chapeau lui tombe sur les yeux ! Maintenant !','Pschhh… il n’a plus de vapeur : vas-y !'],win:'Geysor soulève son chapeau : « Bravo, chevalier ! »',
 hitT:'Frappe Geysor, il a le tournis !',waitT:'Geysor : attends qu’il ait le tournis',goT:'Va jouer avec Geysor, le boss du jour',stepT:'Bats Geysor, le boss du jour : frappe-le quand il a le tournis',
 G:null,make(){if(!this.G){const E=makeGeysor();E.g.scale.setScalar(.85);E.hat.visible=true;this.G=E}return this.G},
 upd(dt,t,phase){const E=this.G;if(!E)return;E.anim(dt,t,{dizzy:phase==='dizzy',steam:phase==='spin',happy:phase!=='dizzy',talk:phase!=='dizzy'&&Math.sin(t*2)>.5});
  if(phase==='spin')E.g.rotation.y+=dt*9;else E.g.rotation.y=Math.atan2(me.p.x-tm.p.x,me.p.z-tm.p.z)}};
jeuTest({GYT,GYW,GYF,get GYM(){return GYM},get gyTrial(){return gyTrial()},gyGo,gyHome,gyTurn,gyBeam,gyUncork,gyFlocQ,gyOrdre,gyTurns});

Object.assign(GR,{
 why:'Elle n’était pas méchante : Madame Grêlon voulait juste quelqu’un pour surfer avec elle… et elle adore les stickers ! Maintenant, elle surfe avec toi, et même avec le Capitaine Grisaille.',
 factMore:'En mars 2025, des savants ont annoncé d’un coup 128 nouvelles petites lunes de Saturne, trouvées avec de grands télescopes : cela fait 274 lunes connues. Deux petites lunes, Pan et Daphnis, tournent même au milieu des anneaux.',
 story:'Madame Grêlon, un nuage de grêle qui surfe sur les anneaux, a chipé l’album de stickers de Saturne de Bip ! Et le Capitaine Grisaille est parti en orbite. Les trois épreuves de la révision de Saturne donnent les trois cristaux qui ouvrent sa grotte, à l’est.',
 fightT:'Le combat de grêle : 3 phases (la frapper quand elle recharge, lui renvoyer son grêlon, rattraper Grisaille en luge), puis la toucher quand elle a le tournis',
 wakeT:'Madame Grêlon a rechargé sa grêle ! Recommence le même truc.',
 nextT:['Bravo ! « Youhouuu ! » Attention, elle change de truc !','Super ! Dernière phase !'],
 againT:['Ton épée est rechargée ! Encore une fois !','Super ! Elle refait le même truc… recommence !']});
const grV=(x,y,z)=>new THREE.Vector3(x,y,z);
const grG=(x,z,h=0)=>grV(x,H(x,z)+h,z);
const GRW={T1:[92,48],T2:[100,92],T3:[136,40],AR:[134,82],LR:[154,98],KC:[[112,66],[122,104],[148,60]],SCENE:[30,-22],kids:[],hail:[]};
const GRT=GR.s.tr;
const GRF={p:grV(0,0,0),y:0,st:'',t:0,n:0,a:0,ball:null,miss:0,g:{p:grV(0,0,0),a:0,st:'orbit',t:0,from:grV(0,0,0)}};
let GRM=null,GRIS=null,GRALB=null,GRBOARD=null;
const grTrial=()=>!GR.s.film||GR.s.friend?0:!GR.s.crys[0]?1:!GR.s.crys[1]?2:!GR.s.crys[2]?3:0;
GR.ready=()=>SAT&&WS.intro&&monAfter(GY)&&!onTitan()&&!onEnc()&&!AXV.on&&!tour.on&&!boss.on&&!cine.on;
const grLv=()=>AGE()<=6?0:AGE()<=8?1:2;

const grUsed=new Set();
function grRevSp(){if(spLv()!==2)return null;const x=spDefi(6).find(d=>d.flash&&!grUsed.has(d.m.w));if(!x)return null;grUsed.add(x.m.w);
 const w=[x.m.w,x.m.e||'',null];w.lv=2;w.m=x.m;w.flash=true;w.why='rev';w.isNew=false;return w}
function grRevM(){const t=dayIdx(),a=AGE(),R=NOYAU.mRevS().filter(x=>t-x[3]<=7&&t>=x[3]&&!(x[5]>a)&&!grUsed.has(x[0])).reverse();if(!R.length)return null;const r=R[0];grUsed.add(r[0]);
 const M={txt:r[0],ans:r[1],say:r[2],cid:r[4],rev:true};M.opts=mOptions(M);return M}
function grQ(kind,title){const o={kind,easy:false,title};const r=kind==='sp'?grRevSp():grRevM();
 if(r){o[kind==='sp'?'w':'M']=r;o.intro='🌨️ Madame Grêlon reprend une question que tu avais ratée cette semaine. Cette fois, tu vas l’avoir !'}return o}
function grAsk(kind,title,done){GRS.asking=true;askQ(Object.assign(grQ(kind,title),{done:first=>{GRS.asking=false;NOYAU.SAVE.stars+=first?3:1;updHUD();done&&done(first)}}))}

function grNombres(lv,k){const[min,max]=[[1,10],[10,99],[100,999]][lv],s=new Set();while(s.size<k)s.add(rint(min,max));return[...s]}
function grOrdre(lv,i){const n=(lv?[4,4,5]:[3,4,4])[i],sens=i===1?-1:1;
 return{sens,bornes:grNombres(lv,n).map(v=>({lab:String(v),v})),
  consigne:i===0?'Madame Grêlon a gelé les balises de Saturne ! Frappe-les avec ton épée dans l’ordre : du plus petit nombre au plus grand.':i===1?'Maintenant à l’envers : du plus grand nombre au plus petit !':'Encore une balise de plus ! Du plus petit au plus grand.',
  court:sens<0?'du plus grand au plus petit':'du plus petit au plus grand'}}
function grChoix(lv,i){
 const mel=(bons,faux)=>shuffle([...bons.map(l=>({lab:l,bon:true})),...faux.map(l=>({lab:l,bon:false}))]);
 const paire=s=>{const a=rint(1,s-1);return`${a}+${s-a}`};
 if(lv===0){
  if(i===0){const b=shuffle([6,7,8,9,10]).slice(0,3),f=shuffle([1,2,3,4,5]).slice(0,2);return{bornes:mel(b.map(String),f.map(String)),consigne:'Frappe seulement les grêlons plus grands que 5 !',court:'les nombres plus grands que 5'}}
  if(i===1){const b=shuffle([1,2,3]).slice(0,2),f=shuffle([4,5,6,7,8,9]).slice(0,3);return{bornes:mel(b.map(String),f.map(String)),consigne:'Cette fois, seulement les grêlons plus petits que 4 !',court:'les nombres plus petits que 4'}}
  return{bornes:mel(shuffle(['2+3','4+1','5+0','1+4','3+2']).slice(0,3),shuffle(['2+2','3+3','1+1','4+2']).slice(0,2)),consigne:'Seulement les grêlons qui font 5 !',court:'les calculs qui font 5'}}
 if(lv===1){const s=[10,8,12][i],bons=new Set(),faux=new Set();
  while(bons.size<3)bons.add(paire(s));while(faux.size<2){const a=rint(1,s),b=rint(1,s);if(a+b!==s)faux.add(`${a}+${b}`)}
  return{bornes:mel([...bons],[...faux]),consigne:`Frappe seulement les grêlons qui font ${s} !`,court:`les calculs qui font ${s}`}}
 const s=[24,36,48][i],d=[];for(let a=2;a<=12;a++)if(s%a===0&&s/a<=12)d.push(`${a}×${s/a}`);const faux=new Set();
 while(faux.size<2){const a=rint(3,9),b=rint(3,9);if(a*b!==s)faux.add(`${a}×${b}`)}
 return{bornes:mel(shuffle(d).slice(0,3),[...faux]),consigne:`Frappe seulement les grêlons qui font ${s} !`,court:`les calculs qui font ${s}`}}
function grCompte(lv,i){
 if(lv===0){const n=[3,4,5][i]+rint(0,1);return{bornes:Array.from({length:n},()=>({lab:'❄'})),M:{txt:'Combien de grêlons ?',say:'Combien de grêlons as-tu touchés ?',ans:n,full:`Tu as touché ${n} grêlons !`,cid:'ext'}}}
 if(lv===1){const n=i?3:2,v=Array.from({length:n},()=>rint(1,i?6:9)),s=v.reduce((a,b)=>a+b,0);
  return{bornes:v.map(x=>({lab:String(x)})),M:{txt:v.join(' + ')+' = ?',say:`Combien font tous les nombres des grêlons ensemble ? ${v.join(' plus ')} ?`,ans:s,full:`${v.join(' plus ')}, ça fait ${s} !`,cid:'ext'}}}
 const n=[3,4,5][i],k=rint(3,9);
 return{bornes:Array.from({length:n},()=>({lab:String(k)})),M:{txt:`${n} × ${k} = ?`,say:`Il y a ${n} grêlons qui valent ${k} chacun. Combien en tout ?`,ans:n*k,full:`${n} fois ${k}, ça fait ${n*k} !`,cid:'ext'}}}

function makeBoard(c=0x2fd6c8){const g=new THREE.Group();const b=mesh(new THREE.CylinderGeometry(1,1,.16,22),lam(c,{emissive:0x0c4a44}),0,0,0,g);b.scale.set(.75,1,2.3);
 const s=mesh(new THREE.BoxGeometry(.18,.18,3.6),lam(0xffc23d,{emissive:0x5a3a00}),0,.04,0,g);s.scale.y=.6;mesh(new THREE.ConeGeometry(.16,.4,6),lam(0xffffff),0,-.22,-1.6,g).rotation.x=Math.PI;return g}
function makeGrelon(o={}){
 const g=new THREE.Group(),B=new THREE.Group();g.add(B);
 const cl=lam(o.col||0xd6dcff,{emissive:o.emi||0x3c4280}),dk=lam(o.dark||0x9ea6ea,{emissive:0x23285e}),white=lam(0xffffff,{emissive:0x6a6a72}),black=lam(0x15131c),pink=lam(0xff8fc0),gold=lam(0xffc23d,{emissive:0x5a3a00});
 const body=new THREE.Group();body.position.y=.5;B.add(body);
 for(const[x,y,z,r]of[[0,1.9,0,1.5],[1.2,1.6,.1,1.05],[-1.2,1.6,.1,1.05],[.7,2.8,-.1,1],[-.7,2.8,-.1,1],[0,3.2,-.3,.9],[1.95,1.3,-.2,.7],[-1.95,1.3,-.2,.7],[0,1.15,.5,1.05]])mesh(new THREE.SphereGeometry(r,14,10),cl,x,y,z,body);
 const bot=mesh(new THREE.SphereGeometry(1.7,16,8),dk,0,1,0,body);bot.scale.set(1.35,.32,1);
 const eyes=[-1,1].map(s=>{const w=mesh(new THREE.SphereGeometry(.33,14,12),white,.46*s,2.15,1.38,body);w.scale.z=.6;const p=mesh(new THREE.SphereGeometry(.15,10,8),black,.46*s,2.13,1.58,body);return{p,s}});
 for(const s of[-1,1])mesh(new THREE.TorusGeometry(.4,.06,6,20),pink,.46*s,2.15,1.6,body);mesh(new THREE.BoxGeometry(.3,.06,.06),pink,0,2.2,1.62,body);
 for(const s of[-1,1])mesh(new THREE.SphereGeometry(.22,8,6),lam(0xffa8c8),1*s,1.72,1.3,body).scale.z=.4;
 const mouth=mesh(new THREE.SphereGeometry(.2,12,8),black,0,1.55,1.55,body);mouth.scale.set(1.2,.45,.5);
 mesh(new THREE.SphereGeometry(.55,12,10),cl,0,3.95,-.35,body);const star=mesh(new THREE.OctahedronGeometry(.28),gold,.35,4.3,-.2,body);
 const arms=[-1,1].map(s=>{const A=new THREE.Group();A.position.set(1.65*s,1.9,.5);body.add(A);mesh(new THREE.SphereGeometry(.36,10,8),cl,0,-.35,0,A);return A});
 const board=makeBoard();board.position.y=.12;B.add(board);
 const stars=new THREE.Group();stars.position.y=5.2;g.add(stars);stars.visible=false;for(let i=0;i<4;i++){const s=new THREE.Mesh(starGeo,starMat);s.scale.setScalar(.45);const a=i*Math.PI/2;s.position.set(Math.sin(a)*1.2,0,Math.cos(a)*1.2);stars.add(s)}
 const E={g,B,body,board,mouth,stars,sq:0,talkT:0,puff:1};
 E.anim=(dt,t,o={})=>{
  E.sq=Math.max(0,E.sq-dt*2.5);E.talkT=Math.max(0,E.talkT-dt);const talk=o.talk||E.talkT>0;E.puff=lerp(E.puff,o.tired?.72:1,Math.min(1,dt*3));
  body.position.y=.5+(o.surf?Math.sin(t*3)*.12:Math.sin(t*1.6)*.18)+(o.laugh?Math.abs(Math.sin(t*14))*.18:0);B.rotation.z=o.dizzy?Math.sin(t*5)*.2:o.surf?Math.sin(t*1.5)*.18:0;
  const br=Math.sin(t*2)*.02;body.scale.set(E.puff*(1+E.sq*.2+br),E.puff*(1-E.sq*.22-br)*(o.tired?.85:1),E.puff*(1+E.sq*.2+br));
  arms.forEach((A,i)=>{const s=i?1:-1;A.rotation.z=o.wave||o.laugh?s*(2.2+Math.sin(t*10+i)*.4):o.surf?s*(1.2+Math.sin(t*2+i)*.2):s*(.3+Math.sin(t*2+i)*.06)});
  mouth.scale.y=talk||o.laugh?.45+Math.abs(Math.sin(t*13))*.7:o.tired?.25:.45;star.rotation.y+=dt*2;
  for(const e of eyes){e.p.position.x=.46*e.s+(o.dizzy?Math.sin(t*9+e.s)*.1:0);e.p.position.y=2.13+(o.dizzy?Math.cos(t*9+e.s)*.1:0)}
  stars.visible=!!o.dizzy;stars.rotation.y+=dt*3};
 E.anim(0,0);return E;
}
function makeGris(){const B=makeBoss();B.saucer.visible=false;B.shield.visible=false;B.dizzy.visible=false;const bd=makeBoard(0xff6f61);bd.position.y=.9;B.g.add(bd);B.g.scale.setScalar(.75);B.board=bd;return B}
function makeAlbum(){const g=new THREE.Group();mesh(new THREE.BoxGeometry(1.1,.18,.8),lam(0x7b4bb3,{emissive:0x2a1250}),0,0,0,g);mesh(new THREE.BoxGeometry(1.02,.2,.72),lam(0xfff6e0),.04,0,0,g);const s=new THREE.Mesh(starGeo,starMat);s.scale.setScalar(.5);s.rotation.x=-Math.PI/2;s.position.y=.11;g.add(s);return g}
const GR_HG=new THREE.IcosahedronGeometry(.36,0);
function grHailMake(){const m=new THREE.Mesh(GR_HG,lam(0xf4fbff,{emissive:0x5a6a90,flatShading:true}));m.castShadow=true;scene.add(m);m.visible=false;
 const r=new THREE.Mesh(new THREE.RingGeometry(.8,1.15,24),glowM(0xff5f7f,.7));r.rotation.x=-Math.PI/2;scene.add(r);r.visible=false;return{m,r,on:false,x:0,z:0,y:0,t:0,d:0,big:false}}
function grHail(x,z,d=1,y=12){let h=GRW.hail.find(h=>!h.on);if(!h){h=grHailMake();GRW.hail.push(h)}Object.assign(h,{on:true,x,z,y,t:0,d});h.r.position.set(x,H(x,z)+.08,z);h.r.visible=true;h.m.visible=true;h.m.position.set(x,H(x,z)+y,z);return h}
function grHailUpd(dt){for(const h of GRW.hail){if(!h.on)continue;h.t+=dt;const k=Math.min(1,h.t/h.d),y=H(h.x,h.z);h.m.position.y=y+h.y*(1-k*k);h.m.rotation.x+=dt*6;h.r.scale.setScalar(.6+k*.6);
 if(k>=1){h.on=false;h.m.visible=h.r.visible=false;burst(grV(h.x,y+.4,h.z),0xeaf6ff,14,4);if(Math.random()<.5)MSFX.grPaf();
  if(NOYAU.state==='play'&&!me.car&&Math.hypot(me.p.x-h.x,me.p.z-h.z)<1.3&&me.p.y-H(me.p.x,me.p.z)<1.5){me.v.y=5;me.ground=false;MSFX.grBonk();floatText(pick(['Bonk ! Brrr !','Paf ! Ça chatouille !','Glagla !']),me.p.clone().add(grV(0,2.6,0)),'#d6dcff')}}}}
function grHailClear(){for(const h of GRW.hail){h.on=false;h.m.visible=h.r.visible=false}}

let GRE1=null,GRE2=null,GRE3=null;
if(SAT){
 {const c=grG(...GRW.LR),f=Math.atan2(GRW.AR[0]-GRW.LR[0],GRW.AR[1]-GRW.LR[1]);GR.lair=GRW.lair=makeLair(c.x,c.z,f,0xdcd6ff)}
 GRM=makeGrelon();scene.add(GRM.g);GRM.g.visible=false;
 GRIS=makeGris();scene.add(GRIS.g);GRIS.g.visible=false;
 GRALB=makeAlbum();scene.add(GRALB);GRALB.visible=false;
 GRW.kids=GRW.KC.map(([x,z],i)=>{const K=makeGrelon({col:[0xffc4e4,0xc8f2ff,0xfff0b0][i],dark:[0xe08ab8,0x7ec8e8,0xe0c060][i],emi:[0x5a2a48,0x1a4a5a,0x5a4a10][i]});K.g.scale.setScalar(.38);K.board.visible=false;scene.add(K.g);K.g.visible=false;return{K,i,x,z,a:i*2.1,st:'run',t:0,dir:1}});
 const fini=i=>()=>{const n=['Les balises sont dégelées ! Et sous la dernière… un cristal !','Tous les bons grêlons sont tombés ! Un cristal brille dans la neige !','Bien compté ! Madame Grêlon a laissé tomber un cristal !'][i];say(n);
  const p=me.p.clone().add(grV(0,2.5,0));setTimeout(()=>monGiveCrystal(GR,i,p,['Épreuve 2 : les grêlons du calcul. Suis le rayon !','Épreuve 3 : le compte des grêlons. Suis le rayon !',''][i]),1300)};
 GRE1=gabEpreuve({mode:'ordre',centre:GRW.T1,rayon:7,n:3,nom:'Les balises gelées',icone:'🧊',couleur:0x9fd8ff,fait:()=>GRT.e1,note:i=>{GRT.e1=i+1},fin:fini(0),
  manche:i=>{const M=grOrdre(grLv(),i);GRE1.o.sens=M.sens;M.question=grQ(['sp','m','sp'][i],'🧊 Les balises gelées');return M}});
 GRE2=gabEpreuve({mode:'choisir',centre:GRW.T2,rayon:7.5,n:3,nom:'Les grêlons du calcul',icone:'🎯',couleur:0xd6b8ff,fait:()=>GRT.e2,note:i=>{GRT.e2=i+1},fin:fini(1),
  manche:i=>{const M=grChoix(grLv(),i);M.question=grQ(['m','sp','m'][i],'🎯 Les grêlons du calcul');return M}});
 GRE3=gabEpreuve({mode:'compter',centre:GRW.T3,rayon:6.5,n:3,nom:'Le compte des grêlons',icone:'❄️',couleur:0xbff4ff,fait:()=>GRT.e3,note:i=>{GRT.e3=i+1},fin:fini(2),
  manche:i=>{const C=grCompte(grLv(),i);return{bornes:C.bornes,consigne:i===0?'Madame Grêlon a fait tomber des grêlons ! Touche-les tous avec ton épée, puis compte bien.':'Encore des grêlons ! Touche-les tous, puis compte.',court:'touche tous les grêlons, puis compte',question:{kind:'m',M:C.M,title:'❄️ Le compte des grêlons'}}}});
}
const grEp=()=>[null,GRE1,GRE2,GRE3][grTrial()]||null;
GR.busy=()=>GRS.asking||!!(GRE1&&(GRE1.occupe()||GRE2.occupe()||GRE3.occupe()));

let grOrbSaid=false;
function grOrbitUpd(dt,t){
 const G=GRF.g,on=!!GR.s.film&&!GR.s.friend&&G.st==='orbit'&&!film.on;if(G.st==='orbit')GRIS.g.visible=on;if(!on)return;
 const a=t*.13;GRIS.g.position.set(Math.cos(a)*95,62+Math.sin(a*2)*6,Math.sin(a)*95);GRIS.g.rotation.set(t*1.3,t*.8,t*.5);
 if(Math.random()<dt*.12)floatText(pick(['Au secouuurs !','Je tourne, je tourne !','Arrêtez la planète !']),GRIS.g.position.clone().add(grV(0,4,0)),'#ffe14d');
 if(!grOrbSaid&&NOYAU.state==='play'&&!NOYAU.cut&&!GRS.asking&&!NOYAU.voixParle()&&$('modal').classList.contains('hide')&&GR.s.film&&!fight.on){grOrbSaid=true;say('Regarde là-haut ! Le Capitaine Grisaille tourne autour de Saturne, comme une petite lune. Il est en orbite ! Il redescendra… un jour.')}
}

function grIntro(){
 const v=grV,E=GRM,G=GRIS,C=grG(...GRW.SCENE),t0=()=>performance.now()/1000,L=GRW.lair;let gag=0,lol=0,steal=0;
 const curve=k=>C.clone().add(v(46-k*40,14-k*10.5,-24+k*22));
 const dir=Math.atan2(-40,22);
 playFilm([
  {d:5,on(){GRALB.visible=true;say('Bip bip ! Regarde mon album de stickers de Saturne : Glissouille, Anneaurex, Pixelor, Brumax, Tambourix et Geysor. Tous nos amis des anneaux !')},
   upd(k,dt){const t=t0();bip.position.copy(C).add(v(0,2.2+Math.sin(t*3)*.12,0));bip.lookAt(C.x+4,bip.position.y,C.z+7);GRALB.position.copy(bip.position).add(v(.9,-.35,.5));GRALB.rotation.set(-.5,t*.6,0)},
   cam:k=>[C.clone().add(v(4-k*1.5,3,7)),C.clone().add(v(0,2,0))],snap:true},
  {d:5.5,on(){E.g.visible=true;E.g.scale.setScalar(1);G.g.visible=true;GRF.g.st='film';MSFX.grYou();say('« Youhouuu ! » Qui arrive en surfant sur les anneaux ? C’est Madame Grêlon, un gros nuage de grêle ! Et derrière elle… le Capitaine Grisaille !');setTimeout(()=>film.on&&bigText('Madame Grêlon !'),1200)},
   upd(k,dt){const t=t0(),p=curve(k);E.g.position.copy(p);E.g.rotation.y=dir+Math.sin(t)*.2;E.anim(dt,t,{surf:1,wave:k>.6,talk:k<.4});
    G.g.position.copy(curve(Math.max(0,k-.18))).add(v(0,.4,0));G.g.rotation.set(0,dir,Math.sin(t*4)*.2);if(Math.random()<dt*5)grHail(p.x+(Math.random()-.5)*4,p.z+(Math.random()-.5)*4,.9,3);grHailUpd(dt);
    bip.position.copy(C).add(v(0,2.2,0));GRALB.position.copy(bip.position).add(v(.9,-.35,.5))},
   cam:k=>[C.clone().add(v(-7,4,-9)),curve(k).add(v(0,2,0))],snap:true},
  {d:6,on(){say('Grisaille veut faire comme elle… mais il va bien trop vite ! Il rate le virage… et hop, le voilà parti en orbite ! « Au secouuurs ! »')},
   upd(k,dt){const t=t0(),c=C.clone().add(v(4,4,-1));E.g.position.copy(c).add(v(Math.sin(t*1.2)*3,0,Math.cos(t*1.2)*3));E.anim(dt,t,{surf:1,laugh:k>.6});
    if(k<.38){G.g.position.copy(curve(.82+k*.5)).add(v(0,.4,0));}else{if(!gag){gag=1;MSFX.grOrb();film.shake=.6;floatText('Au secouuurs !',G.g.position.clone().add(v(0,3,0)),'#ffe14d')}const q=(k-.38)/.62;G.g.position.y+=dt*(8+q*22);G.g.position.x+=dt*6;G.g.rotation.x+=dt*6;G.g.rotation.z+=dt*4}
    if(k>.62&&!lol){lol=1;floatText('Ha ha ha !',E.g.position.clone().add(v(0,5.5,0)),'#d6dcff')}grHailUpd(dt);bip.position.copy(C).add(v(0,2.2,0));GRALB.position.copy(bip.position).add(v(.9,-.35,.5))},
   cam:k=>[C.clone().add(v(-9,3,-10)),k<.38?C.clone().add(v(0,4,0)):GRIS.g.position.clone().lerp(C,.15)],snap:true},
  {d:5.5,on(){say('Madame Grêlon souffle un grand coup… et chipe l’album de Bip ! « Oh, des stickers ! J’adore ! » Elle file vers sa grotte, à l’est. Suivons le rayon !')},
   upd(k,dt){const t=t0();G.g.visible=false;const c=C.clone().add(v(2,3,1));
    if(k<.5){E.g.position.lerp(c,Math.min(1,dt*2));E.anim(dt,t,{wave:1,talk:1});const q=clamp((k-.2)/.25,0,1);GRALB.position.lerpVectors(bip.position.clone().add(v(.9,-.35,.5)),E.g.position.clone().add(v(1.8,2.2,.8)),q);GRALB.rotation.y+=dt*8;
     if(q>=1&&!steal){steal=1;NOYAU.SFX.star();burst(GRALB.position.clone(),0xffc23d,24,5);floatText('Hé ! Mon album !',bip.position.clone().add(v(0,1.2,0)),'#ffe14d')}}
    else{const to=grG(L.front[0],L.front[1],1);E.g.position.lerp(to,Math.min(1,dt*.9));E.g.rotation.y=Math.atan2(to.x-E.g.position.x,to.z-E.g.position.z);E.anim(dt,t,{surf:1,laugh:1});GRALB.position.copy(E.g.position).add(v(1.8,2.2,.8))}
    bip.position.copy(C).add(v(0,2.2+Math.abs(Math.sin(t*(steal?10:3)))*.25,0))},
   cam:k=>[C.clone().add(v(6,4,10)),k<.5?C.clone().add(v(-1,2.5,2)):GRM.g.position.clone()],snap:true}
 ],()=>{GRALB.visible=false;grHailClear();GRF.g.st='orbit';GR.s.film=true;save();GR.start();updCam(0,true);setObjective()});
}
GR.intro=()=>grIntro();

const grHomeP=()=>{const L=GRW.lair;return grG(L.front[0]-L.fwd.z*4,L.front[1]+L.fwd.x*4)};
GR.start=()=>{
 if(!SAT)return;GRS.asking=false;GRF.g.st='orbit';GRIS.g.visible=false;grHailClear();if(GRE1)for(const E of[GRE1,GRE2,GRE3])if(E.actif)E.ferme();
 GRW.kids.forEach(k=>{k.st=GRT.kid[k.i]?'gone':'run';k.K.g.visible=false});
 GRM.g.visible=!!GR.s.film;GRM.g.scale.setScalar(1);GRM.g.position.copy(grHomeP());
 const L=GR.lair;L.setSlots(monCrys(GR));if(GR.s.friend||monSession(GR)===2)L.openDoor(true);else L.close();
 if(GR.s.friend){GRIS.g.visible=true;GRF.g.st='ami'}
};

GR.trials=()=>[
 {d:GR.s.crys[0],e:'🧊',t:'Les balises gelées : frappe-les dans l’ordre des nombres',p:`${GRT.e1}/3`},
 {d:GR.s.crys[1],e:'🎯',t:'Les grêlons du calcul : frappe seulement ceux qui suivent la règle',p:`${GRT.e2}/3`},
 {d:GR.s.crys[2],e:'❄️',t:'Le compte des grêlons : touche-les tous, puis compte',p:`${GRT.e3}/3`}];
GR.target=()=>{const tr=grTrial();if(!tr)return null;const E=grEp(),c=[GRW.T1,GRW.T2,GRW.T3][tr-1];
 return(E&&E.cible())||[c[0],c[1],`Épreuve ${tr} · ${GR.trials()[tr-1].t} (${[GRT.e1,GRT.e2,GRT.e3][tr-1]}/3)`]};
const grKidNext=()=>{let b=null,bd=1e9;for(const k of GRW.kids){if(k.st!=='run')continue;const d=k.K.g.position.distanceTo(me.p);if(d<bd){bd=d;b=k}}return b};
GR.target2=()=>{const k=grKidNext();return k?[k.K.g.position.x,k.K.g.position.z,`Session 2 : attrape le Grêlounet qui a un sticker (${GRT.kid.filter(Boolean).length}/3)`]:[GRW.AR[0],GRW.AR[1],'Va devant la grotte de Madame Grêlon : le combat commence !']};
GR.map=(c,tx,tz)=>{
 if(!GR.s.film||onTitan()||onEnc())return;c.font='20px sans-serif';const tr=grTrial();const E=grEp();if(E&&E.actif)E.carte(c,tx,tz);else if(tr){const p=[GRW.T1,GRW.T2,GRW.T3][tr-1];c.fillText(['','🧊','🎯','❄️'][tr],tx(p[0]),tz(p[1]))}
 if(monSession(GR)===2)for(const k of GRW.kids)if(k.st==='run'&&k.K.g.visible)c.fillText('☁️',tx(k.K.g.position.x),tz(k.K.g.position.z));c.fillText(GR.s.friend?'😊':'🏄',tx(GRW.LR[0]),tz(GRW.LR[1]));
};
GR.strike=R=>{
 if(!SAT||me.monHit||fight.on||GRS.asking)return false;const E=grEp();if(E&&E.frappe(R))return true;
 if(monSession(GR)===2){const k=grKidNext();if(k&&k.K.g.visible&&Math.hypot(k.K.g.position.x-me.p.x,k.K.g.position.z-me.p.z)<R+1.4){grCatch(k);return true}}
 return false};

function grCatch(k){
 if(k.st!=='run'||GRS.asking)return;GRS.asking=true;me.monHit=true;k.st='ask';k.K.sq=1.2;MSFX.grPaf();NOYAU.SFX.hit();const n=GRT.kid.filter(Boolean).length;floatText('Attrapé !',k.K.g.position.clone().add(grV(0,2.2,0)),'#ffe14d');
 say(n===0?'Hi hi ! Un Grêlounet, un bébé nuage ! Il serre un sticker de Bip. Il te le rend si tu réponds à sa question :':n===1?'Encore un Grêlounet ! Sa question :':'Le dernier Grêlounet ! Sa question :');
 setTimeout(()=>grAsk(['sp','m','sp'][n],`☁️ Le Grêlounet ${n+1}/3`,()=>{GRT.kid[k.i]=true;save();k.st='fly';k.t=0;NOYAU.SFX.star();floatText('🏷️ Un sticker !',me.p.clone().add(grV(0,2.8,0)),'#ffe14d');const r=3-GRT.kid.filter(Boolean).length;
  if(r)say(`Bip a récupéré un sticker ! Encore ${r} Grêlounet${r>1?'s':''} à attraper.`);else{NOYAU.SFX.unlock();say('Tous les stickers des Grêlounets sont rentrés ! Va devant la grotte : Madame Grêlon t’attend sur sa planche.')}setObjective()}),1300);
}
function grKidsUpd(dt,t){
 const s2=monSession(GR)===2&&!fight.on;
 for(const k of GRW.kids){const E=k.K;k.t+=dt;
  if(k.st==='run'){E.g.visible=s2;if(!s2)continue;const near=Math.hypot(E.g.position.x-me.p.x,E.g.position.z-me.p.z);if(near<6&&k.t>1.5){k.dir=-k.dir;k.t=0}
   k.a+=k.dir*(near<9?[.5,.65,.8][grLv()]:.3)*dt;const p=grG(k.x+Math.cos(k.a)*4.5,k.z+Math.sin(k.a)*4.5,.4+Math.abs(Math.sin(t*2+k.i))*.6);E.g.rotation.y=Math.atan2(p.x-E.g.position.x,p.z-E.g.position.z);E.g.position.copy(p);E.anim(dt,t+k.i,{laugh:near<9,wave:1});
   if(Math.random()<dt*.3&&near<25)floatText(pick(['Hi hi !','Paf, paf !','Attrape-moi !']),p.clone().add(grV(0,2.2,0)),'#fff')}
  else if(k.st==='ask'){E.g.visible=true;E.g.rotation.y=Math.atan2(me.p.x-E.g.position.x,me.p.z-E.g.position.z);E.anim(dt,t,{talk:1})}
  else if(k.st==='fly'){const L=GRW.lair;E.g.position.x=lerp(E.g.position.x,L.front[0],dt*1.3);E.g.position.z=lerp(E.g.position.z,L.front[1],dt*1.3);E.g.position.y+=dt*2;E.anim(dt,t,{wave:1});if(k.t>2.4){k.st='gone';E.g.visible=false}}
  else E.g.visible=false}
}

function grPluie(R,dt,lv,tombe){R.t+=dt;if(R.n<[5,6,7][lv]){if(R.t>[1.45,1.2,1][lv]){R.t=0;R.n++;return'grele'}return null}return tombe?null:'recharge'}
function grBallClear(){if(GRF.ball){scene.remove(GRF.ball.m);GRF.ball=null}}
function grCamFade(){GRM.g.visible=camera.position.distanceTo(GRM.g.position.clone().add(grV(0,2.4,0)))>4.2*GRM.g.scale.x}
function grFace(){me.yaw=Math.atan2(GRF.p.x-me.p.x,GRF.p.z-me.p.z);NOYAU.camYaw=me.yaw+Math.PI}
function grTired(txt){GRF.st='tired';GRF.t=0;grBallClear();MSFX.grBonk();GRM.sq=1.5;fightStun(txt)}
GR.lugeLock=()=>fight.ph===2;
GR.fight={
 pos:()=>GRF.p,rad:()=>GRF.y>2.5?.4:2,
 hint:()=>fight.mode==='stun'?(me.car?'Vite, fonce sur Madame Grêlon avec ta luge : elle a le tournis !':'Vite, frappe Madame Grêlon : elle recharge !'):fight.mode==='q'?'Réponds pour recharger ton épée':fight.mode==='intro'?'Madame Grêlon sort de sa grotte en surfant…':GR.fight.phases[fight.ph].hint,
 start(){GR.lair.openDoor();GRM.g.visible=true;GRM.g.scale.setScalar(1.25);GRF.p.copy(grHomeP());GRF.y=1;GRF.t=0;GRF.st='';GRF.miss=0;grBallClear();
  say('Madame Grêlon : « Youhouuu ! Tu veux tes stickers ? Attrape-moi si tu peux ! Attention… il va grêler ! »',true);GRM.talkT=3;MSFX.grYou()},
 stun(on){},
 ouch(){GRM.sq=1.4;MSFX.grBonk();burst(GRF.p.clone().add(grV(0,2.5,0)),0xeaf6ff,40,7);floatText(pick(['Ouille, mes lunettes !','Pouic !','Ma planche !']),GRF.p.clone().add(grV(0,5,0)),'#d6dcff')},
 upd(dt,t){
  if(fight.mode==='win')return;const E=GRM;grHailUpd(dt);
  const face=()=>{E.g.rotation.y=Math.atan2(me.p.x-GRF.p.x,me.p.z-GRF.p.z)};
  if(fight.mode==='intro'){GRF.t+=dt;const to=grG(...GRW.AR);GRF.p.lerp(to,Math.min(1,dt*1.4));GRF.y=lerp(GRF.y,4,dt);E.g.position.copy(GRF.p).setY(H(GRF.p.x,GRF.p.z)+GRF.y);face();E.anim(dt,t,{surf:1,talk:GRF.t<2});if(GRF.t>3.4)fightPhase();return}
  if(fight.mode==='stun'||fight.mode==='q'){GRF.y=lerp(GRF.y,.2,Math.min(1,dt*3));E.g.position.copy(GRF.p).setY(H(GRF.p.x,GRF.p.z)+GRF.y);E.anim(dt,t,{dizzy:1,tired:1});E.g.rotation.y+=dt*1.5;
   if(fight.mode==='stun'&&me.car&&Math.abs(car.spd)>2&&Math.hypot(car.p.x-GRF.p.x,car.p.z-GRF.p.z)<4.4){car.spd=-5;fightHit()}
   grGrisUpd(dt,t);grCamFade();return}
  E.g.position.copy(GRF.p).setY(H(GRF.p.x,GRF.p.z)+GRF.y);grGrisUpd(dt,t);grCamFade();
 },
 phases:[
  {intro:'Phase 1 : la pluie de glaçons ! Regarde les ombres rouges par terre et esquive les grêlons. Quand elle n’a plus de grêle, elle recharge : frappe-la !',hint:'Esquive les grêlons ; frappe-la quand elle recharge',nope:'Attends qu’elle recharge !',
   begin(){GRF.st='rain';GRF.n=0;GRF.t=0;grFace()},again(){GRF.st='rain';GRF.n=0;GRF.t=0},
   upd(dt,t){const E=GRM;if(GRF.st!=='rain')return;GRF.y=lerp(GRF.y,5.5,Math.min(1,dt*2));
    const a=grG(...GRW.AR),to=a.clone().sub(me.p).setY(0);if(to.length()<2)to.set(Math.sin(t*.3),0,Math.cos(t*.3));to.setLength(7);const want=me.p.clone().add(to);if(want.distanceTo(a)>14)want.sub(a).setLength(14).add(a);GRF.p.lerp(want,Math.min(1,dt*.7));E.anim(dt,t,{talk:1,wave:1});E.g.rotation.y=Math.atan2(me.p.x-GRF.p.x,me.p.z-GRF.p.z);
    const q=grPluie(GRF,dt,grLv(),GRW.hail.some(h=>h.on));
    if(q==='grele'){const r=AGE()<=6?1.6:1;grHail(me.p.x+(Math.random()-.5)*r*2,me.p.z+(Math.random()-.5)*r*2,1.1);if(Math.random()<.5)floatText('Paf !',GRF.p.clone().add(grV(0,GRF.y+3,0)),'#fff')}
    if(q==='recharge')grTired('Plus de grêle ! Madame Grêlon recharge, toute dégonflée. Vite, frappe-la !')}},
  {intro:'Phase 2 : le tennis des grêlons ! Elle surfe autour de toi et te lance un gros grêlon. Renvoie-le-lui avec ton épée, juste quand il arrive !',hint:'Renvoie son gros grêlon avec ton épée',nope:'Renvoie-lui son grêlon !',
   begin(){GRF.st='surf';GRF.t=0;GRF.miss=0;GRF.a=Math.atan2(GRF.p.x-GRW.AR[0],GRF.p.z-GRW.AR[1]);grFace()},again(){GRF.st='surf';GRF.t=0},
   strike(R,f){const b=GRF.ball;if(!b||b.back||me.monHit)return false;if(b.m.position.distanceTo(me.p.clone().add(grV(0,1,0)))>R+1.6)return false;
    me.monHit=true;b.back=true;NOYAU.SFX.hit();MSFX.grPaf();burst(b.m.position.clone(),0xffffff,20,5);floatText('Renvoyé !',b.m.position.clone().add(grV(0,1.5,0)),'#ffe14d');return true},
   upd(dt,t){const E=GRM;if(GRF.st!=='surf')return;GRF.a+=dt*[.24,.3,.36][grLv()];const R=14,a=GRW.AR;GRF.p.copy(grG(a[0]+Math.sin(GRF.a)*R,a[1]+Math.cos(GRF.a)*R));GRF.y=lerp(GRF.y,1.4,Math.min(1,dt*2));
    E.g.rotation.y=GRF.a+Math.PI/2;E.anim(dt,t,{surf:1,talk:Math.sin(t*1.2)>.6});
    const b=GRF.ball;
    if(!b){GRF.t+=dt;if(GRF.t>2.2){GRF.t=0;const m=new THREE.Mesh(GR_HG,lam(0xf4fbff,{emissive:0x7a8ab8,flatShading:true}));m.scale.setScalar(2.4);m.position.copy(GRF.p).add(grV(0,GRF.y+2,0));scene.add(m);
      const sp=(AGE()<=6?5.5:7)*(GRF.miss>=2?.75:1);GRF.ball={m,v:me.p.clone().add(grV(0,1,0)).sub(m.position).setLength(sp),back:false,life:0};MSFX.grYou();floatText('Et hop !',GRF.p.clone().add(grV(0,GRF.y+4,0)),'#fff')}}
    else{b.life+=dt;b.m.rotation.x+=dt*5;
     if(b.back){const to=GRF.p.clone().add(grV(0,GRF.y+2,0));b.m.position.add(to.sub(b.m.position).setLength(Math.min(18*dt,to.length())));if(b.m.position.distanceTo(GRF.p.clone().add(grV(0,GRF.y+2,0)))<1.2)grTired('BONK ! Son propre grêlon sur le nez ! Elle tombe de sa planche… Vite, frappe-la !')}
     else{b.m.position.addScaledVector(b.v,dt);if(b.m.position.distanceTo(me.p.clone().add(grV(0,1,0)))<1.1){grBallClear();GRF.miss++;me.v.y=4.5;me.ground=false;MSFX.grBonk();floatText('Bonk ! Brrr !',me.p.clone().add(grV(0,2.6,0)),'#d6dcff');
       if(GRF.miss===1||GRF.miss===3)say('Presque ! Frappe le gros grêlon avec ton épée, juste quand il arrive tout près de toi.',true)}
      else if(b.life>6)grBallClear()}}}},
  {intro:'Phase 3 : le Capitaine Grisaille retombe de son orbite… avec l’album ! Saute sur la luge et rattrape-le !',hint:'Rattrape Grisaille avec ta luge',nope:'Rattrape d’abord Grisaille !',
   begin(){grBallClear();grLugeGo();const G=GRF.g;G.st='fall';G.t=0;G.from.set(GRW.AR[0]+12,60,GRW.AR[1]);GRIS.g.visible=true;MSFX.grOrb();GRF.st='hover'},
   again(){grLugeGo();const G=GRF.g;G.st='loop';GRF.st='hover';say('Grisaille : « Hé hé ! Tu ne m’attraperas pas ! »',true)},
   upd(dt,t){const E=GRM;GRF.y=lerp(GRF.y,3,Math.min(1,dt*2));GRF.p.lerp(grG(...GRW.AR),Math.min(1,dt));E.anim(dt,t,{laugh:Math.sin(t)>0,talk:1});E.g.rotation.y=Math.atan2(GRIS.g.position.x-GRF.p.x,GRIS.g.position.z-GRF.p.z)}}
 ],
 win(done){
  grBallClear();grHailClear();burst(GRF.p.clone().add(grV(0,2.5,0)),0xd6dcff,90,9);setTimeout(()=>bigText('Gagné !'),700);if(me.car)mount(false);
  GR.s.friend=true;GR.s.date=today();NOYAU.SAVE.stars+=25;save();updHUD();
  say('Madame Grêlon (toute penaude) : « Pardon, chevalier… Je voulais juste quelqu’un pour surfer avec moi. »',true);setTimeout(()=>grRewardFilm(done),4500);
 }
};
GR.fightAsk=onOk=>grAsk(['m','sp','m'][fight.ph],'⚡ Recharge ton épée : réponds juste !',onOk);
function grLugeGo(){if(me.car)return;sp.g.visible=true;car.col.off=false;car.p.set(me.p.x,H(me.p.x,me.p.z)+.6,me.p.z);car.yaw=me.yaw;car.spd=0;car.air=false;mount(true);say('Hop ! Ta luge ! Pousse vers Grisaille pour le rattraper, le bouton Turbo fait foncer.')}
function grGrisUpd(dt,t){
 const G=GRF.g,B=GRIS.g,a=GRW.AR;if(!fight.on||fight.ph<2)return;G.t+=dt;
 if(G.st==='fall'){const k=Math.min(1,G.t/2.2);B.position.set(G.from.x,lerp(G.from.y,H(G.from.x,G.from.z),k*k),G.from.z);B.rotation.set(G.t*6,0,0);
  if(k>=1){G.st='loop';G.a=Math.atan2(G.from.x-a[0],G.from.z-a[1]);B.rotation.set(0,0,0);MSFX.splash();NOYAU.camShake=.4;burst(B.position.clone(),0xffffff,60,8);floatText('SPLOUF !',B.position.clone().add(grV(0,3,0)),'#9ff3ff');say('Grisaille : « Ouf ! J’ai fait le tour de Saturne ! Madame Grêlon, envoyez-moi l’album ! » Rattrape-le avec ta luge !',true);GRALB.visible=true}return}
 if(G.st==='loop'&&fight.mode==='act'){G.a-=dt*[.55,.66,.78][grLv()];const p=grG(a[0]+Math.sin(G.a)*12,a[1]+Math.cos(G.a)*12);B.rotation.set(0,Math.atan2(p.x-B.position.x,p.z-B.position.z),Math.sin(t*3)*.2);B.position.copy(p);
  GRALB.visible=true;GRALB.position.copy(B.position).add(grV(0,3.6,0));GRALB.rotation.y+=dt*3;if(Math.random()<dt*.5)floatText(pick(['Hé hé !','Youpi, je surfe !','Attrape-moi !']),B.position.clone().add(grV(0,4.4,0)),'#ffe14d');
  if(NOYAU.state==='play'&&me.car&&car.p.distanceTo(B.position)<(AGE()<=6?6:5)){G.st='crash';G.t=0;G.from.copy(B.position);MSFX.grOrb();floatText('Oh non ! Je ne sais pas freiner !',B.position.clone().add(grV(0,4,0)),'#ffe14d')}return}
 if(G.st==='crash'){const k=Math.min(1,G.t/.9),to=GRF.p.clone().add(grV(0,GRF.y,0));B.position.lerpVectors(G.from,to,k);B.rotation.y+=dt*12;GRALB.position.copy(B.position).add(grV(0,3.6,0));
  if(k>=1){G.st='dizzy';G.t=0;MSFX.bong();NOYAU.camShake=.6;burst(to.clone().add(grV(0,2,0)),0xffe14d,50,8);floatText('BONG !',to.clone().add(grV(0,5,0)),'#ffe14d');B.position.copy(grG(GRF.p.x+3,GRF.p.z));
   grTired('BONG ! Grisaille a foncé tout droit dans Madame Grêlon ! Elle a le tournis : fonce sur elle avec ta luge !')}return}
 if(G.st==='dizzy'){B.rotation.y+=dt*2;GRIS.dizzy.visible=true;GRIS.dizzy.rotation.y+=dt*3;if(fight.mode==='act'){GRIS.dizzy.visible=false;G.st='loop'}}
}
function grRewardFilm(done){
 const v=grV,E=GRM,K=grG(...GRW.AR),t0=()=>performance.now()/1000,KP=grG(GRW.AR[0]-4,GRW.AR[1]-3);let f1=0,f2=0;
 E.g.position.copy(K).add(v(0,.6,0));E.g.scale.setScalar(1.1);GRIS.g.visible=true;GRIS.dizzy.visible=false;GRIS.g.position.copy(K).add(v(3.4,0,1));GRIS.g.rotation.set(0,-Math.PI/2,0);me.p.copy(KP);me.v.set(0,0,0);hero.g.position.copy(KP);
 playFilm([
  {d:6,on(){GRALB.visible=true;say('Le Capitaine Grisaille : « Moi aussi, je voulais juste surfer… » Madame Grêlon : « Alors surfons tous ensemble ! Et voici ton album, Bip… avec un cadeau dedans : le sticker d’or ! »',true)},
   upd(k,dt){const t=t0();E.anim(dt,t,{happy:1,talk:1,wave:k>.5});bip.position.copy(KP).add(v(1,2.3,1));const q=clamp((k-.45)/.3,0,1);GRALB.position.lerpVectors(E.g.position.clone().add(v(1.4,2.4,.8)),bip.position.clone().add(v(.8,-.3,.4)),q);GRALB.rotation.y+=dt*4;
    if(q>=1&&!f1){f1=1;NOYAU.SFX.star();burst(GRALB.position.clone(),0xffd23d,40,6);floatText('Le sticker d’or !',GRALB.position.clone().add(v(0,1.5,0)),'#ffe14d')}GRIS.g.rotation.z=Math.sin(t*3)*.15},
   cam:k=>[K.clone().add(v(-2,3.5,-11)),K.clone().add(v(0,2.5,0))],snap:true},
  {d:6,on(){unlockMove('anneau',true);GRH.t=1.7;GRH.hit=2;MSFX.grRing();say('Et voici ton nouveau coup : l’Anneau tournoyant ! Touche Épée quatre fois de suite : un anneau de glace tourne autour de toi, comme les anneaux de Saturne !')},
   upd(k,dt){const t=t0();hero.g.position.copy(KP);hero.g.rotation.y=k*14;if(GRH.t<.3&&k<.8){GRH.t=1.7;GRH.hit=2}E.anim(dt,t,{surf:1,laugh:1});GRIS.g.rotation.y+=dt;
    if(!f2&&k>.2){f2=1;floatText('Anneau tournoyant !',KP.clone().add(v(0,3,0)),'#d6dcff')}},
   cam:k=>[KP.clone().add(v(5-k*3,3,-8)),KP.clone().add(v(0,1.5,0))],snap:true}
 ],()=>{GRALB.visible=false;fight.on=false;GR.start();GR.lair.openDoor(true);me.p.copy(KP);hero.g.position.copy(KP);
  grAlbum(()=>showFriendCard(GR,()=>showTeaser(GR.next,()=>{done();say('Madame Grêlon est ton amie ! Essaie l’Anneau tournoyant : touche Épée quatre fois de suite. Et touche-la quand tu veux pour revoir ton album de stickers.')})))});
}
function grAlbum(then){
 const S=MONS.filter(m=>m.planet==='saturne'&&m.id!=='grelon');const st=S.map(m=>`<div class="bcard${m.s.friend?'':' lock'}"><em>${m.s.friend?m.e:'❔'}</em><b>${m.s.friend?m.n:'???'}</b></div>`).join('')+(GR.s.friend?`<div class="bcard"><em>🌟</em><b>Sticker d’or · ${GR.n}</b></div>`:'');
 const md=openModal(`<div class="card" style="width:min(820px,100%)"><div class="ctop"><span class="tag">🏷️ Mon album de stickers de Saturne</span><button class="say" id="gaSay">🔊</button></div>
  <h2>Mes stickers de Saturne</h2><p class="instr">${GR.s.friend?'Tous les amis des anneaux sont rentrés dans l’album, avec le sticker d’or de Madame Grêlon ! Montre-le à tes parents !':'Il manque encore des stickers…'}</p><div class="album best">${st}</div>
  <div class="btns"><button class="btn main" id="gaOk">Super !</button></div></div>`,'stickers');
 const txt=GR.s.friend?'Ton album de stickers de Saturne est complet, avec le sticker d’or ! Montre-le à tes parents !':'Il manque encore des stickers dans ton album.';parler(txt);
 md.querySelector('#gaSay').onclick=()=>parler(txt);md.querySelector('#gaOk').onclick=()=>{NOYAU.SFX.ok();closeModal();then&&then()};
}

if(SAT){
 ITEMS.push({pos:()=>GRM.g.position,r:6,icon:'🏄',label:'Madame Grêlon',cond:()=>!me.car&&!!GR.s.film&&!GR.s.friend&&!fight.on&&monSession(GR)===1.5,act:()=>{
  say(`Chut… Madame Grêlon fait la sieste sur sa planche, l’album de Bip sous le bras. Sa grotte s’ouvrira dans ${monWaitMin(GR)} minute${monWaitMin(GR)>1?'s':''}, ou à ta prochaine visite.`);MSFX.snore()}});
 ITEMS.push({pos:()=>GRM.g.position,r:6,icon:'🏷️',label:'Album',cond:()=>!me.car&&GR.s.friend&&!fight.on&&!tour.on&&GRM.g.visible,act:()=>{GRM.sq=1;GRM.talkT=2;MSFX.grYou();
  say(pick(['Madame Grêlon : « Tu savais ? Saturne a plus de 270 lunes ! Moi, je les connais toutes… enfin, presque. »','Madame Grêlon : « Youhouuu ! Voici ton album de stickers ! »','Le Capitaine Grisaille : « Je surfe beaucoup mieux maintenant… je ne pars presque plus en orbite ! »']),true);setTimeout(()=>{if(NOYAU.state==='play')grAlbum()},2600)}});
}

GR.upd=(dt,t)=>{
 if(!SAT)return;if(film.on)return;grOrbitUpd(dt,t);if(!(fight.on&&fight.m===GR))grHailUpd(dt);grKidsUpd(dt,t);
 const tr=grTrial(),E=grEp();
 if(E&&!E.actif&&!GRS.asking&&NOYAU.state==='play'&&!NOYAU.cut){const c=[GRW.T1,GRW.T2,GRW.T3][tr-1];if(Math.hypot(me.p.x-c[0],me.p.z-c[1])<26)E.ouvre()}
 for(const X of[GRE1,GRE2,GRE3])if(X&&X.actif)X.upd(dt,t);
 if(fight.on&&fight.m===GR)return;const L=GR.lair,M=GRM;if(!GR.s.friend)L.setSlots(monCrys(GR));L.glow.material.opacity=.18+Math.sin(t*3)*.08;
 const near=me.p.distanceTo(M.g.position)<30,se=monSession(GR);M.g.visible=!!GR.s.film;
 if(GR.s.friend){const a=t*.5,c=grHomeP();M.g.position.copy(c).add(grV(Math.sin(a)*3,.6,Math.cos(a)*3));M.g.rotation.y=a+Math.PI/2;M.anim(dt,t,{surf:1,laugh:near&&Math.sin(t*.7)>.6});
  GRIS.g.visible=true;GRIS.dizzy.visible=false;GRIS.g.position.copy(c).add(grV(-Math.sin(a)*3,.3,-Math.cos(a)*3));GRIS.g.rotation.set(0,a-Math.PI/2,Math.sin(t*2)*.15)}
 else if(GR.s.film){const c=grHomeP();if(se===1.5){M.g.position.copy(c).add(grV(0,.2,0));M.anim(dt,t,{tired:1});if(near&&Math.random()<dt*.3){MSFX.snore();floatText('Z z z…',M.g.position.clone().add(grV(0,5,0)),'#fff')}}
  else{const a=t*.6;M.g.position.copy(c).add(grV(Math.sin(a)*5,.8,Math.cos(a)*5));M.g.rotation.y=a+Math.PI/2;M.anim(dt,t,{surf:1,laugh:Math.sin(t*.8)>.7});if(near&&Math.random()<dt*.8)grHail(M.g.position.x+(Math.random()-.5)*6,M.g.position.z+(Math.random()-.5)*6,.8,4)}}
 if(GR.s.film&&!GR.s.friend&&NOYAU.state==='play'&&!NOYAU.cut&&se===2&&!grKidNext()&&!GRS.asking&&!GRW.kids.some(k=>k.st==='fly')&&Math.hypot(me.p.x-GRW.AR[0],me.p.z-GRW.AR[1])<12)fightStart(GR);
};

GR.daily={n:'Madame Grêlon',e:'🏄',ball:0xd6dcff,
 hello:'Madame Grêlon : « Boss du jour ! Youhouuu ! » Frappe-la quand elle a le tournis !',
 stun:['Madame Grêlon a le tournis ! Vite, frappe !','Elle a perdu ses lunettes ! Maintenant !','Plus de grêle… elle recharge : vas-y !'],win:'Madame Grêlon fait une figure sur sa planche : « Bravo, chevalier ! »',
 hitT:'Frappe Madame Grêlon, elle a le tournis !',waitT:'Madame Grêlon : attends qu’elle ait le tournis',goT:'Va jouer avec Madame Grêlon, le boss du jour',stepT:'Bats Madame Grêlon, le boss du jour : frappe-la quand elle a le tournis',
 G:null,make(){if(!this.G){const E=makeGrelon();E.g.scale.setScalar(.75);this.G=E}return this.G},
 upd(dt,t,phase){const E=this.G;if(!E)return;E.anim(dt,t,{dizzy:phase==='dizzy',surf:phase==='spin',laugh:phase!=='dizzy'&&Math.sin(t*2)>.5});
  if(phase==='spin')E.g.rotation.y+=dt*9;else E.g.rotation.y=Math.atan2(me.p.x-tm.p.x,me.p.z-tm.p.z)}};
jeuTest({GRT,GRW,GRF,get GRM(){return GRM},get GRIS(){return GRIS},get grTrial(){return grTrial()},get GRE1(){return GRE1},get GRE2(){return GRE2},get GRE3(){return GRE3},grOrdre,grChoix,grCompte,grQ,grCatch,grAlbum,grLugeGo});
}
