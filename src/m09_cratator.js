/* ================= JOUR 9 : CRATATOR, LE CRABE DES CRATÈRES (la Lune) =================
   Personnage original : un gros crabe orange corail, la carapace tachée de petits cratères comme la Lune,
   des yeux au bout de deux tiges, une pince géante (et une toute petite), et un petit derrière tout rond.
   Gag : quand il est content (ou surpris), il claque des pinces… et se pince son propre derrière : « AÏE ! »
         Il fait alors un saut immense, au ralenti (sur la Lune, on pèse six fois moins). Un pansement apparaît.
   Annonce : Bip montre le buggy lunaire tout neuf. Cratator sort d’un trou, coupe trois roues du buggy et jongle avec,
             se pince le derrière : les roues rebondissent partout ! Il file de côté vers son grand cratère, à l’est.
   Session 1 : 🛞 les roues rebondissantes : rattraper 3 roues qui rebondissent au ralenti (une question de longueurs chacune),
               🦀 les Pinçous et le pilote automatique : chasser les 2 bébés crabes du buggy (un mot à écrire chacun),
                  puis programmer le pilote automatique (le droïde),
               🏁 la course des cratères en buggy : anneaux, 3 tremplins (sauts au ralenti), 3 chronos (questions de durées).
   Session 2 : 3 vieilles carapaces bloquent la pente du cratère (une question chacune), puis la joute en buggy :
               1. esquiver ses pinces quand il fonce  2. tourner autour de lui jusqu’au tournis  3. sauter par-dessus ses pinces
               avec les tremplins. Une question par phase.
   Récompense : le buggy lunaire pour rouler partout sur la Lune (turbo et sauts au ralenti).
   Vrai fait : sur la Lune, on pèse environ 6 fois moins que sur la Terre : les sauts durent longtemps. */

/* ---------- Bruitages ---------- */
Object.assign(MSFX,{
 clac:()=>{noise(.05,.3,3800);tone(1400,.05,'square',.08,.6);noise(.05,.28,3400,.13);tone(1250,.05,'square',.07,.6,.13)},
 aie:()=>{sweep('square',[500,1300,900],[.12,.4],.09,[900,2600,1600]);tone(1100,.25,'triangle',.08,1.4,.08)},
 vroum:()=>{sweep('sawtooth',[70,160,120],[.3,.9],.12,[300,900,500]);noise(.8,.06,600)},
 wboing:()=>{tone(180,.4,'sine',.22,.45);tone(90,.3,'triangle',.08,.6,.04)},
 crabha:()=>{for(let i=0;i<5;i++){tone(300+i*25,.1,'square',.06,1.3,i*.15);noise(.05,.1,3500,i*.15+.05)}},
 snip:()=>{noise(.06,.35,5200);tone(2200,.06,'square',.06,.5)}
});

/* ---------- Le monstre ---------- */
const CX=addMonster({id:'cratator',day:9,planet:'lune',n:'Cratator',e:'🦀',where:'La Lune · le grand cratère, à l’est',crysC:0xff9a5c,crysE:'🦀',
 why:'Il n’était pas méchant : Cratator voulait juste jouer au buggy ! Mais sur la Lune, il saute si haut qu’il se perd tout le temps dans les cratères…',
 fact:'Sur la Lune, on pèse environ 6 fois moins que sur la Terre. Alors on saute très haut, et on retombe tout doucement, comme au ralenti !',
 factMore:'C’est parce que la Lune est bien plus petite que la Terre : elle attire les objets moins fort. En 1971 et 1972, des astronautes ont roulé sur la Lune avec un vrai buggy, le Rover lunaire, aux grandes roues en grillage.',
 reward:'le buggy lunaire 🚙, pour rouler partout sur la Lune (turbo et sauts au ralenti !)',
 story:'Cratator, le crabe des cratères, a coupé trois roues du buggy lunaire ! Rattrape les roues, chasse les Pinçous, programme le pilote automatique, gagne la course des cratères… puis va jouer à la joute en buggy dans son cratère !',
 fightT:'La joute en buggy dans le cratère : 3 phases (esquiver ses pinces, le faire tourner, sauter par-dessus)',
 wakeT:'Clac clac ! Cratator s’est remis debout ! Recommence le même truc.',
 nextT:['Bravo ! Cratator change de truc… clac clac !','Super ! Il est furieux… et un peu content aussi !'],
 againT:['Ton buggy est rechargé ! Encore une fois !','Super ! Recommence le même truc !'],
 next:{id:'phasou',e:'🌗',where:'La Lune · les cratères qui brillent la nuit',txt:'Une ombre toute ronde… puis en demi-lune… puis en croissant. Elle change de forme ! Et là… elle est coincée dans un trou ! C’est Phasou…'}});
CX.s.tr=Object.assign({wheel:[false,false,false],pin:[false,false],droid:false,best:0,shell:[false,false,false],jumped:false},CX.s.tr||{});
const cxLockCar=()=>!!(IS_MOON&&(CXR.on||fight.on&&fight.m===CX));
const CXR={on:false,next:0,t:0,asking:false,said:false};
jeuTest({CX,CXR});
//==== LIEU lune ==== tout ce qui suit n’est chargé que sur ce monde ; au-dessus : ce qui sert partout (fiche du Bestiaire, cadeau, annonces)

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
function cxAsk(o,done){if(o.M&&!o.intro)o.intro=o.M.say;askQ(Object.assign({easy:false},o,{done:first=>{SAVE.stars+=first?3:1;updHUD();done&&done(first)}}))}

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
 car.air=true;car.vy=R.vy+Math.max(0,car.spd-12)*.05;R.cd=1.5;MSFX.vroum();SFX.jump();burst(car.p.clone(),0xd8d8e0,24,4);
 floatText(pick(['Wouhouuu !','Au ralenti !','Youpiii !']),car.p.clone().add(new THREE.Vector3(0,3.2,0)),'#ffe14d');
 if(!CXT.jumped){CXT.jumped=true;save();say('Au ralenti ! Sur la Lune, on pèse six fois moins que sur la Terre : le buggy retombe tout doucement !')}
}
car.onLand=vy=>{if(!IS_MOON)return;burst(car.p.clone(),0xd8d8e0,30,5);SFX.land();camShake=.2;floatText('Pouf !',car.p.clone().add(new THREE.Vector3(0,2.4,0)),'#fff')};
function cxRampsUpd(dt,t){
 if(!IS_MOON)return;
 const show=CX.s.film;
 for(const R of CXW.ramps){R.g.visible=show}
 const ar=fight.on&&fight.m===CX&&fight.ph===2;for(const R of CXW.aramps)R.g.visible=ar;
 for(const R of[...CXW.ramps,...CXW.aramps]){if(!R.g.visible)continue;R.cd=Math.max(0,R.cd-dt);R.arrows.forEach((a,k)=>a.material.opacity=.35+.6*Math.max(0,Math.sin(t*6-k*1.2)));
  if(!me.car||car.air||R.cd>0||car.spd<6||state!=='play')continue;
  const dx=car.p.x-R.x,dz=car.p.z-R.z;const lz=dx*Math.sin(R.yaw)+dz*Math.cos(R.yaw),lx=dx*Math.cos(R.yaw)-dz*Math.sin(R.yaw);
  if(Math.abs(lx)<2.7&&lz>-3.2&&lz<1.5&&Math.cos(angDiff(car.yaw,R.yaw))>.4)cxLaunch(R)}
}

/* ---------- Épreuve 1 : les roues rebondissantes ---------- */
const cxWheelNext=()=>{let best=null,bd=1e9;for(const w of CXW.wheels){if(CXT.wheel[w.i])continue;const d=Math.hypot(w.x-me.p.x,w.z-me.p.z);if(d<bd){bd=d;best=w}}return best};
function cxCatchWheel(w){
 if(!w||w.asking||CXT.wheel[w.i])return;w.asking=true;const n=CXT.wheel.filter(Boolean).length;w.h=Math.max(w.h,.2);w.vy=0;
 MSFX.wboing();SFX.ok();burst(w.g.position.clone(),0xffc23d,30,5);floatText('Attrapée !',w.g.position.clone().add(new THREE.Vector3(0,1.6,0)),'#ffc23d');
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
   if(q>=1){w.fly=null;w.asking=false;w.g.visible=false;burst(B.clone().add(new THREE.Vector3(0,1,0)),0xffc23d,30,5);SFX.mount();cxBuggyWheels();
    if(CXT.wheel.every(Boolean)&&!CX.s.crys[0])monGiveCrystal(CX,0,B.clone().add(new THREE.Vector3(0,2,0)),'Le buggy a toutes ses roues ! Mais oh… deux bébés crabes, les Pinçous, jouent dessus ! Épreuve 2 : chasse-les avec ton épée.')}
   continue}
  const show=on&&!CXT.wheel[w.i];w.g.visible=show||w.asking;w.halo.visible=show&&!w.asking;if(!show||w.asking||state!=='play')continue;
  // elle rebondit au ralenti ; si le chevalier approche, elle s’enfuit en rebondissant (mais reste dans sa zone)
  const dx=w.x-me.p.x,dz=w.z-me.p.z,d=Math.hypot(dx,dz);
  if(w.h<=0){w.h=0;const flee=d<8&&d>.01;const sp=flee?(low?2.1:3.2):1;let ang=flee?Math.atan2(dx,dz)+(Math.random()-.5)*1.2:Math.random()*Math.PI*2;
   const rx=w.x-w.cx,rz=w.z-w.cz;if(Math.hypot(rx,rz)>9)ang=Math.atan2(-rx,-rz)+(Math.random()-.5)*.8;
   w.vx=Math.sin(ang)*sp;w.vz=Math.cos(ang)*sp;w.vy=low?3.2:4.4;if(d<30){MSFX.wboing()}}
  w.vy-=3.2*dt;w.h+=w.vy*dt;w.x+=w.vx*dt;w.z+=w.vz*dt;if(w.h<0){w.h=0;burst(new THREE.Vector3(w.x,H(w.x,w.z)+.2,w.z),0xd8d8e0,6,2)}
  const gy=H(w.x,w.z);w.g.position.set(w.x,gy+.75+w.h,w.z);w.g.rotation.y=Math.atan2(w.vx,w.vz);w.spin.rotation.x+=dt*4;
  w.halo.position.set(w.x,gy+.08,w.z);w.halo.scale.setScalar(1+Math.sin(t*3)*.1);
  if(!cut&&!me.car&&w.g.position.distanceTo(me.p.clone().add(new THREE.Vector3(0,.9,0)))<1.7)cxCatchWheel(w);
 }
}

/* ---------- Épreuve 2 : les Pinçous, puis le pilote automatique ---------- */
function cxPinsPlace(){const B=CXW.BP;CXW.pins.forEach((P,i)=>{P.st=CXT.pin[i]?'gone':'hide';P.asking=false;P.x=i?CXW.CON[0]+1.2:B[0]+.3;P.z=i?CXW.CON[1]+.8:B[1]-.3;P.C.g.visible=false})}
function cxPincouHit(P){
 if(P.asking||P.st==='gone'||P.st==='bye'||CXT.pin[P.i])return;P.asking=true;P.st='ouch';const k0=CXT.pin.filter(Boolean).length;
 SFX.hit();burst(P.C.g.position.clone().add(new THREE.Vector3(0,.8,0)),0xff9a5c,24,4);cxAie(P.C,true);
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
  if(P.st==='bye'){const to=new THREE.Vector3(CXW.CA[0],0,CXW.CA[1]);const d=to.clone().sub(new THREE.Vector3(P.x,0,P.z)).normalize();P.x+=d.x*4*dt;P.z+=d.z*4*dt;P.yaw=Math.atan2(d.x,d.z)+Math.PI/2;C.anim(dt,t,{walk:1,happy:1});if(P.t>4){P.st='gone';C.g.visible=false;SFX.poof()}}
  else if(P.st==='ouch'){C.anim(dt,t,{happy:1})}
  else{const dx=P.x-me.p.x,dz=P.z-me.p.z,d=Math.hypot(dx,dz);
   if(P.st==='hide'){C.anim(dt,t,{clac:1});if(d<9&&state==='play'){P.st='run';MSFX.clac();floatText(pick(['Clac clac !','Hi hi !']),C.g.position.clone().add(new THREE.Vector3(0,1.4,0)),'#ffb35c')}}
   else if(state==='play'){// il court de côté, en zigzag, sans trop s’éloigner du buggy
    if(Math.random()<dt*.7)P.side*=-1;const away=d<7&&d>.01?Math.atan2(dx,dz):Math.atan2(B[0]-P.x,B[1]-P.z);const a=away+P.side*.9;const sp=d<7?(low?2.4:3.4):1.4;
    P.x+=Math.sin(a)*sp*dt;P.z+=Math.cos(a)*sp*dt;const rx=P.x-B[0],rz=P.z-B[1],rr=Math.hypot(rx,rz);if(rr>13){P.x=B[0]+rx/rr*13;P.z=B[1]+rz/rr*13}
    P.yaw=a+Math.PI/2;C.anim(dt,t,{walk:1,clac:1});if(Math.random()<dt*.4)MSFX.clac()}
   if(Math.random()<dt*.25&&d<25&&P.st!=='hide'){cxAie(C,false,pick(['AÏE ! Hi hi !','Ouille !']))}}
  const onBuggy=P.st==='hide'&&P.i===0;C.g.position.set(P.x,onBuggy?car.p.y+.3:H(P.x,P.z)+C.jy*0,P.z);C.g.rotation.y=P.st==='hide'?Math.atan2(me.p.x-P.x,me.p.z-P.z):P.yaw}
}
function cxConsole(){
 if(cxTrial()!==2||!CXT.pin.every(Boolean))return;
 say('Le pilote automatique aide le buggy à retrouver la piste. Programme le droïde jusqu’à l’éclair !');
 openDroid(()=>{CXT.droid=true;save();SFX.unlock();burst(CXW.con.g.position.clone().add(new THREE.Vector3(0,2,0)),0x7fe3ff,40,6);
  monGiveCrystal(CX,1,CXW.con.g.position.clone().add(new THREE.Vector3(0,2.5,0)),'Le pilote automatique marche ! Épreuve 3 : la course des cratères. Monte dans le buggy et fonce sous l’arche de départ !');setObjective()},'🦀 Pilote automatique du buggy');
}

/* ---------- Épreuve 3 : la course des cratères ---------- */
const cxGold=()=>Math.round(CXW.len/(AGE()<=6?9:12)+6);
function cxRaceStart(){
 if(CXR.on)return;CXR.on=true;CXR.next=0;CXR.t=0;CXR.asking=false;CXW.rings.forEach(r=>{r.m.visible=true;r.ic&&(r.ic.visible=true)});
 bigText('Partez !');SFX.go();MSFX.vroum();say(`Passe dans les anneaux ! Aux anneaux roses, le chrono s’arrête pour une question. Prends les tremplins pour sauter au ralenti ! Médaille d’or en moins de ${cxGold()} secondes.`);setObjective();
}
function cxRaceStation(k,then){
 CXR.asking=true;car.spd=Math.min(car.spd,6);
 cxAsk({kind:'m',M:cxQ('D',k),title:`⏱ Chrono ${k+1}/3 (arrêté à ${Math.floor(CXR.t)} s) : une question de temps`},()=>{CXR.asking=false;car.turbo=1.6;SFX.turbo();bigText('Turbo !');then&&then()});
}
function cxRaceFinish(){
 CXR.on=false;const T=Math.round(CXR.t);const gold=T<=cxGold();CXW.rings.forEach(r=>{r.m.visible=false;r.ic&&(r.ic.visible=false)});
 CXT.best=CXT.best?Math.min(CXT.best,T):T;save();SFX.win();burst(car.p.clone().add(new THREE.Vector3(0,3,0)),gold?0xffd23d:0xd8d8e0,70,8);
 bigText(gold?'Médaille d’or !':'Médaille d’argent !');toast(`🏁 ${T} secondes ${gold?'🥇':'🥈'}`);
 say(gold?`Arrivée ! ${T} secondes : médaille d’or ! Dernier chrono, une dernière question…`:`Arrivée ! ${T} secondes : médaille d’argent, bravo ! Dernière question…`);
 setTimeout(()=>cxRaceStation(2,()=>monGiveCrystal(CX,2,car.p.clone().add(new THREE.Vector3(0,3,0)),'')),1800);
}
function cxRaceUpd(dt,t){
 for(const r of CXW.rings){if(r.m.visible){r.m.rotation.z+=dt*(r.st?2:.7);if(r.ic)r.ic.position.y=H(r.x,r.z)+7+Math.sin(t*3)*.3}}
 CXW.start.visible=CXW.finish.visible=CX.s.film&&!CX.s.friend&&cxTrial()>=1;
 if(!CXR.on){
  if(cxTrial()===3&&me.car&&state==='play'&&Math.hypot(car.p.x-CXW.PATH[0][0],car.p.z-CXW.PATH[0][1])<7)cxRaceStart();return}
 if(state!=='play'||CXR.asking)return;
 if(!me.car){CXR.on=false;CXW.rings.forEach(r=>{r.m.visible=false;r.ic&&(r.ic.visible=false)});say('Tu es descendu du buggy : la course s’arrête. Remonte et repasse sous l’arche de départ !');setObjective();return}
 CXR.t+=dt;if(car.air)return;// on compte l’anneau à l’atterrissage (pas de question en plein vol)
 const R=CXW.rings[CXR.next];
 if(R){const d=Math.hypot(car.p.x-R.x,car.p.z-R.z);const N=CXW.rings[CXR.next+1];
  const pass=d<7,skip=N&&Math.hypot(car.p.x-N.x,car.p.z-N.z)<d-8;
  if(pass||skip){R.m.visible=false;if(R.ic)R.ic.visible=false;CXR.next++;if(pass){SFX.ring();SAVE.stars++;updHUD();burst(R.m.position.clone(),0xffc23d,24,4)}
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
  {d:4.4,on(){film.shake=.35;SFX.rumble&&SFX.rumble();burst(HOLE.clone().add(v(0,.5,0)),0xd8d8e0,50,6);C.g.visible=true;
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
  setTimeout(()=>{if(state==='play'&&!cut)say('Les roues rebondissent au ralenti. Suis le rayon, cours et saute pour en attraper une !')},400)});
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
 MSFX.clac();SFX.boing();burst(s.g.position.clone().add(new THREE.Vector3(0,1.5,0)),0xc9a08a,40,6);camShake=.25;floatText('BONG !',s.g.position.clone().add(new THREE.Vector3(0,3,0)),'#fff');
 if(me.car)car.spd=Math.min(car.spd,3);
 say(k0===0?'BONG ! Une vieille carapace de Cratator ! Réponds pour la retourner et ouvrir le chemin !':'BONG ! Réponds pour la retourner !');
 setTimeout(()=>cxAsk({kind:['m','sp','m'][k0],M:k0===0?cxQ('L',1):k0===2?cxQ('D',1):undefined,title:`🐚 Carapace ${k0+1}/3`},()=>{s.asking=false;CXT.shell[s.i]=true;save();SFX.ok();
  const k=CXT.shell.filter(Boolean).length;say(k<3?`Hop, retournée ! Encore ${3-k} carapace${3-k>1?'s':''}.`:'Le chemin est libre ! Descends dans le cratère avec le buggy : Cratator t’attend pour une joute !');setObjective()}),1300);
}
function cxShellsUpd(dt,t){
 const on=monSession(CX)===2&&!fight.on;
 for(const s of CXW.shells){s.g.visible=on||s.asking;if(CXT.shell[s.i]&&s.flip<1)s.flip=Math.min(1,s.flip+dt*1.5);
  s.sh.rotation.z=s.flip*Math.PI;s.g.position.y=H(s.x,s.z)+Math.sin(s.flip*Math.PI)*2.5+(s.flip>=1?.3:0);
  if(!on||s.asking||CXT.shell[s.i]||state!=='play'||cut)continue;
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
 if(CXF.cd>0)return;CXF.cd=1.2;MSFX.clac();SFX.boing();camShake=.3;const P=cxMeP();const d=P.clone().sub(CXF.p);d.y=0;d.normalize();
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
  if(state!=='play')return;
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
     const A=cxA();if(CXF.trav>=CXF.max||Math.hypot(CXF.p.x-A.x,CXF.p.z-A.z)>16){cxStripe.visible=false;burst(CXF.p.clone().add(new THREE.Vector3(0,1,0)),0xd8d8e0,40,6);camShake=.3;cxAie(CXM,true);
      fightStun('Raté ! Il glisse… et il se pince le derrière ! AÏE ! Vite, fonce sur lui avec le buggy !')}}}},
  {intro:'Phase 2 : tourne autour de Cratator avec le buggy, encore et encore, jusqu’à ce qu’il ait le tournis !',hint:'Tourne autour de Cratator jusqu’au tournis',nope:'Fais-le d’abord tourner en rond !',
   begin(){CXF.sum=0;CXF.lastA=null;CXF.half=0;CXF.st='walk';cxStripe.visible=false},again(){CXF.sum=0;CXF.lastA=null;CXF.half=0;CXF.st='walk'},
   upd(dt,t){const A=cxA();const dc=A.clone().sub(CXF.p);dc.y=0;if(dc.length()>.5){CXF.p.addScaledVector(dc.normalize(),dt*3);CXF.st='walk'}else CXF.st='spin';CXF.p.y=H(CXF.p.x,CXF.p.z);
    if(!me.car){CXF.lastA=null;return}
    const P=car.p,d=Math.hypot(P.x-CXF.p.x,P.z-CXF.p.z);if(d>17||d<3){CXF.lastA=null;return}
    const a=Math.atan2(P.x-CXF.p.x,P.z-CXF.p.z);if(CXF.lastA!==null)CXF.sum+=angDiff(CXF.lastA,a);CXF.lastA=a;
    const need=AGE()<=6?1.5:2;const h=Math.floor(Math.abs(CXF.sum)/Math.PI);
    if(h>CXF.half){CXF.half=h;SFX.ring();floatText(h%2?'Et un demi-tour !':`${h/2} tour${h>2?'s':''} !`,CXF.p.clone().add(new THREE.Vector3(0,5.2,0)),'#ffe14d')}
    if(Math.abs(CXF.sum)>=need*Math.PI*2){cxAie(CXM,false,'Ça tourne… AÏE !');fightStun('Il a le tournis… et il se pince le derrière en tournant ! Vite, fonce sur lui avec le buggy !')}}},
  {intro:'Phase 3 : Cratator lève ses pinces en bouclier ! Prends un tremplin vert et saute par-dessus ses pinces, au ralenti !',hint:'Saute par-dessus Cratator avec un tremplin vert',nope:'Ses pinces font bouclier : prends un tremplin !',
   begin(){cxStripe.visible=false;CXF.st='walk'},again(){CXF.st='walk'},
   upd(dt,t){const A=cxA();const dc=A.clone().sub(CXF.p);dc.y=0;if(dc.length()>.5)CXF.p.addScaledVector(dc.normalize(),dt*3);CXF.p.y=H(CXF.p.x,CXF.p.z);
    if(me.car&&car.air&&Math.hypot(car.p.x-CXF.p.x,car.p.z-CXF.p.z)<6){car.vy=Math.max(car.vy,4);MSFX.wboing();SFX.boing();camShake=.4;
     floatText('BOING !',CXF.p.clone().add(new THREE.Vector3(0,5,0)),'#ffe14d');cxAie(CXM,true);
     fightStun('BOING ! Le buggy rebondit sur sa carapace… Surpris, il se pince le derrière ! Fais demi-tour et fonce sur lui !')}}}
 ],
 win(done){
  cxClearFight();CXM.sq=1.6;cxAie(CXM,true,'AÏE AÏE AÏE !');MSFX.crabha();camShake=.6;const hp=CXF.p.clone().add(new THREE.Vector3(0,4,0));burst(hp,0xff9a5c,80,8);
  setTimeout(()=>{bigText('Gagné !');burst(hp,0xffd23d,60,7)},700);
  CX.s.friend=true;CX.s.date=today();SAVE.stars+=25;save();updHUD();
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
  {d:5.2,on(){SFX.power();burst(car.p.clone().add(v(0,2,0)),0xffd23d,60,6);say('Cratator te donne le buggy lunaire ! Il est à toi : roule partout sur la Lune, et prends les tremplins pour voler au ralenti !')},
   upd(k,dt){const t=performance.now()/1000;C.anim(dt,t,{happy:1});CXW.bw.forEach(w=>{w.g.visible=true;w.spin.rotation.x+=dt*4});bip.position.copy(bpos());sp.body.rotation.z=Math.sin(t*6)*.05},
   cam:k=>{const a=k*1.2+.5;return[car.p.clone().add(v(Math.sin(a)*6.5,2.6,Math.cos(a)*6.5)),car.p.clone().add(v(0,.9,0))]},snap:true},
  {d:4.2,on(){SFX.win();bigText('Cratator est ton ami !');setTimeout(()=>{cxAie(C,true,'Clac ! AÏE ! Hi hi !')},900);setTimeout(MSFX.haha,1700)},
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
 else if(CX.s.friend){C.anim(dt,t,{happy:1,wave:cxNear(CXW.LR,25)});cxIdle+=dt;if(cxIdle>14&&state==='play'&&cxNear(CXW.LR,40)){cxIdle=0;cxAie(C,true,pick(['Coucou ! AÏE !','Clac ! Hi hi !']))}}
 // session 2 : une fois les carapaces retournées, la joute commence dans le cratère (en buggy)
 if(CX.s.film&&!CX.s.friend&&state==='play'&&!cut&&monSession(CX)===2&&!cxShellNext()){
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
