/* ================= JOUR 17 : BRUMAX, LE MONSTRE DE BROUILLARD (Titan, la grande lune de Saturne) =================
   Personnage original : un gros nuage orange tout rond, avec deux grands yeux qui brillent, des joues roses et une petite écharpe bleue.
   La famille Givrons (originale elle aussi) : Papa Givron et sa moustache de glace, Maman Givron et son bonnet, et leurs petits.
   Gag : le brouillard leur chatouille le nez, et quand un Givron éternue (« Atchoum ! »), il éternue… des flocons. Bip finit tout blanc.
   Titan est un vrai lieu : la Comète y atterrit (cercle doré près du vaisseau, sur les anneaux). Le ciel devient orange et brumeux,
   on ne voit plus Saturne. Terrain : TITAN, titanH() dans g1_world.js ; ici, tout est en coordonnées locales (u, v), voir bmG.
   Annonce : la Comète file vers une grosse boule orange ; les Givrons montrent leurs trois lanternes ; deux yeux s’allument dans la
             brume… FFFOUUU ! Brumax avale la lumière ; toute la famille éternue des flocons, et il s’enfuit avec les lanternes.
   Session 1 :
     🌫️ le brouillard : trois petits Givrons sont perdus ; écouter d’où viennent leurs « Atchoum ! » (gauche, droite, devant,
        derrière) et souffler le bon nuage avec l’Élan ; une question chacun,
     🚣 le lac : la barque porte un poids exact ; choisir les Givrons qui montent pour tomber pile, puis traverser le lac de méthane
        en passant par les bouées ; trois voyages, une question à chaque arrivée,
     🌧️ la pluie : sur Titan, les gouttes sont grosses et tombent tout doucement ; en attraper le bon nombre dans le seau pour
        remplir le réservoir de chaque lanterne ; une question par réservoir.
   Session 2 : trois Brumillons (bébés nuages) qui dorment (un Élan, une question), puis le combat dans la brume :
     1. trouver le nuage où brillent ses yeux 2. lui renvoyer son souffle 3. suivre le bon nuage pendant qu’ils se mélangent.
     On le touche quand il devient solide. Une question par phase.
   Récompense : une barque à voile pour se promener sur le lac de Titan ; les lanternes se rallument.
   Vrai fait : Titan a des lacs et de la pluie, mais de méthane, pas d’eau : il y fait bien trop froid (environ −180 °C). */

/* ---------- Bruitages ---------- */
Object.assign(MSFX,{
 brume:()=>{noise(1.5,.2,420);noise(1.1,.12,900,.25);tone(110,1.2,'sine',.12,.6)},
 givre:()=>{[1760,2217,2637,3136].forEach((f,i)=>tone(f,.16,'sine',.06,1,i*.05))},
 tchoum:()=>{tone(620,.18,'triangle',.12,1.5);noise(.3,.22,3400,.2);[2093,2637,3136].forEach((f,i)=>tone(f,.12,'sine',.05,1,.24+i*.05))},
 vague:()=>{noise(.5,.08,700);tone(240,.3,'sine',.05,.7)},
 goutte:()=>{tone(700,.12,'sine',.2,1.9);tone(1300,.1,'sine',.08,1.5,.05)},
 brrou:()=>{sweep('sine',[240,330,190],[.25,.6],.2,[500,900,400])}
});

/* ---------- Les modèles ---------- */
const bmV=(x,y,z)=>new THREE.Vector3(x,y,z);
// des flocons qui tombent doucement (éternuements des Givrons)
const BM_FL=[],BM_FLG=new THREE.OctahedronGeometry(.09),BM_FLM=new THREE.MeshBasicMaterial({color:0xffffff});
function bmFlakesUpd(dt){for(let i=BM_FL.length-1;i>=0;i--){const f=BM_FL[i];f.t+=dt;f.m.position.y-=dt*.9;f.m.position.x+=Math.sin(f.t*3+f.a)*dt*.6;f.m.rotation.y+=dt*3;if(f.t>f.life){scene.remove(f.m);BM_FL.splice(i,1)}}}

/* ---------- Le monstre ---------- */
const BM=addMonster({id:'brumax',day:17,planet:'saturne',n:'Brumax',e:'☁️',where:'Titan · la grande lune de Saturne',crysC:0xffc27a,crysE:'🔶',
 why:'Il n’était pas méchant : Brumax avait peur du noir ! Tout seul dans son brouillard, il voulait juste garder un peu de lumière avec lui… et en soufflant pour dire bonjour, il éteignait toutes les lanternes.',
 fact:'Titan, la grande lune de Saturne, a des lacs, des rivières et de la pluie… mais de méthane, pas d’eau ! Il y fait si froid, environ 180 degrés sous zéro, que l’eau y est dure comme de la pierre.',
 factMore:'Titan est plus grosse que la planète Mercure, et son brouillard orange cache le sol. En 2005, la petite sonde Huygens s’y est posée en parachute. La pluie y tombe tout doucement, en grosses gouttes.',
 reward:'une barque à voile 🚣 pour te promener sur le lac de Titan, et des lanternes qui ne s’éteignent plus',
 story:'Sur Titan, Brumax, le monstre de brouillard, a soufflé les trois lanternes de la famille Givrons et caché tout le village dans la brume ! Aide la famille : les trois épreuves donnent les trois cristaux qui ouvrent sa grotte.',
 fightT:'Le combat dans la brume : 3 phases (trouver ses yeux, lui renvoyer son souffle, suivre le bon nuage), puis le toucher quand il devient solide',
 wakeT:'Pfiou ! Brumax est redevenu tout flou. Recommence le même truc !',
 nextT:['Bravo ! Brumax se remet en boule. Attention, il change de truc !','Super ! Phase suivante !'],
 againT:['Ton épée est rechargée ! Encore une fois !','Super ! Il redevient flou… recommence !'],
 next:{id:'tambourix',e:'🥁',where:'Saturne · les anneaux',txt:'Boum, boum, tac ! Boum, boum, tac ! Quelqu’un tape en rythme sur les blocs de glace… et les Ronchonbots essaient de danser. C’est Tambourix, le monstre-tambour !'}});
BM.s.tr=Object.assign({f:0,b:0,r:0,cl:[false,false,false]},BM.s.tr||{});
const BMS={asking:false,round:-1,ann:false,hid:-1,miss:0,snzT:0,crew:[],target:0,w:[],pour:0,want:0,drop:0,told:false,toldT:0,idle:0,moving:false,kidT:0};
const BMB={on:false,p:bmV(0,0,0),yaw:0,spd:0,trip:false,n:0,free:false,wT:0};
BMS.saidT0=0;
// sur toutes les planètes : les flocons, et Bip prévient (une fois) que Titan appelle
BM.always=(dt,t)=>{
 bmFlakesUpd(dt);
 if(IS_SAT||BMS.told||state!=='play'||cut||BM.s.friend||BM.s.film||!monAfter(PX)||monCur()||tour.on||boss.on)return;
 BMS.toldT+=dt;if(BMS.toldT>10&&$('modal').classList.contains('hide')){BMS.told=true;MSFX.tchoum();say('Bip bip ! Un message radio de Titan, la grande lune de Saturne : « Atchoum ! À l’aide, il y a trop de brouillard ! » Monte dans la Comète et touche Saturne !')}
};
jeuTest({BM,BMS,BMB});
//==== LIEU saturne ==== tout ce qui suit n’est chargé que sur ce monde ; au-dessus : ce qui sert partout (fiche du Bestiaire, cadeau, annonces)
const bmG=(u,v,h=0)=>bmV(TITAN[0]+u,titanH(u,v)+h,TITAN[1]+v);
const bmD=(p,u,v)=>Math.hypot(p.x-TITAN[0]-u,p.z-TITAN[1]-v);
// Brumax (et ses bébés, les Brumillons) : des boules de brume ; o.k = 0 invisible (seulement les yeux), 1 = solide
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
// Un Givron : petit être de glace bleuté ; o.kind : 'papa', 'maman' ou 'petit'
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
// un nuage de brouillard : quelques images douces, plus légères à dessiner que de vraies boules
const BM_TEX=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),g=x.createRadialGradient(32,32,2,32,32,31);g.addColorStop(0,'rgba(255,255,255,.95)');g.addColorStop(.5,'rgba(255,255,255,.55)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,64,64);return new THREE.CanvasTexture(c)})();
function makePuff(s=1,col=0xffc27a){
 const g=new THREE.Group(),mat=new THREE.SpriteMaterial({map:BM_TEX,color:col,transparent:true,opacity:.92,depthWrite:false,fog:false});
 for(const[x,y,z,r]of[[0,1.7,0,5],[-1.3,1.2,.5,3.8],[1.3,1.3,-.4,3.9],[.2,2.9,.2,3.4],[0,.8,1,3.6]]){const q=new THREE.Sprite(mat);q.position.set(x*s,y*s,z*s);q.scale.setScalar(r*s);g.add(q)}
 const F={g,mat,s,st:'up',t:0,wig:0,u:0,v:0,dir:bmV(0,0,1)};
 F.place=(u,v)=>{F.u=u;F.v=v;F.st='up';F.t=0;F.wig=0;mat.opacity=.92;g.scale.setScalar(1);g.position.copy(bmG(u,v));g.visible=true};
 F.blow=from=>{F.st='go';F.t=0;F.dir.copy(g.position).sub(from).setY(0);if(F.dir.lengthSq()<.01)F.dir.set(0,0,1);F.dir.normalize();MSFX.brume()};
 F.upd=(dt,t)=>{if(!g.visible)return;F.wig=Math.max(0,F.wig-dt);
  if(F.st==='go'){F.t+=dt;g.position.addScaledVector(F.dir,dt*9);g.position.y+=dt*2;g.scale.setScalar(1+F.t*1.1);mat.opacity=Math.max(0,.92-F.t*1.1);if(F.t>.85)g.visible=false}
  else{const d=g.position.distanceTo(camera.position);mat.opacity=.92*clamp((d-3)/5,.12,1)}// (tout près de la caméra, il devient transparent : on ne perd pas le chevalier de vue)
  if(F.st==='up')g.position.x=TITAN[0]+F.u+Math.sin(t*.8+F.v)*.15+(F.wig>0?Math.sin(t*30)*.18:0)};
 return F;
}
// une étiquette qu’on peut réécrire (poids, compteur de gouttes…)
function bmTag(w=2.2,h=1){const c=document.createElement('canvas');c.width=256;c.height=Math.round(256*h/w);const x=c.getContext('2d'),tx=new THREE.CanvasTexture(c);const s=new THREE.Sprite(new THREE.SpriteMaterial({map:tx,transparent:true,depthTest:false,fog:false}));s.scale.set(w,h,1);s.renderOrder=9;
 const T={s,txt:null,set(txt,bg='#26214d',fg='#fff'){if(T.txt===txt+bg)return;T.txt=txt+bg;x.clearRect(0,0,c.width,c.height);x.fillStyle=bg;x.beginPath();x.roundRect?x.roundRect(4,4,c.width-8,c.height-8,30):x.rect(4,4,c.width-8,c.height-8);x.fill();x.fillStyle=fg;x.textAlign='center';x.textBaseline='middle';
  let f=Math.round(c.height*.62);do{x.font=`700 ${f}px Fredoka,sans-serif`;f-=4}while(f>18&&x.measureText(txt).width>c.width-34);x.fillText(txt,c.width/2,c.height/2+4);tx.needsUpdate=true}};return T}
// la barque des Givrons ; avec sa voile, c’est la récompense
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
// Brumax vient le lendemain de Pixelor (ou aussitôt après lui en mode « Rejouer la mission »)
BM.ready=()=>IS_SAT&&WS.intro&&monAfter(PX)&&!AXV.on&&!tour.on&&!boss.on&&!cine.on;
function bmAsk(o,done){BMS.asking=true;askQ(Object.assign({easy:false},o,{done:first=>{BMS.asking=false;SAVE.stars+=first?3:1;updHUD();done&&done(first)}}))}
const bmLv=()=>AGE()<=6?0:AGE()<=8?1:2;

/* ---------- Le lieu ---------- */
const BMW={PAD:[12,14],SHIP:[0,-46],LAND:[0,-37],VIL:[0,-16],FOG:[-34,-14],L:TI_LAKES[0],DA:[10.5,6],DB:[49.5,6],RAIN:[-24,16],LR:[0,53],AR:[2,33],
 PUFFS:[[-40,-24],[-29,-26],[-45,-13],[-24,-12],[-37,-4],[-28,-1],[-35,-14]],TANKS:[[-31,10],[-17,11],[-24,25]],LANT:[[-6,-20],[6,-20],[0,-9]],CLOUDS:[[-13,29],[14,28],[1,18]],
 BUOYS:[[20,15],[30,-5],[40,14]],puffs:[],kids:[],crew:[],drops:[],tanks:[],lant:[],clouds:[],buoys:[],fp:[]};
const BMF={p:bmV(0,0,0),st:'',t:0,hid:0,miss:0,waves:[],back:0,slots:[0,1,2],swaps:[],good:0,fog:0};
let BMM=null,BMSAIL=null,BMSHIP=null,BMBALL=null,BMBUCK=null,BMTAG=null,BMDOCKT=null,BMAMB=null,BMR=null;
// Atmosphère de Titan : le ciel et le brouillard changent dès que le chevalier (ou la caméra d’un film) est là-bas
const bmSky={k:0,force:null};
if(IS_SAT){
 const u=window.__sky.material.uniforms;bmSky.h0=u.h.value.clone();bmSky.t0=u.t.value.clone();u.h.value=bmSky.h0.clone();u.t.value=bmSky.t0.clone();
 Object.assign(bmSky,{f0:scene.fog.color.clone(),n0:scene.fog.near,r0:scene.fog.far,he0:hemi.color.clone(),hg0:hemi.groundColor.clone(),hi0:hemi.intensity,s0:sun.color.clone(),si0:sun.intensity,O:new THREE.Color(0xdf9a4a),T:new THREE.Color(0xc27a34)});
 // (le ciel est dessiné par un petit programme qui ne convertit pas les couleurs : on les convertit ici, pour qu’il se fonde dans la brume)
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
 // le sol de Titan : dunes brun orangé, galets de glace (aussi durs que des cailloux), lacs sombres et lisses
 {const n=96,sz=210,g=new THREE.PlaneGeometry(sz,sz,n,n);g.rotateX(-Math.PI/2);const p=g.attributes.position,col=new Float32Array(p.count*3),c=new THREE.Color(),a=new THREE.Color(0xd08a45),b=new THREE.Color(0xe9b06a),d=new THREE.Color(0x8f5426);
  for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i),h=titanH(x,z);p.setY(i,h);c.copy(a).lerp(b,.5+.5*Math.sin(x*.13+Math.sin(z*.1)*2));let q=0;for(const[u,v,r]of TI_LAKES){const e=Math.hypot(x-u,z-v);if(e<r+4)q=Math.max(q,clamp((r+4-e)/4,0,1))}c.lerp(d,q*.8);col.set([c.r,c.g,c.b],i*3)}
  g.setAttribute('color',new THREE.BufferAttribute(col,3));g.computeVertexNormals();const m=new THREE.Mesh(g,new THREE.MeshLambertMaterial({vertexColors:true,flatShading:true}));m.position.set(TITAN[0],0,TITAN[1]);m.receiveShadow=true;scene.add(m)}
 for(const[u,v,r]of TI_LAKES){const l=new THREE.Mesh(new THREE.CircleGeometry(r+.4,48),new THREE.MeshLambertMaterial({color:0x4a3550,emissive:0x2a1a34}));l.rotation.x=-Math.PI/2;l.position.set(TITAN[0]+u,-.28,TITAN[1]+v);l.receiveShadow=true;scene.add(l);
  for(let k=0;k<3;k++){const w=new THREE.Mesh(new THREE.RingGeometry(r*(.3+k*.22),r*(.3+k*.22)+.12,40),new THREE.MeshBasicMaterial({color:0xe9b27a,transparent:true,opacity:.18,depthWrite:false}));w.rotation.x=-Math.PI/2;w.position.set(TITAN[0]+u,-.25,TITAN[1]+v);scene.add(w)}}
 {const im=new THREE.InstancedMesh(new THREE.DodecahedronGeometry(.5,1),lam(0xf0d9b8),130),m=new THREE.Matrix4(),q=new THREE.Quaternion(),s=new THREE.Vector3();let i=0,sd=5;const rn=()=>(sd=(sd*9301+49297)%233280)/233280;
  while(i<130){const a=rn()*Math.PI*2,R=Math.sqrt(rn())*60,x=Math.cos(a)*R,z=Math.sin(a)*R;if(TI_LAKES.some(([u,v,r])=>Math.hypot(x-u,z-v)<r+.5)||Math.hypot(x,z+42)<6||Math.hypot(x-2,z-33)<11||Math.hypot(x+24,z-16)<9)continue;const k=.25+rn()*.9;s.set(k*1.3,k*.7,k);m.compose(bmG(x,z,.08),q,s);im.setMatrixAt(i++,m)}
  im.receiveShadow=true;scene.add(im)}
 // la Comète posée sur Titan (une copie plus petite) et le cercle doré, sur les anneaux, pour y aller
 BMSHIP=shipG.clone();BMSHIP.position.copy(bmG(...BMW.SHIP));BMSHIP.scale.setScalar(.62);scene.add(BMSHIP);{const c=bmG(...BMW.SHIP);addCol(c.x,c.z,3.8,'ship')}
 {const g=new THREE.Group();g.position.set(BMW.PAD[0],H(...BMW.PAD)+.3,BMW.PAD[1]);scene.add(g);const r=new THREE.Mesh(new THREE.RingGeometry(2.3,2.9,36),glowM(0xffa94a,.8));r.rotation.x=-Math.PI/2;g.add(r);
  const ball=new THREE.Mesh(new THREE.SphereGeometry(.8,18,14),lam(0xf0a040,{emissive:0x7a3a08}));ball.position.y=2.6;g.add(ball);const halo=new THREE.Mesh(new THREE.SphereGeometry(1,16,12),glowM(0xffb55a,.3));halo.position.y=2.6;g.add(halo);
  const T=bmTag(2.6,.9);T.set('Titan','#c05a10');T.s.position.y=4.1;g.add(T.s);g.visible=false;BMW.pad=g;BMW.ball=ball}
 // le village : trois igloos et trois lanternes
 for(const[u,v,r,a]of[[-8,-13,2.6,.7],[8,-13,2.6,-.7],[0,-26,3,0]]){const g=new THREE.Group();g.position.copy(bmG(u,v));g.rotation.y=a;scene.add(g);const d=mesh(new THREE.SphereGeometry(r,14,9,0,Math.PI*2,0,Math.PI/2),lam(0xd9f2ff,{emissive:0x24485e,flatShading:true}),0,-.1,0,g);d.scale.y=.85;
  const p=mesh(new THREE.CylinderGeometry(r*.4,r*.4,1.6,12,1,false,0,Math.PI*2),lam(0xbfe4f8,{flatShading:true}),0,.35,r*.85,g);p.rotation.x=Math.PI/2;const ho=new THREE.Mesh(new THREE.CircleGeometry(r*.3,14),new THREE.MeshBasicMaterial({color:0x2a2140}));ho.position.set(0,.4,r*.85+.82);g.add(ho);const c=bmG(u,v);addCol(c.x,c.z,r)}
 BMW.lant=BMW.LANT.map(([u,v],i)=>{const g=new THREE.Group();g.position.copy(bmG(u,v));scene.add(g);mesh(new THREE.CylinderGeometry(.1,.14,2.6,8),lam(0x5b4a8f),0,1.3,0,g);const cap=new THREE.Group();cap.position.y=2.9;g.add(cap);
  const gm=new THREE.MeshLambertMaterial({color:0x8a7a6a,emissive:0x000000}),l=mesh(new THREE.SphereGeometry(.42,14,10),gm,0,0,0,cap);mesh(new THREE.ConeGeometry(.5,.35,8),lam(0x3b2f7a),0,.5,0,cap);const gl=new THREE.Mesh(new THREE.SphereGeometry(.8,14,10),glowM(0xffd86a,.3));cap.add(gl);
  const L={g,cap,l,gl,i,lit:0};L.light=k=>{L.lit=k;gm.color.setHex(k?0xfff0a0:0x8a7a6a);gm.emissive.setHex(k?0xffc23d:0);gl.visible=!!k};L.light(0);return L});
 // la famille Givrons
 const mk=(kind,col,scarf)=>{const K=makeGivron({kind,col,scarf});scene.add(K.g);K.g.visible=false;return K};
 BMW.papa=mk('papa',0xaee2ff,0x3f7fe0);BMW.maman=mk('maman',0xcdf0ff,0xffc23d);
 BMW.kids=[[0xd6f4ff,0xff6f61],[0xc9e6ff,0x52d36b],[0xe6fbff,0xff8fdc]].map(([c,s],i)=>{const K=mk('petit',c,s);K.i=i;K.st='hide';K.t=0;return K});
 // épreuve 1 : les nuages de brouillard
 BMW.puffs=BMW.PUFFS.map(([u,v],i)=>{const F=makePuff(1.05);F.i=i;F.place(u,v);F.g.visible=false;scene.add(F.g);return F});
 // épreuve 2 : les deux pontons, la barque, les bouées, les passagers
 for(const[u,v,a]of[[BMW.DA[0]+1.6,BMW.DA[1],0],[BMW.DB[0]-1.6,BMW.DB[1],Math.PI]]){const g=new THREE.Group();g.position.set(TITAN[0]+u,.02,TITAN[1]+v);g.rotation.y=a;scene.add(g);for(let k=0;k<5;k++)mesh(new THREE.BoxGeometry(.8,.12,2.6),lam(k%2?0xe8d2ae:0xd9bd90),-1.8+k*.9,0,0,g)}
 BMR=makeBarque();BMR.g.position.set(TITAN[0]+16,-.35,TITAN[1]+6);BMR.g.visible=false;scene.add(BMR.g);
 BMW.buoys=BMW.BUOYS.map(([u,v],i)=>{const g=new THREE.Group();g.position.set(TITAN[0]+u,-.1,TITAN[1]+v);scene.add(g);mesh(new THREE.TorusGeometry(1,.26,8,18),lam(0xff6f61),0,.1,0,g).rotation.x=Math.PI/2;mesh(new THREE.CylinderGeometry(.08,.08,2,6),lam(0xfff7ea),0,1.1,0,g);const s=new THREE.Mesh(starGeo,starMat);s.position.y=2.4;g.add(s);
  const gl=new THREE.Mesh(new THREE.CylinderGeometry(2.4,2.4,5,18,1,true),glowM(0xffe14d,.22));gl.position.y=2.4;g.add(gl);g.visible=false;return{g,s,gl,i,ok:false}});
 BMW.crew=[0,1,2,3,4].map(i=>{const K=mk(i===3?'papa':i===4?'maman':'petit',[0xd6f4ff,0xc9e6ff,0xe6fbff,0xaee2ff,0xcdf0ff][i],[0xff6f61,0x52d36b,0xff8fdc,0x3f7fe0,0xffc23d][i]);const T=bmTag(1.5,.68);K.tag=T;T.s.position.y=i<3?2.3:3.1;K.g.add(T.s);K.i=i;K.on=false;K.w=0;return K});
 BMDOCKT=bmTag(4.4,1.3);BMDOCKT.s.position.copy(bmG(BMW.DA[0]-1,BMW.DA[1]-4,3.6));scene.add(BMDOCKT.s);BMDOCKT.s.visible=false;
 // épreuve 3 : les grosses gouttes, les réservoirs, le seau
 {const gm=new THREE.MeshLambertMaterial({color:0x9fd8ff,emissive:0x2a6aa0,transparent:true,opacity:.9});BMW.drops=Array.from({length:12},(_,i)=>{const m=new THREE.Group();const s=new THREE.Mesh(new THREE.SphereGeometry(.36,12,10),gm);m.add(s);const c=new THREE.Mesh(new THREE.ConeGeometry(.27,.5,10),gm);c.position.y=.42;m.add(c);
   const sh=new THREE.Mesh(new THREE.CircleGeometry(.5,14),new THREE.MeshBasicMaterial({color:0x4a2a10,transparent:true,opacity:.35,depthWrite:false}));sh.rotation.x=-Math.PI/2;scene.add(m);scene.add(sh);m.visible=sh.visible=false;return{m,sh,i,v:0}})}
 BMW.tanks=BMW.TANKS.map(([u,v],i)=>{const g=new THREE.Group();g.position.copy(bmG(u,v));scene.add(g);mesh(new THREE.CylinderGeometry(1,1.15,1.7,16),lam([0xff8f61,0x52b8a0,0xb08aff][i]),0,.85,0,g);const w=mesh(new THREE.CylinderGeometry(.85,.85,.1,16),lam(0x9fd8ff,{emissive:0x2a6aa0}),0,.4,0,g);w.visible=false;
  const T=bmTag(3.4,1.1);T.s.position.y=3;g.add(T.s);T.s.visible=false;const r=new THREE.Mesh(new THREE.RingGeometry(1.7,2,28),glowM(0xffe14d,.6));r.rotation.x=-Math.PI/2;r.position.y=.12;g.add(r);r.visible=false;const c=bmG(u,v);const col=addCol(c.x,c.z,1.2);return{g,w,T,r,i,u,v,col}});
 BMBUCK=new THREE.Group();mesh(new THREE.CylinderGeometry(.55,.4,.6,14,1,true),lam(0xffc23d,{side:THREE.DoubleSide}),0,0,0,BMBUCK);mesh(new THREE.CircleGeometry(.4,14),lam(0xe0a020,{side:THREE.DoubleSide}),0,-.29,0,BMBUCK).rotation.x=Math.PI/2;scene.add(BMBUCK);BMBUCK.visible=false;
 BMTAG=bmTag(1.5,1);BMTAG.s.position.y=1.1;BMBUCK.add(BMTAG.s);
 // session 2 : les Brumillons ; le repaire ; Brumax et ses nuages
 BMW.clouds=BMW.CLOUDS.map(([u,v],i)=>{const K=makeBrumax({col:[0xffd08a,0xffc0a0,0xffe0a0][i],scarf:[0xff6f61,0x52d36b,0xc77dff][i]});K.g.scale.setScalar(.5);scene.add(K.g);K.g.visible=false;const F=makePuff(.75);scene.add(F.g);F.g.visible=false;return{K,F,i,u,v,st:'sleep',t:0}});
 {const c=bmG(...BMW.LR);BM.lair=BMW.lair=makeLair(c.x,c.z,Math.PI,0xffc98a)}
 BMM=makeBrumax();scene.add(BMM.g);BMM.g.visible=false;
 BMW.fp=[0,1,2,3,4].map(i=>{const F=makePuff(1.15);scene.add(F.g);F.g.visible=false;F.i=i;return F});
 // la grosse boule orange du film
 BMBALL=new THREE.Group();{const b=new THREE.Mesh(new THREE.SphereGeometry(60,40,28),new THREE.MeshLambertMaterial({color:0xf0a040,emissive:0x5a2c08,fog:false}));BMBALL.add(b);for(const[r,o]of[[63,.28],[67,.14]])BMBALL.add(new THREE.Mesh(new THREE.SphereGeometry(r,32,20),new THREE.MeshBasicMaterial({color:0xffb55a,transparent:true,opacity:o,fog:false,depthWrite:false,blending:THREE.AdditiveBlending})))}scene.add(BMBALL);BMBALL.visible=false;
 // une bruine lente, au loin
 {const n=160,p=new Float32Array(n*3);for(let i=0;i<n;i++)p.set([(Math.random()-.5)*50,Math.random()*16,(Math.random()-.5)*50],i*3);const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(p,3));BMAMB=new THREE.Points(g,new THREE.PointsMaterial({color:0xbfe6ff,size:.13,transparent:true,opacity:.7}));BMAMB.frustumCulled=false;scene.add(BMAMB);BMAMB.visible=false}
}

/* ---------- Aller sur Titan et en revenir ---------- */
function bmLandNow(){const p=bmG(...BMW.LAND);me.p.copy(p);me.v.set(0,0,0);me.yaw=0;camYaw=Math.PI;camPitch=.3;bip.position.copy(p).add(bmV(1,2.3,0));hero.g.position.copy(me.p);bmSkyUpd(0)}
function bmGo(){
 if(onTitan()||BMS.moving||!IS_SAT)return;BMS.moving=true;cut=true;SFX.ignite&&SFX.ignite(true);MSFX.zoom&&MSFX.zoom();
 fadeTo(()=>{if(me.car)mount(false);bmLandNow();updCam(0,true);setObjective()},()=>{cut=false;BMS.moving=false;SFX.land&&SFX.land();bigText('Titan !');
  const suite=()=>say(BM.s.friend?'Bienvenue sur Titan ! La barque à voile t’attend au ponton, et Brumax devant sa grotte.':'Nous voilà sur Titan ! Suis le rayon de lumière dans la brume.');
  if(momentOk())askQ({title:'🛬 Atterrissage sur Titan ! Question du contrôle au sol',done:first=>{SAVE.stars+=first?3:1;save();updHUD();suite()}});else suite()});
}
function bmHome(){
 if(!onTitan()||BMS.moving||BMB.on||fight.on)return;BMS.moving=true;cut=true;SFX.ignite&&SFX.ignite(true);
 fadeTo(()=>{const p=BMW.PAD;me.p.set(p[0]+4.5,0,p[1]+1);me.p.y=H(me.p.x,me.p.z);me.v.set(0,0,0);me.yaw=-Math.PI/2;camYaw=me.yaw+Math.PI;bip.position.copy(me.p).add(bmV(1,2.3,0));hero.g.position.copy(me.p);bmSkyUpd(0);updCam(0,true);setObjective()},
  ()=>{cut=false;BMS.moving=false;SFX.land&&SFX.land();say('Retour sur les anneaux de Saturne ! Le cercle orange, près de la Comète, te ramène sur Titan quand tu veux.')});
}

/* ---------- Le film d’annonce (~24 s) ---------- */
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

/* ---------- Placement selon l’avancée ---------- */
const bmHomeP=()=>{const L=BMW.lair;return bmV(L.front[0]-3.4,H(L.front[0]-3.4,L.front[1]),L.front[1]+1.5)};
function bmBoatPark(){BMR.g.position.set(TITAN[0]+16.2,-.35,TITAN[1]+6);BMR.g.rotation.set(0,Math.PI/2,0);BMR.g.visible=!!BM.s.film;BMR.sail.visible=!!BM.s.friend}
function bmLamps(){const fr=BM.s.friend;BMW.lant.forEach((L,i)=>{L.cap.visible=fr;L.light(fr?1:0)});BMW.tanks.forEach((T,i)=>{T.w.visible=fr||BM.s.crys[2]||i<BMT.r;if(T.w.visible)T.w.position.y=1.72})}
function bmFamily(){// Papa et Maman au village ; les petits retrouvés jouent autour
 const on=!!BM.s.film;BMW.papa.g.visible=BMW.maman.g.visible=on;BMW.papa.g.position.copy(bmG(-2.6,-14));BMW.maman.g.position.copy(bmG(2.6,-14));BMW.papa.g.rotation.y=BMW.maman.g.rotation.y=Math.PI;
 BMW.kids.forEach((K,i)=>{const h=on&&(BM.s.friend||BM.s.crys[0]||i<BMT.f);K.st=h?'home':'hide';K.g.visible=h;K.g.scale.setScalar(1);if(h)K.g.position.copy(bmG(-1.6+i*1.6,-11.5))})}
BM.start=()=>{
 if(!IS_SAT)return;Object.assign(BMS,{asking:false,round:-1,ann:false,hid:-1,miss:0,moving:false});BMF.waves.forEach(w=>scene.remove(w.g));BMF.waves.length=0;
 if(BMB.on)bmAshore();BMW.pad.visible=!!BM.s.film;bmFamily();bmLamps();bmBoatPark();BMW.fp.forEach(F=>F.g.visible=false);
 BMW.clouds.forEach((C,i)=>{C.st=BMT.cl[i]?'gone':'sleep';C.K.g.visible=C.F.g.visible=false});
 BMM.g.visible=!!BM.s.film;BMM.g.scale.setScalar(BM.s.friend?1.1:1.25);BMM.k=1;BMM.g.position.copy(bmHomeP());BMM.g.rotation.y=Math.PI;
 const L=BM.lair;L.setSlots(monCrys(BM));if(BM.s.friend||monSession(BM)===2)L.openDoor(true);else L.close();
};

/* ---------- Épreuve 1 : les Atchoum dans le brouillard ---------- */
function bmSide(p){// où est p par rapport au chevalier : devant, derrière, à gauche ou à droite (selon la vue de l’enfant)
 const a=angDiff(camYaw+Math.PI,Math.atan2(p.x-me.p.x,p.z-me.p.z));return Math.abs(a)<.7?'devant toi':Math.abs(a)>2.4?'derrière toi':a>0?'à ta gauche':'à ta droite'}
function bm1Setup(){BMW.puffs.forEach(F=>F.place(...BMW.PUFFS[F.i]));bm1Hide()}
function bm1Hide(){const up=BMW.puffs.filter(F=>F.st==='up');if(up.length<3){BMW.puffs.forEach(F=>F.place(...BMW.PUFFS[F.i]));return bm1Hide()}
 const far=up.filter(F=>Math.hypot(F.g.position.x-me.p.x,F.g.position.z-me.p.z)>7);BMS.hid=pick(far.length?far:up).i;BMS.miss=0;BMS.snzT=1.5;const K=BMW.kids[Math.min(2,BMT.f)];K.st='lost';K.g.position.copy(BMW.puffs[BMS.hid].g.position);K.g.visible=false}
function bm1Say(){const F=BMW.puffs[BMS.hid];say(BMT.f===0?`Trois petits Givrons sont perdus dans le brouillard ! Écoute bien : ils éternuent. L’éternuement vient d’un nuage ${bmSide(F.g.position)}. Va tout près, et souffle le nuage avec ton Élan !`:`Un autre petit Givron ! Son éternuement vient d’un nuage ${bmSide(F.g.position)}.`)}
function bmPuffBlow(F){
 if(bmTrial()!==1||BMS.asking||!F||F.st!=='up')return;F.blow(me.p);
 if(F.i!==BMS.hid){BMS.miss++;SFX.no&&SFX.no();floatText('Vide !',F.g.position.clone().add(bmV(0,3,0)),'#ffe14d');const G=BMW.puffs[BMS.hid];
  setTimeout(()=>{if(bmTrial()===1&&!BMS.asking)say(`Pfiou, ce nuage était vide ! Le petit Givron est ${bmSide(G.g.position)}.${BMS.miss>1?' Regarde, son nuage remue !':''}`)},500);return}
 const n=BMT.f,K=BMW.kids[n];BMS.asking=true;K.st='found';K.t=0;K.g.visible=true;K.g.position.copy(bmG(F.u,F.v));K.g.rotation.y=Math.atan2(me.p.x-K.g.position.x,me.p.z-K.g.position.z);SFX.star();MSFX.givre();K.sneeze();bigText('Trouvé !');
 say(['Trouvé ! Un petit Givron tout tremblant ! Il connaît une question :','Et de deux ! Il veut te poser sa question :','Le dernier petit Givron ! Sa question :'][n]);
 setTimeout(()=>bmAsk({kind:['sp','m','sp'][n],title:`🌫️ Perdus dans le brouillard · petit Givron ${n+1}/3`},()=>{BMT.f=n+1;save();K.st='walk';K.t=0;MSFX.givre();
  if(BMT.f>=3){say('Les trois petits rentrent à la maison ! Maman Givron est si contente qu’elle en éternue un cristal !');BMW.maman.sneeze();setTimeout(()=>monGiveCrystal(BM,0,bmG(...BMW.FOG,1.5),'Épreuve 2 : le lac ! La famille veut aller chercher sa réserve de flocons de l’autre côté. Va au ponton, à l’est du village.'),1500)}
  else{bm1Hide();bm1Say()}setObjective()}),1700);
}
function bm1Upd(dt,t){
 const on=bmTrial()===1;for(const F of BMW.puffs){if(!on&&F.st==='up'){F.g.visible=false;continue}F.upd(dt,t)}
 if(on&&!BMS.asking&&BMS.hid>=0&&state==='play'){BMS.snzT-=dt;const F=BMW.puffs[BMS.hid];if(BMS.snzT<=0&&bmD(me.p,...BMW.FOG)<30){BMS.snzT=4;const p=F.g.position.clone().add(bmV(0,3.6,0));burst(p,0xffffff,22,4);bmFlakes(p,8);MSFX.tchoum();if(BMS.miss>1)F.wig=1.6;
   const to=F.g.position.clone().sub(me.p).setY(0),d=to.length();floatText('Atchoum !',d<9?p.add(bmV(0,1,0)):me.p.clone().addScaledVector(to.normalize(),5).add(bmV(0,2.6,0)),'#dff4ff')}}
 for(const K of BMW.kids){if(K.st==='lost')continue;if(K.st==='found')K.anim(dt,t,{shiver:1});
  else if(K.st==='walk'){K.t+=dt;const to=bmG(-1.6+K.i*1.6,-11.5);const d=to.clone().sub(K.g.position).setY(0);if(d.length()<.6||K.t>14){K.st='home';K.g.position.copy(to)}else{K.g.position.addScaledVector(d.normalize(),dt*4.5);K.g.position.y=titanH(K.g.position.x-TITAN[0],K.g.position.z-TITAN[1]);K.g.rotation.y=Math.atan2(d.x,d.z)}K.anim(dt,t,{hop:9,happy:1})}
  else if(K.st==='home')K.anim(dt,t+K.i,{hop:3,happy:1})}
}

/* ---------- Épreuve 2 : la barque (tomber pile sur le bon poids), puis la traversée ---------- */
// un voyage : un poids à atteindre et cinq passagers ; il y a toujours au moins un groupe d’au moins deux passagers qui tombe pile
function bmCrewSet(lv,n){
 const T=[[5,6,8],[10,15,20],[25,40,60]][lv][n],step=lv===2?5:1,lo=lv===0?1:lv===1?2:5;
 const cut2=lv===0?1+Math.floor(Math.random()*(T-1)):0;let a,b,c=0;
 if(lv===0){a=cut2;b=T-a}else{const u=T/step;const k=n===0?2:3;const m=lo/step;if(k===2){a=m+Math.floor(Math.random()*(u-2*m+1));b=u-a}else{a=m+Math.floor(Math.random()*(u-3*m+1));b=m+Math.floor(Math.random()*(u-a-2*m+1));c=u-a-b}a*=step;b*=step;c*=step}
 const w=c?[a,b,c]:[a,b];while(w.length<5){const x=(Math.floor(Math.random()*Math.max(2,Math.min(T/step-1,lv===0?5:12)))+lo/step)*step;w.push(x)}
 return{T,w:shuffle(w)};
}
const bmLoad=()=>BMW.crew.filter(K=>K.on).reduce((a,K)=>a+K.w,0);
function bm2Setup(){const q=bmCrewSet(bmLv(),Math.min(2,BMT.b));BMS.target=q.T;q.w.sort((a,b)=>a-b);/* les parents sont les plus lourds */BMW.crew.forEach((K,i)=>{K.on=false;K.w=q.w[i];K.tag.set(String(K.w)+' kg','#1d5a8a');K.tag.s.visible=true;K.g.visible=true;K.g.scale.setScalar(1);K.home=bmG(5.5-(i%2)*3.2,-1+i*3);K.g.position.copy(K.home);K.g.rotation.y=-Math.PI/2});
 bmBoatPark();BMDOCKT.s.visible=true;bm2Tag();BMW.buoys.forEach(b=>b.g.visible=false);BMS.go=false}
function bm2Tag(){const s=BMW.crew.filter(K=>K.on).map(K=>K.w),L=bmLoad();BMDOCKT.set(`${s.length>1?s.join(' + ')+' = ':''}${L} / ${BMS.target}`,L===BMS.target?'#1f8a5a':'#26214d')}
function bm2Say(){say(BMT.b===0?`La barque porte exactement ${BMS.target} kilos, pas un de plus, pas un de moins ! Chaque Givron a son poids écrit au-dessus de la tête. Approche-toi et fais monter ceux qu’il faut pour tomber pile sur ${BMS.target}.`:`Encore un voyage ! Cette fois, il faut exactement ${BMS.target} kilos.`)}
function bmBoard(K){
 if(bmTrial()!==2||BMS.asking||BMS.go||BMB.on||K.on)return;
 K.on=true;SFX.ring();MSFX.givre();bm2Tag();const L=bmLoad();
 if(L>BMS.target){SFX.no&&SFX.no();MSFX.vague();floatText('Trop lourd',BMR.g.position.clone().add(bmV(0,2.6,0)),'#ff8f8f');say(`${L} kilos, c’est trop lourd : la barque s’enfonce ! Va sur le ponton et touche Vider pour recommencer. Il faut ${BMS.target}.`);return}
 if(L===BMS.target){BMS.go=true;SFX.unlock();bigText('Pile !');const s=BMW.crew.filter(x=>x.on).map(x=>x.w);say(`${s.join(' plus ')}, ça fait ${L} : pile le bon poids ! Tout le monde est à bord, on largue les amarres !`);setTimeout(()=>{if(bmTrial()===2)bmSail(false)},3200);return}
 say(`${L} kilo${L>1?'s':''}. Il en manque ${BMS.target-L}.`);
}
function bmSail(free){
 if(BMB.on||!onTitan())return;cut=true;
 fadeTo(()=>{cut=false;BMB.on=true;BMB.free=!!free;BMB.trip=!free;BMB.n=0;BMB.spd=0;BMB.yaw=Math.PI/2;BMB.p.set(TITAN[0]+16.2,-.35,TITAN[1]+6);BMDOCKT.s.visible=false;
  const s=BMT.b%2?-1:1;BMW.buoys.forEach((b,i)=>{const[u,v]=BMW.BUOYS[i];b.ok=false;b.g.visible=!free;b.g.position.set(TITAN[0]+u,-.1,TITAN[1]+6+(v-6)*s)});bmBoatPose();camYaw=BMB.yaw+Math.PI;camPitch=.34;updCam(0,true);setObjective()},
 ()=>{MSFX.vague();say(free?'En barque ! Pousse vers où tu veux aller. Le bouton Accoster te ramène au ponton.':'Pousse vers où tu veux aller : passe par les trois bouées, puis rejoins l’autre ponton !')});
}
function bmBoatPose(){const t=performance.now()/1000,B=BMB;BMR.g.position.set(B.p.x,B.p.y+Math.sin(t*1.6)*.06,B.p.z);BMR.g.rotation.set(Math.sin(t*1.3)*.03,B.yaw,Math.sin(t*1.7)*.05);
 me.p.set(B.p.x,B.p.y+.6,B.p.z);me.v.set(0,0,0);me.yaw=B.yaw;me.ground=true;me.inv=1;hero.g.position.copy(me.p);hero.g.rotation.set(0,B.yaw,0);
 let i=0;for(const K of BMW.crew)if(K.on&&B.trip){const s=[[-.55,1.2],[.55,1.2],[0,-1.3],[-.6,-1],[.6,-1]][i++%5];const c=Math.cos(B.yaw),n=Math.sin(B.yaw);K.g.position.set(B.p.x+s[0]*c+s[1]*n,B.p.y+.6,B.p.z-s[0]*n+s[1]*c);K.g.rotation.y=B.yaw;K.g.scale.setScalar(.7);K.tag.s.visible=false}}
function bmAshore(){BMB.on=false;const p=bmG(BMW.DA[0]-2.5,BMW.DA[1]);me.p.copy(p);me.v.set(0,0,0);me.yaw=-Math.PI/2;camYaw=me.yaw+Math.PI;hero.g.position.copy(me.p);BMW.buoys.forEach(b=>b.g.visible=false);bmBoatPark()}
const bmSailAim=()=>{const b=BMW.buoys.find(b=>!b.ok);return BMB.free?null:b?b.g.position:bmV(TITAN[0]+BMW.DB[0]-3.6,0,TITAN[1]+BMW.DB[1])};
function bmBoatUpd(dt,t){
 const B=BMB;if(!B.on)return;if(state==='play'&&!cut){
  const iv=inputVec();let go=0;if(iv.m>.1){const fx=-Math.sin(camYaw),fz=-Math.cos(camYaw),rx=Math.cos(camYaw),rz=-Math.sin(camYaw);let w=Math.atan2(fx*iv.y+rx*iv.x,fz*iv.y+rz*iv.x);const A=bmSailAim();
    if(A){const a=Math.atan2(A.x-B.p.x,A.z-B.p.z),d=angDiff(w,a);if(Math.abs(d)<(AGE()<=6?1:.6))w+=d*(AGE()<=6?.8:.5)}
    B.yaw+=clamp(angDiff(B.yaw,w),-1,1)*Math.min(1,dt*3.2);go=Math.min(1,iv.m)*(BM.s.friend?8.5:7)}
  B.spd=lerp(B.spd,go,Math.min(1,dt*1.8));B.p.x+=Math.sin(B.yaw)*B.spd*dt;B.p.z+=Math.cos(B.yaw)*B.spd*dt;
  const[u,v,r]=BMW.L,dx=B.p.x-TITAN[0]-u,dz=B.p.z-TITAN[1]-v,d=Math.hypot(dx,dz);if(d>r-2){B.p.x=TITAN[0]+u+dx/d*(r-2);B.p.z=TITAN[1]+v+dz/d*(r-2);B.spd*=.96}
  camYaw+=angDiff(camYaw,B.yaw+Math.PI)*Math.min(1,dt*1.5);camIdle=0;B.wT-=dt;if(B.spd>2&&B.wT<0){B.wT=.35;burst(B.p.clone().add(bmV(-Math.sin(B.yaw)*2,.2,-Math.cos(B.yaw)*2)),0xcdb6ff,5,1.6)}
  if(B.trip){const b=BMW.buoys.find(b=>!b.ok);
   if(b){if(Math.hypot(b.g.position.x-B.p.x,b.g.position.z-B.p.z)<3.6){b.ok=true;b.g.visible=false;SFX.ring();SAVE.stars++;updHUD();burst(b.g.position.clone().add(bmV(0,1.5,0)),0xffe14d,30,5);floatText('Bravo !',b.g.position.clone().add(bmV(0,3,0)),'#ffe14d');setObjective();if(BMW.buoys.every(x=>x.ok))say('Les trois bouées ! Accoste au ponton d’en face.')}}
   else if(Math.hypot(TITAN[0]+BMW.DB[0]-3.6-B.p.x,TITAN[1]+BMW.DB[1]-B.p.z)<3.4)bmArrive()}
 }
 bmBoatPose();for(const K of BMW.crew)if(K.on&&B.trip)K.anim(dt,t+K.i,{happy:1});
}
function bmArrive(){
 const n=BMT.b;BMB.trip=false;BMB.spd=0;BMS.asking=true;SFX.win?SFX.win():SFX.ok();let i=0;const gone=BMW.crew.filter(K=>K.on);for(const K of gone){K.g.position.copy(bmG(BMW.DB[0]+2+(i%2)*1.6,BMW.DB[1]-2.6+i*1.7));K.g.scale.setScalar(1);K.g.rotation.y=-Math.PI/2;K.on=false;i++}
 if(gone[0])gone[0].sneeze();say(['Arrivés à bon port ! Ils te remercient… avec une question :','Deuxième voyage réussi ! Ta question :','Tout le monde est passé ! Une dernière question :'][n]);
 setTimeout(()=>bmAsk({kind:['m','sp','m'][n],title:`🚣 La barque des Givrons · voyage ${n+1}/3`},()=>{BMT.b=n+1;save();cut=true;
  fadeTo(()=>{cut=false;bmAshore();updCam(0,true);BMW.crew.forEach(K=>{K.g.visible=false});if(BMT.b<3)bm2Setup();setObjective()},()=>{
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

/* ---------- Épreuve 3 : la pluie au ralenti ---------- */
function bmDropQ(lv,n){// combien de gouttes ? les plus grands doivent d’abord calculer
 const Q=(txt,say,ans)=>({txt,say,ans});
 if(lv===0){const a=[3,4,5][n];return Q(`${a} gouttes`,`${a} gouttes`,a)}
 if(lv===1){const a=rint(2,4),b=rint(1,4),k=rint(2,4),c=rint(2,5);return[Q(`${a} + ${b} gouttes`,`${a} plus ${b} gouttes`,a+b),Q(`le double de ${k}`,`le double de ${k}, en gouttes`,2*k),Q(`10 − ${c} gouttes`,`10 moins ${c} gouttes`,10-c)][n]}
 const a=rint(2,3),b=rint(3,4),h=rint(4,6),c=rint(5,8);return[Q(`${a} × ${b} gouttes`,`${a} fois ${b} gouttes`,a*b),Q(`la moitié de ${2*h}`,`la moitié de ${2*h}, en gouttes`,h),Q(`15 − ${c} gouttes`,`15 moins ${c} gouttes`,15-c)][n]}
function bm3Setup(){BMS.dq=bmDropQ(bmLv(),Math.min(2,BMT.r));BMS.drop=0;BMW.tanks.forEach((T,i)=>{T.T.s.visible=T.r.visible=i===BMT.r;if(i===BMT.r)T.T.set(BMS.dq.txt,'#1d5a8a')});BMW.drops.forEach((D,i)=>bmDropNew(D,2+i*.8))}
function bmDropNew(D,y){const a=Math.random()*Math.PI*2,r=1.5+Math.random()*6.5,[u,v]=BMW.RAIN;const p=bmG(u+Math.cos(a)*r,v+Math.sin(a)*r);D.m.position.set(p.x,p.y+(y||9+Math.random()*3),p.z);D.sh.position.set(p.x,p.y+.07,p.z);D.gy=p.y;D.v=(AGE()<=6?1.3:1.7)+Math.random()*.5}
function bm3Say(){say(BMT.r===0?`Il pleut ! Sur Titan, les gouttes sont énormes et tombent tout doucement, et c’est du méthane, pas de l’eau. Attrape ${BMS.dq.say} dans ton seau, puis va les verser dans le réservoir qui brille.`:`Réservoir suivant : il faut ${BMS.dq.say} !`)}
function bmPour(T){
 if(bmTrial()!==3||BMS.asking||!T||T.i!==BMT.r)return;const n=BMT.r,w=BMS.dq.ans,k=BMS.drop;
 if(k<w){SFX.no&&SFX.no();say(k===0?`Ton seau est vide ! Attrape ${BMS.dq.say}.`:`Tu as ${k} goutte${k>1?'s':''}. Il en manque ! Il faut ${BMS.dq.say}.${bmLv()&&BMS.miss++?` Ça fait ${w}.`:''}`);return}
 BMS.asking=true;BMS.drop=0;BMS.miss=0;T.w.visible=true;T.w.position.y=.4;T.fill=1;MSFX.splash();SFX.ring();T.T.s.visible=T.r.visible=false;
 say(k===w?`Pile ${w} gouttes ! Le réservoir est plein. Ta question :`:`Il en fallait ${w}, tu en avais ${k} : ${k-w} de trop, elles retournent dans le lac ! Ta question :`);if(k===w){SAVE.stars+=2;updHUD();bigText('Pile !')}
 setTimeout(()=>bmAsk({kind:['sp','m','sp'][n],title:`🌧️ La pluie de Titan · réservoir ${n+1}/3`},()=>{BMT.r=n+1;save();
  if(BMT.r>=3){BMBUCK.visible=false;say('Les trois réservoirs sont pleins ! Quand on aura retrouvé les lanternes, elles brilleront longtemps. Oh, un cristal au fond du dernier !');setTimeout(()=>monGiveCrystal(BM,2,T.g.position.clone().add(bmV(0,2,0)),''),1500)}
  else{bm3Setup();bm3Say()}setObjective()}),1700);
}
function bm3Upd(dt,t){
 const on=bmTrial()===3;for(const T of BMW.tanks){if(T.fill){T.w.position.y=Math.min(1.72,T.w.position.y+dt);if(T.w.position.y>=1.72)T.fill=0}if(T.r.visible)T.r.material.opacity=.45+Math.sin(t*5)*.25;if(!on)T.T.s.visible=T.r.visible=false}
 const near=on&&onTitan()&&!BMS.asking&&bmD(me.p,...BMW.RAIN)<16;BMBUCK.visible=near;for(const D of BMW.drops)D.m.visible=D.sh.visible=on;if(!on)return;
 if(near){BMBUCK.position.set(me.p.x,me.p.y+2.55,me.p.z);BMTAG.set(String(BMS.drop),'#1d5a8a')}
 if(state!=='play')return;
 for(const D of BMW.drops){D.m.position.y-=D.v*dt;const h=D.m.position.y-D.gy;D.sh.scale.setScalar(clamp(1.5-h*.12,.3,1.4));D.m.scale.set(1+Math.sin(t*4+D.i)*.08,1-Math.sin(t*4+D.i)*.08,1);
  if(near&&Math.hypot(D.m.position.x-me.p.x,D.m.position.z-me.p.z)<1.15&&Math.abs(D.m.position.y-me.p.y-2.7)<.55){BMS.drop++;MSFX.goutte();burst(D.m.position.clone(),0x9fd8ff,12,2.5);bmDropNew(D);if(BMS.drop===BMS.dq.ans&&bmLv()===0)say(`${BMS.drop} ! Tu en as assez : va les verser dans le réservoir !`)}
  else if(h<.2){burst(D.m.position.clone(),0x9fd8ff,6,1.8);bmDropNew(D)}}
}

/* ---------- Session 1 : cibles, carnet, mini-carte ---------- */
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
BM.strike=R=>{// l’épée passe à travers le brouillard : c’est l’Élan qu’il faut
 if(!IS_SAT||!onTitan()||me.monHit||fight.on||BMS.asking)return false;if(bmTrial()===1){const F=bmNear(BMW.puffs,R+1.6);if(F){me.monHit=true;floatText('Pschh…',F.g.position.clone().add(bmV(0,3,0)),'#ffe14d');if(performance.now()>BMS.saidT0){BMS.saidT0=performance.now()+7000;say('L’épée passe à travers le brouillard ! Souffle dessus avec ton Élan.')}return true}}
 return false};
BM.force=p=>{if(!IS_SAT||!onTitan()||fight.on||BMS.asking||BMB.on)return;
 if(bmTrial()===1){const F=bmNear(BMW.puffs,8.5);if(F)bmPuffBlow(F);return}
 if(monSession(BM)===2){const C=bmCloudNext();if(C&&bmD(p,C.u,C.v)<8.5)bmWake(C)}};

/* ---------- Session 2 : les Brumillons qui dorment ---------- */
function bmWake(C){
 if(BMS.asking||C.st!=='sleep')return;BMS.asking=true;C.st='wake';C.t=0;C.F.blow(me.p);C.K.sq=1.2;MSFX.brrou();floatText('Bâille !',C.K.g.position.clone().add(bmV(0,2.6,0)),'#ffe14d');const k=BMT.cl.filter(Boolean).length;
 say(k===0?'Un Brumillon, un bébé nuage ! Il se réveille et s’étire. Il te laisse passer si tu réponds à sa question.':k===1?'Encore un Brumillon tout endormi ! Sa question :':'Le dernier Brumillon ! Sa question :');
 setTimeout(()=>bmAsk({kind:['sp','m','sp'][k],title:`☁️ Le Brumillon endormi ${k+1}/3`},()=>{BMT.cl[C.i]=true;save();C.st='fly';C.t=0;MSFX.brrou();
  const n=3-BMT.cl.filter(Boolean).length;if(n)say(`Il s’envole en faisant des loopings ! Encore ${n} Brumillon${n>1?'s':''}.`);else{SFX.unlock();say('Les Brumillons sont tous réveillés ! Va devant la grotte : Brumax t’attend dans la brume.')}setObjective()}),1700);
}
function bmCloudsUpd(dt,t){
 const s2=monSession(BM)===2&&!fight.on;for(const C of BMW.clouds){C.F.upd(dt,t);
  if(C.st==='sleep'){const v=s2;if(v&&!C.K.g.visible){C.K.g.visible=true;C.K.g.position.copy(bmG(C.u,C.v,.2));C.K.g.rotation.y=Math.PI;C.F.place(C.u,C.v-1.2)}C.K.g.visible=v;if(!v){C.F.g.visible=false;continue}C.K.anim(dt,t,{sleep:1,k:.85});if(Math.random()<dt*.25)floatText('Z z z',C.K.g.position.clone().add(bmV(0,2.6,0)),'#fff')}
  else if(C.st==='wake')C.K.anim(dt,t,{talk:1,hop:3});
  else if(C.st==='fly'){C.t+=dt;C.K.g.position.add(bmV(Math.cos(C.t*4)*dt*6,dt*3.2,dt*4));C.K.anim(dt,t,{happy:1});if(C.t>3.2){C.st='gone';C.K.g.visible=false}}
  else C.K.g.visible=C.F.g.visible=false}
}

/* ---------- Interactions ---------- */
if(IS_SAT){
 ITEMS.push({pos:()=>bmV(BMW.PAD[0],0,BMW.PAD[1]),r:3.4,icon:'🟠',label:'Titan',cond:()=>!me.car&&!!BM.s.film&&!AXV.on&&!tour.on&&!fight.on,act:()=>bmGo()});
 ITEMS.push({pos:()=>bmG(...BMW.SHIP),r:7.5,icon:'🚀',label:'Décoller',cond:()=>onTitan()&&!BMB.on&&!fight.on&&!BMS.asking,act:()=>bmHome()});
 for(const K of BMW.crew)ITEMS.push({pos:()=>K.g.position,r:K.i<3?2.6:2.8,icon:'🚣',label:'Embarquer',cond:()=>bmTrial()===2&&onTitan()&&!BMB.on&&!BMS.asking&&!BMS.go&&K.g.visible&&!K.on,act:()=>bmBoard(K)});
 ITEMS.push({pos:()=>bmG(BMW.DA[0]+.5,BMW.DA[1]),r:3.2,icon:'↩️',label:'Vider',cond:()=>bmTrial()===2&&onTitan()&&!BMB.on&&!BMS.asking&&!BMS.go&&bmLoad()>0,act:()=>{BMW.crew.forEach(K=>K.on=false);SFX.tap();bm2Tag();say(`Tout le monde redescend. Il faut exactement ${BMS.target} kilos.`)}});
 for(const T of BMW.tanks)ITEMS.push({pos:()=>T.g.position,r:3.4,icon:'💧',label:'Verser',cond:()=>bmTrial()===3&&onTitan()&&T.i===BMT.r&&!BMS.asking,act:()=>bmPour(T)});
 ITEMS.push({pos:()=>bmG(BMW.DA[0]+1,BMW.DA[1]),r:4.2,icon:'⛵',label:'Naviguer',cond:()=>BM.s.friend&&onTitan()&&!BMB.on&&!fight.on,act:()=>bmSail(true)});
 ITEMS.push({pos:()=>me.p,r:99,icon:'⚓',label:'Accoster',cond:()=>BMB.on&&BMB.free&&!cut,act:()=>{cut=true;fadeTo(()=>{cut=false;bmAshore();updCam(0,true);setObjective()},()=>say('Barque amarrée ! Reviens au ponton quand tu veux repartir.'))}});
 ITEMS.push({pos:()=>BMM.g.position,r:6,icon:'☁️',label:'Brumax',cond:()=>onTitan()&&!!BM.s.film&&!BM.s.friend&&!fight.on&&monSession(BM)===1.5,act:()=>{say(`Chut… Brumax fait la sieste, tout rond, devant sa grotte. Elle s’ouvrira dans ${monWaitMin(BM)} minute${monWaitMin(BM)>1?'s':''}, ou à ta prochaine visite.`);MSFX.snore()}});
 ITEMS.push({pos:()=>BMM.g.position,r:6,icon:'☁️',label:'Brumax',cond:()=>onTitan()&&BM.s.friend&&!fight.on,act:()=>{BMM.sq=1;BMM.talkT=2.5;MSFX.brrou();burst(BMM.g.position.clone().add(bmV(0,3,0)),0xffc27a,50,6);
  say(pick(['Brumax : « Fffouuu ! Un petit nuage rien que pour toi ! »','Brumax : « Tu savais ? Ici, la pluie tombe tout doucement, en grosses gouttes. »','Brumax : « Titan est plus grosse que la planète Mercure ! »','Brumax : « En 2005, une petite sonde, Huygens, s’est posée ici en parachute. »','Brumax : « Il fait si froid que l’eau est dure comme de la pierre ! »']))}});
 for(const K of[BMW.papa,BMW.maman])ITEMS.push({pos:()=>K.g.position,r:3,icon:'❄️',label:'Parler',cond:()=>onTitan()&&!fight.on&&!BMB.on&&K.g.visible,act:()=>{K.sneeze();
  say(K===BMW.papa?pick(['Papa Givron : « Nos lacs sont en méthane. Ne bois pas ça, hein ! »','Papa Givron : « Avec ce brouillard, on ne voit jamais Saturne dans le ciel ! »']):pick(['Maman Givron : « Couvre-toi bien, il fait 180 degrés sous zéro ! »','Maman Givron : « Un éternuement, dix flocons. C’est pratique pour les bonhommes de neige ! »']))}});
}

/* ---------- Session 2 : le combat dans la brume ---------- */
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
   force(p){for(const w of BMF.waves)if(w.st==='go'&&Math.hypot(w.g.position.x-p.x,w.g.position.z-p.z)<7){w.st='back';w.t=0;SFX.hit();floatText('Retour !',w.g.position.clone().add(bmV(0,3,0)),'#ffe14d');return}},
   upd(dt,t){BMF.t+=dt;if(BMF.st==='wait'&&BMF.t>1.4&&!BMF.waves.length){BMF.st='puff';BMF.t=0;floatText('Il gonfle !',BMF.p.clone().add(bmV(0,5,0)),'#ffe14d')}else if(BMF.st==='puff'&&BMF.t>1.5){BMF.st='blow';BMF.t=0;bmWaveNew()}else if(BMF.st==='blow'&&BMF.t>.7){BMF.st='wait';BMF.t=0}
    for(let i=BMF.waves.length-1;i>=0;i--){const w=BMF.waves[i];w.t+=dt;if(w.st==='go'){w.g.position.addScaledVector(w.v,dt);const d=me.p.clone().sub(w.g.position).setY(0);if(d.length()<1.6){me.p.addScaledVector(w.v.clone().normalize(),1.4);bmFlakes(me.p.clone().add(bmV(0,2,0)),10);SFX.boing();floatText('Atchoum !',me.p.clone().add(bmV(0,2.6,0)),'#dff4ff');w.st='end'}else if(w.t>5)w.st='end'}
     else if(w.st==='back'){const to=BMF.p.clone().sub(w.g.position).setY(0);w.g.position.addScaledVector(to.clone().normalize(),dt*13);if(to.length()<1.6){w.st='end';BMF.back++;BMM.sq=1;SFX.hit();if(BMF.back>=(AGE()<=6?1:2)){bmWavesClear();bmShow('Son propre souffle lui revient dans le nez… Aaatchoum ! Brumax est solide : vite, touche-le !');return}floatText('Encore un !',BMF.p.clone().add(bmV(0,5,0)),'#ffe14d')}}
     if(w.st==='end'){burst(w.g.position.clone().add(bmV(0,1.4,0)),0xffc27a,18,4);scene.remove(w.g);BMF.waves.splice(i,1)}}}},
  {intro:'Phase 3 : trois nuages se mélangent ! Suis des yeux celui de Brumax, puis souffle dessus avec ton Élan.',hint:'Suis le bon nuage des yeux, puis souffle dessus',nope:'Souffle !',
   begin(){bmWavesClear();bmF3()},again(){bmF3()},
   force(){if(BMF.st!=='choose')return;const F=bmNear(BMW.fp.slice(0,3),8.5);if(!F)return;F.blow(me.p);if(F.i===BMF.good){BMF.p.copy(bmG(F.u,F.v));bmShow('C’était lui ! Tu ne l’as pas quitté des yeux. Vite, touche-le !')}
    else{SFX.no&&SFX.no();floatText('Vide !',F.g.position.clone().add(bmV(0,3,0)),'#ffe14d');BMF.st='wrong';BMF.t=0;say('Hi hi ! Pas dans celui-là. On recommence, regarde bien !',true)}},
   upd(dt,t){BMF.t+=dt;const G=BMW.fp[BMF.good];
    if(BMF.st==='show'){BMF.p.set(G.g.position.x,titanH(G.u,G.v),TITAN[1]+G.v-1.6);if(BMF.t>3.4){BMF.st='mix';BMF.t=0}}
    else if(BMF.st==='mix'){if(!BMF.sw){if(!BMF.swaps.length){BMF.st='choose';BMF.t=0;say('Stop ! Dans quel nuage est Brumax ? Va tout près et souffle dessus !',true);return}const[a,b]=BMF.swaps.shift();const A=BMW.fp.findIndex((F,i)=>i<3&&BMF.slots[i]===a),B=BMW.fp.findIndex((F,i)=>i<3&&BMF.slots[i]===b);BMF.sw={A,B,a,b,k:0};MSFX.vague()}
     const S=BMF.sw;S.k=Math.min(1,S.k+dt/[1.5,1.05,.8][bmLv()]);const e=smoothE(S.k),X=(f,x,y,s)=>{const F=BMW.fp[f];F.u=BMW.AR[0]+lerp(BM_SL[x],BM_SL[y],e);F.v=BMW.AR[1]+3+Math.sin(e*Math.PI)*3*s;F.g.position.copy(bmG(F.u,F.v))};X(S.A,S.a,S.b,1);X(S.B,S.b,S.a,-1);if(S.k>=1){BMF.slots[S.A]=S.b;BMF.slots[S.B]=S.a;BMF.sw=null}}
    else if(BMF.st==='wrong'&&BMF.t>2.2)bmF3()}}
 ],
 win(done){
  bmWavesClear();BMW.fp.forEach(F=>{if(F.g.visible&&F.st==='up')F.blow(me.p)});BMM.g.visible=true;burst(BMF.p.clone().add(bmV(0,2.4,0)),0xffd23d,90,9);setTimeout(()=>bigText('Gagné !'),700);
  BM.s.friend=true;BM.s.date=today();SAVE.stars+=25;save();updHUD();say('Brumax (tout petit, tout doux) : « Pardon… j’ai peur du noir. Je voulais juste garder un peu de lumière avec moi. »',true);setTimeout(()=>bmRewardFilm(done),5200);
 }
};
BM.fightAsk=onOk=>bmAsk({kind:['m','sp','m'][fight.ph],title:'⚡ Recharge ton épée : réponds juste !'},onOk);

/* ---------- Récompense : les lanternes se rallument, toute la famille éternue, la barque à voile ---------- */
function bmRewardFilm(done){
 const v=bmV,E=BMM,V=bmG(...BMW.VIL),t0=()=>performance.now()/1000;let lit=0;bmFamily();const FAM=[BMW.papa,BMW.maman,...BMW.kids];E.k=1;E.g.scale.setScalar(1.1);BMW.lant.forEach(L=>{L.cap.visible=true;L.light(0)});const D=bmG(BMW.DA[0],BMW.DA[1]);
 FAM.forEach(K=>K.g.rotation.y=0);BMW.papa.g.position.copy(bmG(-4,-14));BMW.maman.g.position.copy(bmG(4,-14));
 playFilm([
  {d:5.6,on(){say('Brumax rend les trois lanternes. Une, deux, trois… elles se rallument ! Et la famille lui en offre une petite, pour ses nuits toutes noires.');MSFX.givre()},
   upd(k,dt){const t=t0();E.g.position.copy(bmG(0,-19,.4));E.g.rotation.y=0;E.anim(dt,t,{happy:1,talk:k<.4});if(lit<3&&k>.2+lit*.2){BMW.lant[lit].light(1);SFX.star();burst(BMW.lant[lit].g.position.clone().add(v(0,3,0)),0xffe14d,30,5);lit++}FAM.forEach((K,i)=>K.anim(dt,t+i,{happy:1,hop:5}))},
   cam:k=>[V.clone().add(v(5-k*2,4,14)),V.clone().add(v(0,2,0))],snap:true},
  {d:5,on(){say('Ils sont si contents que… « Atchoum ! » Toute la famille éternue en même temps : il neige sur Titan !');setTimeout(()=>film.on&&FAM.forEach((K,i)=>K.sneeze(i>0)),900);setTimeout(()=>film.on&&FAM.forEach(K=>K.sneeze(1)),2900)},
   upd(k,dt){const t=t0();E.anim(dt,t,{happy:1,hop:4});FAM.forEach((K,i)=>K.anim(dt,t+i,{happy:1}));if(k>.35&&Math.random()<dt*9)bmFlakes(V.clone().add(v((Math.random()-.5)*8,4,(Math.random()-.5)*6)),8,3)},
   cam:k=>[V.clone().add(v(-6+k*5,3,12)),V.clone().add(v(0,2,0))],snap:true},
  {d:4.6,on(){BMR.g.visible=true;BMR.sail.visible=true;SFX.power();say('Et voici ton cadeau : une barque à voile, pour te promener sur le lac de Titan quand tu veux. Brumax soufflera dans la voile !')},
   upd(k,dt){const t=t0();BMR.g.position.set(TITAN[0]+18+k*6,-.35+Math.sin(t*1.6)*.06,TITAN[1]+6);BMR.g.rotation.set(0,Math.PI/2,Math.sin(t*1.7)*.05);E.g.position.copy(bmG(12,1,1));E.g.rotation.y=1.2;E.anim(dt,t,{puff:k<.4?1:0,blow:k>=.4})},
   cam:k=>[D.clone().add(v(4+k*3,4,-10)),D.clone().add(v(10+k*4,1,0))],snap:true}
 ],()=>{fight.on=false;BM.start();BM.lair.openDoor(true);showFriendCard(BM,()=>showTeaser(BM.next,()=>{done();say('Brumax est ton ami ! Ta barque à voile t’attend au ponton, à l’est du village. Pour rentrer sur les anneaux, retourne à la Comète.')}))});
}

/* ---------- Mise à jour ---------- */
let bmSnT=6,bmGoT=0;
BM.upd=(dt,t)=>{
 if(!IS_SAT)return;bmSkyUpd(dt);if(film.on)return;const T=onTitan(),E=BMM;
 if(BMW.pad.visible){BMW.ball.rotation.y+=dt;BMW.ball.position.y=2.6+Math.sin(t*2)*.12}
 // sur les anneaux : le cercle orange emmène tout seul sur Titan pendant la mission
 if(!T){if(BMB.on)BMB.on=false;if(BM.s.film&&!BM.s.friend&&!BMS.moving&&state==='play'&&!cut&&!me.car&&!tour.on&&!AXV.on&&monSession(BM)!==1.5&&Math.hypot(me.p.x-BMW.PAD[0],me.p.z-BMW.PAD[1])<2.4){bmGoT+=dt;if(bmGoT>.25){bmGoT=0;bmGo()}}else bmGoT=0;return}
 // on ne marche pas dans les lacs
 if(!BMB.on)for(const[u,v,r]of TI_LAKES){const dx=me.p.x-TITAN[0]-u,dz=me.p.z-TITAN[1]-v,d=Math.hypot(dx,dz);const pont=Math.abs(dz)<1.3&&u===BMW.L[0]&&dx<0&&d>r-4.6;if(d<r&&!pont){me.p.x=TITAN[0]+u+dx/d*r;me.p.z=TITAN[1]+v+dz/d*r}}
 const tr=bmTrial();if(tr!==BMS.round){BMS.round=tr;BMS.ann=false;if(tr===1)bm1Setup();if(tr===2)bm2Setup();if(tr===3)bm3Setup()}
 if(tr&&!BMS.ann&&!BMS.asking&&state==='play'&&!cut&&!voixParle()){const c=[0,BMW.FOG,[BMW.DA[0]-6,BMW.DA[1]],BMW.RAIN][tr];if(bmD(me.p,...c)<16){BMS.ann=true;[0,bm1Say,bm2Say,bm3Say][tr]()}}
 bm1Upd(dt,t);bm2Upd(dt,t);bm3Upd(dt,t);bmBoatUpd(dt,t);bmCloudsUpd(dt,t);
 if(BM.s.friend&&!BMB.on)BMR.g.position.y=-.35+Math.sin(t*1.6)*.05;
 for(const K of[BMW.papa,BMW.maman])K.anim(dt,t+K.s,BM.s.friend?{happy:1}:{shiver:1});bmSnT-=dt;if(bmSnT<0){bmSnT=7+Math.random()*8;if(state==='play'&&bmD(me.p,...BMW.VIL)<18)pick([BMW.papa,BMW.maman]).sneeze()}
 // la bruine lente suit le chevalier
 {const on=tr===3||BM.s.friend;BMAMB.visible=on;if(on){BMAMB.position.set(me.p.x,0,me.p.z);const a=BMAMB.geometry.attributes.position;for(let i=0;i<a.count;i++){let y=a.getY(i)-dt*1.6;if(y<0)y=16;a.setY(i,y)}a.needsUpdate=true}}
 if(fight.on&&fight.m===BM)return;const L=BM.lair;if(!BM.s.friend)L.setSlots(monCrys(BM));L.glow.material.opacity=.18+Math.sin(t*3)*.08;
 const near=bmD(me.p,...BMW.LR)<26;E.g.visible=!!BM.s.film;E.g.position.copy(bmHomeP());
 if(!BM.s.friend){const se=monSession(BM);E.anim(dt,t,{sleep:se===1.5,k:se===1.5?1:.6});if(se===1.5&&near&&Math.random()<dt*.3){MSFX.snore();floatText('Z z z…',E.g.position.clone().add(bmV(0,4.6,0)),'#fff')}}
 else{E.g.rotation.y=near?Math.atan2(me.p.x-E.g.position.x,me.p.z-E.g.position.z):Math.PI;E.anim(dt,t,{happy:1,talk:false})}
 if(BM.s.film&&!BM.s.friend&&state==='play'&&!cut&&monSession(BM)===2&&!bmCloudNext()&&!BMS.asking&&bmD(me.p,...BMW.AR)<9)fightStart(BM);
};

/* ---------- Boss du jour : Brumax rejoint les boss de Saturne (à tour de rôle) ---------- */
BM.daily={n:'Brumax',e:'☁️',ball:0xffb35c,
 hello:'Brumax : « Boss du jour ! Fffouuu ! » Frappe-le quand il a le tournis et qu’il devient solide !',
 stun:['Brumax a le tournis : il est tout solide ! Vite, frappe !','Il ne peut plus se cacher ! Maintenant !','Aaatchoum ! Il a éternué son brouillard : vas-y !'],win:'Brumax souffle un nuage en forme de cœur : « Bravo, chevalier ! »',
 hitT:'Frappe Brumax, il est solide !',waitT:'Brumax : attends qu’il ait le tournis',goT:'Va jouer avec Brumax, le boss du jour',stepT:'Bats Brumax, le boss du jour : frappe-le quand il a le tournis',
 G:null,make(){if(!this.G){const E=makeBrumax();E.g.scale.setScalar(1);this.G=E}return this.G},
 upd(dt,t,phase){const E=this.G;if(!E)return;E.anim(dt,t,{k:phase==='dizzy'?1:.6,dizzy:phase==='dizzy',puff:phase==='spin'?.8:0,talk:phase!=='dizzy'&&Math.sin(t*2)>.5});
  if(phase==='spin')E.g.rotation.y+=dt*9;else E.g.rotation.y=Math.atan2(me.p.x-tm.p.x,me.p.z-tm.p.z)}};
jeuTest({BMT,BMW,BMF,get BMR(){return BMR},get BMM(){return BMM},get bmTrial(){return bmTrial()},bmGo,bmHome,bmCrewSet,bmPuffBlow,bmPour,bmBoard,bmSail});
