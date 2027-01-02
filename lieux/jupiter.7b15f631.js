// Construit par outils/construire.mjs à partir de src/ (commentaires retirés) : ne pas modifier à la main. Lieu « jupiter ».
export default async function(NOYAU){
const {$,AGE,H,ITEMS,MSFX,OR,Q,RO,THREE,applyCostumes,askQ,bigText,bip,burst,camera,car,clamp,fight,fightPhase,fightStart,fightStun,film,floatText,gabEpreuve,giveCostume,glowM,hero,jeuTest,lam,lerp,lieuRaconte,makeLair,me,mesh,monCrys,monGiveCrystal,monSession,monWaitMin,mount,pick,playFilm,rint,roQ,roRoue,save,say,scene,setObjective,showFriendCard,showTeaser,shuffle,sp,starGeo,starMat,tm,today,tone,tour,updCam,updHUD}=NOYAU;

lieuRaconte({
 histoire:'La station Nimbus flotte au-dessus des nuages de Jupiter, la plus grosse planète. Un orage grognon gronde et fait des éclairs partout… deviens son ami !',
 bienvenue:[
  `Bip bip ! Bienvenue à la station Nimbus${NOYAU.SAVE.name?', '+NOYAU.SAVE.name:''} ! Jupiter est faite de gaz : on ne peut pas s’y poser. Alors on flotte au-dessus de ses nuages !`,
  'La station Nimbus est inventée pour le jeu. Mais Jupiter, sa Grande Tache rouge et ses lunes sont vraies. Explore et lis les balises bleues !'],
 faits:[
  {t:'La plus grosse planète',e:'🪐',s:'Jupiter est la plus grosse planète du système solaire.',m:'Plus de 1 300 Terres tiendraient dans une boule de la taille de Jupiter.'},
  {t:'Pas de sol',e:'☁️',s:'Jupiter est une géante faite surtout de gaz : elle n’a pas de vrai sol.',m:'Son air est fait surtout d’hydrogène et d’hélium. C’est pour cela que, dans le jeu, la station est inventée.'},
  {t:'La Grande Tache rouge',e:'🌀',s:'La Grande Tache rouge est une énorme tempête, plus grande que la Terre.',m:'Elle souffle depuis plusieurs siècles. Elle rétrécit un peu, mais elle reste plus grande que notre planète.'},
  {t:'Un vent terrible',e:'💨',s:'Dans la Grande Tache rouge, le vent souffle à environ 680 kilomètres par heure.',m:'C’est bien plus rapide qu’une voiture sur l’autoroute, et même qu’un train très rapide.'},
  {t:'Une journée courte',e:'⏰',s:'Sur Jupiter, une journée dure moins de 10 heures.',m:'C’est la planète qui tourne le plus vite sur elle-même. Ses journées sont les plus courtes du système solaire.'},
  {t:'Une longue année',e:'📅',s:'Jupiter met environ 12 ans à faire le tour du Soleil.',m:'Un enfant de 12 ans sur la Terre n’aurait qu’un an sur Jupiter !'},
  {t:'Tout est plus lourd',e:'🏋️',s:'Sur Jupiter, tout pèserait environ deux fois et demie plus lourd que sur la Terre.',m:'Dans le jeu aussi, sur la station, tu sautes un peu moins haut.'},
  {t:'Les quatre grandes lunes',e:'🌕',s:'Io, Europe, Ganymède et Callisto sont les quatre plus grosses lunes de Jupiter.',m:'La sonde Juice doit arriver près de Jupiter en 2031 pour étudier ses lunes glacées.'}]
});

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
const ORW={RC:[0,-95],RR:28,PAD:[0,-60],T2:[90,25],T3:[-85,55],LR:[66,116],AR:[50,92],SC:[-34,-8],gates:[],clouds:[],kids:[],sparks:[],strikes:[],bolts:[]};
const ORT=OR.s.tr;
const ORS={asking:false,beepT:0,sneezeT:0,parle:false};
const ORR={on:false,warnT:0};
const ORF={p:orV(0,0,0),y:0,st:'',t:0,n:0,ball:null,miss:0,a:0,swirl:[]};
const orTrial=()=>!OR.s.film||OR.s.friend?0:!OR.s.crys[0]?1:!OR.s.crys[1]?2:!OR.s.crys[2]?3:0;
const orLv=()=>AGE()<=6?0:AGE()<=8?1:2;
const orNb=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,' ');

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
function orNombres(lv,k){const[min,max]=[[1,20],[100,999],[1000,99999]][lv],s=new Set();while(s.size<k)s.add(rint(min,max));return[...s]}
function orOrdre(lv,i){const n=(lv?[4,4,5]:[3,4,4])[i],sens=i===1?-1:1;
 return{sens,bornes:orNombres(lv,n).map(v=>({lab:orNb(v),v})),
  consigne:i===0?'Le Grand Orage a chargé les paratonnerres de la station ! Frappe-les avec ton épée dans l’ordre : du plus petit nombre au plus grand.':i===1?'Maintenant à l’envers : du plus grand nombre au plus petit !':'Encore un paratonnerre de plus ! Du plus petit au plus grand.',
  court:sens<0?'du plus grand au plus petit':'du plus petit au plus grand'}}
function orAsk(kind,title,done){ORS.asking=true;const o={kind,easy:false,title};if(kind==='g'){o.kind='m';o.M=orGrand(orLv(),rint(0,2))}
 askQ(Object.assign(o,{done:first=>{ORS.asking=false;NOYAU.SAVE.stars+=first?3:1;updHUD();done&&done(first)}}))}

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
 const belly=new THREE.Mesh(new THREE.CircleGeometry(.95,28),new THREE.MeshBasicMaterial({map:OR_SPI}));belly.position.set(0,-1.05,1.42);belly.scale.set(.72,.5,1);belly.rotation.x=-.35;body.add(belly);
 const eyes=[-1,1].map(s=>{const w=mesh(new THREE.SphereGeometry(.34,14,12),white,.55*s,.45,1.45,body);w.scale.z=.6;const p=mesh(new THREE.SphereGeometry(.15,10,8),black,.55*s,.43,1.66,body);
  const br=mesh(new THREE.BoxGeometry(.5,.1,.1),black,.55*s,.86,1.55,body);br.rotation.z=-.35*s;return{p,s,br}});
 const mouth=mesh(new THREE.SphereGeometry(.22,12,8),black,0,.05,1.66,body);mouth.scale.set(1.3,.4,.5);
 const hair=new THREE.Group();hair.position.y=2.35;body.add(hair);const meches=[];
 for(let i=0;i<7;i++){const a=(i-3)*.32,m=new THREE.Mesh(new THREE.ConeGeometry(.22,1.2,5),yel);m.position.set(Math.sin(a)*1.1,0,Math.cos(a)*.3-.1);m.userData.a=a;hair.add(m);meches.push(m)}
 const arms=[-1,1].map(s=>{const A=new THREE.Group();A.position.set(2.1*s,0,.6);body.add(A);mesh(new THREE.SphereGeometry(.42,10,8),cl,0,-.3,0,A);return A});
 const smoke=new THREE.Group();smoke.position.y=2.6;body.add(smoke);for(let i=0;i<3;i++){const s=new THREE.Mesh(new THREE.SphereGeometry(.25,8,6),new THREE.MeshBasicMaterial({color:0x555555,transparent:true,opacity:.6}));s.position.set((i-1)*.5,i*.35,0);smoke.add(s)}smoke.visible=false;
 const stars=new THREE.Group();stars.position.y=5.4;g.add(stars);stars.visible=false;for(let i=0;i<4;i++){const s=new THREE.Mesh(starGeo,starMat);s.scale.setScalar(.45);const a=i*Math.PI/2;s.position.set(Math.sin(a)*1.3,0,Math.cos(a)*1.3);stars.add(s)}
 const base=new THREE.Color(o.col||0x6a6488),suie=new THREE.Color(0x26222e),calme=new THREE.Color(0xc9c6e6);
 const E={g,B,body,belly,mouth,hair,stars,smoke,sq:0,talkT:0,zapT:0};
 E.zap=()=>{E.zapT=2.6;MSFX.orZap();MSFX.orPoil()};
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
function makeParapluie(){const g=new THREE.Group();const t=mesh(new THREE.ConeGeometry(.9,.45,8,1,true),lam(0xff6f9f,{emissive:0x5a1030,side:THREE.DoubleSide}),0,.9,0,g);
 mesh(new THREE.CylinderGeometry(.03,.03,1.1,6),lam(0x3b2f7a),0,.35,0,g);const h=mesh(new THREE.TorusGeometry(.12,.03,6,10,Math.PI),lam(0x3b2f7a),.12,-.2,0,g);h.rotation.z=Math.PI;return g}
function orBolt(a,b,col=0xfff3a0){const pts=[];const n=8;for(let k=0;k<=n;k++){const p=a.clone().lerp(b,k/n);if(k&&k<n){p.x+=(Math.random()-.5)*1.4;p.z+=(Math.random()-.5)*1.4}pts.push(p)}
 const l=new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts),new THREE.LineBasicMaterial({color:col,fog:false}));scene.add(l);ORW.bolts.push({l,t:.22})}
function orBoltsUpd(dt){for(const b of ORW.bolts){b.t-=dt;if(b.t<=0&&b.l.parent){scene.remove(b.l);b.l.geometry.dispose();b.l.material.dispose()}}ORW.bolts=ORW.bolts.filter(b=>b.t>0)}
function orStrikeMake(){const r=new THREE.Mesh(new THREE.RingGeometry(1.4,1.9,28),glowM(0xff5f7f,.75));r.rotation.x=-Math.PI/2;scene.add(r);r.visible=false;return{r,on:false,x:0,z:0,t:0,d:1}}
function orStrike(x,z,d=1.1){let s=ORW.strikes.find(s=>!s.on);if(!s){s=orStrikeMake();ORW.strikes.push(s)}Object.assign(s,{on:true,x,z,t:0,d});s.r.position.set(x,H(x,z)+.08,z);s.r.visible=true;return s}
function orStrikesUpd(dt){for(const s of ORW.strikes){if(!s.on)continue;s.t+=dt;const k=Math.min(1,s.t/s.d);s.r.scale.setScalar(1.3-k*.5);s.r.material.opacity=.4+.5*Math.abs(Math.sin(s.t*12));
 if(k>=1){s.on=false;s.r.visible=false;const y=H(s.x,s.z);orBolt(orV(s.x,y+28,s.z),orV(s.x,y,s.z));burst(orV(s.x,y+.4,s.z),0xffe14d,18,5);if(Math.random()<.6)MSFX.orZap();
  const p=me.car?car.p:me.p;if(NOYAU.state==='play'&&Math.hypot(p.x-s.x,p.z-s.z)<1.9){MSFX.orPoil();floatText(pick(['Bzzzt ! Ça chatouille !','Zip ! Mes cheveux !','Bzzz ! Hi hi !']),p.clone().add(orV(0,2.8,0)),'#ffe14d');
   if(me.car)car.spd*=.3;else{me.v.y=5;me.ground=false}}}}}
function orStrikesClear(){for(const s of ORW.strikes){s.on=false;s.r.visible=false}}

let ORM=null,ORP=null,ORE2=null,ORWIN=null;
{
 const c=orG(...ORW.RC,.06);ORWIN=new THREE.Mesh(new THREE.CircleGeometry(16,48),new THREE.MeshBasicMaterial({map:OR_SPI,transparent:true,opacity:.92}));ORWIN.rotation.x=-Math.PI/2;ORWIN.position.copy(c);scene.add(ORWIN);
 const cadre=new THREE.Mesh(new THREE.RingGeometry(16,17.2,48),lam(0x8f6a4a,{emissive:0x2a1a0a}));cadre.rotation.x=-Math.PI/2;cadre.position.copy(c).add(orV(0,.02,0));scene.add(cadre);
 for(let k=0;k<8;k++){const a=(k+.5)/8*Math.PI*2,x=ORW.RC[0]+Math.sin(a)*ORW.RR,z=ORW.RC[1]+Math.cos(a)*ORW.RR,gold=k===2||k===5||k===7;
  const G=new THREE.Group();G.position.copy(orG(x,z,2.6));G.rotation.y=Math.atan2(Math.cos(a),-Math.sin(a));scene.add(G);
  const ring=new THREE.Mesh(new THREE.TorusGeometry(2.6,.45,8,24),lam(gold?0xffc23d:0xf6efe4,{emissive:gold?0x6a4a00:0x4a4038}));G.add(ring);
  for(let i=0;i<6;i++){const b=i/6*Math.PI*2;mesh(new THREE.SphereGeometry(.7,10,8),lam(0xfffaf2,{emissive:0x5a5048}),Math.cos(b)*2.7,Math.sin(b)*2.7,0,G)}
  ORW.gates.push({G,ring,x,z,k,gold})}
 {const f=Math.atan2(ORW.AR[0]-ORW.LR[0],ORW.AR[1]-ORW.LR[1]);OR.lair=ORW.lair=makeLair(ORW.LR[0],ORW.LR[1],f,0xc9c0ea)}
 ORM=makeOrage();scene.add(ORM.g);ORM.g.visible=false;
 ORP=makeParapluie();scene.add(ORP);ORP.visible=false;
 for(let i=0;i<6;i++){const a=i/6*Math.PI*2+.3,x=ORW.T3[0]+Math.sin(a)*11,z=ORW.T3[1]+Math.cos(a)*11,G=new THREE.Group();G.position.copy(orG(x,z,0));scene.add(G);
  for(let k=0;k<5;k++)mesh(new THREE.SphereGeometry(1.2+(k%2)*.5,12,9),lam(0xfff8ee,{emissive:0x5a5048}),(k-2)*.9,1.2+(k%3)*.5,(k%2)*.6,G);
  ORW.clouds.push({G,x,z,i,kid:-1,sq:0})}
 ORW.kids=[0,1,2].map(i=>{const K=makeOrage({col:[0xa9c4ff,0xffc4e4,0xc8f2c8][i],emi:[0x1a2a5a,0x5a2a48,0x1a4a2a][i]});K.g.scale.setScalar(.36);K.g.visible=false;scene.add(K.g);return{K,i,st:'hid',t:0}});
 ORW.sparks=[0,1,2].map(i=>{const g=new THREE.Group();const b=new THREE.Mesh(new THREE.SphereGeometry(.7,14,10),glowM(0xffe14d));g.add(b);const h=new THREE.Mesh(new THREE.SphereGeometry(1.15,12,8),glowM(0xfff6b0,.25));g.add(h);
  scene.add(g);g.visible=false;return{g,i,a:i*2.1,st:'run',t:0,dir:1}});
 ORE2=gabEpreuve({mode:'ordre',centre:ORW.T2,rayon:7,n:3,nom:'Les paratonnerres',icone:'⚡',couleur:0xffe14d,fait:()=>ORT.e2,note:i=>{ORT.e2=i+1},
  fin:()=>{say('Tous les paratonnerres sont déchargés ! Et dans le dernier… un cristal !');const p=me.p.clone().add(orV(0,2.5,0));setTimeout(()=>monGiveCrystal(OR,1,p,'Épreuve 3 : les Orageons cachés dans les nuages. Suis le rayon, et écoute le détecteur de Bip !'),1300)},
  manche:i=>{const M=orOrdre(orLv(),i);ORE2.o.sens=M.sens;M.question=i===1?{kind:'m',easy:false,M:orGrand(orLv(),i),title:'⚡ Les paratonnerres'}:{kind:'sp',easy:false,title:'⚡ Les paratonnerres'};return M}});
}
OR.busy=()=>ORS.asking||!!(ORE2&&ORE2.occupe());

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
     if(q>=1&&!steal){steal=1;NOYAU.SFX.star();floatText('Hé ! Mon parapluie !',bip.position.clone().add(v(0,1.2,0)),'#ffe14d')}}
    else{const to=orG(L.front[0],L.front[1],1);E.g.position.lerp(to,Math.min(1,dt*.8));E.g.rotation.y=Math.atan2(to.x-E.g.position.x,to.z-E.g.position.z);E.anim(dt,t,{laugh:1});ORP.position.copy(E.g.position).add(v(0,6.2,0))}
    bip.position.copy(C).add(v(0,2.2+Math.abs(Math.sin(t*(steal?10:3)))*.25,0))},
   cam:k=>[C.clone().add(v(-6,4,8)),k<.45?C.clone().add(v(-1,3,-2)):ORM.g.position.clone()],snap:true}
 ],()=>{ORP.visible=false;orBoltsClear();OR.s.film=true;save();OR.start();updCam(0,true);setObjective()});
}
function orBoltsClear(){for(const b of ORW.bolts)b.t=0;orBoltsUpd(0)}
OR.intro=()=>orIntro();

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
function orHide(){const libres=shuffle(ORW.clouds.slice());ORW.clouds.forEach(c=>c.kid=-1);ORW.kids.filter(k=>k.st==='hid').forEach((k,j)=>{libres[j].kid=k.i})}

function orRaceGo(){
 if(me.car||ORS.asking)return;const g=ORW.gates[Math.min(7,ORT.r)];
 car.p.set(ORW.PAD[0],H(...ORW.PAD)+.6,ORW.PAD[1]);me.yaw=Math.atan2(g.x-car.p.x,g.z-car.p.z);sp.g.visible=true;car.col.off=false;car.spd=0;car.air=false;mount(true);car.yaw=me.yaw;NOYAU.camYaw=me.yaw+Math.PI;
 ORR.on=true;ORR.warnT=2;ORW.gates.forEach(G=>G.G.visible=G.k>=ORT.r);
 say(ORT.r?'On reprend la course ! Passe dans la porte de nuage suivante.':'Vroum ! Passe dans les 8 portes de nuage, tout autour de la fenêtre. Les portes dorées posent une question. Et attention aux cercles rouges : un éclair va tomber !')}
function orGatePass(G){
 ORT.r=G.k+1;save();G.G.visible=false;NOYAU.SFX.ring();burst(G.G.position.clone(),G.gold?0xffc23d:0xffffff,24,5);NOYAU.SAVE.stars++;updHUD();setObjective();
 const fin=()=>{if(ORT.r<8){if(!G.gold)floatText(pick(['Wiii !','Super pilote !','Dans le nuage !']),car.p.clone().add(orV(0,2.5,0)),'#ffe14d');return}
  ORR.on=false;orStrikesClear();say('Les 8 portes ! Et regarde : le dernier nuage cachait un cristal !');const p=car.p.clone().add(orV(0,2.5,0));
  setTimeout(()=>{monGiveCrystal(OR,0,p,'Épreuve 2 : les paratonnerres des grands nombres. Suis le rayon !');if(me.car)mount(false);sp.g.visible=false;car.col.off=true},1200)};
 if(!G.gold){fin();return}
 car.spd=0;orAsk('g','🛵 La course des nuages : une porte dorée !',()=>{car.turbo=1.2;NOYAU.SFX.turbo();bigText('Turbo !');fin()})}
function orRaceUpd(dt){
 if(orTrial()!==1)return;
 if(ORR.on&&!me.car){ORR.on=false;orStrikesClear()}
 if(!ORR.on||ORS.asking||NOYAU.state!=='play')return;
 const G=ORW.gates[ORT.r];if(!G)return;
 if(Math.hypot(car.p.x-G.x,car.p.z-G.z)<4.6){orGatePass(G);return}
 const N=ORW.gates[ORT.r+1];if(N&&!G.gold&&Math.hypot(car.p.x-N.x,car.p.z-N.z)<Math.hypot(car.p.x-G.x,car.p.z-G.z)-8){G.G.visible=false;ORT.r++;save()}
 ORR.warnT-=dt;if(ORR.warnT<=0){ORR.warnT=[3.2,2.5,2][orLv()];const B=N||G,q=N?.3+Math.random()*.4:.5;orStrike(lerp(G.x,B.x,q),lerp(G.z,B.z,q),[1.6,1.35,1.2][orLv()])}
}

function orCloudHit(c){
 if(ORS.asking||ORS.sneezeT>0)return;c.sq=1;ORS.sneezeT=.8;
 if(c.kid<0){MSFX.sneeze();burst(c.G.position.clone().add(orV(0,2,0)),0xffffff,20,4);floatText(pick(['Atchoum ! Vide !','Pouf ! Personne !','Atchoum ! Pas ici !']),c.G.position.clone().add(orV(0,4,0)),'#fff');
  if(Math.random()<.5)say(pick(['Ce nuage est vide… il a juste éternué ! Écoute le détecteur : bip bip, plus vite quand c’est chaud.','Personne ! Le détecteur bipe plus vite près d’un Orageon.']));return}
 const k=ORW.kids[c.kid];c.kid=-1;k.st='ask';k.K.g.visible=true;k.K.g.position.copy(c.G.position).add(orV(0,1.5,1.8));k.K.zap();NOYAU.SFX.hit();
 const n=ORT.hs.filter(Boolean).length;floatText('Coucou !',k.K.g.position.clone().add(orV(0,3,0)),'#ffe14d');
 say(n===0?'Coucou ! Un Orageon, un bébé orage ! Il a les cheveux tout en pétard. Il rentre chez lui si tu réponds à sa question :':n===1?'Encore un Orageon ! Sa question :':'Le dernier Orageon ! Sa question :');
 setTimeout(()=>orAsk(['sp','m','sp'][n],`☁️ L’Orageon ${n+1}/3`,()=>{ORT.hs[k.i]=true;save();k.st='fly';k.t=0;NOYAU.SFX.star();const r=3-ORT.hs.filter(Boolean).length;
  if(r){say(`L’Orageon rentre chez son papa ! Encore ${r} à trouver.`);setObjective()}
  else{say('Les trois Orageons sont rentrés ! Le dernier t’a laissé un cristal !');const p=me.p.clone().add(orV(0,2.5,0));setTimeout(()=>monGiveCrystal(OR,2,p,''),1300)}}),1300);
}
function orCloudsUpd(dt,t){
 ORS.sneezeT=Math.max(0,ORS.sneezeT-dt);const on=orTrial()===3;
 for(const c of ORW.clouds){c.sq=Math.max(0,c.sq-dt*2);c.G.scale.set(1+c.sq*.25,1-c.sq*.2+Math.sin(t*1.3+c.i)*.03,1+c.sq*.25);
  if(on&&!ORS.asking&&NOYAU.state==='play'&&!me.car){const d=Math.hypot(me.p.x-c.x,me.p.z-c.z);if(d<2.6&&!c.dessus)orCloudHit(c);c.dessus=d<2.6}}
 for(const k of ORW.kids){k.t+=dt;const E=k.K;
  if(k.st==='ask'){E.g.rotation.y=Math.atan2(me.p.x-E.g.position.x,me.p.z-E.g.position.z);E.anim(dt,t,{talk:1})}
  else if(k.st==='fly'){const L=ORW.lair;E.g.position.x=lerp(E.g.position.x,L.front[0],dt*.8);E.g.position.z=lerp(E.g.position.z,L.front[1],dt*.8);E.g.position.y+=dt*3;E.anim(dt,t,{laugh:1});if(k.t>3){k.st='gone';E.g.visible=false}}
  else E.g.visible=false}
 if(on&&!ORS.asking&&NOYAU.state==='play'){let d=1e9;for(const c of ORW.clouds)if(c.kid>=0)d=Math.min(d,Math.hypot(me.p.x-c.x,me.p.z-c.z));
  if(d<40){ORS.beepT-=dt;if(ORS.beepT<=0){ORS.beepT=clamp(d/16,.15,1.4);tone(d<5?1500:d<10?1200:900,.07,'sine',.09,1)}}}
}
function orCloudNear(R){let b=null,bd=1e9;for(const c of ORW.clouds){const d=Math.hypot(me.p.x-c.x,me.p.z-c.z);if(d<R+2.4&&d<bd){bd=d;b=c}}return b}

const orSparkNext=()=>{let b=null,bd=1e9;for(const s of ORW.sparks){if(s.st!=='run')continue;const d=s.g.position.distanceTo(me.p);if(d<bd){bd=d;b=s}}return b};
function orCatch(s){
 if(s.st!=='run'||ORS.asking)return;ORS.asking=true;me.monHit=true;s.st='ask';MSFX.orZap();NOYAU.SFX.hit();const n=ORT.sp.filter(Boolean).length;floatText('Attrapée !',s.g.position.clone().add(orV(0,1.6,0)),'#ffe14d');
 say(n===0?'Bzzz ! Tu as attrapé une boule d’éclair ! Elle se calme si tu réponds à sa question :':n===1?'Encore une boule d’éclair ! Sa question :':'La dernière boule d’éclair ! Sa question :');
 setTimeout(()=>orAsk(['m','sp','g'][n],`⚡ La boule d’éclair ${n+1}/3`,()=>{ORT.sp[s.i]=true;save();s.st='fly';s.t=0;NOYAU.SFX.star();const r=3-ORT.sp.filter(Boolean).length;
  if(r)say(`La boule d’éclair file dans le nuage ! Encore ${r} à attraper.`);else{NOYAU.SFX.unlock();say('Toutes les boules d’éclair sont calmées ! Va devant la grotte : le Grand Orage t’attend.')}setObjective()}),1200);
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

function orCamFade(){ORM.g.visible=camera.position.distanceTo(ORM.g.position.clone().add(orV(0,2.6,0)))>4.6*ORM.g.scale.x}
function orFace(){me.yaw=Math.atan2(ORF.p.x-me.p.x,ORF.p.z-me.p.z);NOYAU.camYaw=me.yaw+Math.PI}
function orBallClear(){if(ORF.ball){scene.remove(ORF.ball.m);ORF.ball=null}}
function orSwirlShow(on){for(const s of ORF.swirl)s.m.visible=on&&!s.calm}
function orTired(txt){ORF.st='tired';ORF.t=0;orBallClear();orSwirlShow(false);orStrikesClear();ORM.sq=1.5;fightStun(txt)}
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
   upd(dt,t){const E=ORM;if(ORF.st==='geant'){ORF.t+=dt;E.anim(dt,t,{talk:1});if(ORF.t>1.6){E.zap();const p=E.g.position.clone().add(orV(0,6,0));orBolt(p.clone().add(orV(0,14,0)),p);orBolt(p.clone().add(orV(3,12,0)),p);NOYAU.camShake=.6;MSFX.orBoum();
      orTired('BZZZT ! Il s’est électrocuté lui-même ! Ses cheveux sont en pétard… Vite, frappe-le !')}return}
    if(ORF.st!=='eclairs')return;ORF.y=lerp(ORF.y,4,Math.min(1,dt*2));
    const a=orG(...ORW.AR),to=a.clone().sub(me.p).setY(0);if(to.length()<2)to.set(Math.sin(t*.3),0,Math.cos(t*.3));to.setLength(7);const want=me.p.clone().add(to);if(want.distanceTo(a)>14)want.sub(a).setLength(14).add(a);ORF.p.lerp(want,Math.min(1,dt*.7));
    E.anim(dt,t,{talk:Math.sin(t*2)>0,wave:1});E.g.rotation.y=Math.atan2(me.p.x-ORF.p.x,me.p.z-ORF.p.z);
    ORF.t+=dt;if(ORF.t>[1.6,1.3,1.1][orLv()]){ORF.t=0;if(ORF.n<orEclairs(orLv())){ORF.n++;const r=AGE()<=6?1.6:1;orStrike(me.p.x+(Math.random()-.5)*r*2,me.p.z+(Math.random()-.5)*r*2,[1.5,1.25,1.1][orLv()]);if(Math.random()<.5)floatText('BZZZT !',ORF.p.clone().add(orV(0,ORF.y+3,0)),'#ffe14d')}
     else if(!ORW.strikes.some(s=>s.on)){ORF.st='geant';ORF.t=0;say('Il se concentre pour faire un éclair géant… « Grrrrrrr… »',true);MSFX.orGrr()}}}},
  {intro:'Phase 2 : les boules d’éclair ! Il te lance une boule qui grésille. Renvoie-la-lui avec ton épée, juste quand elle arrive !',hint:'Renvoie sa boule d’éclair avec ton épée',nope:'Renvoie-lui sa boule !',
   begin(){ORF.st='boule';ORF.t=0;ORF.miss=0;ORF.a=Math.atan2(ORF.p.x-ORW.AR[0],ORF.p.z-ORW.AR[1]);orFace()},again(){ORF.st='boule';ORF.t=0},
   strike(R,f){const b=ORF.ball;if(!b||b.back||me.monHit)return false;if(b.m.position.distanceTo(me.p.clone().add(orV(0,1,0)))>R+1.6)return false;
    me.monHit=true;b.back=true;NOYAU.SFX.hit();MSFX.orZap();burst(b.m.position.clone(),0xffe14d,20,5);floatText('Renvoyée !',b.m.position.clone().add(orV(0,1.5,0)),'#ffe14d');return true},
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
   strike(R,f){if(ORF.st!=='tempete'||me.monHit)return false;for(const s of ORF.swirl){if(s.calm)continue;const d=Math.hypot(s.m.position.x-me.p.x,s.m.position.z-me.p.z);if(d<R+1.4){me.monHit=true;s.calm=true;s.m.visible=false;NOYAU.SFX.hit();MSFX.pop();burst(s.m.position.clone(),0xffd9a8,24,5);floatText('Calmé !',s.m.position.clone().add(orV(0,1.5,0)),'#9ff3ff');
     const r=ORF.swirl.filter(x=>!x.calm).length;if(!r)orTired('Plus de tourbillons ! La tempête se calme… il a le tournis. Vite, frappe-le !');return true}}return false},
   upd(dt,t){const E=ORM;if(ORF.st!=='tempete')return;ORF.p.lerp(orG(...ORW.AR),Math.min(1,dt));ORF.y=lerp(ORF.y,1.5,Math.min(1,dt*2));E.g.rotation.y+=dt*2;E.anim(dt,t,{talk:1});
    ORF.a+=dt*[.6,.8,1][orLv()];ORF.swirl.forEach(s=>{const a=ORF.a+s.i*Math.PI*2/3,R=7+Math.sin(t+s.i)*1.5;s.m.position.copy(orG(ORF.p.x+Math.sin(a)*R,ORF.p.z+Math.cos(a)*R,1.6+Math.sin(t*4+s.i)*.3));s.m.rotation.set(.25,t*7,0)})}}
 ],
 win(done){
  orBallClear();orStrikesClear();orSwirlShow(false);burst(ORF.p.clone().add(orV(0,2.6,0)),0xfff3a0,90,9);setTimeout(()=>bigText('Gagné !'),700);
  OR.s.friend=true;OR.s.date=today();NOYAU.SAVE.stars+=25;save();updHUD();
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
    if(q>=1&&!f1){f1=1;NOYAU.SFX.star();floatText('Mon parapluie !',bip.position.clone().add(v(0,1.4,0)),'#ffe14d')}
    if(Math.random()<dt*3){const a=E.g.position.clone().add(v((Math.random()-.5)*6,7,(Math.random()-.5)*6));orBolt(a,a.clone().add(v(0,5,0)),pick([0xff6f9f,0x52f06b,0x38d9f5,0xffe14d,0xc77dff]))}orBoltsUpd(dt)},
   cam:k=>[K.clone().add(v(-3,3.5,-11)),K.clone().add(v(0,3,0))],snap:true},
  {d:5.5,on(){say('Et voici ton cadeau : le bouclier anti-éclair ! Il est rangé dans ta garde-robe : mets-le quand tu veux.')},
   upd(k,dt){const t=t0();E.anim(dt,t,{calm:1,laugh:1});hero.g.position.copy(KP);if(!f2&&k>.3){f2=1;NOYAU.SFX.crystal();burst(KP.clone().add(v(0,1.5,0)),0x5b6fd6,50,6);floatText('🛡️ Bouclier anti-éclair !',KP.clone().add(v(0,3,0)),'#9ff3ff')}orBoltsUpd(dt)},
   cam:k=>[KP.clone().add(v(5-k*3,3,-8)),KP.clone().add(v(0,1.5,0))],snap:true}
 ],()=>{ORP.visible=false;orBoltsClear();
  {const prev=Q.cos.bras||null;giveCostume('bouclier');Q.cos.bras=prev;applyCostumes();save()}
  fight.on=false;OR.start();OR.lair.openDoor(true);me.p.copy(KP);hero.g.position.copy(KP);
  showFriendCard(OR,()=>showTeaser(OR.next,()=>{done();say('Le Grand Orage est ton ami ! Ton bouclier anti-éclair t’attend dans la garde-robe. Touche le Grand Orage quand tu veux pour voir ses éclairs de couleur.')}))});
}

ITEMS.push({pos:()=>orV(ORW.PAD[0],0,ORW.PAD[1]),r:5,icon:'🛵',label:'Monter',cond:()=>orTrial()===1&&!me.car&&!ORS.asking&&!fight.on,act:()=>orRaceGo()});
ITEMS.push({pos:()=>ORM.g.position,r:6,icon:'⛈️',label:'Grand Orage',cond:()=>!me.car&&!!OR.s.film&&!OR.s.friend&&!fight.on&&monSession(OR)===1.5,act:()=>{
 say(`Chut… Le Grand Orage fait la sieste, le parapluie de Bip sur la tête. Sa grotte s’ouvrira dans ${monWaitMin(OR)} minute${monWaitMin(OR)>1?'s':''}, ou à ta prochaine visite.`);MSFX.snore()}});
ITEMS.push({pos:()=>ORM.g.position,r:6,icon:'🌈',label:'Éclairs',cond:()=>!me.car&&OR.s.friend&&!fight.on&&!tour.on&&ORM.g.visible,act:()=>{ORM.sq=1;ORM.talkT=2;MSFX.orGrr();
 for(let i=0;i<6;i++)setTimeout(()=>{const a=ORM.g.position.clone().add(orV((Math.random()-.5)*8,7,(Math.random()-.5)*8));orBolt(a,a.clone().add(orV(0,6,0)),pick([0xff6f9f,0x52f06b,0x38d9f5,0xffe14d,0xc77dff]));MSFX.pop()},i*250);
 say(pick(['Le Grand Orage : « Tu savais ? Jupiter est si grosse que plus de 1 300 Terres tiendraient dedans ! »','Le Grand Orage : « Regarde mes éclairs de toutes les couleurs ! »','Le Grand Orage : « La Grande Tache rouge, c’est ma cousine : une tempête plus grande que la Terre ! »']),true)}});

OR.upd=(dt,t)=>{
 if(film.on)return;orBoltsUpd(dt);if(!(fight.on&&fight.m===OR))orStrikesUpd(dt);
 ORWIN.rotation.z+=dt*.05;
 const tr=orTrial();ORW.gates.forEach(G=>{G.G.visible=tr===1&&G.k>=ORT.r;if(G.G.visible)G.ring.rotation.z+=dt*(G.gold?1.5:.4)});
 orRaceUpd(dt);orCloudsUpd(dt,t);orSparksUpd(dt,t);
 if(tr===2&&!ORE2.actif&&!ORS.asking&&NOYAU.state==='play'&&!NOYAU.cut&&Math.hypot(me.p.x-ORW.T2[0],me.p.z-ORW.T2[1])<26)ORE2.ouvre();
 if(ORE2.actif)ORE2.upd(dt,t);
 if(tr===3&&!ORS.parle&&NOYAU.state==='play'&&!NOYAU.cut&&Math.hypot(me.p.x-ORW.T3[0],me.p.z-ORW.T3[1])<24){ORS.parle=true;say('Trois Orageons, des bébés orages, se cachent dans ces nuages ! Écoute mon détecteur : bip… bip… plus vite quand tu es tout près. Touche le bon nuage avec ton épée, ou marche dedans !')}
 if(fight.on&&fight.m===OR)return;const L=OR.lair,M=ORM;if(!OR.s.friend)L.setSlots(monCrys(OR));L.glow.material.opacity=.18+Math.sin(t*3)*.08;
 const near=me.p.distanceTo(M.g.position)<30,se=monSession(OR);M.g.visible=!!OR.s.film;
 if(OR.s.friend){const a=t*.4,c=orHomeP();M.g.position.copy(c).add(orV(Math.sin(a)*3,.8,Math.cos(a)*3));M.g.rotation.y=a+Math.PI/2;M.anim(dt,t,{calm:1,laugh:near&&Math.sin(t*.7)>.6})}
 else if(OR.s.film){const c=orHomeP();M.g.position.copy(c).add(orV(0,.4,0));
  if(se===1.5){M.anim(dt,t,{});if(near&&Math.random()<dt*.3){MSFX.snore();floatText('Z z z…',M.g.position.clone().add(orV(0,6,0)),'#fff')}}
  else{M.g.rotation.y=Math.sin(t*.5)*.8;M.anim(dt,t,{talk:Math.sin(t*.9)>.7});if(near&&Math.random()<dt*.5){const a=M.g.position.clone().add(orV((Math.random()-.5)*4,4,(Math.random()-.5)*4));orBolt(a,a.clone().add(orV((Math.random()-.5)*5,-5,(Math.random()-.5)*5)))}
   if(near&&ORM.zapT<=0&&Math.random()<dt*.04){ORM.zap();floatText('Aïe ! Encore !',M.g.position.clone().add(orV(0,6.5,0)),'#ffe14d')}}}
 if(OR.s.film&&!OR.s.friend&&NOYAU.state==='play'&&!NOYAU.cut&&se===2&&!orSparkNext()&&!ORS.asking&&!ORW.sparks.some(s=>s.st==='fly'||s.st==='ask')&&Math.hypot(me.p.x-ORW.AR[0],me.p.z-ORW.AR[1])<12)fightStart(OR);
};

OR.daily={n:'le Grand Orage',e:'⛈️',ball:0xffe14d,
 hello:'Le Grand Orage : « Boss du jour ! Grrr… BZZZT ! » Frappe-le quand il a le tournis !',
 stun:['Le Grand Orage a le tournis ! Vite, frappe !','Il s’est électrocuté tout seul ! Maintenant !','Cheveux en pétard : vas-y !'],win:'Le Grand Orage fait un éclair arc-en-ciel : « Bravo, chevalier ! »',
 hitT:'Frappe le Grand Orage, il a le tournis !',waitT:'Le Grand Orage : attends qu’il ait le tournis',goT:'Va jouer avec le Grand Orage, le boss du jour',stepT:'Bats le Grand Orage, le boss du jour : frappe-le quand il a le tournis',
 G:null,make(){if(!this.G){const E=makeOrage();E.g.scale.setScalar(.7);this.G=E}return this.G},
 upd(dt,t,phase){const E=this.G;if(!E)return;E.anim(dt,t,{dizzy:phase==='dizzy',zap:phase==='dizzy',talk:phase!=='dizzy'&&Math.sin(t*2)>.5});
  if(phase==='spin')E.g.rotation.y+=dt*9;else E.g.rotation.y=Math.atan2(me.p.x-tm.p.x,me.p.z-tm.p.z)}};
jeuTest({ORT,ORW,ORF,ORS,ORR,get ORM(){return ORM},get ORE2(){return ORE2},get orTrial(){return orTrial()},orGrand,orOrdre,orNombres,orRaceGo,orGatePass,orCloudHit,orCatch,orAsk});

Object.assign(RO,{
 why:'Il n’était pas méchant : Roulette perd à tous les jeux ! Il voulait juste un porte-bonheur pour gagner une fois.',
 factMore:'Et ta mémoire ? On retient mieux en révisant un peu, plusieurs jours de suite, qu’en révisant tout d’un coup. Un savant, Hermann Ebbinghaus, l’a étudié il y a plus de cent ans. C’est pour cela que la roue fait revenir ce que tu as raté !',
 story:'Roulette, une roue de la chance grognon, a perdu à pile ou face contre Bip… et il a chipé son dé porte-bonheur ! La grande roue des révisions, les dés qui rebondissent et le jeu des gobelets donnent les trois cristaux qui ouvrent sa grotte.',
 fightT:'Le combat de la roue : 3 phases (le frapper quand il s’arrête de rouler, lui renvoyer ses dés, frapper quand la part dorée est sous sa flèche), puis le toucher quand il a le tournis',
 wakeT:'Roulette s’est remis à tourner ! Recommence le même truc.',
 nextT:['DING ! Bravo ! Attention, il change de jeu !','Super ! Dernière phase : regarde bien la part dorée de sa roue !'],
 againT:['Ton épée est rechargée ! Recommence !','Super ! Encore une fois !']});
const roV=(x,y,z)=>new THREE.Vector3(x,y,z);
const roG=(x,z,h=0)=>roV(x,H(x,z)+h,z);
const ROW={T1:[-95,-75],T2:[100,-75],T3:[-45,100],FV:[22,-26],LR2:[134,64],AR:[112,52],kids:[],cups:[],des:[]};
const ROT=RO.s.tr;
const ROS={asking:false,parle:0};
const RO_SEG=['sp','m','star','sp','m','star'];
const ROR={rot:0,r0:0,r1:0,t:0,spin:false,seg:-1,star:false,p:null,mv:null,yaw:0};
const ROC={st:'',t:0,k:0,sw:[],star:0,miss:0,pick:-1,t0:0};
const ROF={p:roV(0,0,0),st:'',t:0,k:0,miss:0,a:0,rT:0,cT:0,vu:false};
const roTrial=()=>!RO.s.film||RO.s.friend?0:!RO.s.crys[0]?1:!RO.s.crys[1]?2:!RO.s.crys[2]?3:0;
const roLv=()=>AGE()<=6?0:AGE()<=8?1:2;
const RO_PART=Math.PI/3;
const roSegA=a=>Math.floor((((a%(2*Math.PI))+2*Math.PI)%(2*Math.PI))/RO_PART)%6;
const roCible=(a0,k)=>a0-(((a0%(2*Math.PI))+2*Math.PI)%(2*Math.PI))+2*Math.PI*4+(k+.5)*RO_PART;
function roTire(kind,etoile){const s=[];RO_SEG.forEach((x,i)=>{if(x===(etoile?'star':kind))s.push(i)});return s[rint(0,s.length-1)]}
function roAsk(kind,title,done){ROS.asking=true;
 askQ(Object.assign(roQ(kind,title),{done:first=>{ROS.asking=false;NOYAU.SAVE.stars+=first?3:1;updHUD();done&&done(first)}}))}

function roCompte(lv,i){
 if(lv===0){const n=[3,4,5][i]+rint(0,1);return{bornes:Array.from({length:n},()=>({lab:'🎲'})),M:{txt:'Combien de dés ?',say:'Combien de dés as-tu touchés ?',ans:n,full:`Tu as touché ${n} dés !`,cid:'ext'}}}
 if(lv===1){const n=i?3:2,v=Array.from({length:n},()=>rint(1,6)),s=v.reduce((a,b)=>a+b,0);
  return{bornes:v.map(x=>({lab:'🎲 '+x})),M:{txt:v.join(' + ')+' = ?',say:`Combien font tous les dés ensemble ? ${v.join(' plus ')} ?`,ans:s,full:`${v.join(' plus ')}, ça fait ${s} !`,cid:'ext'}}}
 const n=[3,4,5][i],k=rint(2,6);
 return{bornes:Array.from({length:n},()=>({lab:'🎲 '+k})),M:{txt:`${n} × ${k} = ?`,say:`Il y a ${n} dés qui montrent ${k} chacun. Combien en tout ?`,ans:n*k,full:`${n} fois ${k}, ça fait ${n*k} !`,cid:'ext'}}}
function roEchanges(lv,i){const n=[[2,3,3],[3,4,5],[4,5,6]][lv][i],s=[];for(let j=0;j<n;j++){const a=rint(0,2);let b;do{b=rint(0,2)}while(b===a);s.push([a,b])}return s}
const roSwapD=(lv,i)=>[1.15,.9,.7][lv]-i*.06;

function roTex(labs,cols){const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');
 for(let i=0;i<6;i++){x.beginPath();x.moveTo(128,128);x.arc(128,128,126,-Math.PI/2+i*RO_PART,-Math.PI/2+(i+1)*RO_PART);x.closePath();x.fillStyle=cols[i];x.fill();x.strokeStyle='#fff6d0';x.lineWidth=4;x.stroke()}
 x.fillStyle='#fff';x.font='bold 30px sans-serif';x.textAlign='center';x.textBaseline='middle';
 labs.forEach((l,i)=>{const a=-Math.PI/2+(i+.5)*RO_PART;x.save();x.translate(128+Math.cos(a)*84,128+Math.sin(a)*84);x.rotate(a+Math.PI/2);x.fillText(l,0,0);x.restore()});
 return new THREE.CanvasTexture(c)}
const RO_COLS=['#e23b4e','#3d7bff','#e0a800','#2fae55','#9b59e0','#ff7a2f'];
function makeRoulette(o={}){
 const g=new THREE.Group(),B=new THREE.Group();g.add(B);
 const gold=lam(0xffc23d,{emissive:0x5a3a00}),blanc=lam(0xffffff,{emissive:0x8a8a8a}),noir=lam(0x141418),rouge=lam(0xe23b4e,{emissive:0x400a10});
 const W=new THREE.Group();W.position.y=3.4;B.add(W);
 const cols=RO_COLS.slice();cols[0]='#ffd23d';
 mesh(new THREE.CircleGeometry(2.3,36),new THREE.MeshLambertMaterial({map:roTex(['★','1','2','3','4','5'],cols),emissive:0x221100,side:THREE.DoubleSide}),0,0,0,W);
 mesh(new THREE.TorusGeometry(2.3,.22,8,40),gold,0,3.4,0,B);
 for(let i=0;i<12;i++){const a=i/12*Math.PI*2;mesh(new THREE.SphereGeometry(.13,6,5),blanc,Math.sin(a)*2.3,3.4+Math.cos(a)*2.3,.2,B)}
 mesh(new THREE.CircleGeometry(.95,24),blanc,0,3.4,.08,B);
 const eyes=[-1,1].map(s=>{mesh(new THREE.SphereGeometry(.27,12,10),blanc,.36*s,3.62,.22,B);const p=mesh(new THREE.SphereGeometry(.13,8,6),noir,.36*s,3.62,.45,B);return{p,s}});
 const bouche=mesh(new THREE.SphereGeometry(.2,10,6),noir,0,3.08,.22,B);bouche.scale.set(1.4,.5,.4);
 for(const s of[-1,1])mesh(new THREE.ConeGeometry(.28,.5,4),rouge,.27*s,2.35,.3,B).rotation.z=s*Math.PI/2;
 const fl=mesh(new THREE.ConeGeometry(.35,.9,4),rouge,0,6.05,.15,B);fl.rotation.x=Math.PI;
 const bras=[-1,1].map(s=>{const A=new THREE.Group();A.position.set(2.45*s,3.7,0);B.add(A);mesh(new THREE.CylinderGeometry(.13,.13,1.3,6),gold,0,-.6,0,A);mesh(new THREE.SphereGeometry(.36,10,8),blanc,0,-1.3,0,A);return A});
 const jambes=[-1,1].map(s=>{const J=new THREE.Group();J.position.set(.6*s,1.2,0);B.add(J);mesh(new THREE.CylinderGeometry(.14,.14,1.1,6),gold,0,-.55,0,J);mesh(new THREE.SphereGeometry(.3,10,8),rouge,0,-1.1,.12,J);return J});
 const stars=new THREE.Group();stars.position.y=6.8;g.add(stars);stars.visible=false;for(let i=0;i<4;i++){const s=new THREE.Mesh(starGeo,starMat);s.scale.setScalar(.5);const a=i*Math.PI/2;s.position.set(Math.sin(a)*1.5,0,Math.cos(a)*1.5);stars.add(s)}
 const E={g,B,W,sq:0,talkT:0};
 E.anim=(dt,t,o={})=>{
  E.sq=Math.max(0,E.sq-dt*2.5);E.talkT=Math.max(0,E.talkT-dt);const talk=o.talk||E.talkT>0;
  W.rotation.z+=(o.spin||0)*dt;
  B.position.y=o.assis?-1:o.hop?Math.abs(Math.sin(t*6))*.5:Math.sin(t*2)*.06;B.rotation.x=o.assis?-.35:0;B.rotation.z=o.dizzy?Math.sin(t*5)*.2:Math.sin(t*1.3)*.04;
  B.scale.set(1+E.sq*.15,1-E.sq*.15,1+E.sq*.15);
  bras.forEach((A,i)=>{A.rotation.z=(i?1:-1)*(o.up?2.5:o.hop?.7+Math.sin(t*12)*.3:o.shuffle?1.3+Math.sin(t*14+i*3)*.5:.25+Math.sin(t*1.5+i)*.1)});
  jambes.forEach((J,i)=>{J.rotation.x=o.assis?-1.3:o.walk?Math.sin(t*8+i*3)*.6:0});
  bouche.scale.set(talk?1.1+Math.abs(Math.sin(t*12))*.4:1.4,talk?.6+Math.abs(Math.sin(t*12))*.8:o.content?.5:.35,.4);
  for(const e of eyes){e.p.position.x=.36*e.s+(o.dizzy?Math.sin(t*9+e.s)*.08:0);e.p.position.y=3.62+(o.dizzy?Math.cos(t*9+e.s)*.08:0)}
  fl.rotation.z=(o.spin?Math.sin(t*40)*.25:0);stars.visible=!!o.dizzy;stars.rotation.y+=dt*3};
 E.anim(0,0);return E;
}
function makeDe(col=0xffc23d,s=1,yeux=false){const g=new THREE.Group();mesh(new THREE.BoxGeometry(s,s,s),lam(col,{emissive:col===0xffc23d?0x5a3a00:0x222222}),0,0,0,g);
 const pt=lam(col===0xffc23d?0x5a2a00:0x141418);for(const[x,y]of[[-.25,.25],[.25,-.25],[0,0]])mesh(new THREE.SphereGeometry(.09*s,6,5),pt,x*s,y*s,.5*s,g);
 for(const[x,z]of[[-.25,-.25],[.25,.25]])mesh(new THREE.SphereGeometry(.09*s,6,5),pt,x*s,.5*s,z*s,g);
 if(yeux)for(const k of[-1,1]){mesh(new THREE.SphereGeometry(.14*s,8,6),lam(0xffffff,{emissive:0x888888}),.2*k*s,.15*s,.52*s,g);mesh(new THREE.SphereGeometry(.07*s,6,5),lam(0x141418),.2*k*s,.15*s,.62*s,g)}
 return g}
function makeGobelet(){const g=new THREE.Group();const m=new THREE.MeshLambertMaterial({color:0xe23b4e,emissive:0x3a0a10});
 mesh(new THREE.CylinderGeometry(.75,1.05,1.9,16,1,true),m,0,.95,0,g);
 mesh(new THREE.CircleGeometry(.75,16),m,0,1.9,0,g).rotation.x=-Math.PI/2;mesh(new THREE.TorusGeometry(1.02,.08,6,18),lam(0xffc23d),0,.05,0,g).rotation.x=Math.PI/2;return g}
function makeGrandeRoue(){const g=new THREE.Group();const pied=lam(0x8a5a3a,{emissive:0x2a1408});
 for(const s of[-1,1]){const p=mesh(new THREE.BoxGeometry(.4,4.2,.4),pied,s*1.3,2.1,-.45,g);p.rotation.z=-s*.28}
 mesh(new THREE.BoxGeometry(3.6,.4,1.6),pied,0,.2,-.45,g);
 const D=new THREE.Group();D.position.y=4.1;g.add(D);
 mesh(new THREE.CircleGeometry(2.6,40),new THREE.MeshLambertMaterial({map:roTex(['abc','1+2','★','abc','1+2','★'],RO_COLS),emissive:0x221100}),0,0,0,D);
 mesh(new THREE.CircleGeometry(2.6,40),lam(0x8a5a3a),0,0,-.05,D).rotation.y=Math.PI;
 mesh(new THREE.TorusGeometry(2.6,.2,8,40),lam(0xffc23d,{emissive:0x5a3a00}),0,4.1,0,g);
 mesh(new THREE.SphereGeometry(.32,10,8),lam(0xffc23d),0,4.1,.1,g);
 mesh(new THREE.ConeGeometry(.35,.9,4),lam(0xe23b4e,{emissive:0x400a10}),0,6.95,.2,g).rotation.x=Math.PI;
 const rond=mesh(new THREE.RingGeometry(3.2,3.8,30),glowM(0xffc23d,.5),0,.12,0,g);rond.rotation.x=-Math.PI/2;
 return{g,D,rond}}

let ROM=null,RODE=null,ROGR=null,ROE2=null,ROST=null,ROTAB=null;
{
 ROGR=makeGrandeRoue();ROGR.g.position.copy(roG(...ROW.T1));scene.add(ROGR.g);ROGR.g.visible=false;ROR.p=ROW.T1.slice();
 {const c=roG(...ROW.T3);ROTAB=mesh(new THREE.BoxGeometry(12,.35,3.4),lam(0x3d7bff,{emissive:0x0a1a40}),c.x,c.y+.18,c.z,null);scene.add(ROTAB);ROTAB.visible=false}
 ROW.cups=[0,1,2].map(i=>{const G=makeGobelet();scene.add(G);G.visible=false;return{G,i,slot:i,y:0}});
 ROST=new THREE.Mesh(starGeo,starMat);ROST.scale.setScalar(.7);scene.add(ROST);ROST.visible=false;
 {const f=Math.atan2(ROW.AR[0]-ROW.LR2[0],ROW.AR[1]-ROW.LR2[1]);RO.lair=ROW.lair=makeLair(ROW.LR2[0],ROW.LR2[1],f,0xffc23d)}
 ROM=makeRoulette();scene.add(ROM.g);ROM.g.visible=false;
 RODE=makeDe(0xffc23d,.9);scene.add(RODE);RODE.visible=false;
 ROW.kids=[0,1,2].map(i=>{const g=makeDe([0xffffff,0xffe0f0,0xe0f4ff][i],1.1,true);g.visible=false;scene.add(g);return{g,i,a:i*2.1,st:'run',t:0,dir:1}});
 ROE2=gabEpreuve({mode:'compter',centre:ROW.T2,rayon:7,n:3,nom:'Les dés qui rebondissent',icone:'🎲',couleur:0xffc23d,fait:()=>ROT.e2,note:i=>{ROT.e2=i+1},
  fin:()=>{say('Bien compté ! Et le dernier dé se casse en deux… un cristal était caché dedans !');const p=me.p.clone().add(roV(0,2.5,0));
   setTimeout(()=>monGiveCrystal(RO,1,p,'Épreuve 3 : le jeu des gobelets. Suis le rayon jusqu’à la table bleue !'),1300)},
  manche:i=>{const C=roCompte(roLv(),i);return{bornes:C.bornes,consigne:i===0?'Roulette a fait tomber ses dés partout ! Touche-les tous avec ton épée, puis compte bien.':'Encore des dés ! Touche-les tous, puis compte.',court:'touche tous les dés, puis compte',question:{kind:'m',M:C.M,title:'🎲 Les dés qui rebondissent'}}}});
}
RO.busy=()=>ROS.asking||ROR.spin||(['show','mix','rev'].includes(ROC.st)&&performance.now()-ROC.t0<20000)||!!(ROE2&&ROE2.occupe());

function roIntro(){
 const v=roV,E=ROM,C=roG(...ROW.FV),t0=()=>performance.now()/1000,B0=C.clone().add(v(-5,2.2,-5)),D0=C.clone().add(v(14,0,10));
 const piece=new THREE.Mesh(new THREE.CylinderGeometry(.45,.45,.08,18),lam(0xffd23d,{emissive:0x6a4a00}));scene.add(piece);piece.visible=false;let lance=-1,vol=0,boing=0;
 RODE.visible=true;
 playFilm([
  {d:5,on(){say('Bip bip ! Me revoilà sur la station Nimbus, avec mon dé porte-bonheur ! Tu entends ? Tic, tic, tic… Quelque chose arrive en roulant !');setTimeout(()=>{if(film.on)MSFX.roRoule()},2600)},
   upd(k,dt){const t=t0();bip.position.copy(B0).add(v(0,Math.sin(t*3)*.12,0));bip.lookAt(D0.x,bip.position.y,D0.z);RODE.position.copy(bip.position).add(v(.9,-.6,.4));RODE.rotation.y+=dt*2},
   cam:k=>[C.clone().add(v(-12+k*3,4,4)),B0.clone()],snap:true},
  {d:5.5,on(){E.g.visible=true;E.talkT=3;say('Une roue qui roule toute seule ! C’est Roulette, le monstre de la chance ! Il veut jouer à pile ou face avec Bip.');setTimeout(()=>film.on&&bigText('Roulette !'),1000)},
   upd(k,dt){const t=t0(),q=Math.min(1,k*1.7);E.g.position.copy(D0).lerp(C,q);E.g.rotation.y=Math.atan2(B0.x-C.x,B0.z-C.z);E.anim(dt,t,{spin:q<1?-9:0,talk:q>=1,hop:q>=1&&k>.8});
    if(q<1&&Math.random()<dt*4)MSFX.roTic();bip.position.copy(B0);RODE.position.copy(bip.position).add(v(.9,-.6,.4))},
   cam:k=>[C.clone().add(v(-9,5,-9)),C.clone().add(v(0,3.5,0))],snap:true},
  {d:6,on(){say('Pile ou face ? Bip gagne ! Encore ? Bip gagne ! Et encore ? Bip gagne encore ! Roulette : « C’est pas juste ! » Il tourne, tourne… et BOING, sur les fesses !')},
   upd(k,dt){const t=t0();const j=Math.min(2,Math.floor(k/.22));
    if(k<.66){piece.visible=true;const f=(k%.22)/.22;piece.position.copy(C.clone().lerp(B0,.5)).add(v(0,1.5+Math.sin(f*Math.PI)*4,0));piece.rotation.x+=dt*22;
     if(j!==lance){lance=j;NOYAU.SFX.tap()}if(f>.9&&vol<=j){vol=j+1;NOYAU.SFX.star();floatText('Bip gagne !',B0.clone().add(v(0,1.4,0)),'#9ff3ff');MSFX.roBouh();E.talkT=1}
     E.anim(dt,t,{talk:1})}
    else{piece.visible=false;const q=(k-.66)/.34;E.g.rotation.y+=dt*(4+q*18);E.anim(dt,t,{spin:10+q*30,assis:q>.8,dizzy:q>.8});if(q>.8&&!boing){boing=1;NOYAU.SFX.boing();NOYAU.camShake=.3;floatText('BOING !',E.g.position.clone().add(v(0,6,0)),'#ffd23d')}}
    bip.position.copy(B0);RODE.position.copy(bip.position).add(v(.9,-.6,.4))},
   cam:k=>[C.clone().add(v(-11,5,-3)),C.clone().lerp(B0,.35).add(v(0,2.5,0))],snap:true},
  {d:5,on(){say('Hé ! Il prend mon dé porte-bonheur ! Roulette file dans sa grotte en roulant, tout là-bas. Il faut le suivre !');NOYAU.SFX.star()},
   upd(k,dt){const t=t0(),L=ROW.lair;
    if(k<.35){E.anim(dt,t,{talk:1,up:1});const q=clamp(k/.3,0,1);RODE.position.lerpVectors(B0.clone().add(v(.9,-.6,.4)),E.g.position.clone().add(v(2.5,2.4,.6)),q)}
    else{const q=(k-.35)/.65;E.g.position.copy(C).lerp(roG(C.x+14,C.z+12),q);E.g.rotation.y=Math.atan2(L.x-C.x,L.z-C.z)+Math.PI/2;E.anim(dt,t,{spin:-12});RODE.position.copy(E.g.position).add(v(0,6.6,0));if(Math.random()<dt*5)MSFX.roTic()}
    bip.position.copy(B0)},
   cam:k=>[C.clone().add(v(-13,6,-6)),E.g.position.clone().add(v(0,3,0))],snap:false}
 ],()=>{scene.remove(piece);RODE.visible=false;RO.s.film=true;save();RO.start();updCam(0,true);setObjective();
  setTimeout(()=>say('Épreuve 1 : la grande roue des révisions ! Frappe la roue avec ton épée : elle choisit ta question. Les questions que tu avais ratées reviennent, pour les réussir cette fois !'),800)});
}
RO.intro=()=>roIntro();

const roHomeP=()=>{const L=ROW.lair;return roG(L.front[0]-L.fwd.z*7,L.front[1]+L.fwd.x*7)};
const roTableP=()=>roG(ROW.T3[0],ROW.T3[1]-4.2);
function roCupX(s){return ROW.T3[0]+(s-1)*3.6}
RO.start=()=>{
 ROS.asking=false;ROS.parle=0;ROR.spin=false;ROR.mv=null;ROC.st='';if(fight.on&&fight.m===RO)return;
 ROW.kids.forEach(k=>{k.st=ROT.kid[k.i]?'gone':'run';k.g.visible=false});
 ROGR.g.position.copy(roG(...ROR.p));ROW.cups.forEach(c=>{c.slot=c.i;c.y=0});roDesOff();
 ROM.g.visible=false;ROM.g.scale.setScalar(1);ROM.g.position.copy(roHomeP());
 const L=RO.lair;L.setSlots(monCrys(RO));if(RO.s.friend||monSession(RO)===2)L.openDoor(true);else L.close();
};

function roSpin(){
 if(ROR.spin||ROR.mv)return;const n=ROT.r,kind=['m','sp','m'][n],et=!ROR.star&&Math.random()<.25;
 ROR.seg=roTire(kind,et);ROR.r0=ROR.rot;ROR.r1=roCible(ROR.rot,ROR.seg)+(Math.random()-.5)*RO_PART*.5;ROR.t=0;ROR.spin=true;
 NOYAU.SFX.hit();bigText('Ça tourne !');say('La roue tourne… tic, tic, tic… Où va-t-elle s’arrêter ?')}
function roSpinUpd(dt){
 const D=ROGR.D;if(!ROR.spin){D.rotation.z=ROR.rot;return}ROR.t+=dt;const k=Math.min(1,ROR.t/3.6),e=1-Math.pow(1-k,3);
 const a=ROR.r0+(ROR.r1-ROR.r0)*e;if(roSegA(a)!==roSegA(ROR.rot))MSFX.roTic();ROR.rot=a;D.rotation.z=a;
 if(k<1)return;ROR.spin=false;MSFX.roDing();const kind=RO_SEG[roSegA(ROR.rot)],P=ROGR.g.position.clone().add(roV(0,7.5,0));
 if(kind==='star'){ROR.star=true;NOYAU.SAVE.stars+=3;updHUD();NOYAU.SFX.star();burst(P,0xffd23d,40,6);floatText('★ +3 étoiles !',P,'#ffd23d');say('Une étoile ! Trois étoiles pour toi… et tu relances la roue !');return}
 ROR.star=false;const n=ROT.r;floatText(kind==='sp'?'abc : un mot !':'1+2 : un calcul !',P,'#fff');
 say(kind==='sp'?'La roue a choisi : un mot !':'La roue a choisi : un calcul !');
 setTimeout(()=>roAsk(kind,`🎡 La grande roue ${n+1}/3`,()=>{ROT.r=n+1;save();setObjective();
  if(ROT.r<3){roPousse();return}
  say('Trois questions réussies ! La grande roue fait DING, DING, DING… et un cristal tombe de sa flèche !');const p=ROGR.g.position.clone().add(roV(0,3,2));
  setTimeout(()=>monGiveCrystal(RO,0,p,'Épreuve 2 : les dés qui rebondissent. Suis le rayon !'),1200)}),900)}
function roPousse(){const[x0,z0]=ROR.p;let x,z;do{const a=Math.random()*6.28,r=6+Math.random()*7;x=ROW.T1[0]+Math.sin(a)*r;z=ROW.T1[1]+Math.cos(a)*r}while(Math.hypot(x-x0,z-z0)<8);
 ROR.mv={x0,z0,x,z,t:0,d:Math.hypot(x-x0,z-z0)};ROGR.g.rotation.y=Math.atan2(-(z-z0),x-x0);MSFX.roRoule();
 say('Hop ! Roulette a poussé la roue : elle roule plus loin ! Rattrape-la et frappe-la encore.')}
function roRoueUpd(dt,t){
 const on=roTrial()===1||RO.s.friend;ROGR.g.visible=on;if(!on)return;roSpinUpd(dt);ROGR.rond.visible=roTrial()===1&&!ROR.spin&&!ROR.mv&&!ROS.asking;
 ROGR.rond.scale.setScalar(1+Math.sin(t*5)*.06);
 if(ROR.mv){const M=ROR.mv;M.t+=dt;const k=Math.min(1,M.t/2.4),e=k*(2-k),x=M.x0+(M.x-M.x0)*e,z=M.z0+(M.z-M.z0)*e;
  const avant=ROGR.g.position.clone();ROGR.g.position.copy(roG(x,z));ROR.rot-=avant.distanceTo(ROGR.g.position)/2.6;ROGR.D.rotation.z=ROR.rot;
  if(k>=1){ROR.p=[M.x,M.z];ROR.mv=null;save()}return}
 if(!ROR.spin){const a=Math.atan2(me.p.x-ROGR.g.position.x,me.p.z-ROGR.g.position.z);let d=a-ROGR.g.rotation.y;d=Math.atan2(Math.sin(d),Math.cos(d));ROGR.g.rotation.y+=d*Math.min(1,dt*2)}}

const roCupStar=()=>ROW.cups[ROC.star];
function roCupsShow(on){ROTAB.visible=on;for(const c of ROW.cups)c.G.visible=on}
function roCupPos(c){return roG(roCupX(c.slot),ROW.T3[1],.35+c.y)}
function roManche(){if(ROC.st)return;ROC.st='show';ROC.t=0;ROC.t0=performance.now();ROC.star=rint(0,2);ROC.sw=roEchanges(roLv(),ROT.g);ROC.k=0;ROC.pick=-1;
 ROW.cups.forEach(c=>{c.y=0});ROM.talkT=2;
 say(ROT.g||ROC.miss?'Roulette : « Regarde bien l’étoile… je mélange ! »':'Roulette : « À moi de gagner ! Je cache l’étoile de Bip sous un gobelet, je mélange… et tu dois la retrouver ! »',true)}
function roCupsUpd(dt,t){
 const on=roTrial()===3;roCupsShow(on);if(!on){ROST.visible=false;return}
 ROC.t+=dt;const S=roCupStar();
 if(ROC.st==='show'){
  const k=ROC.t;S.y=k<.6?0:k<1.2?(k-.6)/.6*2.2:k<2.4?2.2:k<3?2.2*(1-(k-2.4)/.6):0;if(k>3.2){ROC.st='mix';ROC.t=0}}
 else if(ROC.st==='mix'){const d=roSwapD(roLv(),ROT.g),sw=ROC.sw[ROC.k];if(!sw){ROC.st='pick';ROC.t=0;say('Où est l’étoile ? Frappe le bon gobelet avec ton épée !');
   for(const c of ROW.cups){c.G.position.copy(roCupPos(c))}}
  else{const k=Math.min(1,ROC.t/d),A=ROW.cups.find(c=>c.slot===sw[0]),B=ROW.cups.find(c=>c.slot===sw[1]);
   for(const[c,de,a,s]of[[A,sw[0],sw[1],1],[B,sw[1],sw[0],-1]]){const x0=roCupX(de),x1=roCupX(a),x=x0+(x1-x0)*k,z=ROW.T3[1]+Math.sin(k*Math.PI)*1.6*s;c.G.position.copy(roG(x,z,.35))}
   if(k>=1){A.slot=sw[1];B.slot=sw[0];ROC.k++;ROC.t=0;MSFX.roTic()}}}
 else if(ROC.st==='rev'){const c=ROW.cups[ROC.pick];c.y=Math.min(2.2,c.y+dt*5);if(ROC.pick!==ROC.star&&ROC.t>.9)S.y=Math.min(2.2,S.y+dt*5)}
 if(ROC.st!=='mix')for(const c of ROW.cups)c.G.position.copy(roCupPos(c));
 ROST.visible=ROC.st==='show'||ROC.st==='rev';ROST.position.copy(S.G.position).setY(H(S.G.position.x,S.G.position.z)+.95);ROST.rotation.y+=dt*3;
 for(const c of ROW.cups)c.G.children[0].material.emissive.setHex(ROC.miss>=2&&c===S&&ROC.st!=='show'?0x7a5a10:0x3a0a10);
}
function roCupHit(R){if(ROC.st!=='pick')return false;let b=null,bd=1e9;for(const c of ROW.cups){const d=Math.hypot(me.p.x-c.G.position.x,me.p.z-c.G.position.z);if(d<bd){bd=d;b=c}}
 if(!b||bd>R+1.8)return false;me.monHit=true;ROC.pick=b.i;ROC.st='rev';ROC.t=0;ROC.t0=performance.now();NOYAU.SFX.hit();
 if(b.i===ROC.star){NOYAU.SFX.star();burst(b.G.position.clone().add(roV(0,1,0)),0xffd23d,40,6);floatText('L’étoile !',b.G.position.clone().add(roV(0,3,0)),'#ffd23d');ROC.miss=0;
  setTimeout(()=>{MSFX.roBouh();ROM.talkT=2;ROC.boude=2.4;say('Roulette : « Encore perdu ?! C’est pas juste ! » Il tourne, tourne… BOING, sur les fesses !',true);setTimeout(NOYAU.SFX.boing,1500)},700);
  const n=ROT.g;setTimeout(()=>{ROC.st='';roAsk(['sp','m','sp'][n],`🥤 Le jeu des gobelets ${n+1}/3`,()=>{ROT.g=n+1;save();setObjective();
   if(ROT.g<3){say('Bravo ! Roulette veut sa revanche… Attention, il va plus vite !');setTimeout(()=>{if(roTrial()===3&&!ROC.st)roManche()},2200);return}
   say('Trois fois de suite ! Roulette n’en revient pas. Sous le dernier gobelet, il y a… un cristal !');const p=roCupPos(ROW.cups[1]).add(roV(0,2,0));setTimeout(()=>monGiveCrystal(RO,2,p,''),1200)})},3200)}
 else{ROC.miss++;MSFX.roTic();floatText('Vide !',b.G.position.clone().add(roV(0,3,0)),'#fff');ROM.talkT=1.5;
  setTimeout(()=>say(ROC.miss>=2?'Raté, pas grave ! L’étoile était là. Cette fois, le bon gobelet va briller un peu. On recommence !':'Raté, pas grave ! Regarde : l’étoile était là. On recommence !'),900);
  setTimeout(()=>{if(roTrial()===3){ROC.st='';roManche()}},3600)}
 return true}

const roKidNext=()=>{let b=null,bd=1e9;for(const k of ROW.kids){if(k.st!=='run')continue;const d=k.g.position.distanceTo(me.p);if(d<bd){bd=d;b=k}}return b};
function roCatch(k){
 if(k.st!=='run'||ROS.asking)return;ROS.asking=true;me.monHit=true;k.st='ask';NOYAU.SFX.hit();MSFX.roTic();const n=ROT.kid.filter(Boolean).length;floatText('Attrapé !',k.g.position.clone().add(roV(0,1.8,0)),'#ffd23d');
 say(n===0?'Tu as attrapé un Dédé, un petit dé de Roulette ! Il rentre chez lui si tu réponds à sa question :':n===1?'Encore un Dédé ! Sa question :':'Le dernier Dédé ! Sa question :');
 setTimeout(()=>roAsk(['sp','m','sp'][n],`🎲 Le Dédé ${n+1}/3`,()=>{ROT.kid[k.i]=true;save();k.st='fly';k.t=0;NOYAU.SFX.star();const r=3-ROT.kid.filter(Boolean).length;
  if(r)say(`Le Dédé roule vers la grotte ! Encore ${r} à attraper.`);else{NOYAU.SFX.unlock();say('Tous les Dédés sont rentrés ! Va devant la grotte de Roulette : il veut jouer.')}setObjective()}),1200);
}
function roKidsUpd(dt,t){
 const s2=monSession(RO)===2&&!fight.on;
 for(const k of ROW.kids){k.t+=dt;const g=k.g;
  if(k.st==='run'){g.visible=s2;if(!s2)continue;const near=Math.hypot(g.position.x-me.p.x,g.position.z-me.p.z);if(near<6&&k.t>1.5){k.dir=-k.dir;k.t=0}
   k.a+=k.dir*(near<9?[.4,.55,.7][roLv()]:.28)*dt;g.position.copy(roG(ROW.AR[0]+Math.cos(k.a)*12,ROW.AR[1]-3+Math.sin(k.a)*9,.6+Math.abs(Math.sin(t*7+k.i))*.9));g.rotation.set(Math.sin(t*7+k.i)*.4,k.a*k.dir+Math.PI/2,0)}
  else if(k.st==='ask')g.visible=true;
  else if(k.st==='fly'){const L=ROW.lair;g.position.x=lerp(g.position.x,L.front[0],dt*1.3);g.position.z=lerp(g.position.z,L.front[1],dt*1.3);g.position.y=H(g.position.x,g.position.z)+.6+Math.abs(Math.sin(k.t*9))*.5;g.rotation.x+=dt*8;if(k.t>2.4){k.st='gone';g.visible=false}}
  else g.visible=false}
}

RO.trials=()=>[
 {d:RO.s.crys[0],e:'🎡',t:'La grande roue des révisions : frappe la roue, elle choisit ta question',p:`${ROT.r}/3`},
 {d:RO.s.crys[1],e:'🎲',t:'Les dés qui rebondissent : touche tous les dés, puis compte',p:`${ROT.e2}/3`},
 {d:RO.s.crys[2],e:'🥤',t:'Le jeu des gobelets : retrouve l’étoile sous le bon gobelet',p:`${ROT.g}/3`}];
RO.target=()=>{const tr=roTrial();if(!tr)return null;
 if(tr===1){const p=ROGR.g.position;return[p.x,p.z,`Épreuve 1 · ${RO.trials()[0].t} (${ROT.r}/3)`]}
 if(tr===2)return ROE2.cible()||[ROW.T2[0],ROW.T2[1],`Épreuve 2 · ${RO.trials()[1].t} (${ROT.e2}/3)`];
 if(ROC.st==='pick')return[ROW.T3[0],ROW.T3[1]+2,'Frappe le gobelet où se cache l’étoile !'];
 return[ROW.T3[0],ROW.T3[1]+3,`Épreuve 3 · ${RO.trials()[2].t} (${ROT.g}/3)`]};
RO.target2=()=>{const k=roKidNext();
 return k?[k.g.position.x,k.g.position.z,`Session 2 : attrape les Dédés avec ton épée (${ROT.kid.filter(Boolean).length}/3)`]:[ROW.AR[0],ROW.AR[1],'Va devant la grotte de Roulette : le combat de la roue commence !']};
RO.map=(c,tx,tz)=>{
 if(!RO.s.film)return;c.font='18px sans-serif';const tr=roTrial();
 if(tr===1)c.fillText('🎡',tx(ROGR.g.position.x),tz(ROGR.g.position.z));
 else if(tr===2){if(ROE2.actif)ROE2.carte(c,tx,tz);else c.fillText('🎲',tx(ROW.T2[0]),tz(ROW.T2[1]))}
 else if(tr===3)c.fillText('🥤',tx(ROW.T3[0]),tz(ROW.T3[1]));
 if(monSession(RO)===2)for(const k of ROW.kids)if(k.st==='run'&&k.g.visible)c.fillText('🎲',tx(k.g.position.x),tz(k.g.position.z));
 c.font='20px sans-serif';c.fillText(RO.s.friend?'😊':'🎡',tx(ROW.LR2[0]),tz(ROW.LR2[1]))};
RO.strike=R=>{
 if(me.monHit||fight.on||ROS.asking)return false;const tr=roTrial();
 if(tr===1&&!ROR.spin&&!ROR.mv&&Math.hypot(me.p.x-ROGR.g.position.x,me.p.z-ROGR.g.position.z)<R+3.2){me.monHit=true;roSpin();return true}
 if(tr===2&&ROE2.frappe(R))return true;
 if(tr===3&&roCupHit(R))return true;
 if(monSession(RO)===2){const k=roKidNext();if(k&&k.g.visible&&Math.hypot(k.g.position.x-me.p.x,k.g.position.z-me.p.z)<R+1.8){roCatch(k);return true}}
 return false};

function roCamFade(){if(ROM.g.visible)ROM.g.visible=camera.position.distanceTo(ROM.g.position.clone().add(roV(0,3,0)))>5}
const roNeed=()=>roLv()?3:2;
function roPres(R){return Math.hypot(me.p.x-ROF.p.x,me.p.z-ROF.p.z)<R+3.8}
function roBon(txt){ROF.k++;ROM.sq=1.2;MSFX.roDing();burst(ROF.p.clone().add(roV(0,4,0)),0xffd23d,30,6);floatText(txt,ROF.p.clone().add(roV(0,7.5,0)),'#ffd23d');NOYAU.camShake=.25}
function roRate(txt){ROF.miss++;MSFX.roTic();floatText(txt,me.p.clone().add(roV(0,3,0)),'#fff');
 if(ROF.miss===2)say(['Attends qu’il s’arrête de rouler, puis frappe !','Frappe un dé tombé par terre : il roule jusqu’à Roulette !','Attends que la part dorée soit sous sa flèche, puis frappe !'][fight.ph],true)}
function roFinPhase(txt){ROF.st='stun';fightStun(txt)}
function roDe(){let b=ROW.des.find(x=>!x.st);if(!b){const ring=new THREE.Mesh(new THREE.RingGeometry(1.2,1.7,24),glowM(0xff4a3d,.7));ring.rotation.x=-Math.PI/2;scene.add(ring);
  const g=makeDe(0xffffff,1.3);scene.add(g);b={ring,g,st:''};ROW.des.push(b)}
 const a=Math.random()*6.28,r=1.5+Math.random()*3;b.p=roG(me.p.x+Math.sin(a)*r,me.p.z+Math.cos(a)*r);b.from=ROF.p.clone().add(roV(0,5,0));b.st='air';b.t=0;b.ring.position.copy(b.p).add(roV(0,.12,0));b.ring.visible=true;b.g.visible=true}
function roDesUpd(dt){for(const b of ROW.des){if(!b.st)continue;b.t+=dt;
 if(b.st==='air'){const k=Math.min(1,b.t/1.4);b.g.position.lerpVectors(b.from,b.p,k);b.g.position.y+=Math.sin(k*Math.PI)*6+.65;b.g.rotation.x+=dt*8;b.g.rotation.z+=dt*6;b.ring.scale.setScalar(1.2-k*.3);
  if(k>=1){b.st='sol';b.t=0;b.ring.visible=false;NOYAU.SFX.tap();burst(b.p.clone().add(roV(0,.5,0)),0xffffff,16,4);b.g.rotation.set(0,Math.random()*6,0);
   if(Math.hypot(me.p.x-b.p.x,me.p.z-b.p.z)<1.8&&me.p.y<b.p.y+2){me.v.set((me.p.x-b.p.x)*3,6.5,(me.p.z-b.p.z)*3);me.ground=false;NOYAU.SFX.boing();floatText('BOING !',me.p.clone().add(roV(0,2.4,0)),'#ffd23d')}}}
 else if(b.st==='sol'){b.g.position.copy(b.p).add(roV(0,.65+Math.abs(Math.sin(b.t*6))*.1,0));if(b.t>6){b.st='';b.g.visible=false}}
 else if(b.st==='ret'){const k=Math.min(1,b.t/.6);b.g.position.lerpVectors(b.p,ROF.p.clone().add(roV(0,3.4,0)),k);b.g.rotation.x+=dt*14;
  if(k>=1){b.st='';b.g.visible=false;roBon(pick(['BONK ! En plein dans la roue !','Bien renvoyé !']));if(ROF.k>=roNeed())roFinPhase('« Aïe, mes dés ! » Roulette a le tournis… Vite, touche-le !')}}}}
function roDesOff(){for(const b of ROW.des){b.st='';b.ring.visible=false;b.g.visible=false}}
function roDoree(){const a=((ROM.W.rotation.z%(2*Math.PI))+2*Math.PI)%(2*Math.PI);let d=a-RO_PART/2;d=Math.atan2(Math.sin(d),Math.cos(d));return Math.abs(d)<[.55,.42,.32][roLv()]}
let RORING=null;
function roRing(on,c){if(!RORING){RORING=new THREE.Mesh(new THREE.RingGeometry(4.4,5.1,40),new THREE.MeshBasicMaterial({color:0xff5a5a,transparent:true,opacity:.6,depthWrite:false}));RORING.rotation.x=-Math.PI/2;scene.add(RORING)}
 RORING.visible=on;if(on){RORING.position.copy(ROF.p).add(roV(0,.15,0));RORING.material.color.setHex(c)}}
RO.fight={
 pos:()=>ROF.p,rad:()=>2.8,
 hint:()=>fight.mode==='stun'?'Vite, touche Roulette : il a le tournis !':fight.mode==='q'?'Réponds pour recharger ton épée':fight.mode==='intro'?'Roulette sort de sa grotte en roulant…':RO.fight.phases[fight.ph].hint,
 start(){RO.lair.openDoor();ROM.g.visible=true;ROM.g.scale.setScalar(.9);ROF.p.copy(roHomeP());ROF.t=0;ROF.st='';
  say('Roulette : « Tu veux mon dé porte-bonheur ? Alors joue contre moi ! Cette fois, c’est moi qui gagne ! »',true);ROM.talkT=3;MSFX.roRoule()},
 stun(on){},
 ouch(){ROM.sq=1.4;MSFX.roDing();burst(ROF.p.clone().add(roV(0,4,0)),0xffd23d,40,7);floatText(pick(['DING !','Ouille, ça tourne !','Tic-tac-toc !']),ROF.p.clone().add(roV(0,7.5,0)),'#ffd23d')},
 upd(dt,t){
  if(fight.mode==='win')return;const E=ROM;
  if(fight.mode==='intro'){ROF.t+=dt;ROF.p.lerp(roG(...ROW.AR),Math.min(1,dt*1.2));E.g.visible=true;E.g.position.copy(ROF.p);E.g.rotation.y=Math.atan2(me.p.x-ROF.p.x,me.p.z-ROF.p.z);E.anim(dt,t,{talk:ROF.t<2,spin:ROF.t<2.6?-6:0});
   if(ROF.t>3.4){NOYAU.SFX.crack();NOYAU.camShake=.3;fightPhase()}return}
  E.g.visible=true;E.g.position.copy(ROF.p);
  if(fight.mode==='stun'||fight.mode==='q'){roRing(false);E.anim(dt,t,{dizzy:1,spin:2});E.g.rotation.y+=dt*1.5;roDesOff();roCamFade();return}
  const ph=fight.ph;
  if(ph!==0||ROF.st!=='roll')E.g.rotation.y=Math.atan2(me.p.x-ROF.p.x,me.p.z-ROF.p.z);
  if(ph===0)E.anim(dt,t,{spin:ROF.st==='roll'?-10:0,talk:ROF.st==='stop'});else if(ph===1)E.anim(dt,t,{up:Math.sin(t*2)>.6,talk:Math.sin(t*.9)>.7});
  roRing(fight.mode==='act'&&ph!==1,ph===0?(ROF.st==='stop'?0x52d06b:0xff5a5a):(roDoree()?0xffd23d:0xff5a5a));roCamFade()},
 phases:[
  {intro:'Phase 1 : Roulette roule en rond à toute vitesse ! Quand il freine et s’arrête, vite, frappe-le avec ton épée !',hint:'Frappe Roulette quand il s’arrête de rouler',nope:'Attends qu’il s’arrête !',
   begin(){ROF.st='roll';ROF.k=0;ROF.miss=0;ROF.a=0;ROF.rT=[3.5,3,2.6][roLv()]},again(){ROF.st='roll';ROF.k=0;ROF.rT=3},
   strike(R){if(!roPres(R)||me.monHit)return false;me.monHit=true;
    if(ROF.st==='stop'){roBon(pick(['DING ! Touché !','Bien vu, il est arrêté !']));ROF.st='roll';ROF.rT=[3,2.6,2.2][roLv()];if(ROF.k>=roNeed())roFinPhase('Roulette est tout étourdi, il a le tournis… Vite, touche-le !')}
    else roRate('Il roule trop vite !');return true},
   upd(dt,t){ROF.rT-=dt;const C=roG(...ROW.AR);
    if(ROF.st==='roll'){ROF.a+=[.55,.7,.85][roLv()]*dt;const p=roG(C.x+Math.sin(ROF.a)*8,C.z+Math.cos(ROF.a)*8);ROM.g.rotation.y=ROF.a+Math.PI;ROF.p.copy(p);if(Math.random()<dt*6)MSFX.roTic();
     if(Math.hypot(me.p.x-p.x,me.p.z-p.z)<3&&me.ground){me.v.set((me.p.x-p.x)*2.5,6,(me.p.z-p.z)*2.5);me.ground=false;NOYAU.SFX.boing();floatText('BOING !',me.p.clone().add(roV(0,2.4,0)),'#ffd23d')}
     if(ROF.rT<=0){ROF.st='stop';ROF.rT=[2.8,2.2,1.8][roLv()];MSFX.roBouh();floatText('Hiii… Stop !',ROF.p.clone().add(roV(0,7.5,0)),'#9ff3ff')}}
    else if(ROF.rT<=0){ROF.st='roll';ROF.rT=[3.5,3,2.6][roLv()]}}},
  {intro:'Phase 2 : Roulette lance ses dés ! Évite les cercles rouges, puis frappe un dé tombé par terre : il roule jusqu’à Roulette !',hint:'Frappe un dé tombé par terre pour le renvoyer sur Roulette',nope:'Frappe d’abord un dé tombé par terre !',
   begin(){ROF.st='act';ROF.k=0;ROF.miss=0;ROF.cT=1},again(){ROF.st='act';ROF.k=0;ROF.cT=1},
   strike(R){if(me.monHit)return false;let b=null,bd=1e9;for(const x of ROW.des){if(x.st!=='sol')continue;const d=Math.hypot(me.p.x-x.p.x,me.p.z-x.p.z);if(d<R+1.8&&d<bd){bd=d;b=x}}
    if(!b)return false;me.monHit=true;b.st='ret';b.t=0;NOYAU.SFX.hit();return true},
   upd(dt,t){ROF.cT-=dt;if(ROF.cT<=0){ROF.cT=[3,2.5,2.1][roLv()];roDe();MSFX.roRoule();ROM.talkT=.8}roDesUpd(dt)}},
  {intro:'Phase 3 : la roue de son ventre tourne ! Frappe quand la part dorée est juste sous sa flèche rouge : l’anneau devient doré.',hint:'Frappe quand la part dorée est sous sa flèche (anneau doré)',nope:'Attends la part dorée !',
   begin(){ROF.st='act';ROF.k=0;ROF.miss=0;ROF.vu=false},again(){ROF.st='act';ROF.k=0},
   strike(R){if(!roPres(R)||me.monHit)return false;me.monHit=true;
    if(roDoree()){roBon(pick(['DING ! La part dorée !','Jackpot !']));if(ROF.k>=roNeed())roFinPhase('La roue de Roulette s’emballe… il a le tournis ! Vite, touche-le !')}
    else roRate('Pas encore : attends la part dorée !');return true},
   upd(dt,t){ROM.anim(dt,t,{spin:[1.6,2.1,2.6][roLv()],talk:Math.sin(t*.9)>.7});const v=roDoree();if(v&&!ROF.vu)MSFX.roTic();ROF.vu=v}}
 ],
 win(done){
  roDesOff();roRing(false);burst(ROF.p.clone().add(roV(0,4,0)),0xffd23d,90,9);setTimeout(()=>bigText('Gagné !'),700);
  RO.s.friend=true;RO.s.date=today();NOYAU.SAVE.stars+=25;save();updHUD();
  say('Roulette (tout doux) : « Pardon, chevalier. Je perds à tous les jeux… alors je voulais un porte-bonheur, pour gagner une fois ! »',true);setTimeout(()=>roRewardFilm(done),4800);
 }
};
RO.fightAsk=onOk=>{const kind=['m','sp','m'][fight.ph];MSFX.roDing();bigText(kind==='sp'?'abc : un mot !':'1+2 : un calcul !');
 setTimeout(()=>roAsk(kind,'⚔️ La roue tire ta question : réponds juste !',onOk),700)};
function roRewardFilm(done){
 const v=roV,E=ROM,K=roG(...ROW.AR),t0=()=>performance.now()/1000,KP=roG(ROW.AR[0]-5,ROW.AR[1]-6);let f1=0,f2=0,mr=null;
 E.g.visible=true;E.g.position.copy(K);me.p.copy(KP);me.v.set(0,0,0);hero.g.position.copy(KP);RODE.visible=true;
 playFilm([
  {d:6,on(){say('Roulette rend le dé porte-bonheur à Bip. Bip : « Tu sais, Roulette, on ne gagne pas toujours. Mais on peut jouer ensemble ! » Roulette rit : « Tic, tic, DING ! »',true)},
   upd(k,dt){const t=t0();E.anim(dt,t,{talk:1,content:k>.5,hop:k>.6});bip.position.copy(KP).add(v(1.2,2.3,1));const q=clamp((k-.1)/.3,0,1);RODE.position.lerpVectors(E.g.position.clone().add(v(2.5,2.4,.6)),bip.position.clone().add(v(.6,-.5,.3)),q);
    if(q>=1&&!f1){f1=1;NOYAU.SFX.star();floatText('Mon dé !',bip.position.clone().add(v(0,1.4,0)),'#ffd23d')}},
   cam:k=>[K.clone().add(v(-7,5,-10)),K.clone().add(v(0,3.5,0))],snap:true},
  {d:6,on(){say('Pour te dire merci, Roulette te donne un cadeau : la roue de la chance ! Un tour gratuit chaque jour, dans ton Bestiaire, sur toutes les planètes.')},
   upd(k,dt){const t=t0();E.anim(dt,t,{content:1,up:k<.3,spin:3});
    if(!f2&&k>.25){f2=1;mr=makeGrandeRoue();mr.g.scale.setScalar(.25);mr.rond.visible=false;scene.add(mr.g);NOYAU.SFX.power()}
    if(mr){mr.g.position.copy(K.clone().lerp(KP,Math.min(1,(k-.25)*2))).add(v(0,2.2+Math.sin(t*3)*.2,0));mr.D.rotation.z+=dt*6;mr.g.rotation.y+=dt*2;
     if(k>.8&&mr.g.visible){mr.g.visible=false;NOYAU.SFX.crystal();burst(hero.g.position.clone().add(v(0,1.5,0)),0xffd23d,60,6);floatText('🎡 La roue de la chance !',hero.g.position.clone().add(v(0,3,0)),'#ffd23d')}}},
   cam:k=>[K.clone().lerp(KP,.5).add(v(-8,5,-7)),K.clone().lerp(KP,.5).add(v(0,2.5,0))],snap:true}
 ],()=>{if(mr){scene.remove(mr.g);mr=null}RODE.visible=false;fight.on=false;
  RO.start();RO.lair.openDoor(true);
  showFriendCard(RO,()=>showTeaser(RO.next,()=>{done();say('Roulette est ton ami ! Chaque jour, ouvre ton Bestiaire 🐾 pour ton tour de roue gratuit.')}))});
}

ITEMS.push({pos:()=>ROM.g.position,r:7,icon:'🎡',label:'Roulette',cond:()=>!me.car&&!!RO.s.film&&!RO.s.friend&&!fight.on&&monSession(RO)===1.5,act:()=>{
 say(`Chut… Roulette fait la sieste devant sa grotte, avec le dé de Bip. Sa grotte s’ouvrira dans ${monWaitMin(RO)} minute${monWaitMin(RO)>1?'s':''}, ou à ta prochaine visite.`);MSFX.snore()}});
ITEMS.push({pos:()=>ROM.g.position,r:7,icon:'🎡',label:'Tour de roue',cond:()=>!me.car&&RO.s.friend&&!fight.on&&!tour.on&&ROM.g.visible&&NOYAU.SAVE.roue!==today(),act:()=>{ROM.sq=1;NOYAU.SFX.tap();roRoue()}});
ITEMS.push({pos:()=>ROM.g.position,r:7,icon:'🤗',label:'Câlin',cond:()=>!me.car&&RO.s.friend&&!fight.on&&!tour.on&&ROM.g.visible&&NOYAU.SAVE.roue===today(),act:()=>{ROM.sq=1;ROM.talkT=2;MSFX.roDing();
 say(pick(['Roulette : « Tu savais ? Jupiter tourne très vite sur elle-même : une journée y dure environ 10 heures ! »','Roulette : « Pour bien retenir, on révise un peu chaque jour. C’est pour ça que ma roue fait revenir ce que tu as raté ! »','Roulette : « Demain, reviens tourner ma roue ! Tic, tic, DING ! »']),true)}});

RO.upd=(dt,t)=>{
 if(film.on)return;const tr=roTrial();roRoueUpd(dt,t);roCupsUpd(dt,t);
 if(tr===1&&!ROS.parle&&NOYAU.state==='play'&&!NOYAU.cut&&Math.hypot(me.p.x-ROW.T1[0],me.p.z-ROW.T1[1])<28){ROS.parle=1;say('Voici la grande roue des révisions ! Frappe-la avec ton épée : « abc », c’est un mot ; « 1 plus 2 », c’est un calcul ; l’étoile, c’est un cadeau !')}
 if(tr===2&&!ROE2.actif&&!ROS.asking&&NOYAU.state==='play'&&!NOYAU.cut&&Math.hypot(me.p.x-ROW.T2[0],me.p.z-ROW.T2[1])<24)ROE2.ouvre();
 if(ROE2.actif)ROE2.upd(dt,t);
 if(tr===3&&!ROC.st&&!ROS.asking&&NOYAU.state==='play'&&!NOYAU.cut&&$('modal').classList.contains('hide')&&Math.hypot(me.p.x-ROW.T3[0],me.p.z-ROW.T3[1])<11)roManche();
 if(ROC.st&&ROC.st!=='rev'&&Math.hypot(me.p.x-ROW.T3[0],me.p.z-ROW.T3[1])>35){ROC.st='';say('Le jeu des gobelets s’arrête. Reviens devant la table bleue pour rejouer !')}
 roKidsUpd(dt,t);
 if(fight.on&&fight.m===RO)return;const L=RO.lair,M=ROM;if(!RO.s.friend)L.setSlots(monCrys(RO));L.glow.material.opacity=.18+Math.sin(t*3)*.08;
 M.g.visible=!!RO.s.film;if(!M.g.visible)return;
 const se=monSession(RO),c=tr===3?roTableP():roHomeP(),near=me.p.distanceTo(M.g.position)<30;M.g.position.copy(c);
 if(ROC.boude>0){ROC.boude-=dt;M.g.rotation.y+=dt*(6+(2.4-ROC.boude)*8);M.anim(dt,t,{spin:20,assis:ROC.boude<1,dizzy:ROC.boude<1});return}
 if(RO.s.friend){M.g.rotation.y=Math.atan2(me.p.x-c.x,me.p.z-c.z);M.anim(dt,t,{content:1,spin:.6,talk:near&&Math.sin(t*.7)>.6})}
 else if(se===1.5){M.anim(dt,t,{});if(near&&Math.random()<dt*.3){MSFX.snore();floatText('Z z z…',M.g.position.clone().add(roV(0,7,0)),'#fff')}}
 else if(tr===3){M.g.rotation.y=0;M.anim(dt,t,{shuffle:ROC.st==='mix',talk:ROC.st==='show'})}
 else{M.g.rotation.y=Math.sin(t*.5)*.8;M.anim(dt,t,{spin:Math.sin(t*.3)>.5?3:0,talk:Math.sin(t*.9)>.7});if(near&&Math.random()<dt*.15){MSFX.roTic();floatText(pick(['Tic, tic, tic…','Qui veut jouer ?']),M.g.position.clone().add(roV(0,7,0)),'#ffd23d')}}
 if(RO.s.film&&!RO.s.friend&&NOYAU.state==='play'&&!NOYAU.cut&&se===2&&!roKidNext()&&!ROS.asking&&!ROW.kids.some(k=>k.st==='fly'||k.st==='ask')&&Math.hypot(me.p.x-ROW.AR[0],me.p.z-ROW.AR[1])<12)fightStart(RO);
};

RO.daily={n:'Roulette',e:'🎡',ball:0xffc23d,
 hello:'Roulette arrive : « Boss du jour ! Tic, tic, tic… » Touche-le quand il a le tournis !',
 stun:['Roulette a le tournis ! Vite, touche-le !','Sa roue s’arrête : maintenant !','Il est tombé sur les fesses : vas-y !'],win:'Roulette fait tourner sa roue : « DING ! Bravo, chevalier ! »',
 hitT:'Touche Roulette, il a le tournis !',waitT:'Roulette : attends qu’il ait le tournis',goT:'Va jouer avec Roulette, le boss du jour',stepT:'Bats Roulette, le boss du jour : touche-le quand il a le tournis',
 G:null,make(){if(!this.G){const E=makeRoulette();E.g.scale.setScalar(.5);this.G=E}return this.G},
 upd(dt,t,phase){const E=this.G;if(!E)return;E.anim(dt,t,{dizzy:phase==='dizzy',talk:phase!=='dizzy'&&Math.sin(t*2)>.5,hop:phase==='spin',spin:phase==='spin'?12:1});
  if(phase==='spin')E.g.rotation.y+=dt*9;else E.g.rotation.y=Math.atan2(me.p.x-tm.p.x,me.p.z-tm.p.z)}};
jeuTest({ROT,ROW,ROF,ROS,ROR,ROC,get ROM(){return ROM},get ROE2(){return ROE2},get roTrial(){return roTrial()},roCompte,roEchanges,roTire,roSegA,roCible,roSpin,roManche,roCupHit,roCatch,roDoree,roAsk,RO_SEG});
}
