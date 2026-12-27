/* ================= JOUR 7 : MÉGA-RONCHON, LA TOUR DE TOUS LES RONCHONBOTS (Mars) =================
   Personnage original : tous les Ronchonbots empilés les uns sur les autres, avec une couronne et un gros nez rouge.
   Gag : la tour éternue (ATCHOUUUM !) et s’écroule en tas… puis les robots se rempilent dans le désordre.
   Annonce : Méga-Ronchon vole les bidons de carburant de la Comète et file vers son fort, à l’est du camp.
   Session 1 : ⏱️ la course du carburant : course du canyon chronométrée en glisseur (gouttes de carburant, 3 stations),
               ⛽ les 3 réservoirs de la Comète : chasser les Ronchonbots assis dessus, puis les remplir en comptant,
               📼 le secret de Grisaille : attraper 3 Ronchonbots messagers et écouter ses messages secrets (petit film).
   Session 2 : 3 petites tours à faire tomber (combien de robots restent ?), puis le combat devant le fort :
               1. le chatouiller quand il se penche (Élan ou épée sur son nez : ATCHOUM !)
               2. renvoyer ses boulons-boomerangs avec l’épée  3. empêcher les petits robots de remonter sur la tour.
               Une question par phase : combien de robots reste-t-il dans la tour ?
   Récompense : le rang de Chevalier et le décollage filmé de la Comète (le plein est fait : cap sur la Lune).
   Vrai fait : pour quitter Mars, il faut environ 5 km par seconde, contre environ 11 sur la Terre. */

/* ---------- Bruitages ---------- */
Object.assign(MSFX,{
 atchoum:()=>{tone(620,.4,'triangle',.18,1.7);tone(760,.3,'triangle',.12,1.5,.3);noise(.7,.45,2400,.6);tone(200,.45,'sawtooth',.14,.4,.6)},
 clang:()=>{tone(880,.25,'square',.07,.7);tone(1320,.3,'triangle',.1,.8,.03);noise(.15,.2,5000)},
 tumble:()=>{for(let i=0;i<7;i++){tone(260+Math.random()*520,.12,'square',.06,.6,i*.08);noise(.08,.14,1800,i*.08)}},
 stomp:()=>{tone(55,.35,'sine',.35,.6);noise(.3,.22,200)},
 glug:()=>{for(let i=0;i<5;i++)tone(260+i*90,.12,'sine',.16,1.6,i*.12)},
 tick:()=>tone(1500,.04,'square',.05),
 holo:()=>{sweep('sine',[400,1200,800],[.3,.6],.08,[2000,4000,3000])},
 giggle:()=>{[900,1100,950,1200,1000,1250].forEach((f,i)=>tone(f,.08,'square',.05,1.3,i*.09))},
 fw:()=>{noise(.3,.22,3000);[1200,1500,1800].forEach((f,i)=>tone(f,.35,'sine',.06,.5,.1+i*.05))},
 wiii:()=>{sweep('square',[500,1400],[.5],.05,[1500,3000])}
});

/* ---------- Le monstre ---------- */
const MR=addMonster({id:'megaronchon',day:7,planet:'mars',n:'Méga-Ronchon',e:'🤖',where:'Mars · le fort des Ronchonbots, à l’est du camp',crysC:0x52f06b,crysE:'⛽',
 why:'Il n’était pas méchant : les Ronchonbots voulaient juste voir les étoiles de tout près ! Alors ils se sont empilés jusqu’au ciel… et ils ont pris le carburant pour s’envoler.',
 fact:'Pour quitter Mars, une fusée doit aller à environ 5 kilomètres par seconde. Pour quitter la Terre, il faut environ 11 kilomètres par seconde !',
 factMore:'C’est parce que Mars est plus petite et plus légère que la Terre : elle retient moins fort ce qui s’envole. Sur Mars, tu pèserais environ deux fois et demie moins que sur la Terre.',
 reward:'le rang de Chevalier des Étoiles 🎖️ et le plein de la Comète (le décollage est filmé !)',
 story:'Méga-Ronchon, la tour de tous les Ronchonbots, a volé le carburant de la Comète ! Fais la course du carburant dans le canyon, remplis les 3 réservoirs, découvre le secret du Capitaine Grisaille, puis fais tomber la tour.',
 fightT:'Fais tomber Méga-Ronchon devant son fort : 3 phases (le nez qui chatouille, les boulons, les petits robots)',
 wakeT:'Oh non, la tour s’est redressée ! Recommence le même truc.',
 nextT:['Bravo ! Des robots tombent… mais la tour tient encore !','Super ! La tour vacille, encore un effort !'],
 next:{id:'chut',e:'🤫',where:'La Lune · les cratères silencieux',txt:'Sur la Lune, une petite ombre se faufile sans faire le moindre bruit… Elle attrape les sons ! Bip veut rire… et rien ne sort ! C’est Chut…'}});
MR.s.tr=Object.assign({drops:0,best:0,pumps:0,tanks:[false,false,false],guards:[false,false,false],msgs:0,mini:[false,false,false],raceSaid:false},MR.s.tr||{});
if(SAVE.rang==null)SAVE.rang='';
const mrTrial=()=>!MR.s.film||MR.s.friend?0:!MR.s.crys[0]?1:!MR.s.crys[1]?2:!MR.s.crys[2]?3:0;
const mrRace={on:false,t:0,next:0,drops:0,cd:0,asking:false,last:0};
function monRaceHold(){return IS_MARS&&(mrRace.on||mrTrial()===1)}
function monRaceGuide(){return mrRace.on&&!mrRace.asking}
jeuTest({MR,mrRace,get mrTrial(){return mrTrial()}});
//==== LIEU mars ==== tout ce qui suit n’est chargé que sur ce monde ; au-dessus : ce qui sert partout (fiche du Bestiaire, cadeau, annonces)

/* ---------- Le modèle : une tour de Ronchonbots, la couronne et le gros nez tout en haut ---------- */
const MR_SIL=new THREE.MeshBasicMaterial({color:0x14121c});
const MR_PH=1.05;// hauteur d’un étage (un Ronchonbot)
function makeTower(n){
 const g=new THREE.Group();const pivot=new THREE.Group();g.add(pivot);const pieces=[];const parts=[];
 for(let i=0;i<n;i++){const R=makeRobot();R.g.position.set(0,i*MR_PH,0);const ry=i%2?.3:-.3;R.g.rotation.y=ry;pivot.add(R.g);
  pieces.push({R,i,slot:i,ry,st:'stack',tw:null})}
 const top=pieces[n-1].R;
 const crown=new THREE.Group();crown.position.set(0,1.42,0);top.g.add(crown);const gold=lam(0xffc23d);
 mesh(new THREE.CylinderGeometry(.42,.5,.24,10),gold,0,0,0,crown);
 for(let k=0;k<5;k++){const a=k*Math.PI*2/5;mesh(new THREE.ConeGeometry(.11,.34,6),gold,Math.sin(a)*.42,.26,Math.cos(a)*.42,crown);mesh(new THREE.SphereGeometry(.07,6,5),lam(0xff6f9f),Math.sin(a)*.42,.45,Math.cos(a)*.42,crown)}
 const nose=mesh(new THREE.SphereGeometry(.27,12,8),lam(0xff6f61),0,.92,.7,top.g);
 // deux Ronchonbots font les bras, accrochés au milieu de la tour
 const arms=[-1,1].map(s=>{const R=makeRobot();R.g.scale.setScalar(.8);R.g.rotation.z=-1.1*s;R.g.rotation.y=s*.4;pivot.add(R.g);return R});
 const stars=new THREE.Group();pivot.add(stars);stars.visible=false;
 for(let i=0;i<5;i++){const s=new THREE.Mesh(starGeo,starMat);s.scale.setScalar(.5);const a=i*Math.PI*2/5;s.position.set(Math.sin(a)*1.4,0,Math.cos(a)*1.4);stars.add(s)}
 g.traverse(o=>{if(o.isMesh)parts.push([o,o.material])});
 const C={g,pivot,pieces,top,crown,nose,arms,stars,parts,n,wob:0,bend:0,t:0};
 C.sil=on=>parts.forEach(([o,m])=>o.material=on?MR_SIL:m);
 C.count=()=>pieces.filter(p=>p.st==='stack').length;
 C.height=()=>C.count()*MR_PH;
 C.headPos=()=>{const tp=pieces.filter(p=>p.st==='stack').sort((a,b)=>b.slot-a.slot)[0]||pieces[0];return tp.R.g.getWorldPosition(new THREE.Vector3()).add(new THREE.Vector3(0,1.1,0))};
 // remettre la tour debout avec k étages (le haut, avec sa couronne, reste toujours au sommet)
 C.reset=k=>{k=k==null?n:k;let s=0;pieces.forEach((p,i)=>{p.tw=null;const on=i>=n-k;p.st=on?'stack':'gone';p.R.g.visible=on;if(on){p.slot=s++;p.R.g.position.set(0,p.slot*MR_PH,0);p.R.g.rotation.set(0,p.ry,0)}});
  C.bend=0;pivot.rotation.set(0,0,0);arms.forEach(a=>a.g.visible=true)};
 const tween=(p,to,rx,d,h,after)=>{p.tw={a:p.R.g.position.clone(),b:to,ra:p.R.g.rotation.x,rb:rx,t:0,d,h,after}};
 // un étage s’envole (« Wiii ! ») : ceux du dessus redescendent d’un cran
 C.pop=()=>{const st=pieces.filter(p=>p.st==='stack').sort((a,b)=>a.slot-b.slot);if(st.length<=1)return null;const p=st[Math.min(1,st.length-2)];const sl=p.slot;
  p.st='fly';const a=Math.random()*Math.PI*2;tween(p,new THREE.Vector3(Math.sin(a)*9,p.slot*MR_PH+4,Math.cos(a)*9),Math.PI*3,1.1,5,()=>{p.st='gone';p.R.g.visible=false});
  for(const q of st)if(q.slot>sl)q.slot--;return p};
 // la tour s’écroule (à partir de l’étage k) : les robots tombent en tas autour
 C.collapse=(from=0)=>{pivot.rotation.set(0,0,0);C.bend=0;arms.forEach(a=>a.g.visible=false);
  pieces.filter(p=>p.st==='stack'&&p.slot>=from).forEach((p,j)=>{p.st='fall';const a=j*2.4+Math.random(),r=1.6+Math.random()*2.6;tween(p,new THREE.Vector3(Math.sin(a)*r,.05,Math.cos(a)*r),Math.PI/2*(j%2?1:-1),.7+j*.05,2.5,null)})};
 // … et se rempile (dans le désordre, c’est le gag)
 C.restack=(upside)=>{const st=pieces.filter(p=>p.st==='stack');let s=st.length;
  pieces.filter(p=>p.st==='fall').forEach((p,j)=>{p.st='stack';p.slot=s++;tween(p,new THREE.Vector3(0,p.slot*MR_PH,0),upside&&j===1?Math.PI:0,.6+j*.12,1.5,null)});arms.forEach(a=>a.g.visible=true)};
 C.anim=(dt,t,o={})=>{
  C.t+=dt;const k=C.count();
  if(C.wob>0)C.wob=Math.max(0,C.wob-dt);
  C.bend+=((o.bend||0)-C.bend)*Math.min(1,dt*4);
  pivot.rotation.x=C.bend+(o.dizzy?Math.sin(t*5)*.08:0);pivot.rotation.z=Math.sin(t*2.1)*(.03+C.wob*.25)*(k/8)+(o.lean||0);
  for(const p of pieces){
   if(p.tw){p.tw.t+=dt;const q=Math.min(1,p.tw.t/p.tw.d);p.R.g.position.lerpVectors(p.tw.a,p.tw.b,q);p.R.g.position.y+=Math.sin(q*Math.PI)*p.tw.h;p.R.g.rotation.x=lerp(p.tw.ra,p.tw.rb,q);
    if(q>=1){const f=p.tw.after;p.tw=null;f&&f()}continue}
   if(p.st==='stack'){const y=p.slot*MR_PH;p.R.g.position.y+=(y-p.R.g.position.y)*Math.min(1,dt*8);p.R.g.position.x=Math.sin(t*3+p.slot*.7)*.05*p.slot*(1+C.wob*3);p.R.g.position.z=0;
    p.R.b.rotation.z=Math.sin(t*6+p.slot)*.06;if(o.walk){const s=Math.sin(t*9+p.slot);p.R.fL.position.z=.04+s*.12;p.R.fR.position.z=.04-s*.12}
    p.R.eyeM.color.setHex(o.dizzy?0x9ff3ff:o.happy?0xfff2b0:0xffb35c);p.R.brow.rotation.z=o.happy?-.1:.4}
   else if(p.st==='fall'){p.R.b.rotation.z=Math.sin(t*8+p.i)*.2}
  }
  const mid=Math.max(1,Math.floor(k/2))*MR_PH;arms.forEach((a,i)=>{const s=i?1:-1;a.g.position.set(.95*s,mid,0);a.g.rotation.z=-1.1*s+(o.wave?Math.sin(t*7+i)*.5:Math.sin(t*2+i)*.1)+(o.hold?.7*s:0);a.eyeM.color.setHex(o.happy?0xfff2b0:0xffb35c)});
  stars.visible=!!o.dizzy;stars.position.y=C.height()+1.6;stars.rotation.y+=dt*3;
  C.nose.scale.setScalar(o.sniff?1+Math.abs(Math.sin(t*10))*.35:1);
 };
 C.reset(n);
 return C;
}
const MR_N=()=>AGE()<=6?8:12;
const MRM=makeTower(12);scene.add(MRM.g);MRM.g.visible=false;

/* ---------- Bidons de carburant (volés, puis rendus) ---------- */
function makeCan(){const g=new THREE.Group();const m=lam(0x52f06b,{emissive:0x1a6a2a});
 mesh(new THREE.CylinderGeometry(.42,.42,.9,12),m,0,.45,0,g);mesh(new THREE.CylinderGeometry(.2,.2,.18,10),lam(0xffc23d),0,.98,0,g);
 mesh(new THREE.TorusGeometry(.43,.05,6,16),lam(0x2a7a3a),0,.3,0,g).rotation.x=Math.PI/2;mesh(new THREE.TorusGeometry(.43,.05,6,16),lam(0x2a7a3a),0,.65,0,g).rotation.x=Math.PI/2;return g}
const MRT=MR.s.tr;

/* ---------- Questions : remplir en comptant, compter les robots qui restent (au niveau de l’enfant) ---------- */
function mrLv(){const c=M_CONCEPTS[mIdx()];return c?c.lv:0}
function mrQ(kind,a){
 const lv=mrLv();const Q=(txt,say,ans,full,x)=>Object.assign({txt,say,ans,full,cid:'ext'},x||{});
 if(kind==='tank'){const i=a||0;
  if(lv===0){if(i===1){const n=rint(2,7);return Q(`${n} + 1`,`Le réservoir a ${n} bidons. On en ajoute 1. Combien de bidons ?`,n+1,`${n} plus 1, ça fait ${n+1} bidons !`,{dots:[n,1]})}
   if(i===2){const x=rint(1,3),y=rint(1,5-x);return Q(`${x} + ${y}`,`${x} bidons, plus ${y} bidons. Combien en tout ?`,x+y,`${x} plus ${y}, ça fait ${x+y} bidons !`,{dots:[x,y]})}
   const n=rint(3,8);return Q('Combien ?','Compte les bidons de carburant. Combien y en a-t-il ?',n,`Il y a ${n} bidons !`,{dots:[n]})}
  if(lv===1){if(i===1){const x=rint(2,8);return Q(`${x} + ? = 10`,`Il faut 10 bidons pour remplir le réservoir. Il y en a déjà ${x}. Combien en manque-t-il ?`,10-x,`${x} plus ${10-x}, ça fait 10 : il manquait ${10-x} bidons !`)}
   const x=rint(2,8),y=rint(1,10-x);return Q(`${x} + ${y}`,`Le réservoir a ${x} bidons. On en verse ${y} de plus. Combien de bidons ?`,x+y,`${x} plus ${y}, ça fait ${x+y} bidons !`)}
  if(lv===2){if(i===1){const n=pick([2,5,10]),b=rint(2,9);return Q(`${b} × ${n}`,`${b} caisses de ${n} bidons. Combien de bidons en tout ?`,b*n,`${b} fois ${n}, ça fait ${b*n} bidons !`)}
   const x=rint(2,5)*10+rint(0,5),y=rint(1,3)*10+rint(0,4);return Q(`${x} + ${y}`,`Le réservoir a ${x} litres. On en verse ${y}. Combien de litres ?`,x+y,`${x} plus ${y}, ça fait ${x+y} litres !`)}
  if(lv===3){if(i===1){const n=pick([3,4]),b=rint(3,9);return Q(`${b} × ${n}`,`${b} caisses de ${n} bidons. Combien de bidons en tout ?`,b*n,`${b} fois ${n}, ça fait ${b*n} bidons !`)}
   const need=pick([50,60,70,80]),x=rint(1,3)*10+rint(1,9);return Q(`${need} − ${x}`,`Il faut ${need} litres. Il y en a déjà ${x}. Combien en manque-t-il ?`,need-x,`${need} moins ${x}, ça fait ${need-x} : il manquait ${need-x} litres !`)}
  if(lv===4){if(i===1){const b=rint(6,9),k=rint(3,9);return Q(`${k} × ${b}`,`${k} caisses de ${b} bidons. Combien de bidons en tout ?`,k*b,`${k} fois ${b}, ça fait ${k*b} bidons !`)}
   const b=rint(3,6),k=rint(3,9);return Q(`${b*k} ÷ ${b}`,`On partage ${b*k} bidons dans ${b} réservoirs, autant dans chacun. Combien par réservoir ?`,k,`${b*k} divisé par ${b}, ça fait ${k} bidons par réservoir !`)}
  if(i===1){const n=rint(12,48);return Q(`${n} × 10`,`Chaque bidon contient 10 litres. Combien de litres dans ${n} bidons ?`,n*10,`${n} fois 10, ça fait ${n*10} litres !`)}
  const x=rint(6,9),y=rint(6,9);return Q(`${x} × ${y}`,`${x} caisses de ${y} bidons. Combien de bidons en tout ?`,x*y,`${x} fois ${y}, ça fait ${x*y} bidons !`)}
 // la tour : a = {before, gone} (les vrais robots de la tour pour les petits)
 const b=a&&a.before||8,g=Math.max(1,Math.min(b-1,a&&a.gone||1)),r=b-g;
 if(lv===0)return Q('Combien ?','Compte les robots encore debout dans la tour. Combien en reste-t-il ?',r,`Il reste ${r} robots !`,{dots:[r]});
 if(lv===1)return Q(`${b} − ${g}`,`La tour avait ${b} robots. ${g} ${g>1?'sont tombés':'est tombé'}. Combien en reste-t-il ?`,r,`${b} moins ${g}, ça fait ${r} : il reste ${r} robots !`);
 if(lv===2){if(Math.random()<.5){const n=pick([2,5,10]),k=rint(2,9);return Q(`${k} × ${n}`,`Le fort a ${k} tours de ${n} robots. Combien de robots en tout ?`,k*n,`${k} fois ${n}, ça fait ${k*n} robots !`)}
  const x=rint(4,9)*10+rint(5,9),y=rint(1,3)*10+rint(0,4);return Q(`${x} − ${y}`,`Il y avait ${x} robots dans toutes les tours. ${y} sont tombés. Combien en reste-t-il ?`,x-y,`${x} moins ${y}, ça fait ${x-y} : il reste ${x-y} robots !`)}
 if(lv===3){if(Math.random()<.5){const n=pick([3,4]),k=rint(3,9);return Q(`${k} × ${n}`,`Le fort a ${k} tours de ${n} robots. Combien de robots en tout ?`,k*n,`${k} fois ${n}, ça fait ${k*n} robots !`)}
  const x=rint(5,9)*10+rint(0,4),y=rint(1,4)*10+rint(5,9);return Q(`${x} − ${y}`,`Il y avait ${x} robots dans toutes les tours. ${y} sont tombés. Combien en reste-t-il ?`,x-y,`${x} moins ${y}, ça fait ${x-y} : il reste ${x-y} robots !`)}
 if(lv===4){if(Math.random()<.5){const n=rint(6,9),k=rint(3,9);return Q(`${k} × ${n}`,`Le fort a ${k} tours de ${n} robots. Combien de robots en tout ?`,k*n,`${k} fois ${n}, ça fait ${k*n} robots !`)}
  const n=rint(6,9),k=rint(3,9);return Q(`${n*k} ÷ ${n}`,`${n*k} robots se rangent en ${n} rangées égales. Combien de robots par rangée ?`,k,`${n*k} divisé par ${n}, ça fait ${k} robots par rangée !`)}
 const x=rint(3,9),y=rint(3,9);return Q(`${x} × ${y}`,`Le fort a ${x} tours de ${y} robots. Combien de robots en tout ?`,x*y,`${x} fois ${y}, ça fait ${x*y} robots !`);
}
// une question de la tour, au niveau normal de l’enfant (aussi pour recharger l’épée pendant le combat)
function mrAskTower(title,info,done){askQ({kind:'m',M:mrQ('tower',info),easy:false,title,done:first=>{SAVE.stars+=first?3:1;updHUD();done&&done(first)}})}

/* ---------- Le décor : le fort, l’arène, la course, les réservoirs ---------- */
const MRW={T:[108,-112],drops:[],pumps:[],tanks:[],guards:[],minis:[],bolts:[],runners:[],msg:null,holo:null};
if(IS_MARS){
 const[tx,tz]=MRW.T;const face=Math.atan2(-tx,-tz);const fwd=new THREE.Vector3(Math.sin(face),0,Math.cos(face));const side=new THREE.Vector3(fwd.z,0,-fwd.x);
 MRW.fwd=fwd;MRW.side=side;
 const at=(f,s)=>[tx+fwd.x*f+side.x*s,tz+fwd.z*f+side.z*s];
 MRW.A=at(19,0);MRW.Z3=at(24,-4);MRW.miniP=[at(33,-8),at(37,0),at(33,8)];
 // on enlève les rochers naturels autour du fort, de l’arène et des réservoirs
 const TK=[[-10,9],[-12.5,-2],[-8,-12]];MRW.TK=TK;
 {const inZ=(x,z)=>Math.hypot(x-tx-fwd.x*20,z-tz-fwd.z*20)<34||TK.some(([a,b])=>Math.hypot(x-a,z-b)<4.5);for(const c of COL)if(inZ(c.x,c.z)&&!c.id)c.off=true;
  const im=scene.children.find(o=>o.isInstancedMesh&&o.count===340);
  if(im){const m=new THREE.Matrix4(),p=new THREE.Vector3(),q=new THREE.Quaternion(),sc=new THREE.Vector3();for(let i=0;i<im.count;i++){im.getMatrixAt(i,m);m.decompose(p,q,sc);if(inZ(p.x,p.z)){sc.set(0,0,0);m.compose(p,q,sc);im.setMatrixAt(i,m)}}im.instanceMatrix.needsUpdate=true}}
 // le fort des Ronchonbots : une grotte de ferraille violette, avec des drapeaux
 MRW.lair=makeLair(tx,tz,face,0x8f86b3);MR.lair=MRW.lair;
 for(const s of[-1,1]){const[fx,fz]=at(4,s*7.5);const fy=H(fx,fz);mesh(new THREE.CylinderGeometry(.12,.12,9),lam(0x3b2f7a),fx,fy+4.5,fz,scene);
  const fl=mesh(new THREE.BoxGeometry(2.4,1.4,.08),lam(0xf08a3c),fx+side.x*1.2*s,fy+8.2,fz+side.z*1.2*s,scene);fl.rotation.y=face+Math.PI/2}
 // l’arène : un cercle de bidons vides (décor)
 {const[ax,az]=MRW.A;const ring=new THREE.Mesh(new THREE.TorusGeometry(13,.25,6,48),glowM(0xffc23d,.5));ring.rotation.x=Math.PI/2;ring.position.set(ax,H(ax,az)+.15,az);scene.add(ring);MRW.ring=ring;ring.visible=false}
 MRW.tcol=addCol(MRW.A[0],MRW.A[1],1.8);MRW.tcol.off=true;
 // les 3 petites tours (session 2)
 MRW.minis=MRW.miniP.map(([x,z],i)=>{const C=makeTower(AGE()<=6?4:6);C.crown.visible=false;C.g.position.set(x,H(x,z),z);C.g.rotation.y=face+Math.PI;C.g.scale.setScalar(.85);scene.add(C.g);const col=addCol(x,z,1.2);return{C,x,z,i,col,asking:false,done:false}});
 // la course du carburant : départ, gouttes, stations, arrivée (le long du canyon)
 const RS=RACE_SAMPLES;MRW.S0=6;MRW.S1=142;
 const arch=(k,col,txt)=>{const s=RS[k],n=RS[Math.min(RS.length-1,k+3)];const a=new THREE.Group();a.position.set(s.x,s.y,s.z);a.lookAt(n.x,s.y,n.z);scene.add(a);
  for(const x of[-5.5,5.5])mesh(new THREE.BoxGeometry(.7,6,.7),lam(0x3b2f7a),x,3,0,a);mesh(new THREE.BoxGeometry(11.5,1.1,.5),lam(col),0,6.2,0,a);
  if(txt){const c=document.createElement('canvas');c.width=512;c.height=64;const x=c.getContext('2d');x.fillStyle='#fff';x.font='700 40px Fredoka,sans-serif';x.textAlign='center';x.fillText(txt,256,46);
   const lab=new THREE.Mesh(new THREE.PlaneGeometry(10.6,1.2),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c),transparent:true}));lab.position.set(0,6.2,.27);a.add(lab);const l2=lab.clone();l2.rotation.y=Math.PI;l2.position.z=-.27;a.add(l2)}
  a.visible=false;return a};
 MRW.startA=arch(MRW.S0,0x52f06b,'COURSE DU CARBURANT');MRW.endA=arch(MRW.S1,0xffffff,'ARRIVÉE');
 MRW.pumps=[44,84,120].map((k,i)=>{const a=arch(k,0xffc23d,'⛽ STATION '+(i+1));const s=RS[k];return{a,k,x:s.x,z:s.z,i,done:false}});
 for(let k=0;k<10;k++){const s=RS[16+k*12];const m=new THREE.Mesh(new THREE.SphereGeometry(.55,12,10),glowM(0x52f06b,.9));m.scale.y=1.4;m.position.set(s.x+Math.sin(k*1.7)*2,s.y+1.6,s.z+Math.cos(k*1.3)*2);m.visible=false;scene.add(m);MRW.drops.push({m,k,on:false})}
 // les réservoirs de la Comète
 MRW.tanks=TK.map(([x,z],i)=>{const y=H(x,z);const g=new THREE.Group();g.position.set(x,y,z);scene.add(g);g.rotation.y=Math.atan2(-x,-z);
  mesh(new THREE.CylinderGeometry(1.3,1.4,.4,16),lam(0x5b4a8f),0,.2,0,g);
  const glass=new THREE.Mesh(new THREE.CylinderGeometry(1.1,1.1,3,18,1,true),new THREE.MeshLambertMaterial({color:0xcfefff,transparent:true,opacity:.35,depthWrite:false,side:THREE.DoubleSide}));glass.position.y=1.9;g.add(glass);
  mesh(new THREE.CylinderGeometry(1.18,1.18,.25,18),lam(0xbfc6d6),0,3.45,0,g);
  const fuel=mesh(new THREE.CylinderGeometry(1.02,1.02,1,18),new THREE.MeshLambertMaterial({color:0x52f06b,emissive:0x1a6a2a,transparent:true,opacity:.85}),0,.4,0,g);fuel.scale.y=.02;
  // la pompe et son bouton
  const pump=new THREE.Group();pump.position.set(1.9,0,0);g.add(pump);mesh(new THREE.BoxGeometry(.8,1.6,.7),lam(0xf08a3c),0,.8,0,pump);
  const btn=new THREE.Mesh(new THREE.SphereGeometry(.26,12,8),glowM(0x888888));btn.position.set(0,1.75,0);pump.add(btn);
  const col=addCol(x,z,1.5);const pp=new THREE.Vector3(1.9,0,0).applyAxisAngle(new THREE.Vector3(0,1,0),g.rotation.y);
  return{g,glass,fuel,btn,x,z,y,i,col,px:x+pp.x,pz:z+pp.z,lvl:0,asking:false}});
 // Ronchonbots assis sur les réservoirs
 MRW.guards=[];MRW.tanks.forEach(T=>{const n=AGE()<=6?1:2;for(let j=0;j<n;j++){const R=makeRobot();R.g.position.set(T.x+(n>1?(j?.5:-.5):0),T.y+3.6,T.z);R.g.rotation.y=Math.atan2(-T.x,-T.z)+(j?.5:-.5);scene.add(R.g);MRW.guards.push({R,T,j,st:'sit',tw:null,home:R.g.position.clone()})}});
 // le Capitaine Grisaille en hologramme (messages secrets)
 {const B=makeBoss();const hm=new THREE.MeshBasicMaterial({color:0x5fd3ff,transparent:true,opacity:.62,depthWrite:false});
  B.g.traverse(o=>{if(o.isMesh)o.material=hm});B.shield.visible=false;B.dizzy.visible=false;B.g.scale.setScalar(.45);B.g.visible=false;scene.add(B.g);
  const board=new THREE.Mesh(new THREE.BoxGeometry(5.5,.25,1.6),hm);board.position.y=.2;board.visible=false;B.g.add(board);B.board=board;MRW.holo=B}
}
const mrA=()=>new THREE.Vector3(MRW.A[0],H(MRW.A[0],MRW.A[1]),MRW.A[1]);
const mrNear=(p,r)=>Math.hypot(me.p.x-p[0],me.p.z-p[1])<r;

/* ---------- Le chronomètre de la course ---------- */
const mrChrono=document.createElement('div');mrChrono.id='mrChrono';
mrChrono.style.cssText='position:fixed;top:66px;left:50%;transform:translateX(-50%);z-index:30;background:rgba(38,33,77,.85);color:#fff;font:700 24px Fredoka,sans-serif;padding:6px 18px;border-radius:18px;border:3px solid #52f06b;display:none;pointer-events:none;white-space:nowrap';
document.body.appendChild(mrChrono);
const mrTarget=()=>AGE()<=6?85:AGE()<=8?70:60;
function mrRaceStart(){
 if(mrRace.on||race.on)return;mrRace.on=true;mrRace.t=0;mrRace.next=0;mrRace.drops=0;mrRace.cd=3.2;mrRace.asking=false;mrRace.last=0;
 MRW.drops.forEach(d=>{d.on=true;d.m.visible=true});MRW.pumps.forEach(P=>{P.done=false;P.a.visible=true});MRW.endA.visible=true;if(!SAVE.race)rings.forEach(r=>r.m.visible=false);
 car.spd=0;mrChrono.style.display='block';mrChrono.textContent='⏱️ 3';SFX.go();bigText('3… 2… 1…');
 say(`La course du carburant ! Attrape les gouttes vertes et passe dans les 3 stations dorées. Arrive avant ${mrTarget()} secondes pour la médaille d’or !`);setObjective();
}
function mrRaceStop(msg){mrRace.on=false;mrRace.asking=false;mrChrono.style.display='none';MRW.drops.forEach(d=>{d.on=false;d.m.visible=false});MRW.pumps.forEach(P=>P.a.visible=false);MRW.endA.visible=false;if(!SAVE.race&&!race.on)rings.forEach(r=>r.m.visible=true);if(msg)say(msg);setObjective()}
function mrRaceUpd(dt){
 if(!mrRace.on)return;
 if(!me.car||state==='menu'){mrRaceStop('La course s’arrête : tu es descendu du glisseur. Remonte et repasse sous l’arche verte quand tu veux !');return}
 if(state!=='play'||cut)return;
 if(mrRace.cd>0){const c0=Math.ceil(mrRace.cd);mrRace.cd-=dt;car.spd=0;const c1=Math.ceil(mrRace.cd);if(c1!==c0){if(c1>0){mrChrono.textContent='⏱️ '+c1;MSFX.tick()}else{mrChrono.textContent='⏱️ 0 s';bigText('Partez !');SFX.go()}}return}
 mrRace.t+=dt;mrChrono.textContent=`⏱️ ${Math.floor(mrRace.t)} s · 💧 ${mrRace.drops}/10`;mrChrono.style.borderColor=mrRace.t<mrTarget()?'#52f06b':'#ffc23d';
 for(const d of MRW.drops)if(d.on&&d.m.position.distanceTo(car.p)<3.4){d.on=false;d.m.visible=false;mrRace.drops++;MSFX.drip();burst(d.m.position.clone(),0x52f06b,16,4);floatText('+1 💧',d.m.position.clone().add(new THREE.Vector3(0,1.4,0)),'#52f06b')}
 for(const P of MRW.pumps)if(!P.done&&Math.hypot(car.p.x-P.x,car.p.z-P.z)<7){P.done=true;P.a.visible=false;mrRace.asking=true;car.spd*=.3;SFX.ring();MRT.pumps=Math.max(MRT.pumps,P.i+1);
  say(P.i===0?'Station 1 ! Le chrono s’arrête pendant la question. Réponds pour faire le plein de turbo !':`Station ${P.i+1} ! Réponds pour le turbo.`);
  setTimeout(()=>askQ({kind:['m','sp','m'][P.i],easy:false,title:`⛽ Station ${P.i+1}/3 : réponds pour le turbo !`,done:first=>{mrRace.asking=false;SAVE.stars+=first?3:1;updHUD();car.turbo=1.6;SFX.turbo();bigText('Turbo !');save()}}),500)}
 // trop loin de la piste : on arrête doucement
 let bd=1e9;for(let k=0;k<RACE_SAMPLES.length;k+=3){const p=RACE_SAMPLES[k];bd=Math.min(bd,Math.hypot(p.x-car.p.x,p.z-car.p.z))}
 if(bd>45){mrRaceStop('Oups, tu es sorti du canyon ! La course recommence sous l’arche verte quand tu veux.');return}
 const e=RACE_SAMPLES[MRW.S1];if(Math.hypot(car.p.x-e.x,car.p.z-e.z)<7)mrRaceWin();
}
function mrRaceWin(){
 const t=Math.round(mrRace.t),gold=mrRace.t<mrTarget(),n=mrRace.drops;MRT.drops=Math.max(MRT.drops,n);MRT.best=MRT.best?Math.min(MRT.best,t):t;
 mrRaceStop();car.spd=0;SAVE.stars+=gold?10:4;updHUD();SFX.win();bigText(gold?'Médaille d’or !':'Arrivée !');
 for(let i=0;i<3;i++)setTimeout(()=>burst(car.p.clone().add(new THREE.Vector3(0,4+i,0)),[0x52f06b,0xffc23d,0x9ff3ff][i],40,7),i*300);
 const msg=`${gold?'Médaille d’or ! ':'Bravo, tu es arrivé ! '}${t} secondes, et ${n} goutte${n>1?'s':''} de carburant sur 10.`;
 monGiveCrystal(MR,0,car.p.clone().add(new THREE.Vector3(0,2,0)),msg+' Épreuve 2 : retourne à la Comète et remplis ses 3 réservoirs. Attention, des Ronchonbots sont assis dessus !');
}

/* ---------- Épreuve 2 : les réservoirs (chasser les Ronchonbots, puis remplir en comptant) ---------- */
function mrGuardsOn(i){return MRW.guards.filter(G=>G.T.i===i&&G.st==='sit')}
function mrShoo(G,how){
 if(G.st!=='sit')return;G.st='fly';const p0=G.R.g.position.clone();const d=new THREE.Vector3(MRW.T[0]-p0.x,0,MRW.T[1]-p0.z).normalize();
 G.tw={a:p0,b:p0.clone().addScaledVector(d,30).add(new THREE.Vector3(0,6,0)),t:0};MSFX.wiii();burst(p0.clone().add(new THREE.Vector3(0,1,0)),0xffe14d,24,5);
 floatText(pick(['Wiiii !','Pas mon bidon !','Au secours, Méga-Ronchon !','Bip bip ?!']),p0.clone().add(new THREE.Vector3(0,2.2,0)),'#ffe14d');
 const T=G.T;if(!mrGuardsOn(T.i).length){MRT.guards[T.i]=true;save();setTimeout(()=>{if(mrTrial()===2)say(how==='force'?'Whoosh ! Le réservoir est libre. Frappe le bouton de la pompe pour le remplir !':'Le réservoir est libre ! Frappe le bouton de la pompe pour le remplir.')},500)}
 else if(how!=='force')say('Encore un Ronchonbot sur ce réservoir ! Ton Élan peut les souffler tous d’un coup.');
 setObjective();
}
function mrPump(T){
 if(T.asking||MRT.tanks[T.i])return;if(mrGuardsOn(T.i).length){say('Des Ronchonbots sont assis sur ce réservoir ! Fais-les s’envoler avec ton épée ou ton Élan.');return}
 T.asking=true;SFX.hit();burst(T.btn.getWorldPosition(new THREE.Vector3()),0xffc23d,20,4);
 const k=MRT.tanks.filter(Boolean).length;
 say(k===0?'La pompe marche ! Pour remplir le réservoir, il faut compter les bidons. Réponds !':'Encore un réservoir ! Réponds pour le remplir.');
 setTimeout(()=>askQ({kind:'m',M:mrQ('tank',T.i),easy:false,title:`⛽ Réservoir ${k+1}/3 : compte bien !`,done:first=>{T.asking=false;SAVE.stars+=first?3:1;updHUD();
  MRT.tanks[T.i]=true;save();MSFX.glug();T.lvl=.001;
  for(let j=0;j<5;j++)setTimeout(()=>{const c=makeCan();const p=T.g.position.clone().add(new THREE.Vector3((Math.random()-.5)*3,4.5,(Math.random()-.5)*3));c.position.copy(p);scene.add(c);
   const t0=performance.now();const an=()=>{const q=Math.min(1,(performance.now()-t0)/600);c.position.lerpVectors(p,T.g.position.clone().add(new THREE.Vector3(0,3.6,0)),q);c.rotation.z+=.2;if(q<1)requestAnimationFrame(an);else{scene.remove(c);burst(T.g.position.clone().add(new THREE.Vector3(0,3.6,0)),0x52f06b,8,3)}};an()},j*180);
  const n=MRT.tanks.filter(Boolean).length;
  if(n>=3)setTimeout(()=>monGiveCrystal(MR,1,T.g.position.clone().add(new THREE.Vector3(0,4,0)),'Les trois réservoirs sont pleins ! Épreuve 3 : va au fort de Méga-Ronchon, à l’est du camp. Ses Ronchonbots messagers cachent les messages secrets du Capitaine Grisaille…'),1400);
  else setTimeout(()=>say(`Glou glou glou ! Réservoir plein. Encore ${3-n} réservoir${3-n>1?'s':''} !`),1300);setObjective()}}),700);
}

/* ---------- Épreuve 3 : les messagers et le secret de Grisaille ---------- */
const MR_MSGS=['« Message secret numéro 1 : Ronchonbots, empilez-vous tous… jusqu’au ciel ! »','« Message secret numéro 2 : et prenez le carburant de la Comète. Chut, c’est un secret ! »','« Message secret numéro 3 : mon grand secret, c’est… » Oh ! Le message est bloqué. Réponds pour le débloquer !'];
function mrMakeMsg(){const R=makeRobot();R.g.scale.setScalar(.85);const disc=new THREE.Mesh(new THREE.CylinderGeometry(.42,.42,.12,16),glowM(0x7fe3ff));disc.position.set(0,1.95,0);R.g.add(disc);
 const halo=new THREE.Mesh(new THREE.SphereGeometry(1.1,12,8),glowM(0x7fe3ff,.25));halo.position.y=1.9;R.g.add(halo);return{R,disc}}
function mrSpawnMsg(){
 if(MRW.msg||mrTrial()!==3||MRT.msgs>=3)return;const o=mrMakeMsg();const A=mrA();o.R.g.position.copy(A);scene.add(o.R.g);
 MRW.msg={...o,p:A.clone(),hop:0,st:'run',t:0};floatText('Un messager !',A.clone().add(new THREE.Vector3(0,4,0)),'#7fe3ff');MSFX.holo();
}
function mrMsgUpd(dt){
 const M=MRW.msg;if(!M||M.st!=='run'||state!=='play'||cut)return;
 const p=M.p;const dx=p.x-me.p.x,dz=p.z-me.p.z,d=Math.hypot(dx,dz);M.hop+=dt*10;M.t+=dt;
 const[cx,cz]=MRW.Z3;
 if(d<9&&d>.01){const sp=AGE()<=6?2.4:3.4;let nx=p.x+dx/d*sp*dt,nz=p.z+dz/d*sp*dt;
  const rx=nx-cx,rz=nz-cz,rr=Math.hypot(rx,rz);if(rr>22){const t=new THREE.Vector3(-rz/rr,0,rx/rr);const sg=t.x*dx+t.z*dz>0?1:-1;nx=cx+rx/rr*22+t.x*sg*sp*dt;nz=cz+rz/rr*22+t.z*sg*sp*dt}
  p.x=nx;p.z=nz;M.R.g.rotation.y=Math.atan2(dx,dz);if(Math.random()<dt*1.5)floatText(pick(['Pas mon message !','Hiii !','Top secret !']),p.clone().add(new THREE.Vector3(0,2.6,0)),'#7fe3ff')}
 else if(d>=9){const t=M.t*.6;const tx=cx+Math.sin(t)*10,tz=cz+Math.cos(t*1.3)*8;const ex=tx-p.x,ez=tz-p.z,ed=Math.hypot(ex,ez);if(ed>.3){p.x+=ex/ed*1.6*dt;p.z+=ez/ed*1.6*dt;M.R.g.rotation.y=Math.atan2(ex,ez)}}
 p.y=H(p.x,p.z);M.R.g.position.set(p.x,p.y+Math.abs(Math.sin(M.hop))*.35,p.z);M.R.fL.position.z=.04+Math.sin(M.hop)*.15;M.R.fR.position.z=.04-Math.sin(M.hop)*.15;M.disc.rotation.y+=dt*4;
 if(d<1.9&&!me.car)mrCatchMsg();
}
function mrCatchMsg(){
 const M=MRW.msg;if(!M||M.st!=='run')return;M.st='caught';const p=M.p.clone();const i=MRT.msgs;
 SFX.hit();burst(p.clone().add(new THREE.Vector3(0,1.5,0)),0x7fe3ff,30,6);floatText('Attrapé !',p.clone().add(new THREE.Vector3(0,2.8,0)),'#7fe3ff');MSFX.holo();
 const H0g=MRW.holo;H0g.g.visible=true;H0g.g.position.copy(p).add(new THREE.Vector3(0,2.2,0));H0g.g.rotation.y=Math.atan2(me.p.x-p.x,me.p.z-p.z);H0g.board.visible=false;
 say('Le messager lâche son disque… Un hologramme du Capitaine Grisaille ! '+MR_MSGS[i],true);
 setTimeout(()=>{scene.remove(M.R.g);MRW.msg=null;
  askQ({kind:i===1?'m':'sp',easy:false,title:`📼 Message secret ${i+1}/3`,done:first=>{SAVE.stars+=first?3:1;updHUD();H0g.g.visible=false;MRT.msgs=i+1;save();
   if(MRT.msgs>=3)mrSecretFilm();else{say(`Message ${i+1} sur 3 ! Un autre messager sort du fort… attrape-le !`);setTimeout(mrSpawnMsg,1500)}setObjective()}})},4200);
}
// le petit film du secret de Grisaille
function mrSecretFilm(){
 const v=(x,y,z)=>new THREE.Vector3(x,y,z);const B=MRW.holo;const A=mrA();const P0=A.clone().addScaledVector(MRW.side,-6).add(v(0,3,0));
 B.g.visible=true;B.g.scale.setScalar(1);B.g.position.copy(P0);B.board.visible=true;B.g.rotation.set(0,Math.atan2(MRW.fwd.x,MRW.fwd.z),0);
 const cam=k=>[P0.clone().addScaledVector(MRW.fwd,14).addScaledVector(MRW.side,4).add(v(0,2+k,0)),P0.clone().add(v(0,2.5,0))];
 playFilm([
  {d:5.5,on(){MSFX.holo();say('Grisaille : « Mon grand secret… c’est que je voulais des tempêtes de poussière… pour faire du SURF ! Youhouuu ! »',true)},
   upd(k,dt){const t=performance.now()/1000;B.g.position.y=P0.y+Math.sin(t*3)*.6;B.g.rotation.z=Math.sin(t*2.4)*.25;B.g.position.addScaledVector(MRW.side,Math.sin(t*1.5)*.04)},cam,snap:true},
  {d:4.5,on(){say('« Alors j’ai dit aux Ronchonbots : empilez-vous jusqu’aux nuages et attrapez une tempête pour moi ! Oh… oh… OUPS ! »',true)},
   upd(k,dt){const t=performance.now()/1000;if(k<.6){B.g.rotation.z=Math.sin(t*9)*.5}else{B.g.rotation.z=lerp(B.g.rotation.z,Math.PI*.9,dt*5);B.g.position.y=lerp(B.g.position.y,P0.y-1.5,dt*4);if(!B.fell){B.fell=1;MSFX.tumble();floatText('Patatras !',P0.clone().add(v(0,4,0)),'#7fe3ff')}}},cam},
  {d:4.5,on(){B.fell=0;B.g.visible=false;say('Bip : « Ha ha ! Le Capitaine Grisaille voulait juste faire du surf ! Et Méga-Ronchon a pris le carburant pour s’envoler dans les étoiles… »')},
   upd(k,dt){const t=performance.now()/1000;MRM.anim(dt,t,{happy:1})},cam:k=>[A.clone().addScaledVector(MRW.fwd,22).add(v(0,6,0)),A.clone().add(v(0,5,0))],snap:true}
 ],()=>{B.g.visible=false;B.g.scale.setScalar(.45);B.g.rotation.set(0,0,0);B.board.visible=false;
  monGiveCrystal(MR,2,mrA().add(new THREE.Vector3(0,3,0)),'')});
}

/* ---------- Le film d’annonce (~21 s) ---------- */
const mrFilmCans=[];
function megaIntro(){
 const v=(x,y,z)=>new THREE.Vector3(x,y,z);const C=MRM;const S=shipG.position.clone();
 const CP=S.clone().add(v(9,0,7));CP.y=H(CP.x,CP.z);// les bidons, au pied de la Comète
 const GP=S.clone().add(v(40,0,-22));GP.y=H(GP.x,GP.z);
 for(let i=0;i<3;i++){const c=makeCan();const p=CP.clone().add(v((i-1)*1.1,0,(i%2)*.8));p.y=H(p.x,p.z);c.position.copy(p);c.scale.setScalar(1.3);scene.add(c);mrFilmCans.push(c)}
 C.reset(MR_N());C.g.visible=false;C.sil(true);C.g.position.copy(GP);C.g.rotation.y=Math.atan2(CP.x-GP.x,CP.z-GP.z);C.g.scale.setScalar(1);
 const walk=(to,dt,sp)=>{const d=to.clone().sub(C.g.position);d.y=0;const L=d.length();if(L>.2){C.g.rotation.y+=angDiff(C.g.rotation.y,Math.atan2(d.x,d.z))*Math.min(1,dt*3);C.g.position.addScaledVector(d.normalize(),Math.min(L,dt*sp))}C.g.position.y=H(C.g.position.x,C.g.position.z)};
 let stomp=0,sneezed=0;
 playFilm([
  {d:4.4,on(){say('Bip : « Les bidons de carburant sont prêts ! Bientôt, la Comète pourra décoller vers la Lune… » BOUM… BOUM… « Hein ? La terre tremble ! »');setTimeout(()=>{MSFX.stomp();film.shake=.3},2300);setTimeout(()=>{MSFX.stomp();film.shake=.35},3300)},
   upd(k,dt){mrFilmCans.forEach((c,i)=>c.rotation.y+=dt*(.5+i*.2))},
   cam:k=>[CP.clone().add(v(-7,3,8)),CP.clone().add(v(0,1,0))]},
  {d:5,on(){C.g.visible=true;setTimeout(()=>{C.sil(false);bigText('Méga-Ronchon !');SFX.boing();burst(C.g.position.clone().add(v(0,C.height()+1,0)),0xffc23d,50,8);MSFX.giggle()},1300);
    say('Une tour géante… faite de tous les Ronchonbots empilés ! C’est Méga-Ronchon, avec sa couronne et son gros nez rouge !')},
   upd(k,dt){const t=performance.now()/1000;walk(CP.clone().add(v(3,0,-3)),dt,4.5);C.anim(dt,t,{walk:1});stomp+=dt;if(stomp>.8){stomp=0;MSFX.stomp();film.shake=.25}},
   cam:k=>[CP.clone().add(v(-10,4,12)),C.g.position.clone().add(v(0,5,0))],snap:true},
  {d:5.2,on(){say('Il attrape les bidons… mais son nez le chatouille… ATCHOUUUM ! La tour s’écroule en tas !');setTimeout(()=>{MSFX.atchoum();film.shake=.6},1500);
    setTimeout(()=>{C.collapse(1);MSFX.tumble();floatText('ATCHOUUUM !',C.g.position.clone().add(v(0,6,0)),'#ff6f61')},2100);setTimeout(()=>{MSFX.giggle();C.restack(true);floatText('Oups… on se rempile !',C.g.position.clone().add(v(0,7,0)),'#fff')},3700)},
   upd(k,dt){const t=performance.now()/1000;C.anim(dt,t,{sniff:k>.1&&k<.32,hold:k<.35,lean:k>.22&&k<.3?-.25:0});
    if(k<.3)mrFilmCans.forEach((c,i)=>{const hp=C.arms[i%2].g.getWorldPosition(new THREE.Vector3());c.position.lerp(hp.add(v(0,-.4,0)),Math.min(1,dt*4))})},
   cam:k=>[C.g.position.clone().add(v(-8,5,9)),C.g.position.clone().add(v(0,4,0))]},
  {d:3.6,on(){say('Un robot est même à l’envers, les pieds en l’air ! Ha ha ! Et Méga-Ronchon file vers son fort, à l’est, avec le carburant !');SFX.no()},
   upd(k,dt){const t=performance.now()/1000;const away=C.g.position.clone().add(v(30,0,-30));walk(away,dt,k<.2?0:7);C.anim(dt,t,{walk:k>.2,hold:1});
    mrFilmCans.forEach((c,i)=>{const hp=C.arms[i%2].g.getWorldPosition(new THREE.Vector3());c.position.copy(hp.add(v(0,-.4-i*.3,0)))});stomp+=dt;if(stomp>.5){stomp=0;MSFX.stomp()}},
   cam:k=>[CP.clone().add(v(-6,4,6)),C.g.position.clone().add(v(0,4,0))]},
  {d:3.6,on(){for(const c of mrFilmCans)scene.remove(c);mrFilmCans.length=0;C.reset(MR_N());C.g.visible=true;C.sil(false);C.g.position.copy(mrA());C.g.rotation.y=Math.atan2(MRW.fwd.x,MRW.fwd.z);
    say('Le voilà devant son fort. Épreuve 1 : monte sur le glisseur et gagne la course du carburant dans le canyon !')},
   upd(k,dt){const t=performance.now()/1000;C.anim(dt,t,{hold:1})},
   cam:k=>{const A=mrA();const a=Math.atan2(MRW.fwd.x,MRW.fwd.z)+.5-k*.5;return[A.clone().add(v(Math.sin(a)*40,12+k*3,Math.cos(a)*40)),A.clone().add(v(0,5,0))]},snap:true}
 ],()=>{for(const c of mrFilmCans)scene.remove(c);mrFilmCans.length=0;C.sil(false);MR.s.film=true;save();MR.start();
  fadeTo(()=>{const sp0=P.speeder;car.p.set(sp0[0],H(...sp0)+.6,sp0[1]);car.yaw=Math.atan2(RACE_SAMPLES[MRW.S0].x-sp0[0],RACE_SAMPLES[MRW.S0].z-sp0[1]);car.spd=0;car.col.x=car.p.x;car.col.z=car.p.z;sp.g.position.copy(car.p);sp.g.rotation.set(0,car.yaw,0);
   if(me.car)mount(false);me.p.set(sp0[0]-2,0,sp0[1]-2);me.p.y=H(me.p.x,me.p.z);me.v.set(0,0,0);me.yaw=Math.atan2(car.p.x-me.p.x,car.p.z-me.p.z);camYaw=me.yaw+Math.PI;hero.g.position.copy(me.p);setObjective()},
   ()=>{setTimeout(()=>{if(state==='play'&&!cut)say('Monte sur le glisseur orange, puis va jusqu’à l’arche verte du canyon !')},300)});
 });
}
MR.ready=()=>IS_MARS&&SV.panels&&WS.intro&&monAfter(RF)&&!tour.on&&!race.on;
MR.intro=()=>megaIntro();

/* ---------- Placement selon l’avancée ---------- */
function mrPlace(){
 if(!IS_MARS)return;const C=MRM;const fr=MR.s.friend;C.g.scale.setScalar(1);
 if(!MR.s.film){C.g.visible=false;MRW.tcol.off=true;return}
 C.g.visible=true;C.sil(false);const A=mrA();C.g.position.copy(A);C.g.rotation.y=Math.atan2(MRW.fwd.x,MRW.fwd.z);
 if(!fight.on)C.reset(fr?MR_N():MR_N());MRW.tcol.off=false;MRW.tcol.r=fr?1.8:1.8;
}
MR.start=()=>{
 if(!IS_MARS)return;const fr=MR.s.friend,L=MRW.lair;const st=MR.s.film&&!fr;
 if(mrRace.on)mrRaceStop();MRW.startA.visible=st&&!MR.s.crys[0];
 // réservoirs : pleins si l’épreuve est faite (ou ami)
 MRW.tanks.forEach(T=>{const full=fr||MR.s.crys[1]||MRT.tanks[T.i];T.lvl=full?1:0;T.fuel.scale.y=full?2.9:.02;T.fuel.position.y=full?.4+1.45:.41;T.g.visible=MR.s.film||fr;T.col.off=!T.g.visible;T.asking=false});
 MRW.guards.forEach(G=>{const on=st&&!MR.s.crys[1]&&!MRT.guards[G.T.i];G.st=on?'sit':'gone';G.tw=null;G.R.g.visible=on;G.R.g.position.copy(G.home)});
 if(MRW.msg){scene.remove(MRW.msg.R.g);MRW.msg=null}MRW.holo.g.visible=false;
 MRW.minis.forEach(o=>{o.done=fr||MRT.mini[o.i];o.asking=false;o.C.reset(o.C.n);o.C.g.visible=st&&!o.done;o.col.off=!o.C.g.visible});
 mrClearFight();
 if(fr)L.openDoor(true);else L.close();L.setSlots(monCrys(MR));
 mrPlace();
};
MR.busy=()=>!!(mrRace.on||MRW.tanks.some(T=>T.asking)||(MRW.msg&&MRW.msg.st==='caught')||MRW.minis.some(o=>o.asking));

/* ---------- Session 1 : cibles, carnet, mini-carte ---------- */
const mrTankNext=()=>MRW.tanks.find(T=>!MRT.tanks[T.i])||null;
const mrMiniNext=()=>MRW.minis.find(o=>!MRT.mini[o.i])||null;
MR.trials=()=>[
 {d:MR.s.crys[0],e:'⏱️',t:'La course du carburant : en glisseur dans le canyon, attrape les gouttes et passe les 3 stations',p:MRT.best?`${MRT.best} s`:''},
 {d:MR.s.crys[1],e:'⛽',t:'Remplis les 3 réservoirs de la Comète (chasse les Ronchonbots, puis compte)',p:`${MRT.tanks.filter(Boolean).length}/3`},
 {d:MR.s.crys[2],e:'📼',t:'Attrape les 3 messagers : le secret du Capitaine Grisaille',p:`${Math.min(3,MRT.msgs)}/3`}];
MR.target=()=>{
 const tr=mrTrial();
 if(tr===1){if(mrRace.on){if(mrRace.cd>0)return[car.p.x,car.p.z,'Prêt ? 3… 2… 1…'];const P0=MRW.pumps.find(P=>!P.done);
   if(P0)return[P0.x,P0.z,`Fonce vers la station ${P0.i+1} ! (💧 ${mrRace.drops}/10)`];const e=RACE_SAMPLES[MRW.S1];return[e.x,e.z,'Fonce jusqu’à l’arrivée !']}
  if(!me.car)return[car.p.x,car.p.z,'Épreuve 1 : monte sur le glisseur orange pour la course du carburant'];
  const s=RACE_SAMPLES[MRW.S0];return[s.x,s.z,'Épreuve 1 : passe sous l’arche verte du canyon pour commencer la course']}
 if(tr===2){const T=mrTankNext();if(!T)return null;if(mrGuardsOn(T.i).length)return[T.x,T.z,`Épreuve 2 : fais s’envoler les Ronchonbots assis sur le réservoir (${MRT.tanks.filter(Boolean).length}/3)`];
  return[T.px,T.pz,`Épreuve 2 : frappe le bouton de la pompe pour remplir le réservoir (${MRT.tanks.filter(Boolean).length}/3)`]}
 if(tr===3){if(MRW.msg&&MRW.msg.st==='run'&&mrNear(MRW.Z3,60))return[MRW.msg.p.x,MRW.msg.p.z,`Épreuve 3 : attrape le messager ! (${MRT.msgs}/3)`];
  return[MRW.Z3[0],MRW.Z3[1],`Épreuve 3 : va au fort de Méga-Ronchon, à l’est du camp (${MRT.msgs}/3)`]}
 return null;
};
MR.target2=()=>{const o=mrMiniNext();if(o)return[o.x,o.z,`Session 2 : fais tomber les petites tours devant le fort (${MRT.mini.filter(Boolean).length}/3)`];
 return[MRW.A[0],MRW.A[1],'Entre dans l’arène : fais tomber Méga-Ronchon !']};
MR.map=(c,tx,tz)=>{
 if(!MR.s.film)return;c.font='20px sans-serif';const tr=mrTrial();
 if(tr===1&&!mrRace.on){const s=RACE_SAMPLES[MRW.S0];c.fillText('🏁',tx(s.x),tz(s.z))}
 if(tr===1&&mrRace.on){for(const P of MRW.pumps)if(!P.done)c.fillText('⛽',tx(P.x),tz(P.z))}
 if(tr===2)for(const T of MRW.tanks)if(!MRT.tanks[T.i])c.fillText('⛽',tx(T.x),tz(T.z));
 if(tr===3&&MRW.msg)c.fillText('📼',tx(MRW.msg.p.x),tz(MRW.msg.p.z));
 if(monSession(MR)===2)for(const o of MRW.minis)if(!MRT.mini[o.i])c.fillText('🤖',tx(o.x),tz(o.z));
 c.fillText(MR.s.friend?'🤖':'😤',tx(MRW.A[0]),tz(MRW.A[1]));
};

/* ---------- Session 2 : les petites tours (combien de robots restent ?) ---------- */
function mrMiniHit(o){
 o.asking=true;const C=o.C;const n=C.count();const gone=Math.max(1,Math.min(n-1,Math.round(n*(.3+Math.random()*.35))));
 SFX.hit();MSFX.tumble();camShake=.25;
 C.collapse(n-gone);floatText('Wiii !',o.C.g.position.clone().add(new THREE.Vector3(0,3,0)),'#ffe14d');
 say(o.i===0?`Badaboum ! ${gone>1?gone+' robots sont tombés':'Un robot est tombé'}. Combien en reste-t-il dans la petite tour ? Réponds pour la faire tomber toute entière !`:'Badaboum ! Combien en reste-t-il ? Réponds pour la faire tomber !');
 setTimeout(()=>mrAskTower(`🤖 Petite tour ${MRT.mini.filter(Boolean).length+1}/3`,{before:n,gone},()=>{o.asking=false;MRT.mini[o.i]=true;save();
  C.collapse(0);MSFX.giggle();burst(C.g.position.clone().add(new THREE.Vector3(0,2,0)),0xffe14d,40,6);bigText('Strike !');o.col.off=true;
  setTimeout(()=>{o.C.g.visible=false;burst(o.C.g.position.clone().add(new THREE.Vector3(0,1,0)),0x9ff3ff,30,5);SFX.poof()},1600);
  const k=MRT.mini.filter(Boolean).length;say(k<3?`Toute la petite tour est tombée ! Les robots rigolent et s’en vont. Encore ${3-k} !`:'Les trois petites tours sont tombées ! Méga-Ronchon est furieux… Entre dans l’arène !');setObjective()}),1200);
}
MR.strike=R=>{
 if(!IS_MARS||me.monHit||fight.on)return false;const tr=mrTrial();
 if(tr===2){for(const G of MRW.guards)if(G.st==='sit'&&Math.hypot(G.home.x-me.p.x,G.home.z-me.p.z)<R+1.9){me.monHit=true;mrShoo(G,'sword');return true}
  const T=mrTankNext();if(T&&Math.hypot(T.px-me.p.x,T.pz-me.p.z)<R+1.4){me.monHit=true;mrPump(T);return true}}
 if(tr===3&&MRW.msg&&MRW.msg.st==='run'&&Math.hypot(MRW.msg.p.x-me.p.x,MRW.msg.p.z-me.p.z)<R+1.4){me.monHit=true;mrCatchMsg();return true}
 if(monSession(MR)===2){const o=mrMiniNext();if(o&&!o.asking&&Math.hypot(o.x-me.p.x,o.z-me.p.z)<R+1.8){me.monHit=true;mrMiniHit(o);return true}}
 return false;
};
MR.force=p=>{
 if(!IS_MARS)return;const tr=mrTrial();
 if(tr===2){let any=false;for(const G of MRW.guards)if(G.st==='sit'&&Math.hypot(G.home.x-p.x,G.home.z-p.z)<8.5){mrShoo(G,'force');any=true}}
 if(monSession(MR)===2&&!fight.on){const o=mrMiniNext();if(o&&!o.asking&&Math.hypot(o.x-p.x,o.z-p.z)<8)mrMiniHit(o)}
};

/* ---------- Interactions ---------- */
if(IS_MARS){
 ITEMS.push({pos:()=>{const T=mrTankNext()||MRW.tanks[0];return new THREE.Vector3(T.px,0,T.pz)},r:2.6,icon:'⛽',label:'Remplir',cond:()=>!me.car&&mrTrial()===2&&!!mrTankNext()&&!mrTankNext().asking&&monCur()===MR,act:()=>mrPump(mrTankNext())});
 ITEMS.push({pos:()=>new THREE.Vector3(MRW.A[0],0,MRW.A[1]),r:5,icon:'🤖',label:'Méga-Ronchon',cond:()=>!me.car&&MR.s.film&&!MR.s.friend&&!fight.on&&monSession(MR)===1.5,act:()=>{
  say(`Chut… Méga-Ronchon fait la sieste, tous ses robots ronflent en chœur. Son fort s’ouvrira dans ${monWaitMin(MR)} minute${monWaitMin(MR)>1?'s':''}, ou à ta prochaine visite.`);MSFX.snore()}});
 ITEMS.push({pos:()=>MRM.g.position,r:5,icon:'🤖',label:'Méga-Ronchon',cond:()=>!me.car&&MR.s.friend&&!fight.on&&!tour.on&&MRM.g.visible,act:()=>{
  MRM.wob=1;MSFX.giggle();
  say(pick(['Méga-Ronchon : « Bip bip ! Tu savais ? Pour quitter Mars, une fusée doit aller à environ 5 kilomètres par seconde. Sur Terre, il en faut 11 ! »','Méga-Ronchon : « On s’empile pour voir les étoiles. Un jour, on ira sur la Lune avec toi ! »','Méga-Ronchon : « At… at… ATCHOUM ! Oh pardon, ça chatouille d’être tout en haut ! »','Méga-Ronchon : « Bravo, Chevalier ! Tu as vu la Comète décoller ? Quel bruit ! »']))}});
}

/* ---------- Session 2 : le combat, en 3 phases ---------- */
const MRF={introT:0,bendT:0,bent:0,bolts:0,boltT:0,run:0,runT:0,up:0,said:false};
function mrClearFight(){for(const b of MRW.bolts)scene.remove(b.g);MRW.bolts.length=0;for(const r of MRW.runners)scene.remove(r.R.g);MRW.runners.length=0;MRW.ring&&(MRW.ring.visible=false)}
function mrBolt(){const g=new THREE.Group();const m=lam(0xbfc6d6,{flatShading:true});mesh(new THREE.CylinderGeometry(.5,.5,.35,6),m,0,0,0,g).rotation.x=Math.PI/2;mesh(new THREE.CylinderGeometry(.18,.18,1.4,8),lam(0x8e98ab),0,0,0,g).rotation.z=Math.PI/2;
 const h=new THREE.Mesh(new THREE.SphereGeometry(.9,10,8),glowM(0xffe14d,.25));g.add(h);return g}
let mrBeforeHit=0;
MR.fight={
 pos:()=>mrA(),rad:()=>1.9,
 hint:()=>fight.mode==='stun'?'Vite, frappe la tour avec ton épée !':fight.mode==='q'?'Réponds pour recharger ton épée':fight.mode==='intro'?'Méga-Ronchon sort de son fort…':MR.fight.phases[fight.ph].hint,
 start(){const L=MRW.lair;L.openDoor();MRM.g.visible=true;MRM.reset(MR_N());MRF.introT=0;MRW.ring.visible=true;Music.boss(true);
  say('Méga-Ronchon : « Grrr ! Ce carburant est à nous ! On veut voir les étoiles ! » Fais tomber la tour, robot par robot !',true)},
 stun(on){if(on){mrClearFight();MRW.ring.visible=true;MRM.bend=0;MSFX.giggle()}},
 ouch(){mrBeforeHit=MRM.count();const pc=MRM.pop();const n2=MR_N()>8&&MRM.count()>2?MRM.pop():null;MSFX.wiii();MSFX.clang();MRM.wob=1;
  floatText(pick(['Wiiii !','Bip bip bip !','Oh là là !']),MRM.headPos().add(new THREE.Vector3(0,1,0)),'#ffe14d')},
 upd(dt,t){
  if(fight.mode==='intro'){MRF.introT+=dt;if(MRF.introT>3)fightPhase()}
  const st=fight.mode==='stun'||fight.mode==='q';const P=MRF;
  if(fight.mode!=='stun'&&fight.mode!=='q'){const A=mrA();MRM.g.rotation.y+=angDiff(MRM.g.rotation.y,Math.atan2(me.p.x-A.x,me.p.z-A.z))*Math.min(1,dt*2)}
  MRM.anim(dt,t,{dizzy:st,bend:fight.ph===0&&fight.mode==='act'?P.bent:0,sniff:fight.ph===0&&P.bent>.5});
  if(st&&Math.random()<dt*.6)floatText(pick(['Ça tourne…','Bip… bip…','Hi hi hi !']),MRM.headPos().add(new THREE.Vector3(0,1,0)),'#ffe14d');
 },
 phases:[
  {intro:'Phase 1 : quand Méga-Ronchon se penche vers toi, souffle sur son gros nez avec ton Élan (ou chatouille-le avec ton épée) !',hint:'Quand il se penche : Élan ou épée sur son nez',nope:'Attends qu’il se penche, puis vise son nez !',
   begin(){MRF.bendT=0;MRF.bent=0},again(){MRF.bendT=0;MRF.bent=0},
   // il reste droit, se penche vers toi en grognant, reste penché (c’est le moment !), puis se redresse
   upd(dt,t){const wait=AGE()<=6?2.2:2,down=AGE()<=6?3.2:2.5,per=wait+1+down+.8;const prev=MRF.bendT;MRF.bendT=(MRF.bendT+dt)%per;const ph=MRF.bendT;
    if(prev<wait&&ph>=wait){MSFX.stomp();floatText('Grrr… je me penche !',MRM.headPos(),'#ffb35c')}
    MRF.bent=ph<wait?0:ph<wait+1?(ph-wait)*1.15:ph<wait+1+down?1.15:Math.max(0,1.15-(ph-wait-1-down)*1.5)},
   force(p){mrNoseTry(p,8)},strike(R){return mrNoseTry(me.p,R+2.2)}},
  {intro:'Phase 2 : il lance des boulons-boomerangs ! Frappe-les avec ton épée pour les lui renvoyer.',hint:'Renvoie les boulons avec ton épée',nope:'Renvoie-lui d’abord ses boulons !',
   begin(){MRF.bolts=0;MRF.boltT=1.5;mrClearFight();MRW.ring.visible=true},again(){MRF.bolts=0;MRF.boltT=1.8;mrClearFight();MRW.ring.visible=true},
   upd(dt,t){const A=mrA();MRF.boltT-=dt;const need=AGE()<=6?2:3;
    if(MRF.boltT<=0&&state==='play'&&MRW.bolts.filter(b=>b.st==='go').length<1){MRF.boltT=AGE()<=6?3.6:2.8;const g=mrBolt();const from=A.clone().add(new THREE.Vector3(0,MRM.height()*.6,0));g.position.copy(from);scene.add(g);
     const to=me.p.clone();const d=to.clone().sub(from);d.y=0;const L=d.length()||1;const sp=AGE()<=6?6:7.5;MRW.bolts.push({g,st:'go',v:new THREE.Vector3(d.x/L*sp,0,d.z/L*sp),t:0,life:L/sp+1.6,y0:from.y,dur:L/sp});MSFX.whoosh?MSFX.whoosh():SFX.swing(.6);floatText('Boulon !',from.clone(),'#bfc6d6')}
    for(let i=MRW.bolts.length-1;i>=0;i--){const b=MRW.bolts[i];b.t+=dt;b.g.rotation.x+=dt*14;
     if(b.st==='go'){b.g.position.addScaledVector(b.v,dt);const gy=H(b.g.position.x,b.g.position.z)+1;const q=Math.min(1,b.t/b.dur);b.g.position.y=lerp(b.y0,gy,q)+Math.sin(q*Math.PI)*2.5;
      if(state==='play'&&b.g.position.distanceTo(me.p.clone().add(new THREE.Vector3(0,1,0)))<1.1&&me.inv<=0){me.v.x=b.v.x*1.2;me.v.z=b.v.z*1.2;me.v.y=5;me.ground=false;me.inv=1;SFX.boing();floatText('Boing !',me.p.clone().add(new THREE.Vector3(0,2.2,0)),'#fff');scene.remove(b.g);MRW.bolts.splice(i,1);
       if(!MRF.said){MRF.said=true;say('Boing ! Frappe le boulon avec ton épée juste avant qu’il arrive !')}continue}
      if(b.t>b.life){burst(b.g.position.clone(),0xbfc6d6,10,3);scene.remove(b.g);MRW.bolts.splice(i,1)}}
     else{const tgt=A.clone().add(new THREE.Vector3(0,MRM.height()*.5,0));const d=tgt.sub(b.g.position);const L=d.length();b.g.position.addScaledVector(d.normalize(),Math.min(L,dt*18));
      if(L<1.5){scene.remove(b.g);MRW.bolts.splice(i,1);MRF.bolts++;MSFX.clang();MRM.wob=.8;burst(b.g.position.clone(),0xffe14d,30,6);floatText(`Bonk ! ${MRF.bolts}/${need}`,MRM.headPos(),'#ffe14d');
       if(MRF.bolts>=need)fightStun('Bonk ! Méga-Ronchon a la tête qui tourne ! Vite, frappe la tour avec ton épée !');else if(MRF.bolts===1)say('Bien renvoyé ! Encore '+(need-1)+' !')}}}},
   strike(R){let best=null,bd=1e9;for(const b of MRW.bolts){if(b.st!=='go')continue;const d=Math.hypot(b.g.position.x-me.p.x,b.g.position.z-me.p.z);if(d<R+1.6&&d<bd){bd=d;best=b}}
    if(!best)return false;me.monHit=true;best.st='back';SFX.hit();burst(best.g.position.clone(),0x9ff3ff,20,5);floatText('Renvoyé !',best.g.position.clone().add(new THREE.Vector3(0,1.2,0)),'#9ff3ff');return true}},
  {intro:'Phase 3 : des petits Ronchonbots courent pour remonter sur la tour ! Touche-les avant qu’ils grimpent dessus.',hint:'Arrête les petits robots avant qu’ils remontent',nope:'Arrête d’abord les petits robots qui courent !',
   begin(){MRF.run=0;MRF.runT=.8;MRF.up=0;mrClearFight();MRW.ring.visible=true},again(){MRF.run=0;MRF.runT=1;MRF.up=0;mrClearFight();MRW.ring.visible=true},
   upd(dt,t){const A=mrA();MRF.runT-=dt;const need=AGE()<=6?4:5;
    if(MRF.runT<=0&&state==='play'&&MRW.runners.length<(AGE()<=6?2:3)){MRF.runT=AGE()<=6?2.4:1.8;const R=makeRobot();const a=Math.random()*Math.PI*2;const p=A.clone().add(new THREE.Vector3(Math.sin(a)*11,0,Math.cos(a)*11));p.y=H(p.x,p.z);R.g.position.copy(p);scene.add(R.g);
     MRW.runners.push({R,p,hop:Math.random()*6});floatText('J’arrive !',p.clone().add(new THREE.Vector3(0,2.2,0)),'#ffb35c')}
    for(let i=MRW.runners.length-1;i>=0;i--){const r=MRW.runners[i];r.hop+=dt*9;if(state==='play'){const d=A.clone().sub(r.p);d.y=0;const L=d.length();const sp=AGE()<=6?1.7:2.2;if(L>.1)r.p.addScaledVector(d.normalize(),Math.min(L,dt*sp));r.p.y=H(r.p.x,r.p.z);r.R.g.rotation.y=Math.atan2(d.x,d.z);
      if(L<2.2){scene.remove(r.R.g);MRW.runners.splice(i,1);MRF.up++;MRM.wob=.5;MSFX.giggle();floatText('Hop ! Remonté !',MRM.headPos(),'#ffb35c');
       if(MRF.up>=3){MRF.up=0;MRF.run=Math.max(0,MRF.run-1);say('Trois robots sont remontés… Touche-les plus vite, avant qu’ils arrivent à la tour !')}continue}}
     r.R.g.position.set(r.p.x,r.p.y+Math.abs(Math.sin(r.hop))*.3,r.p.z);r.R.fL.position.z=.04+Math.sin(r.hop)*.15;r.R.fR.position.z=.04-Math.sin(r.hop)*.15;
     if(state==='play'&&Math.hypot(r.p.x-me.p.x,r.p.z-me.p.z)<1.4)mrRunnerPoof(r)}},
   strike(R){let best=null,bd=1e9;for(const r of MRW.runners){const d=Math.hypot(r.p.x-me.p.x,r.p.z-me.p.z);if(d<R+1.3&&d<bd){bd=d;best=r}}if(!best)return false;me.monHit=true;mrRunnerPoof(best);return true},
   force(p){for(const r of[...MRW.runners])if(Math.hypot(r.p.x-p.x,r.p.z-p.z)<8)mrRunnerPoof(r)}}
 ],
 win(done){
  mrClearFight();MRW.ring.visible=false;MRM.reset(MR_N());MRM.collapse(0);MSFX.atchoum();camShake=.6;MRW.tcol.off=true;
  setTimeout(()=>{MSFX.tumble();floatText('ATCHOUUUUM !',mrA().add(new THREE.Vector3(0,5,0)),'#ff6f61');bigText('Badaboum !')},600);
  setTimeout(()=>{MSFX.giggle();burst(mrA().add(new THREE.Vector3(0,2,0)),0xffe14d,60,7);burst(mrA().add(new THREE.Vector3(0,2,0)),0x52f06b,40,6)},1500);
  MR.s.friend=true;MR.s.date=today();SAVE.stars+=25;SAVE.rang='chevalier';save();updHUD();
  say('Méga-Ronchon (dans le tas) : « Hi hi hi ! Pardon, Chevalier… On voulait juste voir les étoiles de tout près ! Tiens, on te rend le carburant. Et on vient voir la Comète décoller ! »',true);
  setTimeout(()=>{MRM.reset(MR_N());fadeTo(()=>{const S=shipG.position;me.p.set(S.x+12,0,S.z+12);me.p.y=H(me.p.x,me.p.z);me.v.set(0,0,0);me.yaw=Math.atan2(S.x-me.p.x,S.z-me.p.z);hero.g.position.copy(me.p);if(me.car)mount(false)},()=>mrRewardFilm(done))},7000);
 }
};
function mrNoseTry(p,r){
 if(fight.mode!=='act'||fight.ph!==0||MRF.bent<.85)return false;const h=MRM.headPos();if(Math.hypot(h.x-p.x,h.z-p.z)>r)return false;me.monHit=true;
 MRF.bent=0;MRF.bendT=0;MSFX.atchoum();camShake=.5;setTimeout(()=>{MSFX.tumble();burst(h.clone(),0xffffff,40,6)},600);
 floatText('ATCHOUUUM !',h.clone().add(new THREE.Vector3(0,1.5,0)),'#ff6f61');fightStun('ATCHOUM ! Il a éternué si fort que la tour tremble ! Vite, frappe-la avec ton épée !');return true}
function mrRunnerPoof(r){const i=MRW.runners.indexOf(r);if(i<0)return;MRW.runners.splice(i,1);scene.remove(r.R.g);SFX.poof();burst(r.p.clone().add(new THREE.Vector3(0,1,0)),0xffe14d,24,5);
 MRF.run++;const need=AGE()<=6?4:5;floatText(`Pouf ! ${MRF.run}/${need}`,r.p.clone().add(new THREE.Vector3(0,2,0)),'#ffe14d');
 if(MRF.run>=need)fightStun('Plus personne pour remonter ! La tour vacille… Frappe-la avec ton épée !')}
// la question de la phase : combien de robots restent dans la tour ? (niveau normal de l’enfant)
MR.fightAsk=onOk=>{const b=mrBeforeHit||MRM.count()+1,g=Math.max(1,b-MRM.count());mrAskTower('⚡ Recharge ton épée : combien de robots ?',{before:b,gone:g},onOk)};

/* ---------- La récompense : le décollage filmé et le rang de Chevalier ---------- */
function mrRewardFilm(done){
 const v=(x,y,z)=>new THREE.Vector3(x,y,z);const S=shipG.position.clone();const y0=S.y;const C=MRM;
 const TP=S.clone().add(v(14,0,-8));TP.y=H(TP.x,TP.z);C.g.visible=true;C.g.position.copy(TP);C.g.rotation.y=Math.atan2(S.x-TP.x,S.z-TP.z);C.reset(MR_N());MRW.tcol.off=true;
 const fws=()=>{for(let i=0;i<5;i++)setTimeout(()=>{MSFX.fw();burst(S.clone().add(v((Math.random()-.5)*30,22+Math.random()*14,(Math.random()-.5)*30)),[0xff6f9f,0xffd23d,0x52f06b,0x9ff3ff,0xc77dff][i],60,10)},i*450)};
 playFilm([
  {d:4.4,on(){say('Les Ronchonbots versent le carburant dans la Comète. Glou glou glou ! Le plein est fait !');MSFX.glug();setTimeout(MSFX.glug,1200);
    MRW.tanks.forEach(T=>{T.fuel.scale.y=2.9;T.fuel.position.y=1.85})},
   upd(k,dt){const t=performance.now()/1000;C.anim(dt,t,{happy:1,wave:1});if(Math.random()<dt*6){const T=MRW.tanks[Math.floor(Math.random()*3)];burst(T.g.position.clone().add(v(0,3.6,0)),0x52f06b,6,3)}},
   cam:k=>[S.clone().add(v(-18,6,16)),S.clone().add(v(0,4,0))],snap:true},
  {d:3.6,on(){say('Vol d’essai ! Trois… deux… un…');bigText('3');MSFX.tick();setTimeout(()=>{bigText('2');MSFX.tick()},1100);setTimeout(()=>{bigText('1');MSFX.tick()},2200)},
   upd(k,dt){const t=performance.now()/1000;C.anim(dt,t,{happy:1})},
   cam:k=>[S.clone().add(v(22,4,20)),S.clone().add(v(0,10,0))],snap:true},
  {d:5,on(){flame.visible=true;SFX.rumble&&SFX.rumble(1);SFX.turbo();bigText('Décollage !');say('DÉCOLLAGE ! La Comète s’envole vers le ciel de Mars !')},
   upd(k,dt){const t=performance.now()/1000;const q=Math.max(0,k*5-.4);shipG.position.y=y0+q*q*2.2;flame.scale.set(1+Math.sin(t*40)*.08,1+Math.sin(t*33)*.15,1);
    if(k<.4&&Math.random()<.6)burst(v(S.x+(Math.random()-.5)*8,y0+.5,S.z+(Math.random()-.5)*8),0xe08a57,6,4);C.anim(dt,t,{happy:1,wave:1});film.shake=k<.5?.3:.1},
   cam:k=>[S.clone().add(v(26,3,24)),v(S.x,shipG.position.y+8,S.z)]},
  {d:4.6,on(){fws();say('Elle monte, elle monte… Pour quitter Mars, il faut aller à environ 5 kilomètres par seconde ! Sur la Terre, il en faut 11.')},
   upd(k,dt){const t=performance.now()/1000;shipG.position.y+=dt*(14+k*20);flame.scale.set(1+Math.sin(t*40)*.08,1.3+Math.sin(t*33)*.15,1)},
   cam:k=>[v(S.x+30,y0+30+k*30,S.z+40),v(S.x,shipG.position.y,S.z)]},
  {d:5.6,on(){flame.visible=false;SFX.rumble&&SFX.rumble(0);shipG.position.y=y0;SFX.win();bigText('Chevalier !');fws();setTimeout(fws,2300);
    say(`La Comète revient se poser : elle est prête pour la Lune ! Et pour ton courage, ${SAVE.name?esc(SAVE.name)+', tu deviens':'tu deviens'} Chevalier des Étoiles ! Bravo !`)},
   upd(k,dt){const t=performance.now()/1000;C.anim(dt,t,{happy:1,wave:1});hero.g.position.copy(me.p);hero.g.rotation.y=me.yaw;hero.armR.rotation.x=-2.6;hero.armR.rotation.z=Math.sin(t*6)*.2},
   cam:k=>{const a=me.yaw+Math.PI*.85+k*.6;return[me.p.clone().add(v(Math.sin(a)*7,3,Math.cos(a)*7)),me.p.clone().add(v(0,1.4,0))]},snap:true}
 ],()=>{flame.visible=false;SFX.rumble&&SFX.rumble(0);shipG.position.y=y0;mrPlace();
  showFriendCard(MR,()=>showTeaser(MR.next,()=>{done();
   say(WS.boss?'Méga-Ronchon est ton ami : il garde son fort, à l’est. La Comète a le plein : quand tu veux, monte dedans pour aller sur la Lune !':'Méga-Ronchon est ton ami ! Pour partir sur la Lune, il reste à retrouver les trois cristaux de Mars et à battre le Capitaine Grisaille.')}))});
}

/* ---------- Mise à jour ---------- */
let mrIdle=0,mrMsgT=0,mrSnoreT=0;
MR.upd=(dt,t)=>{
 if(!IS_MARS)return;const tr=mrTrial();const C=MRM;
 // les gardiens qui s’envolent
 for(const G of MRW.guards){if(G.st==='fly'&&G.tw){G.tw.t+=dt;const q=Math.min(1,G.tw.t/1.4);G.R.g.position.lerpVectors(G.tw.a,G.tw.b,q);G.R.g.position.y+=Math.sin(q*Math.PI)*6;G.R.g.rotation.x+=dt*10;if(q>=1){G.st='gone';G.R.g.visible=false}}
  else if(G.st==='sit'){G.R.b.rotation.z=Math.sin(t*2+G.j)*.1;G.R.eyeM.color.setHex(Math.hypot(G.home.x-me.p.x,G.home.z-me.p.z)<10?0xffb35c:0xfff2b0)}}
 MRW.tanks.forEach(T=>{const want=MRT.tanks[T.i]||MR.s.friend?1:0;if(T.lvl<want){T.lvl=Math.min(1,T.lvl+dt*.6)}const s=Math.max(.02,(T.lvl>0?T.lvl:0)*2.9);if(Math.abs(T.fuel.scale.y-s)>.01&&T.lvl>0){T.fuel.scale.y=s;T.fuel.position.y=.4+s/2}
  T.btn.material.color.setHex(tr===2&&!MRT.tanks[T.i]&&!mrGuardsOn(T.i).length?(Math.sin(t*6)>0?0xffe14d:0xff6f61):MRT.tanks[T.i]?0x52f06b:0x888888)});
 for(const d of MRW.drops)if(d.m.visible){d.m.rotation.y+=dt*2;d.m.position.y+=Math.sin(t*3+d.k)*.01}
 MRW.startA.visible=tr===1&&!mrRace.on;
 if(film.on)return;
 mrRaceUpd(dt);
 if(tr===1&&!mrRace.on&&me.car&&!race.on&&state==='play'&&!cut){const s=RACE_SAMPLES[MRW.S0];if(Math.hypot(car.p.x-s.x,car.p.z-s.z)<8)mrRaceStart()}
 if(tr===3){mrMsgUpd(dt);if(!MRW.msg&&MRT.msgs<3&&mrNear(MRW.Z3,45)){mrMsgT+=dt;if(mrMsgT>1.2){mrMsgT=0;mrSpawnMsg();if(MRT.msgs===0)say('Regarde ! Un Ronchonbot messager sort du fort avec un disque qui brille. Attrape-le !')}}}
 // les petites tours rigolent
 MRW.minis.forEach(o=>{if(o.C.g.visible)o.C.anim(dt,t,{})});
 if(fight.on)return;
 const L=MRW.lair;if(!MR.s.friend)L.setSlots(monCrys(MR));L.glow.material.opacity=.18+Math.sin(t*3)*.08;
 if(MR.s.film&&!MR.s.friend){const se=monSession(MR);C.anim(dt,t,{hold:se<2,dizzy:false});
  if(se===1.5){mrSnoreT+=dt;if(mrSnoreT>4&&mrNear(MRW.A,40)){mrSnoreT=0;MSFX.snore();floatText('Z z z…',C.headPos(),'#c9b8ff')}}
  else if(Math.random()<dt*.15&&mrNear(MRW.A,35))floatText(pick(['Grrr !','C’est notre carburant !','On veut les étoiles !']),C.headPos(),'#ffb35c')}
 else if(MR.s.friend){C.anim(dt,t,{happy:1,wave:mrNear(MRW.A,25)});mrIdle+=dt;if(mrIdle>15&&state==='play'&&mrNear(MRW.A,40)){mrIdle=0;MRM.wob=.6;MSFX.giggle();floatText(pick(['Coucou Chevalier !','At… atchoum !','Bip bip !']),C.headPos(),'#fff')}}
 // session 2 : une fois les petites tours tombées, on entre dans l’arène
 if(MR.s.film&&!MR.s.friend&&state==='play'&&!cut&&monSession(MR)===2&&!mrMiniNext()&&mrNear(MRW.A,14)&&!me.car)fightStart(MR);
};

/* ---------- Boss du jour : Méga-Ronchon rejoint le Professeur Tourbillon et ses amis (à tour de rôle) ---------- */
MR.daily={n:'Méga-Ronchon',e:'🤖',ball:0x52f06b,
 hello:'Méga-Ronchon : « Bip bip ! Aujourd’hui, c’est nous le boss du jour ! » Attends que la tour ait le tournis, puis frappe !',
 stun:['La tour a le tournis ! Vite, frappe !','ATCHOUM ! Il a éternué ! Maintenant !','Les robots se cognent ! Vas-y !'],win:'Méga-Ronchon s’écroule en riant : « Hi hi, bien joué, Chevalier ! »',
 hitT:'Frappe Méga-Ronchon, il a le tournis !',waitT:'Méga-Ronchon : attends qu’il ait le tournis',goT:'Va jouer avec Méga-Ronchon, le boss du jour',stepT:'Bats Méga-Ronchon, le boss du jour : frappe-le quand il a le tournis',
 G:null,make(){if(!this.G){const C=makeTower(5);C.g.scale.setScalar(.6);this.G=C}return this.G},
 upd(dt,t,phase){const C=this.G;if(!C)return;C.anim(dt,t,{dizzy:phase==='dizzy',walk:phase==='spin'||phase==='flee',happy:phase==='dizzy'});
  if(phase==='spin')C.g.rotation.y+=dt*10;else C.g.rotation.y=Math.atan2(me.p.x-tm.p.x,me.p.z-tm.p.z);
  if(phase==='dizzy'&&Math.random()<dt*.8){MSFX.giggle();floatText('Hi hi !',tm.p.clone().add(new THREE.Vector3(0,4,0)),'#ffe14d')}}};
jeuTest({MRT,MRW,MRM,MRF,mrRaceStart,mrRaceWin,mrCatchMsg,mrSpawnMsg,mrPump,mrShoo,mrMiniHit,mrNoseTry,mrRunnerPoof,mrQ,get mrMsg(){return MRW.msg}});
