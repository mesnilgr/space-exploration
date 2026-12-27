/* ================= JOUR 10 : PHASOU, LE MONSTRE QUI CHANGE DE FORME (la Lune) =================
   Personnage original : une boule toute ronde qui brille comme la Lune, avec de grands yeux, des joues roses,
   deux petits pieds et une étoile sur la tête. Comme la Lune, Phasou change de forme : nouvelle lune (toute sombre),
   croissant, demi-lune, pleine lune. On ne peut le toucher qu’en pleine lune.
   Gag : il se fait tout fin en croissant pour se cacher dans un trou… et il reste coincé, les petits pieds qui gigotent !
   Annonce : Bip montre sa lampe toute neuve. Une « lune » se lève dans un cratère en changeant de forme : c’est Phasou !
             SLURP : il avale la lumière de la lampe, se cache dans un trou (coincé !), PLOP, et file vers son cratère, à l’ouest.
   Session 1 : 🌗 les pierres de phase : 3 pierres qui changent de forme ; le cristal n’apparaît qu’à la pleine lune (frapper à ce moment-là),
               🌙 le cercle des phases : frapper les lunes dans l’ordre (la Lune grandit, puis la Lune décroît),
               📅 les pages du calendrier : attraper 3 pages qui flottent au ralenti dans le cratère (énigmes de calendrier).
   Session 2 : 3 miroirs poussiéreux à nettoyer (une question chacun), puis le combat dans le cratère :
               1. allumer un miroir quand Phasou passe dans son rayon  2. il est coincé dans un trou : allumer le miroir juste en face
               3. il flotte dans le ciel : allumer les trois miroirs en même temps. Une question par phase.
   Récompense : la lampe-lune, qui éclaire la nuit (déguisement : une petite lune au-dessus de l’épaule).
   Vrai fait : la Lune fait le tour de ses phases en environ 29 jours et demi ; elle ne brille pas toute seule, c’est le Soleil qui l’éclaire. */

/* ---------- Bruitages ---------- */
Object.assign(MSFX,{
 shimmer:()=>{[523,659,784,1047,1319,1568].forEach((f,i)=>tone(f,.35,'sine',.09,1,i*.08));noise(.6,.04,6000,.1)},
 gulp:()=>{sweep('sine',[300,1400,200],[.25,.6],.16,[700,3000,400]);tone(140,.3,'sine',.22,.6,.55)},
 stuck:()=>{for(let i=0;i<3;i++)tone(900-i*120,.12,'square',.06,1.6,i*.16);noise(.3,.08,1500,.05)},
 plop:()=>{tone(260,.06,'sine',.3,3.2);tone(620,.1,'sine',.2,2.2,.04);noise(.08,.2,2600)},
 hihiph:()=>{[1200,1450,1300,1600,1500].forEach((f,i)=>tone(f,.08,'triangle',.07,1.5,i*.1))},
 chime:i=>{const f=[523,587,659,784,880,1047][i%6];tone(f,.5,'sine',.16,1);tone(f*2,.3,'sine',.04,1,.02)},
 beam:()=>{sweep('sine',[400,1200],[.4],.07,[800,2400]);tone(1568,.4,'sine',.05,1,.2)}
});

/* ---------- Le monstre ---------- */
const PH=addMonster({id:'phasou',day:10,planet:'lune',n:'Phasou',e:'🌗',where:'La Lune · le grand cratère, à l’ouest',crysC:0xfff1b8,crysE:'🌕',
 why:'Il n’était pas méchant : Phasou avait juste peur du noir ! Quand il devient nouvelle lune, tout sombre, il ne se voit plus lui-même… alors il a avalé la lumière de la lampe de Bip.',
 fact:'La Lune fait le tour de ses phases en environ 29 jours et demi : nouvelle lune, croissant, demi-lune, pleine lune… puis ça recommence !',
 factMore:'La Lune ne brille pas toute seule : c’est le Soleil qui l’éclaire, toujours sur une moitié. En tournant autour de la Terre, elle nous montre une partie plus ou moins grande de sa moitié éclairée. Quand elle grandit, on voit le côté droit éclairé ; quand elle décroît, le côté gauche (vu de chez nous, en France).',
 reward:'la lampe-lune 🌕, une petite lune qui flotte au-dessus de ton épaule et éclaire la nuit',
 story:'Phasou, le monstre qui change de forme, a avalé la lumière de la lampe de Bip ! Trouve les cristaux des pierres de phase, range les lunes dans l’ordre, rattrape les pages du calendrier… puis éclaire Phasou avec les miroirs de son cratère !',
 fightT:'Les miroirs du cratère : 3 phases (l’éclairer quand il passe, le trou en face, les trois miroirs ensemble)',
 wakeT:'Oh ! Phasou est redevenu tout sombre. Recommence le même truc !',
 nextT:['Bravo ! Phasou change de forme… et de truc !','Super ! Il fait la moue… mais il rigole un peu aussi !'],
 againT:['Ton épée est rechargée ! Encore une fois !','Super ! Recommence le même truc !'],
 next:{id:'poussieron',e:'🐑',where:'La Lune · les traces des astronautes',txt:'Une ombre toute ronde et toute duveteuse… elle roule, elle grossit, et elle colle à tout ! Même au casque de Bip ! C’est Poussiéron…'}});
PH.s.tr=Object.assign({stone:[false,false,false],circ:0,page:[false,false,false],mir:[false,false,false]},PH.s.tr||{});

/* ---------- La lampe-lune (déguisement) : une petite lune qui flotte au-dessus de l’épaule et éclaire la nuit ---------- */
COSTUMES.push({id:'lampelune',slot:'back',n:'Lampe-lune de Phasou (éclaire la nuit)',e:'🌕'});
const phLamp=(()=>{const g=new THREE.Group();g.position.set(.32,.95,-.22);
 mesh(new THREE.CylinderGeometry(.02,.02,.55,6),lam(0x8f86b3),0,.2,0,g);
 const moon=new THREE.Group();moon.position.y=.62;g.add(moon);
 const b=new THREE.Mesh(new THREE.SphereGeometry(.17,16,12),glowM(0xfff1b8));moon.add(b);
 const h=new THREE.Mesh(new THREE.SphereGeometry(.32,12,8),glowM(0xfff1b8,.3));moon.add(h);
 const l=new THREE.PointLight(0xfff1c8,9,14,1.4);moon.add(l);
 hero.torso.add(g);cosParts.lampelune=g;g.visible=Q.cos.back==='lampelune';return{g,moon,h}})();
PH.always=(dt,t)=>{if(phLamp.g.visible){phLamp.moon.position.y=.62+Math.sin(t*2)*.06;phLamp.h.scale.setScalar(1+Math.sin(t*3)*.08)}};
jeuTest({PH});
//==== LIEU lune ==== tout ce qui suit n’est chargé que sur ce monde ; au-dessus : ce qui sert partout (fiche du Bestiaire, cadeau, annonces)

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
function phAsk(o,done){if(o.M&&!o.intro)o.intro=o.M.say;askQ(Object.assign({easy:false},o,{done:first=>{SAVE.stars+=first?3:1;updHUD();done&&done(first)}}))}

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
 if(!s.full){SFX.boing();s.ball.scale.setScalar(.85);floatText(pick(['Pas encore !','Attends la pleine lune !']),s.g.position.clone().add(new THREE.Vector3(0,4.4,0)),'#ffe14d');
  if(!s.saidNo){s.saidNo=true;say('Pas encore ! Le cristal n’apparaît qu’à la pleine lune, quand la boule est toute ronde et toute brillante. Attends… puis frappe !')}return}
 s.asking=true;const n=PHT.stone.filter(Boolean).length;MSFX.shimmer();SFX.ok();burst(s.shard.getWorldPosition(new THREE.Vector3()),0x9ff3ff,40,6);floatText('Pleine lune !',s.g.position.clone().add(new THREE.Vector3(0,5.4,0)),'#fff1b8');
 say(n===0?'Pleine lune ! Tu as attrapé l’éclat de cristal ! Pour le garder, réponds à la question.':'Bien vu, pile à la pleine lune ! Une question pour garder l’éclat.');
 setTimeout(()=>phAsk({kind:'m',title:`🌗 Pierre de phase ${n+1}/3`},()=>{s.asking=false;PHT.stone[s.i]=true;save();SFX.crystal();burst(s.g.position.clone().add(new THREE.Vector3(0,3,0)),0xfff1b8,40,6);
  const k=PHT.stone.filter(Boolean).length;
  if(k>=3)monGiveCrystal(PH,0,s.g.position.clone().add(new THREE.Vector3(0,4,0)),'Les trois éclats font un cristal ! Épreuve 2 : le cercle des phases. Suis le rayon jusqu’au cercle de pierres, au nord-ouest.');
  else say(`L’éclat est à toi ! Encore ${3-k} pierre${3-k>1?'s':''} de phase. Suis le rayon !`);setObjective()}),1300);
}
function phStonesUpd(dt,t){
 const on=phTrial()===1;
 for(const s of PHW.stones){const done=PHT.stone[s.i];s.g.visible=PH.s.film||PH.s.friend;s.col.off=!s.g.visible;if(!s.g.visible)continue;
  let f=done||!on?.5:phStoneF(s,t);if(s.asking)f=.5;s.f=f;phSet(s.mat,f);const full=on&&!done&&Math.abs(f-.5)<.001;
  if(full&&!s.full&&phNear([s.x,s.z],35)&&state==='play'){MSFX.chime(4);floatText('Maintenant !',s.g.position.clone().add(new THREE.Vector3(0,5,0)),'#fff1b8')}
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
 if(c.ord===PHC.next){c.lit=true;PHC.next++;MSFX.chime(PHC.next);SFX.ring();burst(c.g.position.clone().add(new THREE.Vector3(0,2.6,0)),0xfff1b8,30,5);floatText(c.name,c.g.position.clone().add(new THREE.Vector3(0,4.2,0)),'#fff1b8');
  const N=PHW.circ.filter(x=>x.use).length;
  if(PHC.next<N){if(PHC.next===1)say(PHC.round===0?`Oui ! ${c.name}, toute sombre. Maintenant, la lune un peu plus éclairée !`:`Oui ! ${c.name}. Maintenant, un peu moins éclairée !`)}
  else{PHC.asking=true;SFX.win();burst(PHW.mid.g.position.clone().add(new THREE.Vector3(0,3,0)),0xffd23d,60,7);bigText(PHC.round===0?'La Lune grandit !':'La Lune décroît !');
   say(PHC.round===0?'Bravo ! La Lune grandit : nouvelle lune, croissant, demi-lune… jusqu’à la pleine lune ! Écris le mot de Bip.':'Bravo ! Après la pleine lune, la Lune décroît : on voit de moins en moins sa partie éclairée, et maintenant c’est le côté gauche ! Dernière question.');
   setTimeout(()=>phAsk(PHC.round===0?{kind:'sp',title:'🌙 Le cercle des phases : écris le mot'}:{kind:'m',M:phQ(0),title:'🌙 Le cercle des phases : une énigme de calendrier'},()=>{PHC.asking=false;PHC.round++;PHT.circ=PHC.round;save();
    if(PHC.round>=2){PHC.round=0;monGiveCrystal(PH,1,PHW.mid.g.position.clone().add(new THREE.Vector3(0,3.5,0)),'Épreuve 3 : les pages du calendrier de Phasou flottent dans son grand cratère, à l’ouest. Saute pour les attraper !')}
    else{phCircSetup();SFX.spin();say('Manche 2 : les lunes ont bougé ! Cette fois, la Lune décroît : commence par la pleine lune, puis de moins en moins éclairée, jusqu’à la nouvelle lune.')}
    setObjective()}),1900)}}
 else{c.wob=1;SFX.boing();floatText('Pas celle-là !',c.g.position.clone().add(new THREE.Vector3(0,4,0)),'#ffe14d');
  if(performance.now()-PHC.hintT>5000){PHC.hintT=performance.now();say(PHC.round===0?'Pas celle-là ! Cherche la lune juste un peu plus éclairée que la dernière.':'Pas celle-là ! Cherche la lune juste un peu moins éclairée que la dernière.')}}
}
function phCircUpd(dt,t){
 const on=phTrial()===2;PHW.mid.dial.rotation.z+=dt*(on?1.2:.3);
 for(const c of PHW.circ){const vis=on&&c.use;c.ball.visible=vis||!on;if(!on){phSet(c.mat,.5);c.ring.material.opacity=0;continue}
  phSet(c.mat,c.ph);c.wob=Math.max(0,c.wob-dt*2);c.ball.position.y=2.5+(c.lit?Math.sin(t*3+c.i)*.15:0);c.ball.rotation.z=0;
  c.ball.lookAt(camera.position.x,c.g.position.y+2.5,camera.position.z);c.ball.rotateZ(Math.sin(c.wob*20)*c.wob*.4);
  c.ring.material.opacity=c.lit?.55+Math.sin(t*5)*.1:0}
 if(on&&state==='play'&&!PHC.asking&&phNear(PHW.CIR,14)&&PHC.said!==PHC.round){PHC.said=PHC.round;
  say(PHC.round===0?`Le cercle des phases ! Frappe les lunes dans l’ordre : d’abord la nouvelle lune, toute sombre, puis le croissant, puis la demi-lune…${phCircN()===5?' puis la lune presque pleine,':''} jusqu’à la pleine lune !`:'Manche 2 : la Lune décroît. Commence par la pleine lune, puis de moins en moins éclairée.')}
}

/* ---------- Épreuve 3 : les pages du calendrier ---------- */
const phPageNext=()=>{let best=null,bd=1e9;for(const p of PHW.pages){if(PHT.page[p.i])continue;const d=Math.hypot(p.x-me.p.x,p.z-me.p.z);if(d<bd){bd=d;best=p}}return best};
function phPageCatch(p){
 if(!p||p.asking||PHT.page[p.i])return;p.asking=true;const n=PHT.page.filter(Boolean).length;
 SFX.ok();MSFX.hihiph();burst(p.g.position.clone(),0xffc23d,30,5);floatText('Attrapée !',p.g.position.clone().add(new THREE.Vector3(0,1.4,0)),'#ffc23d');
 say(n===0?'Tu as attrapé une page du calendrier ! Phasou y a écrit une énigme. Réponds !':'Encore une page ! Son énigme :');
 setTimeout(()=>phAsk({kind:'m',M:phQ(n),title:`📅 Page ${n+1}/3 : l’énigme du calendrier`},()=>{p.asking=false;PHT.page[p.i]=true;p.fly=1;save();
  const k=PHT.page.filter(Boolean).length;
  if(k>=3)monGiveCrystal(PH,2,p.g.position.clone(),'');else say(`Page rangée ! Encore ${3-k} page${3-k>1?'s':''}. Elles flottent au ralenti : saute pour les attraper !`);setObjective()}),1300);
}
function phPagesUpd(dt,t){
 const on=phTrial()===3;const low=AGE()<=6;
 for(const p of PHW.pages){
  if(p.fly>0){p.fly-=dt*.8;p.g.position.y+=dt*6;p.g.rotation.y+=dt*10;p.g.scale.setScalar(Math.max(.01,p.fly));p.halo.visible=false;if(p.fly<=0){p.g.visible=false;p.fly=0;p.g.scale.setScalar(1)}continue}
  const show=on&&!PHT.page[p.i];p.g.visible=show||p.asking;p.halo.visible=show&&!p.asking;if(!show||p.asking||state!=='play'){continue}
  p.t+=dt;const dx=p.x-me.p.x,dz=p.z-me.p.z,d=Math.hypot(dx,dz);
  // elle flotte au ralenti ; si on approche, elle s’éloigne doucement (mais reste près de sa place)
  let ax=Math.sin(p.t*.5+p.i)*.6,az=Math.cos(p.t*.4+p.i*2)*.6;if(d<7&&d>.01){const sp=low?1.4:2;ax+=dx/d*sp;az+=dz/d*sp}
  const rx=p.x-p.hx,rz=p.z-p.hz,rr=Math.hypot(rx,rz);if(rr>8){ax-=rx/rr*2;az-=rz/rr*2}
  p.vx+=(ax-p.vx)*Math.min(1,dt*2);p.vz+=(az-p.vz)*Math.min(1,dt*2);p.x+=p.vx*dt;p.z+=p.vz*dt;
  const gy=H(p.x,p.z);p.h=(low?2.7:3.3)+Math.sin(p.t*1.3)*.5;p.g.position.set(p.x,gy+p.h,p.z);p.g.rotation.y=p.t*.8;p.g.rotation.z=Math.sin(p.t*2)*.25;
  p.halo.position.set(p.x,gy+.08,p.z);p.halo.scale.setScalar(1+Math.sin(t*3)*.1);
  if(!cut&&!me.car&&p.g.position.distanceTo(me.p.clone().add(new THREE.Vector3(0,.9,0)))<1.9)phPageCatch(p);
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
  setTimeout(()=>{if(state==='play'&&!cut)say('Suis le rayon jusqu’à une pierre de phase. Attends qu’elle soit toute ronde, en pleine lune, puis frappe-la !')},400)});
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
 SFX.hit();burst(m.g.position.clone().add(new THREE.Vector3(0,2.4,0)),0xb8b0a4,40,5);floatText('Pfff… de la poussière !',m.g.position.clone().add(new THREE.Vector3(0,4,0)),'#fff');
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
 m.lit=phLitDur();MSFX.beam();SFX.ring();burst(m.g.position.clone().add(new THREE.Vector3(0,2.4,0)),0xfff1b8,30,5);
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
    else if(PHF.st==='fall'){PHF.t+=dt;PHF.air=Math.max(0,PHF.air-dt*2.6);C.setPhase(.5);if(PHF.air<=0){burst(PHF.p.clone(),0xd8d8e0,40,6);camShake=.3;SFX.land();phFill('Pouf ! Il a atterri, tout rond ! Vite, frappe Phasou !')}}}}
 ],
 win(done){
  phClearFight();PHM.sq=1.6;PHM.setPhase(.5);MSFX.shimmer();camShake=.5;const hp=PHF.p.clone().add(new THREE.Vector3(0,3,0));burst(hp,0xfff1b8,80,8);
  setTimeout(()=>{bigText('Gagné !');burst(hp,0xffd23d,60,7)},700);
  PH.s.friend=true;PH.s.date=today();SAVE.stars+=25;giveCostume('lampelune');save();updHUD();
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
  {d:5,on(){SFX.power();say('Phasou te donne la lampe-lune ! Une petite lune qui flotte au-dessus de ton épaule et éclaire la nuit.');mini.visible=true;mini.position.copy(C.g.position).add(v(0,3,0))},
   upd(k,dt){const t=performance.now()/1000;C.setPhase(.5);C.anim(dt,t,{happy:1,wave:1});const to=me.p.clone().add(v(0,2.2,0));mini.position.lerp(to,Math.min(1,dt*1.6));
    if(k>.8&&mini.visible){mini.visible=false;applyCostumes();burst(to,0xfff1b8,50,6)}bip.position.copy(bpos())},
   cam:k=>[me.p.clone().add(v(-3.5,2.2,3.5)),me.p.clone().add(v(0,1.6,0))],snap:true},
  {d:4.2,on(){SFX.win();bigText('Phasou est ton ami !');setTimeout(()=>{MSFX.hihiph();burst(C.g.position.clone().add(v(0,3,0)),0xffe14d,50,6)},900)},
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
 else if(PH.s.friend){C.setPhase(.5);C.anim(dt,t,{happy:1,wave:phNear(PHW.LR,25)});phIdle+=dt;if(phIdle>14&&state==='play'&&phNear(PHW.LR,40)){phIdle=0;MSFX.hihiph();floatText(pick(['Coucou !','Je suis tout rond !']),C.g.position.clone().add(new THREE.Vector3(0,4,0)),'#fff1b8')}}
 // session 2 : une fois les miroirs nettoyés, le combat commence au milieu du cratère
 if(PH.s.film&&!PH.s.friend&&state==='play'&&!cut&&s2&&!phMirNext()&&!me.car&&phNear(PHW.LC,12))fightStart(PH);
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
