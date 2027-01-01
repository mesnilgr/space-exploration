/* ================= JOUR 21 : LE GRAND ORAGE (Jupiter, station Nimbus) =================
   Personnage original : le Grand Orage, un gros nuage d'orage violet-gris, avec une tempête rouge qui tourne sur son ventre (comme la
   Grande Tache rouge), des sourcils froncés et une touffe de petits éclairs jaunes en guise de cheveux. Il gronde « Grrr… BZZZT ! ».
   Gag : il veut faire le plus gros éclair du monde… et s'électrocute lui-même : ses cheveux se dressent en pétard, il devient tout noir
   de suie et une petite fumée sort de ses oreilles (« Aïe aïe aïe ! Encore ! »). Il chipe le parapluie de Bip.
   Premier monstre d'un lieu sur gabarit : sa fiche dit apres:'grelon' (il vient le lendemain de Madame Grêlon), le noyau sait donc qu'il
   attend sur Jupiter sans charger le paquet : Bip appelle depuis les autres mondes et la galaxie affiche « Grand Orage t'attend ! ».
   Session 1 :
     🛵 la course des nuages (pas un gabarit) : sur le glisseur, passer dans 8 portes de nuage autour de la fenêtre qui montre la Grande
        Tache rouge sous la station ; 3 portes dorées posent une question de grands nombres ; esquiver les éclairs (cercle rouge, puis
        BZZZT : on rebondit en riant, jamais de mal)
     ⚡ les paratonnerres des grands nombres (gabarit 'ordre') : frapper les paratonnerres du plus petit nombre au plus grand, puis à l'envers
     ☁️ les Orageons cachés (cache-cache, pas un gabarit) : trois bébés orages cachés dans six nuages ; le détecteur de Bip bipe plus vite
        quand on s'approche ; un nuage vide éternue (« Atchoum ! »)
   Session 2 : trois boules d'éclair qui s'échappent (une question chacune), puis le combat en 3 phases :
     1. entre deux éclairs : esquiver les cercles rouges ; à la fin, il veut faire un éclair géant et s'électrocute : le frapper
     2. les boules d'éclair : lui renvoyer sa boule avec l'épée
     3. calmer la tempête : frapper les trois petits tourbillons qui tournent autour de lui
   Récompense : le bouclier anti-éclair (garde-robe, sur tous les mondes ; jamais mis d'office).
   Vrai fait : Jupiter est une planète de gaz, on ne peut pas s'y poser ; sa Grande Tache rouge est une tempête plus grande que la Terre.
   Faits relus le 29 décembre 2026 sur la page « Facts about Jupiter » de l'ESA et la page « Jupiter Facts » de la NASA. */

/* ---------- Bruitages ---------- */
Object.assign(MSFX,{
 orZap:()=>{noise(.35,.3,5200);sweep('square',[1800,300,1400,200],[.08,.16,.28],.07,[3000,800,2600,500])},
 orBoum:()=>{noise(1.4,.32,240);tone(55,1.2,'sine',.3,.4);noise(.5,.2,900,.05)},
 orGrr:()=>{sweep('sawtooth',[70,110,80,120],[.3,.6,.9],.14,[300,700,400,800]);noise(.9,.06,400)},
 orPoil:()=>{tone(300,.1,'square',.1,3);tone(900,.15,'triangle',.1,1.6,.08);tone(1500,.1,'sine',.08,1,.16)}
});

/* ---------- La fiche (le noyau sait qu'il attend sur Jupiter grâce à « apres ») ---------- */
const OR=addMonster({id:'orage',day:21,planet:'jupiter',apres:'grelon',appel:'« Grrr… BZZZT ! » Un orage gronde au-dessus des nuages de Jupiter.',
 n:'Grand Orage',e:'⛈️',where:'Jupiter · la station Nimbus',crysC:0xffe14d,crysE:'⚡',
 fact:'Jupiter est une planète de gaz : on ne peut pas s’y poser. Sa Grande Tache rouge est une tempête plus grande que la Terre.',
 reward:'le bouclier anti-éclair 🛡️ (dans ta garde-robe)',
 next:{id:'abyssou',e:'🫧',where:'Europe · la lune glacée de Jupiter',txt:'Blub, blub… Sous la glace d’Europe, une lune de Jupiter, quelqu’un fait des bulles… en forme de cœur ! C’est Abyssou, le gentil monstre sous la glace.'}});
OR.s.tr=Object.assign({r:0,e2:0,hs:[false,false,false],sp:[false,false,false]},OR.s.tr||{});

/* ---------- Récompense : le bouclier anti-éclair, sur le bras gauche, sur tous les mondes ---------- */
COSTUMES.push({id:'bouclier',slot:'bras',n:'Bouclier anti-éclair du Grand Orage',e:'🛡️'});
{const g=new THREE.Group();g.position.set(-.1,-.38,.06);g.rotation.y=-Math.PI/2;
 const d=mesh(new THREE.CylinderGeometry(.27,.27,.06,20),lam(0x5b6fd6,{emissive:0x1a2a6a}),0,0,0,g);d.rotation.x=Math.PI/2;
 mesh(new THREE.TorusGeometry(.27,.035,6,20),lam(0xffc23d,{emissive:0x5a3a00}),0,0,0,g);
 // l'éclair doré au milieu
 const b=mesh(new THREE.BoxGeometry(.07,.3,.03),glowM(0xffe14d),0,0,.05,g);b.rotation.z=.45;
 hero.armL.add(g);cosParts.bouclier=g;g.visible=Q.cos.bras==='bouclier'}
jeuTest({OR});
//==== LIEU jupiter ==== tout ce qui suit n’est chargé que sur la station Nimbus ; au-dessus : ce qui sert partout (fiche, cadeau)
Object.assign(OR,{
 why:'Il n’était pas méchant : le Grand Orage grondait parce que ses éclairs le chatouillaient… et personne ne voulait jouer avec lui ! Maintenant, il fait des éclairs de toutes les couleurs, juste pour t’amuser.',
 factMore:'La Grande Tache rouge souffle depuis plusieurs siècles, avec des vents d’environ 680 kilomètres par heure. Elle rétrécit un peu, mais elle reste plus grande que notre planète.',
 story:'Le Grand Orage, un nuage grognon qui fait des éclairs partout, a chipé le parapluie de Bip ! La course des nuages, les paratonnerres et les Orageons cachés donnent les trois cristaux qui ouvrent sa grotte, au nord-est.',
 fightT:'Le combat de l’orage : 3 phases (esquiver ses éclairs, lui renvoyer sa boule d’éclair, calmer ses tourbillons), puis le toucher quand il a le tournis',
 wakeT:'Le Grand Orage s’est rechargé ! Recommence le même truc.',
 nextT:['Bravo ! « Grrr… » Attention, il change de truc !','Super ! Dernière phase : calme la tempête !'],
 againT:['Ton épée est rechargée ! Encore une fois !','Super ! Il recommence… refais le même truc !']});
const orV=(x,y,z)=>new THREE.Vector3(x,y,z);
const orG=(x,z,h=0)=>orV(x,H(x,z)+h,z);
// les places : RC la piste des nuages (et la fenêtre sur la Grande Tache rouge), PAD le départ du glisseur, T2 les paratonnerres,
// T3 les nuages des Orageons, LR le repaire, AR l'arène devant le repaire, SC la scène du film (près de la Comète)
const ORW={RC:[0,-95],RR:28,PAD:[0,-60],T2:[90,25],T3:[-85,55],LR:[66,116],AR:[50,92],SC:[-34,-8],gates:[],clouds:[],kids:[],sparks:[],strikes:[],bolts:[]};
const ORT=OR.s.tr;
const ORS={asking:false,beepT:0,sneezeT:0,parle:false};
const ORR={on:false,warnT:0};
const ORF={p:orV(0,0,0),y:0,st:'',t:0,n:0,ball:null,miss:0,a:0,swirl:[]};
const orTrial=()=>!OR.s.film||OR.s.friend?0:!OR.s.crys[0]?1:!OR.s.crys[1]?2:!OR.s.crys[2]?3:0;
const orLv=()=>AGE()<=6?0:AGE()<=8?1:2;
const orNb=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,' ');// 1300 → « 1 300 » (affiché) ; la voix lit les chiffres collés

/* ---------- Les questions de grands nombres (sans image : essais dans tests/orage.test.mjs) ---------- */
// toujours une réponse entière qu'on tape au pavé (6 chiffres au plus) ; la phrase complète est dite après la réponse
function orGrand(lv,i){
 const k=(i+rint(0,9))%3;
 if(lv===0){
  if(k===0){const a=rint(1,9);return{txt:`10 + ${a} = ?`,say:`Dix éclairs, et encore ${a}. Combien en tout ?`,ans:10+a,full:`10 plus ${a}, ça fait ${10+a} !`,cid:'ext'}}
  if(k===1){const a=rint(2,6);return{txt:`${a} + ${a} = ?`,say:`${a} nuages, puis encore ${a} nuages. Combien en tout ?`,ans:2*a,full:`${a} plus ${a}, ça fait ${2*a} !`,cid:'ext'}}
  const a=rint(11,19);return{txt:`${a} + 1 = ?`,say:`Quel nombre vient juste après ${a} ?`,ans:a+1,full:`Après ${a}, il y a ${a+1} !`,cid:'ext'}}
 if(lv===1){
  if(k===0){const c=rint(1,9),d=rint(0,9),u=rint(0,9),n=c*100+d*10+u;return{txt:`${c}00 + ${d}0 + ${u} = ?`,say:`${c} centaines, ${d} dizaines et ${u} unités. Quel nombre ?`,ans:n,full:`${c}00 plus ${d*10} plus ${u}, ça fait ${n} !`,cid:'ext'}}
  if(k===1){const n=rint(10,89)*10;return{txt:`${n} + 100 = ?`,say:`Combien font ${n} plus 100 ?`,ans:n+100,full:`${n} plus 100, ça fait ${n+100} !`,cid:'ext'}}
  const d=rint(2,9);return{txt:`${d*10} = ? dizaines`,say:`Combien de dizaines dans ${d*10} ?`,ans:d,full:`Dans ${d*10}, il y a ${d} dizaines !`,cid:'ext'}}
 if(k===0){const m=rint(1,9),c=rint(1,9),n=m*1000+c*100;return{txt:`${orNb(m*1000)} + ${c}00 = ?`,say:`Combien font ${m*1000} plus ${c*100} ?`,ans:n,full:`${m*1000} plus ${c*100}, ça fait ${n} !`,cid:'ext'}}
 if(k===1){const a=rint(11,99);return{txt:`${a} × 100 = ?`,say:`Combien font ${a} fois 100 ?`,ans:a*100,full:`${a} fois 100, ça fait ${a*100} !`,cid:'ext'}}
 const m=rint(2,9),c=rint(1,9),n=m*1000+c*100;return{txt:`${m} milliers et ${c} centaines = ?`,say:`${m} milliers et ${c} centaines. Quel nombre ?`,ans:n,full:`${m} milliers et ${c} centaines, ça fait ${n} !`,cid:'ext'}}
// les nombres des paratonnerres : tous différents, à la portée de l'âge
function orNombres(lv,k){const[min,max]=[[1,20],[100,999],[1000,99999]][lv],s=new Set();while(s.size<k)s.add(rint(min,max));return[...s]}
function orOrdre(lv,i){const n=(lv?[4,4,5]:[3,4,4])[i],sens=i===1?-1:1;
 return{sens,bornes:orNombres(lv,n).map(v=>({lab:orNb(v),v})),
  consigne:i===0?'Le Grand Orage a chargé les paratonnerres de la station ! Frappe-les avec ton épée dans l’ordre : du plus petit nombre au plus grand.':i===1?'Maintenant à l’envers : du plus grand nombre au plus petit !':'Encore un paratonnerre de plus ! Du plus petit au plus grand.',
  court:sens<0?'du plus grand au plus petit':'du plus petit au plus grand'}}
// une question de l'épreuve : grands nombres (calcul) ou un mot choisi par le moteur (orthographe), au niveau normal de l'enfant
function orAsk(kind,title,done){ORS.asking=true;const o={kind,easy:false,title};if(kind==='g'){o.kind='m';o.M=orGrand(orLv(),rint(0,2))}
 askQ(Object.assign(o,{done:first=>{ORS.asking=false;SAVE.stars+=first?3:1;updHUD();done&&done(first)}}))}

/* ---------- Les modèles ---------- */
// la tempête rouge qui tourne (le ventre du Grand Orage, la fenêtre sur la Grande Tache rouge)
function orSpiralTex(){const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');
 const g=x.createRadialGradient(128,128,10,128,128,128);g.addColorStop(0,'#ffd9a8');g.addColorStop(.35,'#e2693c');g.addColorStop(.75,'#b2402a');g.addColorStop(1,'#e9b47c');x.fillStyle=g;x.fillRect(0,0,256,256);
 x.strokeStyle='rgba(255,236,210,.55)';x.lineWidth=7;for(let b=0;b<3;b++){x.beginPath();for(let k=0;k<120;k++){const a=k/120*Math.PI*5+b*2.1,r=6+k*1;x.lineTo(128+Math.cos(a)*r,128+Math.sin(a)*r*.75)}x.stroke()}
 return new THREE.CanvasTexture(c)}
const OR_SPI=orSpiralTex();
function makeOrage(o={}){
 const g=new THREE.Group(),B=new THREE.Group();g.add(B);
 const cl=lam(o.col||0x6a6488,{emissive:o.emi||0x221c3a}),white=lam(0xffffff,{emissive:0x555555}),black=lam(0x15131c),yel=glowM(0xffe14d);
 const body=new THREE.Group();body.position.y=2.4;B.add(body);
 for(const[x,y,z,r]of[[0,0,0,1.7],[1.4,-.3,.1,1.2],[-1.4,-.3,.1,1.2],[.8,1,-.2,1.15],[-.8,1,-.2,1.15],[0,1.4,-.3,1],[2.2,-.5,-.2,.8],[-2.2,-.5,-.2,.8],[0,-.8,.4,1.1]])mesh(new THREE.SphereGeometry(r,14,10),cl,x,y,z,body);
 // la tempête rouge du ventre
 const belly=new THREE.Mesh(new THREE.CircleGeometry(.95,28),new THREE.MeshBasicMaterial({map:OR_SPI}));belly.position.set(0,-1.05,1.42);belly.scale.set(.72,.5,1);belly.rotation.x=-.35;body.add(belly);
 const eyes=[-1,1].map(s=>{const w=mesh(new THREE.SphereGeometry(.34,14,12),white,.55*s,.45,1.45,body);w.scale.z=.6;const p=mesh(new THREE.SphereGeometry(.15,10,8),black,.55*s,.43,1.66,body);
  const br=mesh(new THREE.BoxGeometry(.5,.1,.1),black,.55*s,.86,1.55,body);br.rotation.z=-.35*s;return{p,s,br}});
 const mouth=mesh(new THREE.SphereGeometry(.22,12,8),black,0,.05,1.66,body);mouth.scale.set(1.3,.4,.5);
 // les cheveux : de petits éclairs jaunes ; en pétard après un coup de jus
 const hair=new THREE.Group();hair.position.y=2.35;body.add(hair);const meches=[];
 for(let i=0;i<7;i++){const a=(i-3)*.32,m=new THREE.Mesh(new THREE.ConeGeometry(.22,1.2,5),yel);m.position.set(Math.sin(a)*1.1,0,Math.cos(a)*.3-.1);m.userData.a=a;hair.add(m);meches.push(m)}
 const arms=[-1,1].map(s=>{const A=new THREE.Group();A.position.set(2.1*s,0,.6);body.add(A);mesh(new THREE.SphereGeometry(.42,10,8),cl,0,-.3,0,A);return A});
 const smoke=new THREE.Group();smoke.position.y=2.6;body.add(smoke);for(let i=0;i<3;i++){const s=new THREE.Mesh(new THREE.SphereGeometry(.25,8,6),new THREE.MeshBasicMaterial({color:0x555555,transparent:true,opacity:.6}));s.position.set((i-1)*.5,i*.35,0);smoke.add(s)}smoke.visible=false;
 const stars=new THREE.Group();stars.position.y=5.4;g.add(stars);stars.visible=false;for(let i=0;i<4;i++){const s=new THREE.Mesh(starGeo,starMat);s.scale.setScalar(.45);const a=i*Math.PI/2;s.position.set(Math.sin(a)*1.3,0,Math.cos(a)*1.3);stars.add(s)}
 const base=new THREE.Color(o.col||0x6a6488),suie=new THREE.Color(0x26222e),calme=new THREE.Color(0xc9c6e6);
 const E={g,B,body,belly,mouth,hair,stars,smoke,sq:0,talkT:0,zapT:0};
 E.zap=()=>{E.zapT=2.6;MSFX.orZap();MSFX.orPoil()};// le coup de jus : cheveux en pétard, tout noir de suie
 E.anim=(dt,t,o={})=>{
  E.sq=Math.max(0,E.sq-dt*2.5);E.talkT=Math.max(0,E.talkT-dt);E.zapT=Math.max(0,E.zapT-dt);const talk=o.talk||E.talkT>0,zap=E.zapT>0||o.zap;
  body.position.y=2.4+Math.sin(t*1.7)*.2+(o.laugh?Math.abs(Math.sin(t*14))*.2:0);B.rotation.z=o.dizzy?Math.sin(t*5)*.2:Math.sin(t*1.1)*.05;
  body.scale.set(1+E.sq*.2,1-E.sq*.22,1+E.sq*.2);belly.rotation.z-=dt*(o.calm?.6:2.2);
  arms.forEach((A,i)=>{const s=i?1:-1;A.rotation.z=o.wave||o.laugh||zap?s*(2.1+Math.sin(t*10+i)*.4):s*(.3+Math.sin(t*2+i)*.08)});
  mouth.scale.y=talk||o.laugh||zap?.4+Math.abs(Math.sin(t*13))*.7:.4;
  for(const m of meches){const a=m.userData.a;if(zap){m.rotation.set(0,0,-a*1.6+Math.sin(t*40+a*9)*.15);m.scale.set(1.2,1.9,1.2)}else{m.rotation.set(-.35,0,-a*1.3);m.scale.set(1,o.calm?.6:.9,1)}}
  cl.color.copy(zap?suie:o.calm?calme:base);smoke.visible=zap;smoke.position.y=2.6+(t*2%1)*.6;
  for(const e of eyes){e.br.visible=!o.calm;e.p.position.x=.55*e.s+(o.dizzy?Math.sin(t*9+e.s)*.1:0);e.p.position.y=.43+(o.dizzy?Math.cos(t*9+e.s)*.1:0)}
  stars.visible=!!o.dizzy;stars.rotation.y+=dt*3};
 E.anim(0,0);return E;
}
// le parapluie de Bip (il le chipe, puis le rend)
function makeParapluie(){const g=new THREE.Group();const t=mesh(new THREE.ConeGeometry(.9,.45,8,1,true),lam(0xff6f9f,{emissive:0x5a1030,side:THREE.DoubleSide}),0,.9,0,g);
 mesh(new THREE.CylinderGeometry(.03,.03,1.1,6),lam(0x3b2f7a),0,.35,0,g);const h=mesh(new THREE.TorusGeometry(.12,.03,6,10,Math.PI),lam(0x3b2f7a),.12,-.2,0,g);h.rotation.z=Math.PI;return g}
// un éclair : une ligne en zigzag qui brille un instant
function orBolt(a,b,col=0xfff3a0){const pts=[];const n=8;for(let k=0;k<=n;k++){const p=a.clone().lerp(b,k/n);if(k&&k<n){p.x+=(Math.random()-.5)*1.4;p.z+=(Math.random()-.5)*1.4}pts.push(p)}
 const l=new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts),new THREE.LineBasicMaterial({color:col,fog:false}));scene.add(l);ORW.bolts.push({l,t:.22})}
function orBoltsUpd(dt){for(const b of ORW.bolts){b.t-=dt;if(b.t<=0&&b.l.parent){scene.remove(b.l);b.l.geometry.dispose();b.l.material.dispose()}}ORW.bolts=ORW.bolts.filter(b=>b.t>0)}
// un cercle rouge prévient, puis BZZZT : celui qui est dedans rebondit en riant (jamais de mal)
function orStrikeMake(){const r=new THREE.Mesh(new THREE.RingGeometry(1.4,1.9,28),glowM(0xff5f7f,.75));r.rotation.x=-Math.PI/2;scene.add(r);r.visible=false;return{r,on:false,x:0,z:0,t:0,d:1}}
function orStrike(x,z,d=1.1){let s=ORW.strikes.find(s=>!s.on);if(!s){s=orStrikeMake();ORW.strikes.push(s)}Object.assign(s,{on:true,x,z,t:0,d});s.r.position.set(x,H(x,z)+.08,z);s.r.visible=true;return s}
function orStrikesUpd(dt){for(const s of ORW.strikes){if(!s.on)continue;s.t+=dt;const k=Math.min(1,s.t/s.d);s.r.scale.setScalar(1.3-k*.5);s.r.material.opacity=.4+.5*Math.abs(Math.sin(s.t*12));
 if(k>=1){s.on=false;s.r.visible=false;const y=H(s.x,s.z);orBolt(orV(s.x,y+28,s.z),orV(s.x,y,s.z));burst(orV(s.x,y+.4,s.z),0xffe14d,18,5);if(Math.random()<.6)MSFX.orZap();
  const p=me.car?car.p:me.p;if(state==='play'&&Math.hypot(p.x-s.x,p.z-s.z)<1.9){MSFX.orPoil();floatText(pick(['Bzzzt ! Ça chatouille !','Zip ! Mes cheveux !','Bzzz ! Hi hi !']),p.clone().add(orV(0,2.8,0)),'#ffe14d');
   if(me.car)car.spd*=.3;else{me.v.y=5;me.ground=false}}}}}
function orStrikesClear(){for(const s of ORW.strikes){s.on=false;s.r.visible=false}}

/* ---------- Le décor ---------- */
let ORM=null,ORP=null,ORE2=null,ORWIN=null;
{
 // la fenêtre de la station : sous la vitre, on voit tourner la Grande Tache rouge
 const c=orG(...ORW.RC,.06);ORWIN=new THREE.Mesh(new THREE.CircleGeometry(16,48),new THREE.MeshBasicMaterial({map:OR_SPI,transparent:true,opacity:.92}));ORWIN.rotation.x=-Math.PI/2;ORWIN.position.copy(c);scene.add(ORWIN);
 const cadre=new THREE.Mesh(new THREE.RingGeometry(16,17.2,48),lam(0x8f6a4a,{emissive:0x2a1a0a}));cadre.rotation.x=-Math.PI/2;cadre.position.copy(c).add(orV(0,.02,0));scene.add(cadre);
 // les 8 portes de nuage, en rond autour de la fenêtre (3 dorées posent une question)
 for(let k=0;k<8;k++){const a=(k+.5)/8*Math.PI*2,x=ORW.RC[0]+Math.sin(a)*ORW.RR,z=ORW.RC[1]+Math.cos(a)*ORW.RR,gold=k===2||k===5||k===7;
  const G=new THREE.Group();G.position.copy(orG(x,z,2.6));G.rotation.y=Math.atan2(Math.cos(a),-Math.sin(a));scene.add(G);
  const ring=new THREE.Mesh(new THREE.TorusGeometry(2.6,.45,8,24),lam(gold?0xffc23d:0xf6efe4,{emissive:gold?0x6a4a00:0x4a4038}));G.add(ring);
  for(let i=0;i<6;i++){const b=i/6*Math.PI*2;mesh(new THREE.SphereGeometry(.7,10,8),lam(0xfffaf2,{emissive:0x5a5048}),Math.cos(b)*2.7,Math.sin(b)*2.7,0,G)}
  ORW.gates.push({G,ring,x,z,k,gold})}
 // la grotte du Grand Orage
 {const f=Math.atan2(ORW.AR[0]-ORW.LR[0],ORW.AR[1]-ORW.LR[1]);OR.lair=ORW.lair=makeLair(ORW.LR[0],ORW.LR[1],f,0xc9c0ea)}
 ORM=makeOrage();scene.add(ORM.g);ORM.g.visible=false;
 ORP=makeParapluie();scene.add(ORP);ORP.visible=false;
 // les six nuages des Orageons, et les trois Orageons
 for(let i=0;i<6;i++){const a=i/6*Math.PI*2+.3,x=ORW.T3[0]+Math.sin(a)*11,z=ORW.T3[1]+Math.cos(a)*11,G=new THREE.Group();G.position.copy(orG(x,z,0));scene.add(G);
  for(let k=0;k<5;k++)mesh(new THREE.SphereGeometry(1.2+(k%2)*.5,12,9),lam(0xfff8ee,{emissive:0x5a5048}),(k-2)*.9,1.2+(k%3)*.5,(k%2)*.6,G);
  ORW.clouds.push({G,x,z,i,kid:-1,sq:0})}
 ORW.kids=[0,1,2].map(i=>{const K=makeOrage({col:[0xa9c4ff,0xffc4e4,0xc8f2c8][i],emi:[0x1a2a5a,0x5a2a48,0x1a4a2a][i]});K.g.scale.setScalar(.36);K.g.visible=false;scene.add(K.g);return{K,i,st:'hid',t:0}});
 // les trois boules d'éclair de la session 2
 ORW.sparks=[0,1,2].map(i=>{const g=new THREE.Group();const b=new THREE.Mesh(new THREE.SphereGeometry(.7,14,10),glowM(0xffe14d));g.add(b);const h=new THREE.Mesh(new THREE.SphereGeometry(1.15,12,8),glowM(0xfff6b0,.25));g.add(h);
  scene.add(g);g.visible=false;return{g,i,a:i*2.1,st:'run',t:0,dir:1}});
 // ⚡ les paratonnerres des grands nombres (gabarit)
 ORE2=gabEpreuve({mode:'ordre',centre:ORW.T2,rayon:7,n:3,nom:'Les paratonnerres',icone:'⚡',couleur:0xffe14d,fait:()=>ORT.e2,note:i=>{ORT.e2=i+1},
  fin:()=>{say('Tous les paratonnerres sont déchargés ! Et dans le dernier… un cristal !');const p=me.p.clone().add(orV(0,2.5,0));setTimeout(()=>monGiveCrystal(OR,1,p,'Épreuve 3 : les Orageons cachés dans les nuages. Suis le rayon, et écoute le détecteur de Bip !'),1300)},
  manche:i=>{const M=orOrdre(orLv(),i);ORE2.o.sens=M.sens;M.question=i===1?{kind:'m',easy:false,M:orGrand(orLv(),i),title:'⚡ Les paratonnerres'}:{kind:'sp',easy:false,title:'⚡ Les paratonnerres'};return M}});
}
OR.busy=()=>ORS.asking||!!(ORE2&&ORE2.occupe());// (seulement pendant une question : jamais pendant une épreuve entière)

/* ---------- Le film d'annonce (~21 s) ---------- */
function orIntro(){
 const v=orV,E=ORM,C=orG(...ORW.SC),t0=()=>performance.now()/1000,L=ORW.lair;let gag=0,steal=0,boum=0;
 const haut=C.clone().add(v(-6,9,-10));
 playFilm([
  {d:5,on(){ORP.visible=true;say('Bip bip ! Tu entends ? Ça gronde au-dessus de la station… J’ouvre mon parapluie, on ne sait jamais !')},
   upd(k,dt){const t=t0();bip.position.copy(C).add(v(0,2.2+Math.sin(t*3)*.12,0));bip.lookAt(C.x+4,bip.position.y,C.z+7);ORP.position.copy(bip.position).add(v(.4,.5,0));ORP.rotation.set(0,t*.5,0);
    if(k>.6&&!boum){boum=1;MSFX.orBoum();film.shake=.4}},
   cam:k=>[C.clone().add(v(4-k*1.5,3,7)),C.clone().add(v(0,2.4,0))],snap:true},
  {d:5.5,on(){E.g.visible=true;E.g.scale.setScalar(1);E.talkT=3;MSFX.orGrr();say('« Grrr… BZZZT ! » Qui descend des nuages ? C’est le Grand Orage ! Il gronde et fait des éclairs partout !');setTimeout(()=>film.on&&bigText('Le Grand Orage !'),1200)},
   upd(k,dt){const t=t0(),p=haut.clone().lerp(C.clone().add(v(-3,3,-5)),k);E.g.position.copy(p);E.g.rotation.y=Math.atan2(C.x-p.x,C.z-p.z);E.anim(dt,t,{talk:k<.5,wave:k>.5});
    if(Math.random()<dt*2.5){const a=p.clone().add(v((Math.random()-.5)*4,4,(Math.random()-.5)*4));orBolt(a,a.clone().add(v((Math.random()-.5)*6,-7,(Math.random()-.5)*6)));if(Math.random()<.5)MSFX.orZap()}orBoltsUpd(dt);
    bip.position.copy(C).add(v(0,2.2,0));ORP.position.copy(bip.position).add(v(.4,.5,0))},
   cam:k=>[C.clone().add(v(7,3,8)),ORM.g.position.clone().add(v(0,2.5,0))],snap:true},
  {d:6,on(){say('Il veut faire le plus gros éclair du monde… Il se concentre… BZZZT ! Oh non ! Il s’est électrocuté lui-même ! Ses cheveux sont en pétard !')},
   upd(k,dt){const t=t0();E.anim(dt,t,{talk:k<.3});E.g.rotation.y+=Math.sin(t*20)*dt*(k>.4?1:0);
    if(k>.4&&!gag){gag=1;E.zap();film.shake=.8;const p=E.g.position.clone().add(v(0,7,0));orBolt(p.clone().add(v(0,12,0)),p);orBolt(p.clone().add(v(2,10,1)),p);burst(p,0xffe14d,50,8);floatText('Aïe aïe aïe ! Encore !',E.g.position.clone().add(v(0,6.5,0)),'#ffe14d')}
    if(gag&&k>.75)E.zapT=Math.max(E.zapT,.2);orBoltsUpd(dt);bip.position.copy(C).add(v(0,2.2+Math.abs(Math.sin(t*8))*(gag?.3:0),0));ORP.position.copy(bip.position).add(v(.4,.5,0))},
   cam:k=>[C.clone().add(v(2,4,9)),ORM.g.position.clone().add(v(0,3,0))],snap:true},
  {d:5,on(){say('Grrr ! Il chipe le parapluie de Bip pour se protéger de ses propres éclairs ! Il file vers sa grotte, au nord-est. Suivons le rayon !')},
   upd(k,dt){const t=t0();
    if(k<.45){E.anim(dt,t,{wave:1,talk:1});const q=clamp((k-.15)/.25,0,1);ORP.position.lerpVectors(bip.position.clone().add(v(.4,.5,0)),E.g.position.clone().add(v(0,6.2,0)),q);
     if(q>=1&&!steal){steal=1;SFX.star();floatText('Hé ! Mon parapluie !',bip.position.clone().add(v(0,1.2,0)),'#ffe14d')}}
    else{const to=orG(L.front[0],L.front[1],1);E.g.position.lerp(to,Math.min(1,dt*.8));E.g.rotation.y=Math.atan2(to.x-E.g.position.x,to.z-E.g.position.z);E.anim(dt,t,{laugh:1});ORP.position.copy(E.g.position).add(v(0,6.2,0))}
    bip.position.copy(C).add(v(0,2.2+Math.abs(Math.sin(t*(steal?10:3)))*.25,0))},
   cam:k=>[C.clone().add(v(-6,4,8)),k<.45?C.clone().add(v(-1,3,-2)):ORM.g.position.clone()],snap:true}
 ],()=>{ORP.visible=false;orBoltsClear();OR.s.film=true;save();OR.start();updCam(0,true);setObjective()});
}
function orBoltsClear(){for(const b of ORW.bolts)b.t=0;orBoltsUpd(0)}
OR.intro=()=>orIntro();

/* ---------- Placement selon l'avancée ---------- */
const orHomeP=()=>{const L=ORW.lair;return orG(L.front[0]-L.fwd.z*5,L.front[1]+L.fwd.x*5)};
OR.start=()=>{
 ORS.asking=false;ORR.on=false;orStrikesClear();if(ORE2.actif)ORE2.ferme();
 if(!me.car){sp.g.visible=false;car.col.off=true}
 ORW.kids.forEach(k=>{k.st=ORT.hs[k.i]?'gone':'hid';k.K.g.visible=false});orHide();
 ORW.sparks.forEach(s=>{s.st=ORT.sp[s.i]?'gone':'run';s.g.visible=false});
 ORM.g.visible=!!OR.s.film;ORM.g.scale.setScalar(1);ORM.g.position.copy(orHomeP());
 const L=OR.lair;L.setSlots(monCrys(OR));if(OR.s.friend||monSession(OR)===2)L.openDoor(true);else L.close();
 ORW.gates.forEach(G=>G.G.visible=orTrial()===1&&G.k>=ORT.r);
};
// les Orageons pas encore trouvés se cachent dans des nuages tirés au sort
function orHide(){const libres=shuffle(ORW.clouds.slice());ORW.clouds.forEach(c=>c.kid=-1);ORW.kids.filter(k=>k.st==='hid').forEach((k,j)=>{libres[j].kid=k.i})}

/* ---------- 🛵 Épreuve 1 : la course des nuages ---------- */
function orRaceGo(){
 if(me.car||ORS.asking)return;const g=ORW.gates[Math.min(7,ORT.r)];
 car.p.set(ORW.PAD[0],H(...ORW.PAD)+.6,ORW.PAD[1]);me.yaw=Math.atan2(g.x-car.p.x,g.z-car.p.z);sp.g.visible=true;car.col.off=false;car.spd=0;car.air=false;mount(true);car.yaw=me.yaw;camYaw=me.yaw+Math.PI;
 ORR.on=true;ORR.warnT=2;ORW.gates.forEach(G=>G.G.visible=G.k>=ORT.r);
 say(ORT.r?'On reprend la course ! Passe dans la porte de nuage suivante.':'Vroum ! Passe dans les 8 portes de nuage, tout autour de la fenêtre. Les portes dorées posent une question. Et attention aux cercles rouges : un éclair va tomber !')}
function orGatePass(G){
 ORT.r=G.k+1;save();G.G.visible=false;SFX.ring();burst(G.G.position.clone(),G.gold?0xffc23d:0xffffff,24,5);SAVE.stars++;updHUD();setObjective();
 const fin=()=>{if(ORT.r<8){if(!G.gold)floatText(pick(['Wiii !','Super pilote !','Dans le nuage !']),car.p.clone().add(orV(0,2.5,0)),'#ffe14d');return}
  ORR.on=false;orStrikesClear();say('Les 8 portes ! Et regarde : le dernier nuage cachait un cristal !');const p=car.p.clone().add(orV(0,2.5,0));
  setTimeout(()=>{monGiveCrystal(OR,0,p,'Épreuve 2 : les paratonnerres des grands nombres. Suis le rayon !');if(me.car)mount(false);sp.g.visible=false;car.col.off=true},1200)};
 if(!G.gold){fin();return}
 car.spd=0;orAsk('g','🛵 La course des nuages : une porte dorée !',()=>{car.turbo=1.2;SFX.turbo();bigText('Turbo !');fin()})}
function orRaceUpd(dt){
 if(orTrial()!==1)return;
 if(ORR.on&&!me.car){ORR.on=false;orStrikesClear()}// descendu du glisseur : la course attend
 if(!ORR.on||ORS.asking||state!=='play')return;
 const G=ORW.gates[ORT.r];if(!G)return;
 if(Math.hypot(car.p.x-G.x,car.p.z-G.z)<4.6){orGatePass(G);return}
 // porte ratée : on passe à la suivante quand on en est plus près (jamais une porte dorée : sa question ne se perd pas, il faut y revenir)
 const N=ORW.gates[ORT.r+1];if(N&&!G.gold&&Math.hypot(car.p.x-N.x,car.p.z-N.z)<Math.hypot(car.p.x-G.x,car.p.z-G.z)-8){G.G.visible=false;ORT.r++;save()}
 // un éclair tombe entre la porte qu'on vise et la suivante : on le voit venir, on le contourne
 ORR.warnT-=dt;if(ORR.warnT<=0){ORR.warnT=[3.2,2.5,2][orLv()];const B=N||G,q=N?.3+Math.random()*.4:.5;orStrike(lerp(G.x,B.x,q),lerp(G.z,B.z,q),[1.6,1.35,1.2][orLv()])}
}

/* ---------- ☁️ Épreuve 3 : les Orageons cachés ---------- */
function orCloudHit(c){
 if(ORS.asking||ORS.sneezeT>0)return;c.sq=1;ORS.sneezeT=.8;
 if(c.kid<0){MSFX.sneeze();burst(c.G.position.clone().add(orV(0,2,0)),0xffffff,20,4);floatText(pick(['Atchoum ! Vide !','Pouf ! Personne !','Atchoum ! Pas ici !']),c.G.position.clone().add(orV(0,4,0)),'#fff');
  if(Math.random()<.5)say(pick(['Ce nuage est vide… il a juste éternué ! Écoute le détecteur : bip bip, plus vite quand c’est chaud.','Personne ! Le détecteur bipe plus vite près d’un Orageon.']));return}
 const k=ORW.kids[c.kid];c.kid=-1;k.st='ask';k.K.g.visible=true;k.K.g.position.copy(c.G.position).add(orV(0,1.5,1.8));k.K.zap();SFX.hit();
 const n=ORT.hs.filter(Boolean).length;floatText('Coucou !',k.K.g.position.clone().add(orV(0,3,0)),'#ffe14d');
 say(n===0?'Coucou ! Un Orageon, un bébé orage ! Il a les cheveux tout en pétard. Il rentre chez lui si tu réponds à sa question :':n===1?'Encore un Orageon ! Sa question :':'Le dernier Orageon ! Sa question :');
 setTimeout(()=>orAsk(['sp','m','sp'][n],`☁️ L’Orageon ${n+1}/3`,()=>{ORT.hs[k.i]=true;save();k.st='fly';k.t=0;SFX.star();const r=3-ORT.hs.filter(Boolean).length;
  if(r){say(`L’Orageon rentre chez son papa ! Encore ${r} à trouver.`);setObjective()}
  else{say('Les trois Orageons sont rentrés ! Le dernier t’a laissé un cristal !');const p=me.p.clone().add(orV(0,2.5,0));setTimeout(()=>monGiveCrystal(OR,2,p,''),1300)}}),1300);
}
function orCloudsUpd(dt,t){
 ORS.sneezeT=Math.max(0,ORS.sneezeT-dt);const on=orTrial()===3;
 for(const c of ORW.clouds){c.sq=Math.max(0,c.sq-dt*2);c.G.scale.set(1+c.sq*.25,1-c.sq*.2+Math.sin(t*1.3+c.i)*.03,1+c.sq*.25);
  if(on&&!ORS.asking&&state==='play'&&!me.car){const d=Math.hypot(me.p.x-c.x,me.p.z-c.z);if(d<2.6&&!c.dessus)orCloudHit(c);c.dessus=d<2.6}}
 for(const k of ORW.kids){k.t+=dt;const E=k.K;
  if(k.st==='ask'){E.g.rotation.y=Math.atan2(me.p.x-E.g.position.x,me.p.z-E.g.position.z);E.anim(dt,t,{talk:1})}
  else if(k.st==='fly'){const L=ORW.lair;E.g.position.x=lerp(E.g.position.x,L.front[0],dt*.8);E.g.position.z=lerp(E.g.position.z,L.front[1],dt*.8);E.g.position.y+=dt*3;E.anim(dt,t,{laugh:1});if(k.t>3){k.st='gone';E.g.visible=false}}
  else E.g.visible=false}
 // le détecteur de Bip : un bip de plus en plus rapide près d'un Orageon caché
 if(on&&!ORS.asking&&state==='play'){let d=1e9;for(const c of ORW.clouds)if(c.kid>=0)d=Math.min(d,Math.hypot(me.p.x-c.x,me.p.z-c.z));
  if(d<40){ORS.beepT-=dt;if(ORS.beepT<=0){ORS.beepT=clamp(d/16,.15,1.4);tone(d<5?1500:d<10?1200:900,.07,'sine',.09,1)}}}
}
function orCloudNear(R){let b=null,bd=1e9;for(const c of ORW.clouds){const d=Math.hypot(me.p.x-c.x,me.p.z-c.z);if(d<R+2.4&&d<bd){bd=d;b=c}}return b}

/* ---------- Session 2 : les boules d'éclair ---------- */
const orSparkNext=()=>{let b=null,bd=1e9;for(const s of ORW.sparks){if(s.st!=='run')continue;const d=s.g.position.distanceTo(me.p);if(d<bd){bd=d;b=s}}return b};
function orCatch(s){
 if(s.st!=='run'||ORS.asking)return;ORS.asking=true;me.monHit=true;s.st='ask';MSFX.orZap();SFX.hit();const n=ORT.sp.filter(Boolean).length;floatText('Attrapée !',s.g.position.clone().add(orV(0,1.6,0)),'#ffe14d');
 say(n===0?'Bzzz ! Tu as attrapé une boule d’éclair ! Elle se calme si tu réponds à sa question :':n===1?'Encore une boule d’éclair ! Sa question :':'La dernière boule d’éclair ! Sa question :');
 setTimeout(()=>orAsk(['m','sp','g'][n],`⚡ La boule d’éclair ${n+1}/3`,()=>{ORT.sp[s.i]=true;save();s.st='fly';s.t=0;SFX.star();const r=3-ORT.sp.filter(Boolean).length;
  if(r)say(`La boule d’éclair file dans le nuage ! Encore ${r} à attraper.`);else{SFX.unlock();say('Toutes les boules d’éclair sont calmées ! Va devant la grotte : le Grand Orage t’attend.')}setObjective()}),1200);
}
function orSparksUpd(dt,t){
 const s2=monSession(OR)===2&&!fight.on;
 for(const s of ORW.sparks){s.t+=dt;const g=s.g;
  if(s.st==='run'){g.visible=s2;if(!s2)continue;const near=Math.hypot(g.position.x-me.p.x,g.position.z-me.p.z);if(near<6&&s.t>1.5){s.dir=-s.dir;s.t=0}
   s.a+=s.dir*(near<9?[.45,.6,.75][orLv()]:.3)*dt;const p=orG(ORW.AR[0]+Math.cos(s.a)*9,ORW.AR[1]+Math.sin(s.a)*9,1.4+Math.abs(Math.sin(t*3+s.i))*.8);g.position.copy(p);g.rotation.y+=dt*4;
   if(Math.random()<dt*.6){const a=p.clone();orBolt(a,a.clone().add(orV((Math.random()-.5)*3,-1.4,(Math.random()-.5)*3)))}}
  else if(s.st==='ask'){g.visible=true}
  else if(s.st==='fly'){const L=ORW.lair;g.position.x=lerp(g.position.x,L.front[0],dt*1.3);g.position.z=lerp(g.position.z,L.front[1],dt*1.3);g.position.y+=dt*2;if(s.t>2.2){s.st='gone';g.visible=false}}
  else g.visible=false}
}

/* ---------- Cibles, carnet, mini-carte ---------- */
OR.trials=()=>[
 {d:OR.s.crys[0],e:'🛵',t:'La course des nuages : passe dans les 8 portes avec le glisseur',p:`${Math.min(8,ORT.r)}/8`},
 {d:OR.s.crys[1],e:'⚡',t:'Les paratonnerres : frappe-les dans l’ordre des nombres',p:`${ORT.e2}/3`},
 {d:OR.s.crys[2],e:'☁️',t:'Les Orageons cachés : écoute le détecteur et trouve-les dans les nuages',p:`${ORT.hs.filter(Boolean).length}/3`}];
OR.target=()=>{const tr=orTrial();if(!tr)return null;
 if(tr===1){if(!me.car)return[ORW.PAD[0],ORW.PAD[1],'Épreuve 1 · la course des nuages : monte sur le glisseur, au bord de la grande fenêtre'];const G=ORW.gates[ORT.r];return G?[G.x,G.z,`La course des nuages : passe dans la porte ${ORT.r+1}/8`]:null}
 if(tr===2)return ORE2.cible()||[ORW.T2[0],ORW.T2[1],`Épreuve 2 · ${OR.trials()[1].t} (${ORT.e2}/3)`];
 return[ORW.T3[0],ORW.T3[1],`Épreuve 3 · ${OR.trials()[2].t} (${ORT.hs.filter(Boolean).length}/3)`]};
OR.target2=()=>{const s=orSparkNext();return s?[s.g.position.x,s.g.position.z,`Session 2 : attrape les boules d’éclair avec ton épée (${ORT.sp.filter(Boolean).length}/3)`]:[ORW.AR[0],ORW.AR[1],'Va devant la grotte du Grand Orage : le combat commence !']};
OR.map=(c,tx,tz)=>{
 if(!OR.s.film)return;c.font='18px sans-serif';const tr=orTrial();
 if(tr===1){for(const G of ORW.gates)if(G.k>=ORT.r)c.fillText(G.gold?'🟡':'⚪',tx(G.x),tz(G.z));if(!me.car)c.fillText('🛵',tx(ORW.PAD[0]),tz(ORW.PAD[1]))}
 else if(tr===2){if(ORE2.actif)ORE2.carte(c,tx,tz);else c.fillText('⚡',tx(ORW.T2[0]),tz(ORW.T2[1]))}
 else if(tr===3)c.fillText('☁️',tx(ORW.T3[0]),tz(ORW.T3[1]));
 if(monSession(OR)===2)for(const s of ORW.sparks)if(s.st==='run'&&s.g.visible)c.fillText('⚡',tx(s.g.position.x),tz(s.g.position.z));
 c.font='20px sans-serif';c.fillText(OR.s.friend?'😊':'⛈️',tx(ORW.LR[0]),tz(ORW.LR[1]))};
OR.strike=R=>{
 if(me.monHit||fight.on||ORS.asking)return false;const tr=orTrial();
 if(tr===2&&ORE2.frappe(R))return true;
 if(tr===3){const c=orCloudNear(R);if(c){me.monHit=true;orCloudHit(c);return true}}
 if(monSession(OR)===2){const s=orSparkNext();if(s&&s.g.visible&&Math.hypot(s.g.position.x-me.p.x,s.g.position.z-me.p.z)<R+1.6){orCatch(s);return true}}
 return false};

/* ---------- Le combat de l'orage ---------- */
function orCamFade(){ORM.g.visible=camera.position.distanceTo(ORM.g.position.clone().add(orV(0,2.6,0)))>4.6*ORM.g.scale.x}
function orFace(){me.yaw=Math.atan2(ORF.p.x-me.p.x,ORF.p.z-me.p.z);camYaw=me.yaw+Math.PI}
function orBallClear(){if(ORF.ball){scene.remove(ORF.ball.m);ORF.ball=null}}
function orSwirlShow(on){for(const s of ORF.swirl)s.m.visible=on&&!s.calm}
function orTired(txt){ORF.st='tired';ORF.t=0;orBallClear();orSwirlShow(false);orStrikesClear();ORM.sq=1.5;fightStun(txt)}
// phase 1 : combien d'éclairs avant le grand coup de jus (selon l'âge)
const orEclairs=lv=>[4,5,6][lv];
OR.fight={
 pos:()=>ORF.p,rad:()=>2.2,
 hint:()=>fight.mode==='stun'?'Vite, frappe le Grand Orage : il a le tournis !':fight.mode==='q'?'Réponds pour recharger ton épée':fight.mode==='intro'?'Le Grand Orage sort de sa grotte en grondant…':OR.fight.phases[fight.ph].hint,
 start(){OR.lair.openDoor();ORM.g.visible=true;ORM.g.scale.setScalar(1.2);ORF.p.copy(orHomeP());ORF.y=1;ORF.t=0;ORF.st='';ORF.miss=0;orBallClear();
  if(!ORF.swirl.length)for(let i=0;i<3;i++){const m=new THREE.Mesh(new THREE.TorusGeometry(.9,.3,8,18),glowM(0xff8a55));scene.add(m);m.visible=false;ORF.swirl.push({m,i,calm:false})}
  say('Le Grand Orage : « Grrr… BZZZT ! Tu veux le parapluie ? Attention à mes éclairs ! »',true);ORM.talkT=3;MSFX.orGrr()},
 stun(on){},
 ouch(){ORM.sq=1.4;MSFX.orPoil();burst(ORF.p.clone().add(orV(0,2.6,0)),0xfff3a0,40,7);floatText(pick(['Ouille, mes cheveux !','Pouic !','Bzzz… aïe !']),ORF.p.clone().add(orV(0,5.5,0)),'#ffe14d')},
 upd(dt,t){
  if(fight.mode==='win')return;const E=ORM;orStrikesUpd(dt);orBoltsUpd(dt);
  if(fight.mode==='intro'){ORF.t+=dt;ORF.p.lerp(orG(...ORW.AR),Math.min(1,dt*1.2));ORF.y=lerp(ORF.y,2,dt);E.g.position.copy(ORF.p).setY(H(ORF.p.x,ORF.p.z)+ORF.y);E.g.rotation.y=Math.atan2(me.p.x-ORF.p.x,me.p.z-ORF.p.z);E.anim(dt,t,{talk:ORF.t<2});if(ORF.t>3.4)fightPhase();return}
  if(fight.mode==='stun'||fight.mode==='q'){ORF.y=lerp(ORF.y,0,Math.min(1,dt*3));E.g.position.copy(ORF.p).setY(H(ORF.p.x,ORF.p.z)+ORF.y);E.anim(dt,t,{dizzy:1,zap:fight.mode==='stun'&&ORF.t<1.5});E.g.rotation.y+=dt*1.5;ORF.t+=dt;orCamFade();return}
  E.g.position.copy(ORF.p).setY(H(ORF.p.x,ORF.p.z)+ORF.y);orCamFade()},
 phases:[
  {intro:'Phase 1 : entre deux éclairs ! Regarde les cercles rouges par terre et sors-en vite. À la fin, il voudra faire un éclair géant… et ça pourrait mal tourner pour lui !',hint:'Esquive les cercles rouges ; frappe-le quand il a le tournis',nope:'Attends qu’il ait le tournis !',
   begin(){ORF.st='eclairs';ORF.n=0;ORF.t=0;orFace()},again(){ORF.st='eclairs';ORF.n=0;ORF.t=0},
   upd(dt,t){const E=ORM;if(ORF.st==='geant'){ORF.t+=dt;E.anim(dt,t,{talk:1});if(ORF.t>1.6){E.zap();const p=E.g.position.clone().add(orV(0,6,0));orBolt(p.clone().add(orV(0,14,0)),p);orBolt(p.clone().add(orV(3,12,0)),p);camShake=.6;MSFX.orBoum();
      orTired('BZZZT ! Il s’est électrocuté lui-même ! Ses cheveux sont en pétard… Vite, frappe-le !')}return}
    if(ORF.st!=='eclairs')return;ORF.y=lerp(ORF.y,4,Math.min(1,dt*2));
    const a=orG(...ORW.AR),to=a.clone().sub(me.p).setY(0);if(to.length()<2)to.set(Math.sin(t*.3),0,Math.cos(t*.3));to.setLength(7);const want=me.p.clone().add(to);if(want.distanceTo(a)>14)want.sub(a).setLength(14).add(a);ORF.p.lerp(want,Math.min(1,dt*.7));
    E.anim(dt,t,{talk:Math.sin(t*2)>0,wave:1});E.g.rotation.y=Math.atan2(me.p.x-ORF.p.x,me.p.z-ORF.p.z);
    ORF.t+=dt;if(ORF.t>[1.6,1.3,1.1][orLv()]){ORF.t=0;if(ORF.n<orEclairs(orLv())){ORF.n++;const r=AGE()<=6?1.6:1;orStrike(me.p.x+(Math.random()-.5)*r*2,me.p.z+(Math.random()-.5)*r*2,[1.5,1.25,1.1][orLv()]);if(Math.random()<.5)floatText('BZZZT !',ORF.p.clone().add(orV(0,ORF.y+3,0)),'#ffe14d')}
     else if(!ORW.strikes.some(s=>s.on)){ORF.st='geant';ORF.t=0;say('Il se concentre pour faire un éclair géant… « Grrrrrrr… »',true);MSFX.orGrr()}}}},
  {intro:'Phase 2 : les boules d’éclair ! Il te lance une boule qui grésille. Renvoie-la-lui avec ton épée, juste quand elle arrive !',hint:'Renvoie sa boule d’éclair avec ton épée',nope:'Renvoie-lui sa boule !',
   begin(){ORF.st='boule';ORF.t=0;ORF.miss=0;ORF.a=Math.atan2(ORF.p.x-ORW.AR[0],ORF.p.z-ORW.AR[1]);orFace()},again(){ORF.st='boule';ORF.t=0},
   strike(R,f){const b=ORF.ball;if(!b||b.back||me.monHit)return false;if(b.m.position.distanceTo(me.p.clone().add(orV(0,1,0)))>R+1.6)return false;
    me.monHit=true;b.back=true;SFX.hit();MSFX.orZap();burst(b.m.position.clone(),0xffe14d,20,5);floatText('Renvoyée !',b.m.position.clone().add(orV(0,1.5,0)),'#ffe14d');return true},
   upd(dt,t){const E=ORM;if(ORF.st!=='boule')return;ORF.a+=dt*[.22,.28,.34][orLv()];const a=ORW.AR;ORF.p.copy(orG(a[0]+Math.sin(ORF.a)*12,a[1]+Math.cos(ORF.a)*12));ORF.y=lerp(ORF.y,1.6,Math.min(1,dt*2));
    E.g.rotation.y=Math.atan2(me.p.x-ORF.p.x,me.p.z-ORF.p.z);E.anim(dt,t,{talk:Math.sin(t*1.2)>.6});
    const b=ORF.ball;
    if(!b){ORF.t+=dt;if(ORF.t>2.2){ORF.t=0;const m=new THREE.Mesh(new THREE.SphereGeometry(.8,14,10),glowM(0xffe14d));m.position.copy(ORF.p).add(orV(0,ORF.y+2.6,0));scene.add(m);
      const sp0=(AGE()<=6?5.5:7)*(ORF.miss>=2?.75:1);ORF.ball={m,v:me.p.clone().add(orV(0,1,0)).sub(m.position).setLength(sp0),back:false,life:0};MSFX.orZap();floatText('Et hop !',ORF.p.clone().add(orV(0,ORF.y+4.5,0)),'#fff')}}
    else{b.life+=dt;b.m.scale.setScalar(1+Math.sin(t*30)*.12);if(Math.random()<dt*4){const p=b.m.position.clone();orBolt(p,p.clone().add(orV((Math.random()-.5)*2,(Math.random()-.5)*2,(Math.random()-.5)*2)))}
     if(b.back){const to=ORF.p.clone().add(orV(0,ORF.y+2.6,0));b.m.position.add(to.sub(b.m.position).setLength(Math.min(18*dt,to.length())));if(b.m.position.distanceTo(ORF.p.clone().add(orV(0,ORF.y+2.6,0)))<1.3){ORM.zap();orTired('BZZZT ! Sa propre boule d’éclair sur le nez ! Cheveux en pétard… Vite, frappe-le !')}}
     else{b.m.position.addScaledVector(b.v,dt);if(b.m.position.distanceTo(me.p.clone().add(orV(0,1,0)))<1.1){orBallClear();ORF.miss++;me.v.y=4.5;me.ground=false;MSFX.orPoil();floatText('Bzzz ! Ça chatouille !',me.p.clone().add(orV(0,2.6,0)),'#ffe14d');
       if(ORF.miss===1||ORF.miss===3)say('Presque ! Frappe la boule d’éclair avec ton épée, juste quand elle arrive tout près de toi.',true)}
      else if(b.life>6)orBallClear()}}}},
  {intro:'Phase 3 : calme la tempête ! Trois petits tourbillons tournent autour de lui. Frappe-les un par un avec ton épée !',hint:'Frappe les trois petits tourbillons',nope:'Calme d’abord ses tourbillons !',
   begin(){ORF.st='tempete';ORF.t=0;ORF.swirl.forEach(s=>s.calm=false);orSwirlShow(true);orFace()},again(){ORF.st='tempete';ORF.t=0;ORF.swirl.forEach(s=>s.calm=false);orSwirlShow(true)},
   strike(R,f){if(ORF.st!=='tempete'||me.monHit)return false;for(const s of ORF.swirl){if(s.calm)continue;const d=Math.hypot(s.m.position.x-me.p.x,s.m.position.z-me.p.z);if(d<R+1.4){me.monHit=true;s.calm=true;s.m.visible=false;SFX.hit();MSFX.pop();burst(s.m.position.clone(),0xffd9a8,24,5);floatText('Calmé !',s.m.position.clone().add(orV(0,1.5,0)),'#9ff3ff');
     const r=ORF.swirl.filter(x=>!x.calm).length;if(!r)orTired('Plus de tourbillons ! La tempête se calme… il a le tournis. Vite, frappe-le !');return true}}return false},
   upd(dt,t){const E=ORM;if(ORF.st!=='tempete')return;ORF.p.lerp(orG(...ORW.AR),Math.min(1,dt));ORF.y=lerp(ORF.y,1.5,Math.min(1,dt*2));E.g.rotation.y+=dt*2;E.anim(dt,t,{talk:1});
    ORF.a+=dt*[.6,.8,1][orLv()];ORF.swirl.forEach(s=>{const a=ORF.a+s.i*Math.PI*2/3,R=7+Math.sin(t+s.i)*1.5;s.m.position.copy(orG(ORF.p.x+Math.sin(a)*R,ORF.p.z+Math.cos(a)*R,1.6+Math.sin(t*4+s.i)*.3));s.m.rotation.set(.25,t*7,0)})}}
 ],
 win(done){
  orBallClear();orStrikesClear();orSwirlShow(false);burst(ORF.p.clone().add(orV(0,2.6,0)),0xfff3a0,90,9);setTimeout(()=>bigText('Gagné !'),700);
  OR.s.friend=true;OR.s.date=today();SAVE.stars+=25;save();updHUD();
  say('Le Grand Orage (tout doux) : « Pardon, chevalier… Mes éclairs me chatouillaient, alors je grondais. Et personne ne voulait jouer avec moi. »',true);setTimeout(()=>orRewardFilm(done),4500);
 }
};
OR.fightAsk=onOk=>orAsk(['g','sp','m'][fight.ph],'⚡ Recharge ton épée : réponds juste !',onOk);
function orRewardFilm(done){
 const v=orV,E=ORM,K=orG(...ORW.AR),t0=()=>performance.now()/1000,KP=orG(ORW.AR[0]-4,ORW.AR[1]-4);let f1=0,f2=0;
 E.g.position.copy(K).add(v(0,.6,0));E.g.scale.setScalar(1.1);me.p.copy(KP);me.v.set(0,0,0);hero.g.position.copy(KP);ORP.visible=true;
 playFilm([
  {d:6,on(){say('Le Grand Orage rend le parapluie de Bip… et regarde : le ciel s’éclaircit ! Il fait des éclairs de toutes les couleurs, juste pour s’amuser.',true)},
   upd(k,dt){const t=t0();E.anim(dt,t,{calm:1,talk:1,wave:k>.5});bip.position.copy(KP).add(v(1,2.3,1));const q=clamp((k-.3)/.3,0,1);ORP.position.lerpVectors(E.g.position.clone().add(v(0,6.2,0)),bip.position.clone().add(v(.4,.5,0)),q);
    if(q>=1&&!f1){f1=1;SFX.star();floatText('Mon parapluie !',bip.position.clone().add(v(0,1.4,0)),'#ffe14d')}
    if(Math.random()<dt*3){const a=E.g.position.clone().add(v((Math.random()-.5)*6,7,(Math.random()-.5)*6));orBolt(a,a.clone().add(v(0,5,0)),pick([0xff6f9f,0x52f06b,0x38d9f5,0xffe14d,0xc77dff]))}orBoltsUpd(dt)},
   cam:k=>[K.clone().add(v(-3,3.5,-11)),K.clone().add(v(0,3,0))],snap:true},
  {d:5.5,on(){say('Et voici ton cadeau : le bouclier anti-éclair ! Il est rangé dans ta garde-robe : mets-le quand tu veux.')},
   upd(k,dt){const t=t0();E.anim(dt,t,{calm:1,laugh:1});hero.g.position.copy(KP);if(!f2&&k>.3){f2=1;SFX.crystal();burst(KP.clone().add(v(0,1.5,0)),0x5b6fd6,50,6);floatText('🛡️ Bouclier anti-éclair !',KP.clone().add(v(0,3,0)),'#9ff3ff')}orBoltsUpd(dt)},
   cam:k=>[KP.clone().add(v(5-k*3,3,-8)),KP.clone().add(v(0,1.5,0))],snap:true}
 ],()=>{ORP.visible=false;orBoltsClear();
  // le bouclier va dans la garde-robe, sans être mis d'office
  {const prev=Q.cos.bras||null;giveCostume('bouclier');Q.cos.bras=prev;applyCostumes();save()}
  fight.on=false;OR.start();OR.lair.openDoor(true);me.p.copy(KP);hero.g.position.copy(KP);
  showFriendCard(OR,()=>showTeaser(OR.next,()=>{done();say('Le Grand Orage est ton ami ! Ton bouclier anti-éclair t’attend dans la garde-robe. Touche le Grand Orage quand tu veux pour voir ses éclairs de couleur.')}))});
}

/* ---------- Interactions ---------- */
ITEMS.push({pos:()=>orV(ORW.PAD[0],0,ORW.PAD[1]),r:5,icon:'🛵',label:'Monter',cond:()=>orTrial()===1&&!me.car&&!ORS.asking&&!fight.on,act:()=>orRaceGo()});
ITEMS.push({pos:()=>ORM.g.position,r:6,icon:'⛈️',label:'Grand Orage',cond:()=>!me.car&&!!OR.s.film&&!OR.s.friend&&!fight.on&&monSession(OR)===1.5,act:()=>{
 say(`Chut… Le Grand Orage fait la sieste, le parapluie de Bip sur la tête. Sa grotte s’ouvrira dans ${monWaitMin(OR)} minute${monWaitMin(OR)>1?'s':''}, ou à ta prochaine visite.`);MSFX.snore()}});
ITEMS.push({pos:()=>ORM.g.position,r:6,icon:'🌈',label:'Éclairs',cond:()=>!me.car&&OR.s.friend&&!fight.on&&!tour.on&&ORM.g.visible,act:()=>{ORM.sq=1;ORM.talkT=2;MSFX.orGrr();
 for(let i=0;i<6;i++)setTimeout(()=>{const a=ORM.g.position.clone().add(orV((Math.random()-.5)*8,7,(Math.random()-.5)*8));orBolt(a,a.clone().add(orV(0,6,0)),pick([0xff6f9f,0x52f06b,0x38d9f5,0xffe14d,0xc77dff]));MSFX.pop()},i*250);
 say(pick(['Le Grand Orage : « Tu savais ? Jupiter est si grosse que plus de 1 300 Terres tiendraient dedans ! »','Le Grand Orage : « Regarde mes éclairs de toutes les couleurs ! »','Le Grand Orage : « La Grande Tache rouge, c’est ma cousine : une tempête plus grande que la Terre ! »']),true)}});

/* ---------- Mise à jour ---------- */
OR.upd=(dt,t)=>{
 if(film.on)return;orBoltsUpd(dt);if(!(fight.on&&fight.m===OR))orStrikesUpd(dt);
 ORWIN.rotation.z+=dt*.05;
 const tr=orTrial();ORW.gates.forEach(G=>{G.G.visible=tr===1&&G.k>=ORT.r;if(G.G.visible)G.ring.rotation.z+=dt*(G.gold?1.5:.4)});
 orRaceUpd(dt);orCloudsUpd(dt,t);orSparksUpd(dt,t);
 // l'épreuve des paratonnerres s'ouvre quand le chevalier arrive : Bip dit alors la consigne
 if(tr===2&&!ORE2.actif&&!ORS.asking&&state==='play'&&!cut&&Math.hypot(me.p.x-ORW.T2[0],me.p.z-ORW.T2[1])<26)ORE2.ouvre();
 if(ORE2.actif)ORE2.upd(dt,t);
 if(tr===3&&!ORS.parle&&state==='play'&&!cut&&Math.hypot(me.p.x-ORW.T3[0],me.p.z-ORW.T3[1])<24){ORS.parle=true;say('Trois Orageons, des bébés orages, se cachent dans ces nuages ! Écoute mon détecteur : bip… bip… plus vite quand tu es tout près. Touche le bon nuage avec ton épée, ou marche dedans !')}
 if(fight.on&&fight.m===OR)return;const L=OR.lair,M=ORM;if(!OR.s.friend)L.setSlots(monCrys(OR));L.glow.material.opacity=.18+Math.sin(t*3)*.08;
 const near=me.p.distanceTo(M.g.position)<30,se=monSession(OR);M.g.visible=!!OR.s.film;
 if(OR.s.friend){const a=t*.4,c=orHomeP();M.g.position.copy(c).add(orV(Math.sin(a)*3,.8,Math.cos(a)*3));M.g.rotation.y=a+Math.PI/2;M.anim(dt,t,{calm:1,laugh:near&&Math.sin(t*.7)>.6})}
 else if(OR.s.film){const c=orHomeP();M.g.position.copy(c).add(orV(0,.4,0));
  if(se===1.5){M.anim(dt,t,{});if(near&&Math.random()<dt*.3){MSFX.snore();floatText('Z z z…',M.g.position.clone().add(orV(0,6,0)),'#fff')}}
  else{M.g.rotation.y=Math.sin(t*.5)*.8;M.anim(dt,t,{talk:Math.sin(t*.9)>.7});if(near&&Math.random()<dt*.5){const a=M.g.position.clone().add(orV((Math.random()-.5)*4,4,(Math.random()-.5)*4));orBolt(a,a.clone().add(orV((Math.random()-.5)*5,-5,(Math.random()-.5)*5)))}
   // de temps en temps, il s'électrocute encore tout seul (le gag revient)
   if(near&&ORM.zapT<=0&&Math.random()<dt*.04){ORM.zap();floatText('Aïe ! Encore !',M.g.position.clone().add(orV(0,6.5,0)),'#ffe14d')}}}
 if(OR.s.film&&!OR.s.friend&&state==='play'&&!cut&&se===2&&!orSparkNext()&&!ORS.asking&&!ORW.sparks.some(s=>s.st==='fly'||s.st==='ask')&&Math.hypot(me.p.x-ORW.AR[0],me.p.z-ORW.AR[1])<12)fightStart(OR);
};

/* ---------- Boss du jour : le Grand Orage rejoint les boss de la station Nimbus (à tour de rôle avec le Professeur Tourbillon) ---------- */
OR.daily={n:'le Grand Orage',e:'⛈️',ball:0xffe14d,
 hello:'Le Grand Orage : « Boss du jour ! Grrr… BZZZT ! » Frappe-le quand il a le tournis !',
 stun:['Le Grand Orage a le tournis ! Vite, frappe !','Il s’est électrocuté tout seul ! Maintenant !','Cheveux en pétard : vas-y !'],win:'Le Grand Orage fait un éclair arc-en-ciel : « Bravo, chevalier ! »',
 hitT:'Frappe le Grand Orage, il a le tournis !',waitT:'Le Grand Orage : attends qu’il ait le tournis',goT:'Va jouer avec le Grand Orage, le boss du jour',stepT:'Bats le Grand Orage, le boss du jour : frappe-le quand il a le tournis',
 G:null,make(){if(!this.G){const E=makeOrage();E.g.scale.setScalar(.7);this.G=E}return this.G},
 upd(dt,t,phase){const E=this.G;if(!E)return;E.anim(dt,t,{dizzy:phase==='dizzy',zap:phase==='dizzy',talk:phase!=='dizzy'&&Math.sin(t*2)>.5});
  if(phase==='spin')E.g.rotation.y+=dt*9;else E.g.rotation.y=Math.atan2(me.p.x-tm.p.x,me.p.z-tm.p.z)}};
jeuTest({ORT,ORW,ORF,ORS,ORR,get ORM(){return ORM},get ORE2(){return ORE2},get orTrial(){return orTrial()},orGrand,orOrdre,orNombres,orRaceGo,orGatePass,orCloudHit,orCatch,orAsk});
