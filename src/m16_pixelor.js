/* ================= JOUR 16 : PIXELOR, LE LUTIN QUI CASSE LES SATELLITES (Saturne) =================
   Personnage original : un petit lutin tout en cubes, vert menthe, avec de grandes oreilles en escalier, de gros yeux carrés,
   des joues roses carrées et une antenne terminée par un pixel rose qui clignote. Il parle en « Bloup-bloup ! » comme un vieux jeu vidéo.
   Gag : quand il a peur, il se pixelise : POUF ! il éclate en petits cubes… et se remonte souvent à l’envers (« Oups ! »).
   Annonce : Bip montre ses trois mini-satellites tout neufs, qui flottent au-dessus de la glace. « Bloup-bloup ! » Pixelor arrive
             en sautillant, démonte une parabole, fait tomber des panneaux (CLAC !). Bip crie « Hé ! » : Pixelor a si peur qu’il se
             pixelise (POUF !), se remonte à l’envers, prend les trois puces lumineuses des satellites et file vers sa grotte, à l’ouest.
   Session 1 (à l’ouest de la Comète) :
     🔷 les formes : le satellite radio a perdu ses pièces ; trouver la pièce de la bonne forme (triangle, carré, hexagone… selon
        l’âge) et la toucher avec l’épée pour qu’elle vole dans son trou ; une question après chaque pièce,
     🪞 le miroir : le panneau solaire du deuxième satellite est une grille de pixels ; marcher sur les cases pour allumer, de l’autre
        côté de la ligne dorée, le dessin du miroir (3 dessins, de plus en plus grands) ; une question après chaque dessin,
     📍 les coordonnées : les pièces du troisième satellite sont enterrées dans une grille (colonnes A, B, C… et lignes 1, 2, 3…) ;
        Bip donne la case (« colonne B, ligne 3 »), on creuse avec l’épée ; un Pixelinet fait « Bouh ! » dans les mauvaises cases
        et se pixelise de peur ; une question par pièce.
   Session 2 : 3 murs de pixels construits par les Pixelinets (toc toc avec l’épée, une question chacun, le mur explose en pixels),
     puis le combat sur la grille : 1. cache-cache aux coordonnées 2. renvoyer ses cubes rebondissants 3. compléter son portrait
     dans le miroir. À chaque fois il se pixelise de peur (ou de rire) et on le touche. Une question par phase.
   Récompense : feu d’artifice de pixels (les satellites repartent en orbite) et un mini-satellite compagnon qui tourne autour du chevalier.
   Vrai fait : un satellite tombe tout le temps vers sa planète, mais il avance si vite de côté qu’il la rate à chaque fois : il tourne
               autour. La Station spatiale fait le tour de la Terre en à peu près une heure et demie. */

/* ---------- Bruitages ---------- */
Object.assign(MSFX,{
 bloup:()=>{[523,784,659,1047].forEach((f,i)=>tone(f,.07,'square',.07,1,i*.07));tone(262,.18,'square',.05,.6,.28)},
 pixel:()=>{for(let i=0;i<9;i++)tone(300+Math.random()*1500,.05,'square',.06,1,i*.035);noise(.3,.1,5200)},
 regroup:()=>{for(let i=0;i<7;i++)tone(1600-i*160,.05,'square',.05,1,i*.04)},
 clac:()=>{noise(.06,.3,3000);tone(880,.08,'square',.08,.7);tone(1320,.1,'triangle',.08,1,.05)},
 dig:()=>{noise(.25,.2,1400);tone(160,.15,'sine',.15,.6)},
 boo:()=>{sweep('square',[200,520,180],[.1,.35],.07,[700,1600,600])},
 fire:()=>{noise(.12,.18,3000);[1047,1319,1568,2093,1568,2637].forEach((f,i)=>tone(f,.09,'square',.05,1,.15+i*.06))}
});

/* ---------- Les modèles : Pixelor (un lutin en cubes qui peut éclater en pixels) et les satellites de Bip ---------- */
const pxV=(x,y,z)=>new THREE.Vector3(x,y,z);
const PX_BOX=new THREE.BoxGeometry(1,1,1);
// un satellite : une boîte dorée, deux panneaux solaires, une parabole et une antenne
function makeSat(s=1){
 const g=new THREE.Group(),inner=new THREE.Group();g.add(inner);inner.scale.setScalar(s);
 mesh(PX_BOX,lam(0xe8c04a,{emissive:0x3a2a00,flatShading:true}),0,0,0,inner).scale.set(1.3,1.1,1.1);
 const pm=new THREE.MeshLambertMaterial({color:0x3b5bdb,emissive:0x0a1440});
 const panels=[-1,1].map(k=>{const p=mesh(PX_BOX,pm,k*1.9,0,0,inner);p.scale.set(2.3,.06,1);mesh(PX_BOX,lam(0xbfc6d6),k*.75,0,0,inner).scale.set(.5,.08,.08);return p});
 const dish=new THREE.Group();dish.position.set(0,.75,0);inner.add(dish);
 const d=mesh(new THREE.SphereGeometry(.55,14,8,0,Math.PI*2,0,Math.PI/2.6),lam(0xf2f4ff,{side:THREE.DoubleSide}),0,.15,0,dish);d.rotation.x=Math.PI;
 mesh(new THREE.CylinderGeometry(.04,.04,.5,6),lam(0xbfc6d6),0,-.05,0,dish);
 const ant=new THREE.Group();ant.position.set(.4,-.55,.3);inner.add(ant);mesh(new THREE.CylinderGeometry(.03,.03,.9,5),lam(0xbfc6d6),0,-.4,0,ant);
 const lamp=new THREE.Mesh(new THREE.SphereGeometry(.13,8,6),new THREE.MeshBasicMaterial({color:0x444455}));lamp.position.set(-.4,.62,.4);inner.add(lamp);
 const S={g,inner,panels,pm,dish,ant,lamp,lit:0};
 S.light=k=>{S.lit=k;pm.emissive.setHex(k>0?0x3a6aff:0x0a1440);pm.emissiveIntensity=.3+k*.7;lamp.material.color.setHex(k>=1?0x52ff8a:k>0?0xffd23d:0x444455)};
 return S;
}
// des petits cubes de toutes les couleurs qui retombent : le feu d’artifice de pixels
const PX_FX=[],PX_COLS=[0xff5fc8,0x4fd6a0,0xffe14d,0x4fa8ff,0xff8a3d,0xb06bff];
function pxFxUpd(dt){for(let i=PX_FX.length-1;i>=0;i--){const f=PX_FX[i];f.t+=dt;f.v.y-=9*dt;f.m.position.addScaledVector(f.v,dt);f.m.rotation.x+=dt*5;f.m.rotation.y+=dt*4;
 if(f.t>f.life){scene.remove(f.m);PX_FX.splice(i,1)}else if(f.t>f.life-.3)f.m.scale.multiplyScalar(.9)}}

/* ---------- Le monstre ---------- */
const PX=addMonster({id:'pixelor',day:16,planet:'saturne',n:'Pixelor',e:'👾',where:'Saturne · les satellites',crysC:0xff8fdc,crysE:'🛰️',
 why:'Il n’était pas méchant : Pixelor adore les petites lumières qui clignotent… alors il démontait les satellites pour jouer avec leurs puces lumineuses ! Et quand on le surprend, il a si peur qu’il se transforme en pixels.',
 fact:'Un satellite tombe tout le temps vers sa planète… mais il avance si vite de côté qu’il la rate à chaque fois : alors il tourne autour ! La Station spatiale fait le tour de la Terre en à peu près une heure et demie.',
 factMore:'Les lunes sont des satellites naturels : Saturne en a plus de 270 connues. La sonde Cassini, un satellite fabriqué par les humains, a tourné autour de Saturne pendant 13 ans, de 2004 à 2017.',
 reward:'un feu d’artifice de pixels 🎆 et un mini-satellite compagnon 🛰️ qui tourne autour de toi, sur toutes les planètes',
 story:'Pixelor, le lutin des satellites, a démonté les trois satellites de Bip et volé leurs puces lumineuses ! Répare les satellites, à l’ouest de la Comète : les trois épreuves donnent les trois cristaux qui ouvrent sa grotte.',
 fightT:'Le combat sur la grille : 3 phases (le trouver avec les coordonnées, renvoyer ses cubes, compléter son portrait dans le miroir), puis le toucher quand il se pixelise',
 wakeT:'Pixelor s’est remonté ! Recommence le même truc.',
 nextT:['Bravo ! Pixelor se remonte : « Bloup ! » Attention, il change de truc !','Super ! Phase suivante !'],
 againT:['Ton épée est rechargée ! Encore une fois !','Super ! Il se remonte… recommence !'],
 next:{id:'brumax',e:'☁️',where:'Titan · la grande lune de Saturne',txt:'Un gros nuage orange avec deux yeux… Quand il souffle, tout devient brouillard ! Et on entend de tout petits « Atchoum ! » gelés… C’est Brumax, sur Titan !'}});
PX.s.tr=Object.assign({sh:0,sy:0,co:0,wall:[false,false,false]},PX.s.tr||{});
const PXS={ann:false,saidT:0,told:false,toldT:0,shape:[],pcs:[],cell:null,miss:0,boo:false,kidT:0,round:-1};
let PXM=null,PXK=[],PXSAT=null;// Pixelor, ses Pixelinets, le mini-satellite compagnon
// le mini-satellite compagnon existe sur toutes les planètes (il n’apparaît qu’une fois Pixelor ami)
PXSAT=makeSat(.22);scene.add(PXSAT.g);PXSAT.g.visible=false;PXSAT.light(1);
// sur toutes les planètes : le feu d’artifice, le mini-satellite compagnon, et Bip prévient (une fois) que Pixelor attend sur Saturne
PX.always=(dt,t)=>{
 pxFxUpd(dt);
 if(PX.s.friend&&!film.on){PXSAT.g.visible=hero.g.visible;const to=hero.g.position.clone().add(pxV(Math.cos(t*1.6)*1.3,2.5+Math.sin(t*3)*.15,Math.sin(t*1.6)*1.3));PXSAT.g.position.lerp(to,Math.min(1,dt*5));PXSAT.g.rotation.y+=dt*1.5}
 if(IS_SAT||PXS.told||state!=='play'||cut||PX.s.friend||PX.s.film||!monAfter(AX)||monCur()||tour.on||boss.on)return;
 PXS.toldT+=dt;if(PXS.toldT>10&&$('modal').classList.contains('hide')){PXS.told=true;MSFX.bloup();
  say('Bip bip ! Un message radio de Saturne : « Bloup-bloup ! » Une petite ombre toute carrée saute sur mes satellites… Monte dans la Comète et touche Saturne !')}
};
jeuTest({PX,PXS,get PXM(){return PXM},get PXSAT(){return PXSAT},PX_FX});
//==== LIEU saturne ==== tout ce qui suit n’est chargé que sur ce monde ; au-dessus : ce qui sert partout (fiche du Bestiaire, cadeau, annonces)
const pxG=(x,z,h=0)=>pxV(x,H(x,z)+h,z);
function makePixelor(o={}){
 const g=new THREE.Group(),B=new THREE.Group();g.add(B);const parts=[];
 const body=lam(o.col||0x4fd6a0,{flatShading:true}),dark=lam(o.dark||0x24946c,{flatShading:true}),white=lam(0xffffff),black=lam(0x15131c),pink=lam(0xff8fc4),tip=glowM(o.tip||0xff5fc8);
 const cube=(m,x,y,z,sx,sy,sz,par=B)=>{const c=new THREE.Mesh(PX_BOX,m);c.position.set(x,y,z);c.scale.set(sx,sy,sz);c.castShadow=true;par.add(c);
  c.userData.b=c.position.clone();c.userData.d=pxV(Math.random()-.5,Math.random()*.8+.1,Math.random()-.5).normalize();c.userData.r=pxV(Math.random()*6,Math.random()*6,0);parts.push(c);return c};
 cube(body,0,.95,0,.95,.85,.7);cube(dark,0,.75,.36,.55,.35,.05);// corps et poche
 for(const s of[-1,1]){cube(dark,.25*s,.22,0,.3,.44,.34);cube(body,.62*s,1.05,0,.26,.26,.26);cube(body,.8*s,.88,0,.2,.2,.2)}// jambes, bras
 const head=new THREE.Group();head.position.y=1.85;B.add(head);
 cube(body,0,0,0,1.15,.95,.9,head);
 for(const s of[-1,1]){cube(body,.72*s,.15,0,.3,.3,.2,head);cube(body,.92*s,.38,0,.26,.26,.18,head);cube(dark,1.1*s,.6,0,.2,.2,.16,head)}// oreilles en escalier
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
// Pixelor vient le lendemain d’Anneaurex (ou aussitôt après lui en mode « Rejouer la mission »)
PX.ready=()=>IS_SAT&&WS.intro&&monAfter(AX)&&!tour.on&&!boss.on&&!cine.on;
// les épreuves gardent le niveau normal de l’enfant ; kind 'g' : une question de formes (au pavé numérique)
function pxAsk(o,done){
 if(o.kind==='g')o=Object.assign({},o,{kind:'m',M:o.M||pxGeo(o.i||0)});
 askQ(Object.assign({easy:false},o,{done:first=>{SAVE.stars+=first?3:1;updHUD();done&&done(first)}}))}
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
// la question du miroir : le miroir double les pixels allumés
function pxSymQ(k,W,R){const lv=clamp(cuLv(),0,5);
 if(lv>=3)return{txt:`${2*W} colonnes × ${R} rangées : ? cases`,say:`Le panneau a ${2*W} colonnes et ${R} rangées. Combien de cases en tout ?`,ans:2*W*R,full:`${2*W} fois ${R}, ça fait ${2*W*R} cases !`,cid:'ext'};
 return{txt:`${k} + ${k}`,say:`À gauche du miroir, il y a ${k} pixels allumés. À droite, les mêmes ! Combien de pixels allumés en tout ?`,ans:2*k,full:`${k} plus ${k}, ça fait ${2*k} : le miroir double les pixels !`,cid:'ext',dots:lv<1?[k,k]:undefined}}

/* ---------- Le décor (uniquement sur les anneaux de Saturne) ---------- */
const PXW={S1:[-84,-34],PCS:[[-77,-26],[-91,-27],[-76,-42],[-92,-41],[-80,-19]],SYM:[-112,-36],SAT2:[-124,-36],G:[-104,2],SAT3:[-95,19],LR:[-128,2],
 WALLS:[[-91,-12],[-91,16],[-117,-12]],SS:2.4,CS:3,sats:[],pieces:[],holes:[],sym:null,fsym:null,mounds:[],signs:[],walls:[],kids:[],parts:[],board:null};
const PXF={p:pxV(0,0,0),st:'wait',t:0,cell:null,miss:0,cubes:[],back:0,throwT:0};
const pxAgeK=()=>AGE()<=6?0:AGE()<=8?1:2;
const pxN=()=>[3,4,5][pxAgeK()];// taille de la grille des coordonnées
const PX_LET='ABCDE',PX_COLN=['rouge','bleue','jaune','verte','violette'],PX_COLC=[0xff5a4f,0x4fa8ff,0xffd23d,0x52d36b,0xb06bff];
function pxLabel(txt,bg,fg='#fff',w=1.4,h=1){const c=document.createElement('canvas');c.width=128;c.height=Math.round(128*h/w);const x=c.getContext('2d');
 x.fillStyle=bg;x.fillRect(0,0,c.width,c.height);x.fillStyle=fg;x.font=`700 ${Math.round(c.height*.72)}px Fredoka,sans-serif`;x.textAlign='center';x.textBaseline='middle';x.fillText(txt,c.width/2,c.height/2+4);
 return new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c)}))}
// les formes : des pièces épaisses (triangle, carré, rond…)
const PX_SHAPES={triangle:3,carré:4,rond:0,étoile:-5,rectangle:-4,hexagone:6,pentagone:5,losange:-2};
function pxShapeGeo(n,r=.85){const s=new THREE.Shape();
 if(n===0){s.absarc(0,0,r,0,Math.PI*2,false)}
 else if(n===-5){for(let i=0;i<10;i++){const a=i*Math.PI/5+Math.PI/2,q=i%2?r*.45:r;i?s.lineTo(Math.cos(a)*q,Math.sin(a)*q):s.moveTo(Math.cos(a)*q,Math.sin(a)*q)}}
 else if(n===-4){s.moveTo(-r*1.1,-r*.6);s.lineTo(r*1.1,-r*.6);s.lineTo(r*1.1,r*.6);s.lineTo(-r*1.1,r*.6)}
 else if(n===-2){s.moveTo(0,-r*1.1);s.lineTo(r*.7,0);s.lineTo(0,r*1.1);s.lineTo(-r*.7,0)}
 else{const off=n===4?Math.PI/4:Math.PI/2;for(let i=0;i<n;i++){const a=off+i*Math.PI*2/n;i?s.lineTo(Math.cos(a)*r,Math.sin(a)*r):s.moveTo(Math.cos(a)*r,Math.sin(a)*r)}}
 s.closePath();return s}
const pxSet=()=>[['triangle','carré','rond','étoile','rectangle'],['triangle','rectangle','hexagone','carré','rond'],['losange','pentagone','hexagone','carré','triangle']][pxAgeK()];
// une grille de pixels au sol, coupée en deux par la ligne dorée du miroir (épreuve 2 et phase 3 du combat)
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
  {const k=Y.cellOf(me.p);Y.last=k?k.join(','):null}// la case où l’on se tient déjà ne compte pas (pas de faute en arrivant)
  const a=Y.pos(W-.5,0),b=Y.pos(W-.5,R-1);line.position.set((a.x+b.x)/2,H(a.x,a.z)+.25,(a.z+b.z)/2);line.scale.set(R*S+.6,.12,.22)};
 // rend 'ok', 'bad', 'done' ou null quand le chevalier entre dans une case
 Y.step=p=>{if(!g.visible||Y.done)return null;const k=Y.cellOf(p);const key=k?k.join(','):null;if(key===Y.last)return null;Y.last=key;if(!k)return null;
  const T=Y.at(k[0],k[1]);if(T.left||T.on)return null;
  if(T.need){T.on=1;SFX.ring();burst(T.m.position.clone().add(pxV(0,.4,0)),0xff5fc8,14,3);if(Y.tiles.every(x=>!x.m.visible||!x.need||x.on)){Y.done=true;return'done'}return'ok'}
  T.red=1;Y.mis++;SFX.no();return'bad'};
 Y.help=()=>{for(const T of Y.tiles)if(T.need&&!T.on)T.tw=1};
 Y.upd=(dt,t)=>{for(const T of Y.tiles){if(!T.m.visible)continue;T.red=Math.max(0,T.red-dt*1.3);const lit=T.lit||T.on;
  T.m.material.color.setHex(T.red>0?0xff4a5a:lit?0xff5fc8:T.tw&&Math.sin(t*8)>0?0x6a7ad0:0x2a3560);T.m.material.emissive.setHex(T.red>0?0x500010:lit?0x6a1050:0x0a1030);
  T.m.position.y=H(T.m.position.x,T.m.position.z)+.1+(lit?Math.sin(t*4+T.m.position.x)*.03:0)}};
 return Y;
}
// la grille des coordonnées : colonnes A, B, C… (panneaux de couleur devant) et lignes 1, 2, 3… (panneaux sur le côté)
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
 PXM=makePixelor();scene.add(PXM.g);PXM.g.visible=false;
 PXK=[0,1,2].map(i=>{const K=makePixelor({col:[0x7fc8ff,0xffb36b,0xc9a6ff][i],dark:[0x3a7ac0,0xc0702a,0x7a52c0][i],tip:0x52ff8a});K.g.scale.setScalar(.45);scene.add(K.g);K.g.visible=false;return{K,i,st:'hide',t:0,p:pxV(0,0,0)}});
 PX.lair=PXW.lair=makeLair(PXW.LR[0],PXW.LR[1],Math.PI/2,0xffb8ec);
 // les trois satellites de Bip (posés, éteints, là où Pixelor les a jetés)
 PXW.sats=[PXW.S1,PXW.SAT2,PXW.SAT3].map(([x,z],i)=>{const S=makeSat(1.2);S.g.position.copy(pxG(x,z,2.2));S.base=S.g.position.clone();S.g.rotation.y=Math.PI/2;scene.add(S.g);S.light(0);S.i=i;return S});
 // épreuve 1 : le panneau des formes, à côté du satellite radio, et les pièces dispersées sur la glace
 {const[x,z]=PXW.S1;const g=new THREE.Group();g.position.copy(pxG(x+4,z));g.rotation.y=Math.PI/2;scene.add(g);
  mesh(PX_BOX,lam(0x2a3560),0,2,0,g).scale.set(6.4,2.6,.3);for(const s of[-1,1])mesh(new THREE.CylinderGeometry(.12,.12,2.4,6),lam(0xbfc6d6),s*2.8,.6,0,g);
  PXW.holes=[0,1,2].map(k=>{const h=new THREE.Mesh(new THREE.ShapeGeometry(pxShapeGeo(3)),new THREE.MeshBasicMaterial({color:0x0a0c18}));h.position.set((k-1)*2,2,.17);g.add(h);
   const glow=new THREE.Mesh(new THREE.RingGeometry(1,1.2,32),glowM(0xffe14d,.6));glow.position.set((k-1)*2,2,.18);g.add(glow);glow.visible=false;return{h,glow,k}});PXW.board=g}
 PXW.pieces=PXW.PCS.map(([x,z],i)=>{const g=new THREE.Group();g.position.copy(pxG(x,z,1));scene.add(g);
  const m=new THREE.Mesh(new THREE.ExtrudeGeometry(pxShapeGeo(3),{depth:.25,bevelEnabled:false}),lam(PX_COLS[i],{emissive:0x202020}));m.castShadow=true;g.add(m);
  const halo=new THREE.Mesh(new THREE.SphereGeometry(1.3,10,8),glowM(PX_COLS[i],.15));g.add(halo);return{g,m,halo,i,x,z,shape:'',st:'lie',t:0,to:null}});
 // épreuve 2 : la grille du miroir
 PXW.sym=makeSymGrid(PXW.SYM[0],PXW.SYM[1]);
 // épreuve 3 et combat : la grille des coordonnées
 for(let c=0;c<5;c++)for(let r=0;r<5;r++){const g=new THREE.Group();scene.add(g);
  const mo=mesh(new THREE.SphereGeometry(1,10,6,0,Math.PI*2,0,Math.PI/2),lam(0xe8f6ff,{flatShading:true}),0,0,0,g);mo.scale.set(1.05,.55,1.05);
  for(let k=0;k<3;k++)mesh(PX_BOX,lam(PX_COLS[(c+r+k)%6]),(k-1)*.35,.5+k%2*.1,.2,g).scale.setScalar(.22);
  const tile=new THREE.Mesh(new THREE.PlaneGeometry(PXW.CS*.94,PXW.CS*.94),new THREE.MeshLambertMaterial({color:(c+r)%2?0x30406e:0x3a4c80,transparent:true,opacity:.85}));tile.rotation.x=-Math.PI/2;scene.add(tile);
  PXW.mounds.push({g,mo,tile,c,r,dug:false,use:false,wig:0})}
 for(let i=0;i<5;i++){for(const col of[true,false]){const g=new THREE.Group();scene.add(g);mesh(new THREE.CylinderGeometry(.09,.09,1.6,6),lam(0xbfc6d6),0,.8,0,g);
  const L=col?pxLabel(PX_LET[i],'#'+PX_COLC[i].toString(16).padStart(6,'0')):pxLabel(String(i+1),'#1d2350','#ffd23d');L.position.y=2;L.rotation.y=Math.PI/2;g.add(L);const L2=L.clone();L2.rotation.y=-Math.PI/2;L2.position.x=-.02;g.add(L2);// lisible des deux côtés
  const glow=new THREE.Mesh(new THREE.SphereGeometry(1.1,10,8),glowM(col?PX_COLC[i]:0xffd23d,.0));glow.position.y=2;g.add(glow);PXW.signs.push({g,L,glow,i,col,show:false,hl:0})}}
 pxGridLayout();pxGridShow(false);
 // pour la phase 3 du combat : une deuxième grille du miroir, sur le terrain de Pixelor
 PXW.fsym=makeSymGrid(PXW.G[0],PXW.G[1]);
 // les pièces du troisième satellite, cachées sous les tas de neige
 PXW.parts=[0,1,2].map(k=>{const g=new THREE.Group();scene.add(g);g.visible=false;
  if(k===0){mesh(new THREE.CylinderGeometry(.06,.06,1.4,6),lam(0xbfc6d6),0,.7,0,g);mesh(new THREE.SphereGeometry(.18,8,6),glowM(0xff5fc8),0,1.45,0,g)}
  else if(k===1){const d=mesh(new THREE.SphereGeometry(.7,14,8,0,Math.PI*2,0,Math.PI/2.6),lam(0xf2f4ff,{side:THREE.DoubleSide}),0,.6,0,g);d.rotation.x=Math.PI}
  else{mesh(PX_BOX,lam(0x52d36b,{emissive:0x104020}),0,.5,0,g).scale.set(.9,.6,.9);mesh(PX_BOX,glowM(0xffe14d),0,.85,0,g).scale.set(.3,.1,.3)}
  return{g,k}});
 // session 2 : les murs de pixels des Pixelinets
 PXW.walls=PXW.WALLS.map(([x,z],i)=>{const g=new THREE.Group();g.position.copy(pxG(x,z));g.rotation.y=Math.atan2(PXW.G[0]-x,PXW.G[1]-z);scene.add(g);const cubes=[];
  for(let a=0;a<4;a++)for(let b=0;b<3;b++){const c=mesh(PX_BOX,lam(PX_COLS[(a+b+i)%6],{flatShading:true}),(a-1.5)*.9,.45+b*.9,0,g);c.scale.setScalar(.86);cubes.push(c)}
  return{g,cubes,i,x,z,st:'up',t:0}});
 // le mini-satellite compagnon (la récompense) suit le chevalier
}

/* ---------- Le film d’annonce (~21 s) ---------- */
function pxIntro(){
 const v=pxV,E=PXM,[sx,sz]=PXW.S1;const C=pxG(sx+12,sz+4);const BP=C.clone().add(v(3,1.6,4));const SAT=[0,1,2].map(i=>C.clone().add(v(-2,3.2+i*.3,(i-1)*4.2)));const OUT=pxG(PXW.LR[0]+10,PXW.LR[1]);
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
   upd(k,dt){const t=t0();if(!grab&&k>.15){grab=1;SFX.star();PXW.sats.forEach(S=>burst(S.g.position.clone(),0x52ff8a,14,4))}if(k>.35){E.g.position.lerp(OUT,Math.min(1,dt*.9));face(OUT)}E.anim(dt,t,{hop:k>.35?10:0,happy:1,talk:k<.4})},
   cam:k=>[C.clone().add(v(6,5,10)),E.g.position.clone().add(v(0,1.5,0))],snap:true},
  {d:3,on(){say('Bip : « Mes satellites ! » Épreuve 1 : les formes. Va réparer le satellite radio, à l’ouest !')},
   upd(k,dt){const t=t0();bip.position.copy(BP).add(v(0,Math.abs(Math.sin(t*12))*.3,0));E.g.visible=false},
   cam:k=>[BP.clone().add(v(3,.6,2)),BP.clone()],snap:true}
 ],()=>{PX.s.film=true;save();PX.start();setObjective()});
}
PX.intro=()=>pxIntro();

/* ---------- Placement selon l’avancée ---------- */
function pxHome(){const L=PXW.lair;return pxG(L.front[0]+3,L.front[1]+4)}
function pxPlace(){
 if(!IS_SAT)return;const E=PXM;E.g.visible=!!PX.s.film;E.px=0;E.flip=0;E.g.scale.setScalar(PX.s.friend?1.1:1.4);if(!PX.s.film)return;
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
 PXK.forEach(k=>{k.st='hide';k.K.g.visible=false});
 if(PX.s.friend)PX.lair.openDoor(true);else PX.lair.close();PX.lair.setSlots(monCrys(PX));
 pxPlace();
};
PX.busy=()=>!!PXS.asking;

/* ---------- Épreuve 1 : les formes ---------- */
function px1Setup(){
 const set=pxSet();PXS.shape=set.slice(0,3);const order=[3,0,4,1,2];// les pièces sont mélangées
 PXW.pieces.forEach((P,i)=>{P.shape=set[order[i]];P.m.geometry.dispose();P.m.geometry=new THREE.ExtrudeGeometry(pxShapeGeo(PX_SHAPES[P.shape]),{depth:.25,bevelEnabled:false});P.m.geometry.center();
  P.st=PXS.shape.indexOf(P.shape)>=0&&PXS.shape.indexOf(P.shape)<PXT.sh?'in':'lie';P.g.visible=true;P.g.position.copy(pxG(P.x,P.z,1));P.g.rotation.set(0,Math.PI/2,0)});
 PXW.holes.forEach((h,k)=>{h.h.geometry.dispose();h.h.geometry=new THREE.ShapeGeometry(pxShapeGeo(PX_SHAPES[PXS.shape[k]]));h.glow.visible=false});
 for(const P of PXW.pieces)if(P.st==='in'){const k=PXS.shape.indexOf(P.shape);P.g.position.copy(px1HolePos(k))}
}
function px1HolePos(k){return PXW.holes[k].h.getWorldPosition(new THREE.Vector3()).add(pxV(.2,0,0))}
function px1Hit(P){
 if(pxTrial()!==1||PXS.asking||P.st!=='lie')return;const want=PXS.shape[PXT.sh];me.monHit=true;
 if(P.shape!==want){P.st='bounce';P.t=0;SFX.boing();MSFX.bloup();PXS.miss++;
  floatText('Boing !',P.g.position.clone().add(pxV(0,1.6,0)),'#ffe14d');
  say(`Ce n’est pas ${want==='étoile'||want==='hexagone'?'une ':'un '}${want} : c’est ${P.shape==='étoile'?'une':'un'} ${P.shape} ! ${pxShapeTip(want)}`);
  if(PXS.miss>=2)for(const Q of PXW.pieces)if(Q.shape===want)Q.tw=1;return}
 PXS.asking=true;PXS.miss=0;P.st='fly';P.t=0;P.from=P.g.position.clone();P.to=px1HolePos(PXT.sh);SFX.swing&&SFX.swing();P.tw=0;
}
function pxShapeTip(s){return{triangle:'Un triangle a 3 côtés.',carré:'Un carré a 4 côtés tous pareils.',rond:'Un rond n’a pas de coin.',rectangle:'Un rectangle a 4 côtés : deux longs et deux courts.',hexagone:'Un hexagone a 6 côtés.',pentagone:'Un pentagone a 5 côtés.',losange:'Un losange a 4 côtés pareils, et il est penché comme un cerf-volant.',étoile:'Une étoile a 5 pointes.'}[s]||''}
function px1Placed(P){
 P.st='in';MSFX.clac();SFX.ring();burst(P.g.position.clone(),PX_COLS[P.i],30,5);floatText('CLAC !',P.g.position.clone().add(pxV(0,1.5,0)),'#ffe14d');PXW.holes[PXT.sh].glow.visible=false;
 const n=PXT.sh;
 say(['Pile dans le trou ! Le satellite radio fait « bip » de joie. Une question :','Encore une pièce bien placée ! Ta question :','La dernière pièce ! Une dernière question :'][n]);
 setTimeout(()=>pxAsk({kind:['g','sp','m'][n],i:n,title:`🔷 Les formes · pièce ${n+1}/3`},()=>{PXS.asking=false;PXT.sh=n+1;save();PXW.sats[0].light(PXT.sh/3*.6);
  if(PXT.sh>=3){PXW.sats[0].light(.5);SFX.unlock();say('Le satellite radio est réparé ! Regarde : un cristal sort de sa boîte.');setTimeout(()=>monGiveCrystal(PX,0,PXW.sats[0].g.position.clone(),'Épreuve 2 : le miroir ! Va sur la grille de pixels, plus à l’ouest, à côté du deuxième satellite.'),1200)}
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

/* ---------- Épreuve 2 : le miroir ---------- */
const pxSymSize=()=>[[2,3],[3,3],[3,4]][pxAgeK()];
const pxSymK=n=>[[2,3,3],[3,4,4],[4,5,6]][pxAgeK()][n];
function pxPattern(W,R,k){const all=[];for(let c=0;c<W;c++)for(let r=0;r<R;r++)all.push([c,r]);let pat;
 for(let tries=0;tries<20;tries++){pat=shuffle(all.slice()).slice(0,k);if(pat.some(([c])=>c<W-1)||W===1)break}return pat}
function px2Setup(){const[W,R]=pxSymSize();PXW.sym.setup(W,R,pxPattern(W,R,pxSymK(Math.min(2,PXT.sy))));PXW.sym.g.visible=true}
function px2Say(){say(PXT.sy===0?'Le panneau solaire de ce satellite est une grille de pixels. La ligne dorée, c’est le miroir ! Marche sur les cases pour allumer, de l’autre côté, le même dessin… comme dans un miroir.':
 pick(['Un nouveau dessin ! Allume son reflet de l’autre côté du miroir.','Encore un dessin, plus grand ! Regarde bien la ligne dorée.']))}
function px2Upd(dt,t){
 const on=pxTrial()===2;const Y=PXW.sym;Y.g.visible=on;if(!on)return;Y.upd(dt,t);
 if(PXS.asking||state!=='play'||me.car)return;const r=Y.step(me.p);
 if(r==='bad'){floatText(pick(['Hi hi ! Pas dans le miroir !','Bloup ! Regarde le reflet !','Raté, hi hi !']),me.p.clone().add(pxV(0,2.6,0)),'#ff8fdc');
  if(Y.mis===1)say('Oups, cette case n’est pas le reflet. Regarde la case de l’autre côté : elle est à la même distance de la ligne dorée !');
  if(Y.mis>=(AGE()<=6?2:3)){Y.help();if(Y.mis===(AGE()<=6?2:3))say('Je t’aide : les cases à allumer clignotent !')}}
 else if(r==='done'){PXS.asking=true;const n=PXT.sy,k=Y.pat.length;SFX.unlock();MSFX.clac();PXW.sats[1].light((n+1)/3*.6);
  for(const T of Y.tiles)if(T.m.visible&&(T.lit||T.on))burst(T.m.position.clone().add(pxV(0,.5,0)),0xff5fc8,8,3);
  say(['Bravo ! Le dessin et son reflet sont pareils : c’est la symétrie ! Une question :','Super miroir ! Ta question :','Le dernier reflet ! Une dernière question :'][n]);
  setTimeout(()=>pxAsk(n===1?{kind:'sp',title:`🪞 Le miroir · dessin ${n+1}/3`}:{kind:'m',M:n===0?pxSymQ(k,Y.W,Y.R):undefined,title:`🪞 Le miroir · dessin ${n+1}/3`},()=>{PXS.asking=false;PXT.sy=n+1;save();
   if(PXT.sy>=3){Y.g.visible=false;PXW.sats[1].light(.5);say('Le panneau solaire brille de nouveau ! Et un cristal en sort…');setTimeout(()=>monGiveCrystal(PX,1,PXW.sats[1].g.position.clone(),'Épreuve 3 : les coordonnées ! Les pièces du troisième satellite sont cachées sous la neige, dans la grande grille, devant la grotte de Pixelor. Écoute bien la case que je te donne.'),1200)}
   else{px2Setup();px2Say()}setObjective()}),1500)}
}

/* ---------- Épreuve 3 : les coordonnées ---------- */
function px3Setup(){pxGridLayout();PXW.mounds.forEach(M=>M.dug=false);pxGridShow(true);PXS.cell=null;PXS.boo=false;if(PXT.co<3)px3Next(false)}
function pxRandCell(avoid){const N=pxN();let c;do{c=[rint(0,N-1),rint(0,N-1)]}while(avoid&&avoid.some(a=>a&&a[0]===c[0]&&a[1]===c[1]));return c}
function px3Next(talk=true){PXS.cell=pxRandCell(PXW.mounds.filter(M=>M.dug).map(M=>[M.c,M.r]));PXS.miss=0;PXS.boo=false;PXW.signs.forEach(S=>S.hl=0);
 if(talk)say(`La pièce ${PXT.co+1} est cachée en ${pxCellSay(PXS.cell)}. Les lettres des colonnes sont sur les panneaux de couleur, les chiffres des lignes sur le côté. Creuse avec ton épée !`)}
function px3Dig(M){
 if(pxTrial()!==3||PXS.asking||!PXS.cell||M.dug||!M.use)return;me.monHit=true;MSFX.dig();burst(M.g.position.clone().add(pxV(0,.8,0)),0xe8f6ff,20,4);
 if(M.c===PXS.cell[0]&&M.r===PXS.cell[1]){M.dug=true;M.g.visible=false;PXS.asking=true;const n=PXT.co;const P=PXW.parts[n];P.g.visible=true;P.g.position.copy(M.g.position).add(pxV(0,.3,0));P.t=0;
  SFX.star();floatText(['L’antenne !','La parabole !','La boîte radio !'][n],M.g.position.clone().add(pxV(0,2.4,0)),'#ffe14d');
  say(['Trouvé ! L’antenne du satellite ! Pour la remettre, réponds à la question :','Bravo ! La parabole ! Ta question :','La boîte radio ! Une dernière question :'][n]);
  setTimeout(()=>pxAsk({kind:['m','sp','g'][n],i:n+1,title:`📍 Les coordonnées · pièce ${n+1}/3`},()=>{PXS.asking=false;PXT.co=n+1;save();P.g.visible=false;SFX.ring();
   const S=PXW.sats[2];if(n===0)S.ant.visible=true;if(n===1)S.dish.visible=true;S.light(PXT.co/3*.6);burst(S.g.position.clone(),0xffe14d,24,4);
   if(PXT.co>=3){S.light(.5);pxGridShow(false);say('Le troisième satellite est réparé ! Un cristal tombe de sa boîte radio…');setTimeout(()=>monGiveCrystal(PX,2,S.g.position.clone(),''),1200)}
   else px3Next();setObjective()}),1500);return}
 PXS.miss++;const here=[M.c,M.r];M.wig=1;
 if(!PXS.boo){PXS.boo=true;const K=PXK[n3()];K.st='boo';K.t=0;K.p.copy(M.g.position);K.K.g.visible=true;K.K.g.position.copy(M.g.position);MSFX.boo();floatText('BOUH !',M.g.position.clone().add(pxV(0,2,0)),'#ff8fdc');
  say(`« Bouh ! » Un Pixelinet ! Il a eu si peur de son propre « bouh »… qu’il se pixelise ! Hi hi ! Ici, c’est ${pxCellName(here)}. Il faut ${pxCellSay(PXS.cell)}.`)}
 else{SFX.no();say(`Rien ici : c’est ${pxCellName(here)}. Cherche ${pxCellSay(PXS.cell)}.`)}
 if(PXS.miss>=(AGE()<=6?1:2)){for(const S of PXW.signs)S.hl=(S.col&&S.i===PXS.cell[0])||(!S.col&&S.i===PXS.cell[1])?1:0}
}
const n3=()=>Math.min(2,PXT.co);
function px3Upd(dt,t){
 const on=pxTrial()===3;
 if(on){for(const S of PXW.signs){S.glow.material.opacity=S.hl?.25+Math.sin(t*6)*.2:0}
  for(const M of PXW.mounds){if(!M.use||M.dug)continue;M.wig=Math.max(0,M.wig-dt*2);const hint=PXS.cell&&PXS.miss>=(AGE()<=6?2:3)&&M.c===PXS.cell[0]&&M.r===PXS.cell[1];M.g.rotation.z=(M.wig+(hint?.5:0))*Math.sin(t*20)*.15}}
 for(const P of PXW.parts)if(P.g.visible){P.g.position.y+=dt*.6;P.g.rotation.y+=dt*3}
 for(const K of PXK){if(K.st==='boo'){K.t+=dt;K.K.g.position.y=K.p.y+Math.min(1.2,K.t*4);K.K.anim(dt,t,{px:K.t>.6&&K.t<1.8?1:0,scared:1,talk:K.t<.6});if(K.t>.7&&K.t<.75)MSFX.pixel();if(K.t>2.6){K.st='hide';K.K.g.visible=false;burst(K.K.g.position.clone(),0xff8fdc,16,4)}}}
}

/* ---------- Session 1 : cibles, carnet, mini-carte ---------- */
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

/* ---------- Session 2 : les murs de pixels ---------- */
function pxWallHit(W){
 if(W.st!=='up'||PXS.asking)return;PXS.asking=true;W.st='ask';W.t=0;SFX.hit();MSFX.bloup();const k=PXT.wall.filter(Boolean).length;
 const K=PXK[W.i];K.st='peek';K.t=0;K.K.g.visible=true;K.K.g.position.copy(W.g.position).add(pxV(0,2.9,0));K.K.g.rotation.y=W.g.rotation.y;
 floatText('Toc toc !',W.g.position.clone().add(pxV(0,3.2,0)),'#ffe14d');
 say(k===0?'Toc toc ! Un Pixelinet, le bébé de Pixelor, a construit un mur de pixels. Il te laisse passer si tu réponds à sa question !':k===1?'Encore un mur de pixels ! Toc toc ! Sa question :':'Le dernier mur ! Sa question :');
 setTimeout(()=>pxAsk({kind:['sp','m','sp'][k],title:`🧱 Le mur de pixels ${k+1}/3`},()=>{PXS.asking=false;PXT.wall[W.i]=true;save();W.st='boom';W.t=0;MSFX.pixel();pxFire(W.g.position.clone().add(pxV(0,1.4,0)),30,6);
  K.st='run';K.t=0;
  if(pxWallNext())say(`Le mur explose en pixels ! Le Pixelinet file vers la grotte. Encore ${3-PXT.wall.filter(Boolean).length} mur${3-PXT.wall.filter(Boolean).length>1?'s':''} !`);
  else{SFX.unlock();say('Plus de murs ! Va sur la grande grille, devant la grotte de Pixelor : le grand combat commence !')}setObjective()}),1400);
}
function pxWallsUpd(dt,t){
 const s2=IS_SAT&&monSession(PX)===2&&!fight.on;
 for(const W of PXW.walls){
  if(W.st==='up'){W.g.visible=s2||monSession(PX)>=1.5&&!PX.s.friend;W.cubes.forEach((c,k)=>c.position.y=.45+Math.floor(k/4)*.9+(s2&&W===pxWallNext()?Math.sin(t*3+k)*.05:0))}
  else if(W.st==='boom'){W.t+=dt;W.cubes.forEach((c,k)=>{const a=k*2.4;c.position.x+=Math.cos(a)*dt*6;c.position.z+=Math.sin(a)*dt*6;c.position.y+=dt*(7-W.t*12);c.rotation.x+=dt*6});if(W.t>1.2){W.st='down';W.g.visible=false}}}
 for(const K of PXK){if(K.st==='peek'){K.t+=dt;K.K.anim(dt,t,{talk:1,hop:3})}
  else if(K.st==='run'){K.t+=dt;const L=PXW.lair;const to=pxG(L.front[0],L.front[1]);K.K.g.position.lerp(to,Math.min(1,dt*.8));K.K.g.position.y=H(K.K.g.position.x,K.K.g.position.z);K.K.g.rotation.y=Math.atan2(to.x-K.K.g.position.x,to.z-K.K.g.position.z);K.K.anim(dt,t,{hop:12,happy:1});if(K.t>3.5){K.st='hide';K.K.g.visible=false}}}
}

/* ---------- Interactions ---------- */
if(IS_SAT){
 ITEMS.push({pos:()=>PXM.g.position,r:6,icon:'👾',label:'Pixelor',cond:()=>!me.car&&PX.s.film&&!PX.s.friend&&!fight.on&&monSession(PX)===1.5,act:()=>{
  say(`Chut… Pixelor fait la sieste devant sa grotte, tout en petits cubes endormis. Son repaire s’ouvrira dans ${monWaitMin(PX)} minute${monWaitMin(PX)>1?'s':''}, ou à ta prochaine visite.`);MSFX.snore()}});
 ITEMS.push({pos:()=>PXM.g.position,r:6,icon:'👾',label:'Pixelor',cond:()=>!me.car&&PX.s.friend&&!fight.on&&!tour.on,act:()=>{
  PXM.sq=1;PXM.talkT=2;MSFX.bloup();MSFX.fire();pxFire(PXM.g.position.clone().add(pxV(0,6,0)),60,7);
  say(pick(['Pixelor : « Bloup-bloup ! Un feu d’artifice de pixels, rien que pour toi ! »','Pixelor : « Tu savais ? La Station spatiale fait le tour de la Terre en une heure et demie ! »','Pixelor : « Un satellite tombe tout le temps… mais il va si vite qu’il rate la planète ! »','Pixelor : « Saturne a plus de 270 lunes. Ce sont ses satellites naturels ! »','Pixelor : « Bouh ! … Aaah ! Je me suis fait peur tout seul ! »']))}});
}

/* ---------- Session 2 : le combat sur la grille ---------- */
function pxMoundAt(c){return PXW.mounds.find(M=>M.c===c[0]&&M.r===c[1])}
function pxHide(){PXF.cell=pxRandCell(PXF.cell?[PXF.cell]:null);PXF.miss=0;PXF.st='hide';PXF.t=0;PXW.signs.forEach(S=>S.hl=0);PXW.mounds.forEach(M=>{M.dug=false});pxGridShow(true);
 const M=pxMoundAt(PXF.cell);PXF.p.copy(M.g.position);PXM.g.visible=false;
 say(`Pixelor s’est caché sous un tas de neige, en ${pxCellSay(PXF.cell)} ! Frappe le bon tas avec ton épée.`,true)}
function pxCubeThrow(){const c=new THREE.Mesh(PX_BOX,lam(pick(PX_COLS),{flatShading:true}));c.scale.setScalar(1.1);c.castShadow=true;scene.add(c);c.position.copy(PXF.p).add(pxV(0,1.2,0));
 const d=me.p.clone().sub(PXF.p);d.y=0;d.normalize();PXF.cubes.push({m:c,v:d.multiplyScalar(AGE()<=6?3.6:4.6),st:'go',t:0});MSFX.bloup();PXM.sq=1}
function pxCubesClear(){for(const c of PXF.cubes)scene.remove(c.m);PXF.cubes.length=0}
function pxScare(txt){PXM.g.visible=true;PXF.st='px';PXF.t=0;MSFX.pixel();floatText('POUF !',PXF.p.clone().add(pxV(0,3,0)),'#ff8fdc');pxFire(PXF.p.clone().add(pxV(0,1.5,0)),18,4);fightStun(txt)}
PX.fight={
 pos:()=>PXF.p,rad:()=>fight.mode==='stun'||fight.mode==='q'?1.6:PXF.st==='hide'||PXF.st==='draw'?.05:1.2,// caché sous la neige ou loin de sa grille : on ne bute pas contre lui
 hint:()=>fight.mode==='stun'?'Vite, touche Pixelor : il est tout pixelisé !':fight.mode==='q'?'Réponds pour recharger ton épée':fight.mode==='intro'?'Pixelor sort de sa grotte en sautillant…':
  fight.ph===0&&PXF.cell?`Frappe le tas de neige en ${pxCellName(PXF.cell)}`:PX.fight.phases[fight.ph].hint,
 start(){PX.lair.openDoor();PXM.g.visible=true;PXM.g.scale.setScalar(1.4);PXF.p.copy(pxG(PXW.LR[0]+6,PXW.LR[1]));PXF.st='intro';PXF.t=0;pxGridLayout();pxGridShow(false);
  say('Pixelor : « Bloup-bloup ! Mes puces lumineuses ! Elles clignotent si joliment… » Il saute sur sa grande grille. Attrape-le !',true);MSFX.bloup()},
 stun(on){},
 ouch(){PXM.sq=1.3;MSFX.bloup();pxFire(PXF.p.clone().add(pxV(0,1.8,0)),24,5);floatText(pick(['Bloup ! Ça chatouille !','Pixel-aïe !','Hi hi, mes cubes !']),PXF.p.clone().add(pxV(0,3.6,0)),'#ff8fdc')},
 upd(dt,t){
  if(fight.mode==='win')return;const E=PXM;E.g.position.copy(PXF.p);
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
    PXF.miss++;best.wig=1;SFX.no();floatText(`${PX_LET[best.c]}${best.r+1} : raté, hi hi !`,best.g.position.clone().add(pxV(0,2.2,0)),'#ff8fdc');
    say(`Hi hi ! Ici, c’est ${pxCellName([best.c,best.r])}. Pixelor est en ${pxCellSay(PXF.cell)} !`,true);
    if(PXF.miss>=(AGE()<=6?1:2))for(const S of PXW.signs)S.hl=(S.col&&S.i===PXF.cell[0])||(!S.col&&S.i===PXF.cell[1])?1:0;return true},
   upd(dt,t){for(const S of PXW.signs)S.glow.material.opacity=S.hl?.25+Math.sin(t*6)*.2:0;for(const M of PXW.mounds){if(!M.use||M.dug)continue;M.wig=Math.max(0,M.wig-dt*2);const me_=PXF.cell&&M.c===PXF.cell[0]&&M.r===PXF.cell[1];
    M.g.rotation.z=(M.wig+(me_&&PXF.miss>=(AGE()<=6?2:3)?.6:0))*Math.sin(t*20)*.15;if(me_&&Math.random()<dt*(AGE()<=6?.35:.15))floatText('hi hi…',M.g.position.clone().add(pxV(0,1.6,0)),'#ff8fdc')}}},
  {intro:'Phase 2 : Pixelor lance des cubes rebondissants ! Renvoie-les-lui avec ton épée.',hint:'Frappe ses cubes pour les lui renvoyer',nope:'Renvoie-lui ses cubes !',
   begin(){pxGridShow(true,false);PXF.p.copy(pxG(PXW.G[0]-6,PXW.G[1]));PXM.g.visible=true;PXF.st='throw';PXF.back=0;PXF.throwT=1.5;pxCubesClear()},
   again(){PXF.st='throw';PXF.back=0;PXF.throwT=1.5;pxCubesClear()},
   strike(R){for(const c of PXF.cubes){if(c.st!=='go')continue;if(Math.hypot(c.m.position.x-me.p.x,c.m.position.z-me.p.z)<R+1.3){c.st='back';c.t=0;me.monHit=true;SFX.hit();floatText('Paf !',c.m.position.clone().add(pxV(0,1.5,0)),'#ffe14d');return true}}return false},
   upd(dt,t){PXF.throwT-=dt;if(PXF.throwT<=0&&PXF.cubes.filter(c=>c.st==='go').length<(AGE()<=6?1:2)){PXF.throwT=AGE()<=6?3.2:2.4;pxCubeThrow()}
    for(let i=PXF.cubes.length-1;i>=0;i--){const c=PXF.cubes[i];c.t+=dt;
     if(c.st==='go'){c.m.position.addScaledVector(c.v,dt);c.m.position.y=H(c.m.position.x,c.m.position.z)+.6+Math.abs(Math.sin(c.t*5))*1.2;c.m.rotation.x+=dt*4;
      if(Math.hypot(c.m.position.x-me.p.x,c.m.position.z-me.p.z)<1.1){const d=me.p.clone().sub(c.m.position);d.y=0;me.p.addScaledVector(d.normalize(),1.2);SFX.boing();floatText('Bloup !',me.p.clone().add(pxV(0,2.4,0)),'#ff8fdc');c.st='pop'}
      if(c.t>9)c.st='pop'}
     else if(c.st==='back'){const to=PXF.p.clone().add(pxV(0,1.6,0));c.m.position.lerp(to,Math.min(1,dt*5));c.m.rotation.y+=dt*10;
      if(c.m.position.distanceTo(to)<.8){c.st='pop';PXF.back++;PXM.sq=1;floatText('Bloup !',to.clone().add(pxV(0,1.5,0)),'#ffe14d');
       if(PXF.back>=(AGE()<=6?1:2)){pxCubesClear();pxScare('Son cube lui revient sur le nez ! Pixelor a si peur qu’il se pixelise. Vite, touche-le !');return}}}
     if(c.st==='pop'){pxFire(c.m.position.clone(),10,3);scene.remove(c.m);PXF.cubes.splice(i,1)}}}},
  {intro:'Phase 3 : Pixelor dessine la moitié de son portrait sur la grille. Complète-le dans le miroir !',hint:'Complète le portrait de Pixelor dans le miroir',nope:'Complète d’abord son portrait !',
   begin(){pxCubesClear();pxGridShow(false);PXM.g.visible=true;px3Portrait()},again(){px3Portrait()},
   upd(dt,t){const Y=PXW.fsym;Y.upd(dt,t);if(state!=='play')return;const r=Y.step(me.p);
    if(r==='bad'){floatText('Hi hi ! Pas le reflet !',me.p.clone().add(pxV(0,2.6,0)),'#ff8fdc');if(Y.mis>=(AGE()<=6?2:3))Y.help()}
    else if(r==='done'){SFX.unlock();for(const T of Y.tiles)if(T.m.visible&&(T.lit||T.on))burst(T.m.position.clone().add(pxV(0,.6,0)),0xff5fc8,8,3);
     setTimeout(()=>{if(fight.on&&fight.mode==='act')pxScare('Pixelor : « C’est moi ! Que je suis beau ! » Il rit tellement qu’il se pixelise ! Vite, touche-le !')},700)}}}
 ],
 win(done){
  pxCubesClear();PXW.fsym.g.visible=false;pxGridShow(false);PXM.g.visible=true;burst(PXF.p.clone().add(pxV(0,2,0)),0xff8fdc,90,9);setTimeout(()=>{bigText('Gagné !');pxFire(PXF.p.clone().add(pxV(0,3,0)),60,7)},700);
  PX.s.friend=true;PX.s.date=today();SAVE.stars+=25;save();updHUD();
  say('Pixelor (tout content) : « Bloup ! Tu m’as eu ! Pardon pour les satellites… je voulais juste jouer avec leurs petites lumières. »',true);
  setTimeout(()=>pxRewardFilm(done),4500);
 }
};
function px3Portrait(){const[W,R]=AGE()<=6?[2,3]:[3,4];const faces=W===2?[[[0,0],[1,1],[0,2]],[[1,0],[0,1],[1,2]]]:[[[1,3],[2,1],[0,0],[1,0]],[[2,3],[1,1],[0,1],[2,0]],[[0,3],[2,2],[1,0],[2,0]]];
 PXW.fsym.setup(W,R,pick(faces));PXW.fsym.g.visible=true;PXF.st='draw';PXF.p.copy(pxG(PXW.G[0]-8,PXW.G[1]));MSFX.bloup();
 say('Pixelor : « Regarde mon portrait ! » Il n’en a dessiné que la moitié. Allume le reflet de l’autre côté de la ligne dorée !',true)}
PX.fightAsk=onOk=>pxAsk({kind:['m','sp','g'][fight.ph],i:2,title:'⚡ Recharge ton épée : réponds juste !'},onOk);

/* ---------- Récompense : les satellites repartent, feu d’artifice de pixels, mini-satellite ---------- */
function pxRewardFilm(done){
 const v=pxV,E=PXM;const C=pxG(PXW.G[0]+4,PXW.G[1]);E.g.position.copy(pxG(C.x-1,C.z-3.5));E.g.rotation.y=Math.atan2(9,8.5);E.px=0;E.flip=0;let fire=0,sat=0;
 PXW.sats.forEach((S,i)=>{S.g.position.copy(C.clone().add(v(-4,3+i*.4,(i-1)*4)));S.g.rotation.set(0,Math.PI/2,0);S.dish.visible=S.ant.visible=true;S.light(.5)});
 playFilm([
  {d:5,on(){say('Pixelor rend les trois puces lumineuses : une, deux, trois ! Les satellites se rallument… bip bip !');MSFX.bloup()},
   upd(k,dt){const t=performance.now()/1000;E.anim(dt,t,{hop:6,happy:1,talk:k<.5});PXW.sats.forEach((S,i)=>{if(k>.25+i*.2&&S.lit<1){S.light(1);SFX.star();burst(S.g.position.clone(),0x52ff8a,24,4)}S.g.rotation.y+=dt*.6})},
   cam:k=>[C.clone().add(v(8,3.5,5)),C.clone().add(v(-3,2.5,-1))],snap:true},
  {d:5,on(){MSFX.fire();say('Les satellites repartent tourner dans le ciel… et Pixelor lance un feu d’artifice de pixels pour toi !')},
   upd(k,dt){const t=performance.now()/1000;E.anim(dt,t,{hop:9,happy:1});PXW.sats.forEach((S,i)=>{S.g.position.y+=dt*(4+i)});
    if(fire<5&&k>fire*.18){fire++;MSFX.fire();pxFire(C.clone().add(v(-6+Math.random()*4,12+Math.random()*4,(Math.random()-.5)*10)),50,8)}},
   cam:k=>[C.clone().add(v(14,2,0)),C.clone().add(v(-6,6+k*6,0))],snap:true},
  {d:4.4,on(){say('Et un petit cadeau : un mini-satellite rien qu’à toi ! Il va tourner autour de toi, sur toutes les planètes. Pixelor est ton ami !');setTimeout(()=>{sat=1;SFX.power();PXSAT.g.visible=true},700)},
   upd(k,dt){const t=performance.now()/1000;E.anim(dt,t,{happy:1,talk:k<.6});if(sat){const to=me.p.clone().add(v(Math.cos(t*2)*1.4,2.6,Math.sin(t*2)*1.4));PXSAT.g.position.lerp(to,Math.min(1,dt*3));PXSAT.g.rotation.y+=dt*2}},
   cam:k=>[me.p.clone().add(v(-4,2.4,4)),me.p.clone().add(v(0,1.8,0))],snap:true}
 ],()=>{fight.on=false;pxPlace();pxSatsPlace();PX.lair.openDoor(true);
  showFriendCard(PX,()=>showTeaser(PX.next,()=>{done();
   say('Pixelor est ton ami : il t’attend devant sa grotte, à l’ouest. Touche-le pour un feu d’artifice de pixels ! Ton mini-satellite te suit partout.')}))});
}

/* ---------- Mise à jour ---------- */
let pxIdle=0,pxSnoreT=0;
PX.upd=(dt,t)=>{
 if(!IS_SAT)return;const E=PXM;
 if(film.on)return;
 const tr=pxTrial();if(tr!==PXS.round){PXS.round=tr;PXS.ann=false;if(tr===1)px1Setup();if(tr===2)px2Setup();if(tr===3)px3Setup();if(tr!==3&&!fight.on)pxGridShow(false)}
 if(tr&&!PXS.ann&&!PXS.asking&&state==='play'&&!cut){const c=[0,PXW.S1,PXW.SYM,PXW.G][tr];if(Math.hypot(me.p.x-c[0],me.p.z-c[1])<16){PXS.ann=true;if(tr===1)px1Say();if(tr===2)px2Say();if(tr===3)px3Next()}}
 px1Upd(dt,t);px2Upd(dt,t);px3Upd(dt,t);pxWallsUpd(dt,t);
 if(!PX.s.friend)PXW.sats.forEach(S=>{S.g.position.y=S.base.y+Math.sin(t*1.5+S.i)*.08});else PXW.sats.forEach(S=>{S.g.rotation.y+=dt*.3});
 const fon=fight.on&&fight.m===PX;if(fon)return;
 const L=PXW.lair;if(!PX.s.friend)L.setSlots(monCrys(PX));L.glow.material.opacity=.18+Math.sin(t*3)*.08;
 const near=Math.hypot(me.p.x-PXW.LR[0],me.p.z-PXW.LR[1])<40;
 if(PX.s.film&&!PX.s.friend){const se=monSession(PX);E.g.visible=true;E.g.position.copy(pxHome());
  if(se===1.5){E.anim(dt,t,{px:.08});pxSnoreT+=dt;if(pxSnoreT>4&&near){pxSnoreT=0;MSFX.snore();floatText('Z z z… bloup…',E.g.position.clone().add(pxV(0,3.6,0)),'#fff')}}
  else{E.anim(dt,t,{hop:4,talk:Math.sin(t*.7)>.8});if(Math.random()<dt*.08&&near){MSFX.bloup();floatText(pick(['Mes petites lumières !','Bloup-bloup !','Hi hi !']),E.g.position.clone().add(pxV(0,3.6,0)),'#ff8fdc')}}}
 else if(PX.s.friend){E.anim(dt,t,{happy:1,hop:near?4:0,talk:pxIdle<1.2});pxIdle+=dt;if(pxIdle>14&&state==='play'&&near){pxIdle=0;E.talkT=1.2;MSFX.bloup();floatText(pick(['Bloup !','Un feu d’artifice ?','Bip bip !']),E.g.position.clone().add(pxV(0,3.6,0)),'#ff8fdc')}}
 // session 2 : une fois les murs tombés, le combat commence sur la grande grille
 if(PX.s.film&&!PX.s.friend&&state==='play'&&!cut&&monSession(PX)===2&&!pxWallNext()&&!me.car&&Math.hypot(me.p.x-PXW.G[0],me.p.z-PXW.G[1])<10)fightStart(PX);
};

/* ---------- Boss du jour : Pixelor rejoint les boss de Saturne (à tour de rôle) ---------- */
PX.daily={n:'Pixelor',e:'👾',ball:0xff8fdc,
 hello:'Pixelor : « Boss du jour ! Bloup-bloup ! » Frappe-le quand il se pixelise !',
 stun:['Pixelor se pixelise ! Vite, frappe !','Il est tout en cubes ! Maintenant !','« Bouh ! … Aaah ! » Il a peur de lui-même : vas-y !'],win:'Pixelor lance un feu d’artifice de pixels : « Bravo, chevalier ! »',
 hitT:'Frappe Pixelor, il se pixelise !',waitT:'Pixelor : attends qu’il se pixelise',goT:'Va jouer avec Pixelor, le boss du jour',stepT:'Bats Pixelor, le boss du jour : frappe-le quand il se pixelise',
 G:null,make(){if(!this.G){const E=makePixelor();E.g.scale.setScalar(1.1);this.G=E}return this.G},
 upd(dt,t,phase){const E=this.G;if(!E)return;E.anim(dt,t,{px:phase==='dizzy'?.35:0,dizzy:phase==='dizzy',hop:phase==='spin'?0:5,talk:phase!=='dizzy'&&Math.sin(t*2)>.5});
  if(phase==='spin')E.g.rotation.y+=dt*9;else E.g.rotation.y=Math.atan2(me.p.x-tm.p.x,me.p.z-tm.p.z)}};
jeuTest({PXT,PXW,PXF,get pxTrial(){return pxTrial()},px1Hit,px1Setup,px2Setup,px3Dig,px3Next,pxWallHit,pxWallNext,pxHide,pxCellPos,pxCellOf,pxGeo,pxSymQ,pxFire});
