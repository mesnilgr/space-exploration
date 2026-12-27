/* ================= JOUR 19 : GEYSOR, LE MONSTRE DES GEYSERS (Encelade, une petite lune de Saturne) =================
   Personnage original : un petit volcan de glace turquoise, tout rond, avec un cratère qui fume sur la tête, une grosse
   moustache de vapeur, des moufles et un haut-de-forme violet dont il est très fier. Son cri : « Pschhh ! »
   Gag : il salue avec son beau chapeau… un geyser part juste dessous et PSCHHHT ! le chapeau est en orbite. On le voit passer
   dans le ciel pendant toute la mission. Vexé, il s’assoit sur ses geysers pour les boucher, et chipe le bonnet de Bip (trop petit).
   Encelade est un vrai lieu : la Comète y va par le cercle bleu, près du vaisseau. Terrain : ENCE, encH(), enC() dans g1_world.js ;
   ici tout est en coordonnées locales (u, v), voir gyG.
   Session 1 :
     ⛲ les rayures de tigre : trois grandes fissures d’où sort un rideau de glace ; il repousse le chevalier, seul un geyser peut
        le faire passer par-dessus. Attendre que ça gronde… et s’envoler. Une question à chaque atterrissage : un pont de glace se forme.
     🪞 les miroirs : un rayon de soleil, des miroirs de glace à tourner d’un quart de tour (un huitième pour les grands) avec
        l’épée, jusqu’au bloc gelé qui fond ; 1, 2 puis 3 miroirs, une question à chaque fois.
     ❄️ le grand geyser : il porte le chevalier tout en haut ; attraper les flocons en planant ; un calcul avec ce qu’on a attrapé.
   Session 2 : trois Pschitts (bébés geysers) qui s’échappent en sautillant, à attraper, puis le combat en 3 phases :
     1. déboucher trois geysers, du plus petit nombre au plus grand (la pression monte sous ses fesses… il décolle !)
     2. l’attirer sur un geyser qui gronde 3. en déboucher quatre, du plus grand au plus petit.
   Récompense : les bottes-geyser (super saut), sur toutes les planètes. Le chapeau retombe… sur Bip.
   Vrai fait : la sonde Cassini a vu de grands jets d’eau gelée sortir d’Encelade ; un océan se cache sous la glace. */

/* ---------- Bruitages ---------- */
Object.assign(MSFX,{
 gyPsch:()=>{noise(1.1,.3,2600);noise(.8,.2,5200,.08);tone(120,.7,'sine',.22,2.4)},
 gyPetit:()=>{noise(.35,.2,3800);tone(420,.2,'sine',.1,1.8)},
 gyGrum:()=>{tone(62,.9,'sawtooth',.07,1.25);noise(.9,.13,190)},
 gyPop:()=>{tone(240,.16,'sine',.34,3);noise(.08,.24,3000);noise(.7,.2,3600,.1)},
 gyTic:()=>{tone(1300,.09,'triangle',.16,.8);tone(2100,.16,'sine',.08,1,.05)},
 gyFonte:()=>{[880,1175,1568,2093].forEach((f,i)=>tone(f,.3,'sine',.11,1,i*.12));noise(.6,.1,4200,.2)},
 gyFloc:()=>{tone(1700,.2,'sine',.15,1.2);tone(2550,.24,'sine',.07,1,.06)}
});
const gyV=(x,y,z)=>new THREE.Vector3(x,y,z);

/* ---------- Le monstre ---------- */
const GY=addMonster({id:'geysor',day:19,planet:'saturne',n:'Geysor',e:'⛲',where:'Encelade · une petite lune de Saturne',crysC:0x9ff3ff,crysE:'💧',
 why:'Il n’était pas méchant : Geysor était très triste d’avoir perdu son beau chapeau, parti dans l’espace ! Il bouchait les geysers pour qu’aucun autre chapeau ne s’envole.',
 fact:'Encelade, une petite lune de Saturne toute blanche, crache de l’eau gelée ! De grands jets sortent de ses fissures et montent très haut dans l’espace. Sous la glace se cache un océan d’eau salée.',
 factMore:'La sonde Cassini a découvert ces jets en 2005, puis elle est passée au travers pour les goûter. Une partie de la glace retombe en neige, et le reste forme un anneau de Saturne : l’anneau E. Les savants appellent les fissures les « rayures de tigre ».',
 reward:'les bottes-geyser 👢 : un super saut, deux fois plus haut, sur toutes les planètes',
 story:'Un geyser a envoyé le chapeau de Geysor en orbite autour d’Encelade ! Vexé, il bouche tous les geysers et il a chipé le bonnet de Bip. Les trois épreuves donnent les trois cristaux qui ouvrent sa grotte.',
 fightT:'Le combat des bouchons : 3 phases (déboucher du plus petit au plus grand, l’attirer sur un geyser, déboucher du plus grand au plus petit), puis le toucher quand il a le tournis',
 wakeT:'Geysor se rassoit sur son geyser ! Recommence le même truc.',
 nextT:['Bravo ! Pschhh ! Attention, il change de truc !','Super ! Dernière phase !'],
 againT:['Ton épée est rechargée ! Encore une fois !','Super ! Il remet ses bouchons… recommence !'],
 next:{id:'grelon',e:'🏄',where:'Saturne · les anneaux',txt:'Youhou ! Quelqu’un surfe sur les anneaux de Saturne… C’est Madame Grêlon ! Et derrière elle, qui essaie de la suivre en criant ? On dirait… le Capitaine Grisaille !'}});
GY.s.tr=Object.assign({h:0,m:0,f:0,kid:[false,false,false]},GY.s.tr||{});
const GYS={asking:false,round:-1,ann:false,moving:false,hop:-1,sk:false,melt:0,n:0,Q:null,got:0,need:0,told:false,toldT:0,goT:0,saidT:0,hatSaid:false,wallT:0,landQ:0};

/* ---------- Récompense : le chapeau retombe, et les bottes-geyser ---------- */
COSTUMES.push({id:'bottesgeyser',slot:'feet',n:'Bottes-geyser de Geysor (super saut)',e:'👢'});
{const g=new THREE.Group(),parts=[];for(const L of[hero.legL,hero.legR]){const b=new THREE.Group();b.position.y=-.62;L.add(b);mesh(new THREE.CylinderGeometry(.17,.19,.34,12),lam(0x35c3c1),0,.02,0,b);mesh(new THREE.TorusGeometry(.17,.05,6,14),lam(0xffffff),0,.18,0,b).rotation.x=Math.PI/2;const s=mesh(new THREE.SphereGeometry(.2,10,8),lam(0x35c3c1),0,-.13,.09,b);s.scale.set(1,.55,1.5);mesh(new THREE.CylinderGeometry(.07,.11,.1,8),lam(0xffc23d),0,-.24,0,b);parts.push(b)}
 cosParts.bottesgeyser=g;Object.defineProperty(g,'visible',{get(){return this._v},set(v){this._v=v;for(const p of parts)p.visible=v}});g.visible=Q.cos.feet==='bottesgeyser'}
// le super saut : deux fois plus haut, avec un petit jet sous les pieds (appelé par act('jump'))
function gyBoost(){if(Q.cos.feet!=='bottesgeyser')return 1;MSFX.gyPetit();burst(me.p.clone().add(gyV(0,.2,0)),0xdff6ff,18,4);floatText('Pschitt !',me.p.clone().add(gyV(0,2.4,0)),'#9ff3ff');return Math.SQRT2}
// sur les autres planètes et sur Titan : Bip prévient (une fois) qu’Encelade appelle
GY.always=dt=>{
 if(GYS.told||state!=='play'||cut||GY.s.friend||GY.s.film||!monAfter(TB)||tour.on||boss.on||fight.on)return;
 if(IS_SAT?!onTitan():monCur())return;
 GYS.toldT+=dt;if(GYS.toldT>10&&$('modal').classList.contains('hide')&&!voixParle()){GYS.told=true;say(IS_SAT?'Bip bip ! Pschhh ! Tu entends ? Un geyser gronde, tout près de Saturne. Retourne à la Comète et décolle de Titan !':'Bip bip ! Un message radio de Saturne : « Pschhh ! Mon chapeau ! » Monte dans la Comète et touche Saturne !')}
};
jeuTest({GY,GYS,gyBoost});
//==== LIEU saturne ==== tout ce qui suit n’est chargé que sur ce monde ; au-dessus : ce qui sert partout (fiche du Bestiaire, cadeau, annonces)
const gyG=(u,v,h=0)=>gyV(ENCE[0]+u,encH(u,v)+h,ENCE[1]+v);
const gyD=(p,u,v)=>Math.hypot(p.x-ENCE[0]-u,p.z-ENCE[1]-v);

/* ---------- Les modèles ---------- */
function makeChapeau(){const g=new THREE.Group(),v=lam(0x7d4fd6,{emissive:0x2e1660}),r=lam(0xffc23d,{emissive:0x5a3a00});mesh(new THREE.CylinderGeometry(.95,.95,.1,24),v,0,0,0,g);mesh(new THREE.CylinderGeometry(.62,.55,1,20),v,0,.52,0,g);mesh(new THREE.CylinderGeometry(.58,.57,.2,20),r,0,.17,0,g);return g}
function makeBonnet(){const g=new THREE.Group();const c=mesh(new THREE.ConeGeometry(.34,.55,16),lam(0xff4f5e),0,.26,0,g);c.rotation.z=-.12;mesh(new THREE.TorusGeometry(.32,.09,8,18),lam(0xffffff),0,.02,0,g).rotation.x=Math.PI/2;mesh(new THREE.SphereGeometry(.12,10,8),lam(0xffffff),.07,.56,0,g);return g}
function makeGeysor(o={}){
 const g=new THREE.Group(),B=new THREE.Group();g.add(B);
 const body=lam(o.col||0x3fdcd6,{emissive:o.emi||0x0e5f60}),dark=lam(o.dark||0x1d9fa3,{emissive:0x0a3a3c}),ice=lam(0xeafcff,{emissive:0x4a7a88}),white=lam(0xffffff,{emissive:0x6a6a72}),black=lam(0x15131c),pink=lam(0xff9fb8);
 const pts=[[0,.1],[1.15,.12],[1.55,.5],[1.6,1.1],[1.38,1.8],[1.05,2.5],[.8,3.05],[.72,3.2]].map(([r,y])=>new THREE.Vector2(r,y));
 mesh(new THREE.LatheGeometry(pts,26),body,0,0,0,B);
 mesh(new THREE.TorusGeometry(.72,.2,10,22),ice,0,3.2,0,B).rotation.x=Math.PI/2;const ho=mesh(new THREE.CircleGeometry(.66,18),lam(0x17555e),0,3.16,0,B);ho.rotation.x=-Math.PI/2;
 for(let i=0;i<7;i++){const a=i/7*Math.PI*2+.3;if(Math.cos(a)>.75)continue;const c=mesh(new THREE.SphereGeometry(.2,8,6),ice,Math.sin(a)*1.02,2.65-(i%2)*.4,Math.cos(a)*1.02,B);c.scale.set(1,1.9,.6)}// des coulures de glace
 const eyes=[-1,1].map(s=>{const w=mesh(new THREE.SphereGeometry(.31,14,12),white,.4*s,1.98,1.12,B);w.scale.z=.7;const p=mesh(new THREE.SphereGeometry(.15,10,8),black,.4*s,1.98,1.32,B);return{w,p,s}});
 const lids=[-1,1].map(s=>{const l=mesh(new THREE.SphereGeometry(.33,12,8,0,Math.PI*2,0,Math.PI/2),body,.4*s,1.98,1.13,B);l.rotation.x=.35;l.visible=false;return l});
 const brows=[-1,1].map(s=>mesh(new THREE.CapsuleGeometry(.06,.34,3,6),dark,.42*s,2.42,1.12,B));brows.forEach(b=>b.rotation.z=Math.PI/2);
 mesh(new THREE.SphereGeometry(.17,10,8),pink,0,1.7,1.5,B);for(const s of[-1,1])mesh(new THREE.SphereGeometry(.2,8,6),pink,.88*s,1.58,1.18,B).scale.z=.5;
 const mouth=mesh(new THREE.SphereGeometry(.2,12,8),black,0,1.16,1.5,B);mouth.scale.set(1,.5,.5);
 // la moustache de vapeur : deux rangées de petites boules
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
// un jet de geyser : des bouffées qui montent ; k va de 0 (rien) à 1 (plein jet)
function makeJet(h=9,r=1,n=11){
 const g=new THREE.Group(),mat=new THREE.SpriteMaterial({map:BM_TEX,color:0xe8fbff,transparent:true,opacity:.8,depthWrite:false});scene.add(g);
 const S=Array.from({length:n},(_,i)=>{const s=new THREE.Sprite(mat);g.add(s);return{s,o:i/n,a:i*2.4}});
 const core=new THREE.Mesh(new THREE.CylinderGeometry(r*.75,r*.35,1,14,1,true),glowM(0xaeeaff,.35));g.add(core);
 const J={g,k:0,to:0,h,r};J.upd=(dt,t)=>{J.k=lerp(J.k,J.to,Math.min(1,dt*(J.to>J.k?7:3)));g.visible=J.k>.03;if(!g.visible)return;const H1=h*J.k;core.scale.y=H1;core.position.y=H1/2;core.material.opacity=.16*J.k;
  for(const p of S){const q=(t*.9+p.o)%1;p.s.position.set(Math.sin(p.a+t)*r*.5*q,q*H1,Math.cos(p.a+t)*r*.5*q);p.s.scale.setScalar(r*(1.1+q*2.4)*(.5+J.k*.5))}mat.opacity=.75*Math.min(1,J.k*1.3)};
 return J;
}
// l’évent : un petit cône de glace percé, avec un anneau qui prévient
function makeVent(p,r=1.5){
 const g=new THREE.Group();g.position.copy(p);scene.add(g);mesh(new THREE.TorusGeometry(r*.8,r*.3,8,20),lam(0xbfe6fb,{flatShading:true,emissive:0x1c4a60}),0,.06,0,g).rotation.x=Math.PI/2;
 const h=new THREE.Mesh(new THREE.CircleGeometry(r*.75,20),new THREE.MeshBasicMaterial({color:0x1b5a8a}));h.rotation.x=-Math.PI/2;h.position.y=.16;g.add(h);
 const ring=new THREE.Mesh(new THREE.RingGeometry(r*1.3,r*1.55,32),glowM(0x6fe0ff,.6));ring.rotation.x=-Math.PI/2;ring.position.y=.14;g.add(ring);return{g,h,ring};
}
// un bouchon de glace avec son nombre
function makeCork(){const g=new THREE.Group();scene.add(g);mesh(new THREE.CylinderGeometry(1.15,.8,1.5,12),lam(0xd9f4ff,{flatShading:true,emissive:0x24506a}),0,.8,0,g);mesh(new THREE.CylinderGeometry(1.2,1.2,.22,12),lam(0x35c3c1),0,1.6,0,g);
 const T=bmTag(2.4,1.3);T.s.position.y=3.1;g.add(T.s);g.visible=false;return{g,T,n:0,st:'off',t:0}}
const GYT=GY.s.tr;
const gyTrial=()=>!GY.s.film||GY.s.friend?0:!GY.s.crys[0]?1:!GY.s.crys[1]?2:!GY.s.crys[2]?3:0;
// Geysor vient le lendemain de Tambourix (ou aussitôt après lui en mode « Rejouer la mission »)
GY.ready=()=>IS_SAT&&WS.intro&&monAfter(TB)&&!onTitan()&&!AXV.on&&!tour.on&&!boss.on&&!cine.on;
const gyLv=()=>AGE()<=6?0:AGE()<=8?1:2;
function gyAsk(o,done){GYS.asking=true;askQ(Object.assign({easy:false},o,{done:first=>{GYS.asking=false;SAVE.stars+=first?3:1;updHUD();done&&done(first)}}))}
GY.busy=()=>GYS.asking;// (jamais pendant une épreuve entière)

/* ---------- Les petits calculs ---------- */
// les flocons à attraper (a dorés, b bleus) et la question posée ensuite sur ce qu’on a attrapé
function gyFlocQ(lv,n){
 n=clamp(n,0,2);const N=[[3,4,5],[5,6,7],[4,6,7]][lv][n],a=rint(1,N-1),b=N-a;
 if(lv===0||lv===1&&n===0)return{a,b,M:{txt:`${a} + ${b} = ?`,say:`Tu as attrapé ${a} flocon${a>1?'s':''} doré${a>1?'s':''} et ${b} flocon${b>1?'s':''} bleu${b>1?'s':''}. Combien en tout ?`,ans:N,full:`${a} plus ${b}, ça fait ${N} flocons !`,cid:'ext'}};
 if(lv===1&&n===1)return{a,b,M:{txt:`${N} + ? = 10`,say:`Tu as attrapé ${N} flocons. Combien en faut-il encore pour en avoir 10 ?`,ans:10-N,full:`${N} plus ${10-N}, ça fait 10 !`,cid:'ext'}};
 if(lv===1)return{a,b,M:{txt:`${N} + ${N} = ?`,say:`Tu as attrapé ${N} flocons. Bip en a ramassé autant ! Combien en tout ?`,ans:2*N,full:`Le double de ${N}, c’est ${2*N} !`,cid:'ext'}};
 return{a,b,M:{txt:`${N} × 6 = ?`,say:`Un flocon a 6 branches. Tu as attrapé ${N} flocons. Combien de branches en tout ?`,ans:N*6,full:`${N} fois 6, ça fait ${N*6} branches !`,cid:'ext'}};
}
// des nombres tous différents pour les bouchons, assez écartés pour les petits
function gyOrdre(lv,k){const max=[10,99,999][lv],min=[1,10,100][lv];const s=new Set();while(s.size<k)s.add(rint(min,max));return shuffle([...s])}

/* ---------- Les miroirs : un rayon part de la lampe, chaque miroir le renvoie dans la direction choisie ---------- */
const GY_POSTS=[[-30,18],[-30,32],[-14,32]],GY_LAMP=[-43,18],GY_BLOC=[[-30,30],[-18,32],[-14,20]];
const GY_SOL=[[1],[1,0],[1,0,3]],GY_IN=[0,1,0];// quarts de tour : 0 = vers +u, 1 = vers +v, 2 = −u, 3 = −v
const gyTurns=lv=>lv>=2?8:4;// les grands tournent par huitièmes de tour
// suit le rayon : dirs = angle de sortie de chaque miroir présent ; renvoie les points du trajet et s’il touche le bloc
function gyBeam(dirs,bloc){
 let[x,z]=GY_LAMP,a=0,hit=false;const pts=[[x,z]],seen=new Set();
 for(let k=0;k<6;k++){const dx=Math.cos(a),dz=Math.sin(a);let best=null,bd=26;
  dirs.forEach((d,i)=>{if(seen.has(i))return;const[px,pz]=GY_POSTS[i],f=(px-x)*dx+(pz-z)*dz,s=Math.abs((px-x)*dz-(pz-z)*dx);if(f>.6&&s<.9&&f<bd){bd=f;best=i}});
  {const f=(bloc[0]-x)*dx+(bloc[1]-z)*dz,s=Math.abs((bloc[0]-x)*dz-(bloc[1]-z)*dx);if(f>.6&&s<1.2&&f<bd){bd=f;best=-1}}
  if(best===null){pts.push([x+dx*14,z+dz*14]);break}if(best===-1){pts.push(bloc);hit=true;break}
  [x,z]=GY_POSTS[best];pts.push([x,z]);seen.add(best);a=dirs[best]}
 return{pts,hit};
}

/* ---------- Le lieu ---------- */
const GYW={PAD:[-1,21],SHIP:[0,-55],LAND:[0,-45],GU:[-8,10,-4],T2:[-28,25],T3:[30,26],LR:[0,54],AR:[0,33],FV:[[0,-8],[8,0],[-8,0],[0,8.5]],KC:[[-22,40],[22,42],[20,14]],
 hops:[],curt:[],bridges:[],stars:[],mir:[],flocs:[],kids:[],vents:[],corks:[]};
const GYF={p:gyV(0,0,0),order:[],i:0,desc:false,st:'',t:0,act:0,miss:0,wrong:0,jy:0};
let GYM=null,GYBALL=null,GYHAT=null,GYBON=null,GYBEAM=null,GYBLOC=null,GYLAMP=null,GYBIG=null,GYBV=null,GYSIT=null,GYTAG=null;
if(IS_SAT){
 // le sol : glace blanche, fissures bleues
 {const n=120,sz=200,g=new THREE.PlaneGeometry(sz,sz,n,n);g.rotateX(-Math.PI/2);const p=g.attributes.position,col=new Float32Array(p.count*3),c=new THREE.Color(),a=new THREE.Color(0xf4faff),b=new THREE.Color(0xd3e8f8),d=new THREE.Color(0x3fa3dc);
  for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i);p.setY(i,encH(x,z));c.copy(a).lerp(b,.5+.5*Math.sin(x*.15+Math.sin(z*.12)*2));let q=0;for(let k=0;k<3;k++)q=Math.max(q,clamp(1-Math.abs(z-enC(k,x))/(EN_CW+1),0,1));c.lerp(d,Math.min(1,q*1.5));col.set([c.r,c.g,c.b],i*3)}
  g.setAttribute('color',new THREE.BufferAttribute(col,3));g.computeVertexNormals();const m=new THREE.Mesh(g,new THREE.MeshLambertMaterial({vertexColors:true,flatShading:true}));m.position.set(ENCE[0],0,ENCE[1]);m.receiveShadow=true;scene.add(m)}
 {const im=new THREE.InstancedMesh(new THREE.OctahedronGeometry(.6,0),lam(0xcdeeff,{flatShading:true,emissive:0x16384c}),70),m=new THREE.Matrix4(),q=new THREE.Quaternion(),e=new THREE.Euler(),s=new THREE.Vector3();let i=0,sd=11;const rn=()=>(sd=(sd*9301+49297)%233280)/233280;
  while(i<70){const a=rn()*Math.PI*2,R=30+rn()*31,x=Math.cos(a)*R,z=Math.sin(a)*R;if([0,1,2].some(k=>Math.abs(z-enC(k,x))<EN_CW+1)||EN_FLAT.some(([u,v,r])=>Math.hypot(x-u,z-v)<r*.9)||Math.abs(x)<14&&z<12)continue;const k=.5+rn()*1.8;e.set(rn()*.5,rn()*3,rn()*.5);q.setFromEuler(e);s.set(k*.6,k*1.5,k*.6);m.compose(gyG(x,z,.3),q,s);im.setMatrixAt(i++,m)}im.castShadow=true;scene.add(im)}
 {const s=shipG.clone();s.position.copy(gyG(...GYW.SHIP));s.scale.setScalar(.62);scene.add(s);const c=gyG(...GYW.SHIP);addCol(c.x,c.z,3.8,'ship')}
 // le cercle bleu, sur les anneaux, pour y aller
 {const g=new THREE.Group();g.position.set(GYW.PAD[0],H(...GYW.PAD)+.3,GYW.PAD[1]);scene.add(g);const r=new THREE.Mesh(new THREE.RingGeometry(2.3,2.9,36),glowM(0x3fc8ff,.8));r.rotation.x=-Math.PI/2;g.add(r);
  const ball=new THREE.Mesh(new THREE.SphereGeometry(.7,18,14),lam(0xf4fbff,{emissive:0x3a6a80}));ball.position.y=2.6;g.add(ball);const halo=new THREE.Mesh(new THREE.SphereGeometry(.95,16,12),glowM(0x8fe6ff,.3));halo.position.y=2.6;g.add(halo);
  const T=bmTag(3,.9);T.set('Encelade','#1678b0');T.s.position.y=4.1;g.add(T.s);g.visible=false;GYW.pad=g;GYW.ball=ball}
 // épreuve 1 : trois geysers, trois rideaux de glace, trois ponts
 GYW.hops=GYW.GU.map((u,i)=>{const v=enC(i,u)-EN_CW-2.6,p=gyG(u,v);return{V:makeVent(p),J:(()=>{const j=makeJet(10,1.1);j.g.position.copy(p);return j})(),i,u,v,t:i*.9,st:'calme'}});
 GYW.curt=[0,1,2].map(i=>{const n=190,a=new Float32Array(n*3),sp=[];for(let k=0;k<n;k++){const u=-58+116*k/n+Math.random();sp.push([u,Math.random(),.5+Math.random()*.7]);a.set([u,0,enC(i,u)+(Math.random()-.5)*2.4],k*3)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(a,3));const m=new THREE.Points(g,new THREE.PointsMaterial({map:BM_TEX,color:0xd6f4ff,size:2.6,transparent:true,opacity:.42,depthWrite:false}));m.position.set(ENCE[0],0,ENCE[1]);m.frustumCulled=false;scene.add(m);return{m,sp,i,a:g.attributes.position}});
 GYW.bridges=GYW.GU.map((u,i)=>{const c=enC(i,u),g=new THREE.Group();g.position.copy(gyV(ENCE[0]+u,0,ENCE[1]+c));scene.add(g);mesh(new THREE.BoxGeometry(3.6,.5,EN_CW*2+2.4),new THREE.MeshLambertMaterial({color:0xaee6ff,emissive:0x1f5a7a,transparent:true,opacity:.92}),0,-.2,0,g);
  for(const s of[-1,1])for(let k=0;k<4;k++)mesh(new THREE.OctahedronGeometry(.35),lam(0xe8fbff,{emissive:0x2a5a70}),1.8*s,.35,-4.2+k*2.8,g);
  const P=[-4,-2,0,2,4].map(d=>{const p={x:ENCE[0]+u,z:ENCE[1]+c+d,r:1.5,top:-1e9};PLATS.push(p);return p});g.visible=false;return{g,P,i}});
 GYW.stars=[0,1,2].map(()=>{const s=new THREE.Mesh(starGeo,starMat);s.scale.setScalar(1.3);scene.add(s);s.visible=false;return{s,on:false}});
 // épreuve 2 : la lampe-soleil, les miroirs, le bloc gelé
 GYLAMP=new THREE.Group();GYLAMP.position.copy(gyG(...GY_LAMP));scene.add(GYLAMP);mesh(new THREE.CylinderGeometry(.6,.9,1.1,10),lam(0x6a7ea8),0,.5,0,GYLAMP);{const b=new THREE.Mesh(new THREE.SphereGeometry(.75,18,14),new THREE.MeshBasicMaterial({color:0xffe27a}));b.position.y=1.7;GYLAMP.add(b);const h=new THREE.Mesh(new THREE.SphereGeometry(1.3,16,12),glowM(0xffd23d,.3));h.position.y=1.7;GYLAMP.add(h);const c=gyG(...GY_LAMP);GYW.lampCol=addCol(c.x,c.z,1)}
 GYW.mir=GY_POSTS.map(([u,v],i)=>{const g=new THREE.Group();g.position.copy(gyG(u,v));scene.add(g);mesh(new THREE.CylinderGeometry(.85,1,.35,16),lam(0x35c3c1),0,.17,0,g);mesh(new THREE.CylinderGeometry(.12,.12,1,8),lam(0x6a7ea8),0,.7,0,g);
  const P=new THREE.Group();P.position.y=1.7;g.add(P);mesh(new THREE.BoxGeometry(2,1.7,.12),lam(0xffc23d),0,0,-.05,P);const gl=new THREE.Mesh(new THREE.PlaneGeometry(1.75,1.45),new THREE.MeshBasicMaterial({color:0xd9f6ff}));gl.position.z=.03;P.add(gl);
  const ar=new THREE.Group();ar.position.y=.42;g.add(ar);const a1=new THREE.Mesh(new THREE.ConeGeometry(.42,1,3),glowM(0xff8a3d));a1.rotation.z=-Math.PI/2;a1.position.x=1.7;ar.add(a1);
  const c=gyG(u,v),col=addCol(c.x,c.z,1);return{g,P,ar,i,u,v,k:0,ang:0,vis:0,col}});
 GYBEAM=[0,1,2,3].map(()=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(.13,.13,1,8),new THREE.MeshBasicMaterial({color:0xffd84a}));m.rotation.z=Math.PI/2;const h=new THREE.Mesh(new THREE.CylinderGeometry(.34,.34,1,10,1,true),glowM(0xffd23d,.3));m.add(h);scene.add(m);m.visible=false;return m});
 GYBLOC=new THREE.Group();scene.add(GYBLOC);{const m=mesh(new THREE.IcosahedronGeometry(1.35,0),new THREE.MeshLambertMaterial({color:0xa8e4ff,emissive:0x1a5a80,transparent:true,opacity:.75,flatShading:true}),0,1.3,0,GYBLOC);const s=new THREE.Mesh(starGeo,starMat);s.scale.setScalar(1.2);s.position.set(0,1.3,0);GYBLOC.add(s);GYBLOC.ice=m}
 // épreuve 3 : le grand geyser et ses flocons
 {const p=gyG(...GYW.T3);GYBV=makeVent(p,2.4);GYBIG=makeJet(14,2.1,16);GYBIG.g.position.copy(p)}
 {const mk=c=>{const g=new THREE.Group(),m=new THREE.MeshBasicMaterial({color:c});for(let k=0;k<3;k++){const b=new THREE.Mesh(new THREE.BoxGeometry(1.5,.17,.17),m);b.rotation.z=k*Math.PI/3;g.add(b)}const h=new THREE.Mesh(new THREE.SphereGeometry(1,12,10),new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:.22,depthWrite:false}));g.add(h);return g};
  GYW.flocs=Array.from({length:14},(_,i)=>{const g=mk(i<7?0xffa51f:0x2f6fe8);scene.add(g);g.visible=false;return{g,i,a:0,R:0,y:0,sp:0,on:false}})}
 GYTAG=bmTag(3.4,1.2);scene.add(GYTAG.s);GYTAG.s.visible=false;
 // session 2 : les Pschitts, les évents et les bouchons de l’arène, le repaire
 GYW.kids=GYW.KC.map(([u,v],i)=>{const K=makeGeysor({col:[0xff9fd0,0xffc23d,0x9be07a][i],dark:[0xc0507a,0xc07a1a,0x4a9a3a][i],emi:[0x6a2a4a,0x6a4400,0x2a5a1a][i]});K.g.scale.setScalar(.42);scene.add(K.g);K.g.visible=false;return{K,i,u,v,a:i*2,st:'run',t:0,dir:1}});
 GYW.vents=GYW.FV.map(([a,b],i)=>{const u=GYW.AR[0]+a,v=GYW.AR[1]+b,p=gyG(u,v),V=makeVent(p),J=makeJet(9,1.1);J.g.position.copy(p);V.g.visible=false;return{V,J,u,v,i}});
 GYW.corks=GYW.vents.map(v=>{const C=makeCork();C.g.position.copy(gyG(v.u,v.v));C.u=v.u;C.v=v.v;C.i=v.i;return C});
 GYSIT=makeVent(gyG(...GYW.AR),1.8);GYSIT.g.visible=false;{const J=makeJet(12,1.7,13);J.g.position.copy(gyG(...GYW.AR));GYSIT.J=J}
 {const c=gyG(...GYW.LR);GY.lair=GYW.lair=makeLair(c.x,c.z,Math.PI,0xbdeaff)}
 GYM=makeGeysor();scene.add(GYM.g);GYM.g.visible=false;
 GYHAT=makeChapeau();GYHAT.scale.setScalar(2.2);scene.add(GYHAT);GYHAT.visible=false;
 GYBON=makeBonnet();GYBON.position.set(0,.33,0);bip.add(GYBON);GYBON.visible=false;
 // la petite boule blanche du film, avec ses jets au pôle sud
 GYBALL=new THREE.Group();{const c=document.createElement('canvas');c.width=512;c.height=256;const x=c.getContext('2d');x.fillStyle='#f3f9ff';x.fillRect(0,0,512,256);x.strokeStyle='#bcd9ee';x.lineWidth=2;for(let i=0;i<16;i++){x.beginPath();x.moveTo(i*36,40+i*7%90);x.quadraticCurveTo(i*36+60,90,i*36+40,170);x.stroke()}x.strokeStyle='#38a0e0';x.lineWidth=6;for(let i=0;i<4;i++){x.beginPath();x.moveTo(0,196+i*13);for(let k=0;k<=8;k++)x.lineTo(k*64,196+i*13+Math.sin(k*2+i)*4);x.stroke()}
  GYBALL.add(new THREE.Mesh(new THREE.SphereGeometry(42,40,28),new THREE.MeshLambertMaterial({map:new THREE.CanvasTexture(c),emissive:0x33424e,fog:false})));
  for(let i=0;i<7;i++)for(let j=0;j<7;j++){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:BM_TEX,color:0xdaf5ff,transparent:true,opacity:.5*(1-j/8),fog:false,depthWrite:false}));const a=(i-3)*.17,R=41+j*(5+i%3*2);s.position.set(Math.sin(a)*R,-Math.cos(a)*R,8);s.scale.setScalar(5+j*3);GYBALL.add(s)}}
 scene.add(GYBALL);GYBALL.visible=false;
}

/* ---------- Aller sur Encelade et en revenir ---------- */
function gyLandNow(){const p=gyG(...GYW.LAND);me.p.copy(p);me.v.set(0,0,0);me.padFly=0;me.yaw=0;camYaw=Math.PI;camPitch=.3;bip.position.copy(p).add(gyV(1,2.3,0));hero.g.position.copy(me.p)}
function gyGo(){
 if(onEnc()||onTitan()||GYS.moving||!IS_SAT)return;GYS.moving=true;cut=true;SFX.ignite&&SFX.ignite(true);MSFX.zoom&&MSFX.zoom();
 fadeTo(()=>{if(me.car)mount(false);gyLandNow();updCam(0,true);setObjective()},()=>{cut=false;GYS.moving=false;SFX.land&&SFX.land();bigText('Encelade !');
  const suite=()=>say(GY.s.friend?'Bienvenue sur Encelade ! Le grand geyser est débouché : saute dedans, il te porte tout en haut !':'Nous voilà sur Encelade ! Ici, on est léger comme une plume : saute, pour voir ! Suis le rayon de lumière.');
  if(momentOk())askQ({title:'🛬 Atterrissage sur Encelade ! Question du contrôle au sol',done:first=>{SAVE.stars+=first?3:1;save();updHUD();suite()}});else suite()});
}
function gyHome(){
 if(!onEnc()||GYS.moving||fight.on||GYS.asking)return;GYS.moving=true;cut=true;SFX.ignite&&SFX.ignite(true);
 fadeTo(()=>{const p=GYW.PAD;me.p.set(p[0]+4.5,0,p[1]+2);me.p.y=H(me.p.x,me.p.z);me.v.set(0,0,0);me.padFly=0;me.yaw=-Math.PI/2;camYaw=me.yaw+Math.PI;bip.position.copy(me.p).add(gyV(1,2.3,0));hero.g.position.copy(me.p);updCam(0,true);setObjective()},
  ()=>{cut=false;GYS.moving=false;SFX.land&&SFX.land();say('Retour sur les anneaux de Saturne ! Le cercle bleu, près de la Comète, te ramène sur Encelade quand tu veux.')});
}
// le ciel d’Encelade est celui de Saturne, sans les blocs de glace des anneaux
function gySky(){const on=GYS.force!=null?GYS.force:onEnc();if(on)SAT_CHUNKS.visible=false;else if(GYS.sk&&!onTitan())SAT_CHUNKS.visible=true;GYS.sk=on}

/* ---------- Le chapeau en orbite ---------- */
function gyHatUpd(t){const on=!!GY.s.film&&!GY.s.friend&&onEnc();GYHAT.visible=on;if(!on)return;const a=t*.22;GYHAT.position.set(ENCE[0]+Math.sin(a)*46,25+Math.sin(a*2)*4,ENCE[1]+Math.cos(a)*46+5);GYHAT.rotation.set(t*1.1,t*.7,0);
 if(!GYS.hatSaid&&state==='play'&&!cut&&!GYS.asking&&!voixParle()&&!fight.on&&gyD(GYHAT.position,me.p.x-ENCE[0],me.p.z-ENCE[1])<40&&GYS.ann){GYS.hatSaid=true;say('Oh, regarde là-haut ! Le chapeau de Geysor passe dans le ciel. Il fait le tour d’Encelade, comme une petite lune !')}}

/* ---------- Le film d’annonce (~24 s) ---------- */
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
    if(!steal&&k>.6){steal=1;GYBON.visible=false;E.bon.visible=true;E.sq=1;SFX.star();burst(bip.position.clone(),0xff4f5e,20,4);floatText('Hé ! Mon bonnet !',bip.position.clone().add(v(0,1.2,0)),'#ffe14d')}
    E.anim(dt,t,{angry:!steal,cross:k>.2&&k<.55,talk:k<.4||k>.8,happy:steal,steam:!steal});bip.position.copy(K).add(v(-2.9,2.2+Math.abs(Math.sin(t*(steal?11:3)))*.25,-2.2))},
   cam:k=>[K.clone().add(v(-1.5-k,3,-9)),K.clone().add(v(-.6,2.6,0))],snap:true},
  {d:4.2,on(){say('Il est bien trop petit pour lui ! Et hop, il file dans sa grotte, derrière les trois grandes fissures. À nous de sauter !');MSFX.gyPsch()},
   upd(k,dt){const t=t0(),L=GYW.lair;const to=gyV(L.front[0],K.y,L.front[1]);E.g.position.lerp(to,Math.min(1,dt*1.1));E.g.rotation.y=k<.9?0:Math.PI;E.anim(dt,t,{walk:1,hop:7,happy:1});GYW.curt.forEach(c=>gyCurtUpd(c,dt,t,true));bip.position.copy(K).add(v(-2.9,2.2,-2.2))},
   cam:k=>[gyG(0,-46,7-k*2),gyG(0,8,3)],snap:true}
 ],()=>{GYS.force=null;GYBALL.visible=false;FL.visible=false;GYSIT.g.visible=false;GYSIT.J.to=0;GYSIT.J.k=0;GYSIT.J.g.visible=false;GYBON.visible=false;GY.s.film=true;save();gyLandNow();GY.start();gySky();updCam(0,true);setObjective()});
}
GY.intro=()=>gyIntro();

/* ---------- Placement selon l’avancée ---------- */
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

/* ---------- Épreuve 1 : les rayures de tigre (de geyser en geyser) ---------- */
function gyCurtUpd(C,dt,t,force){const on=force||!!GY.s.film&&!gyOpen(C.i);C.m.visible=on;if(!on)return;const a=C.a;for(let k=0;k<C.sp.length;k++){const s=C.sp[k],q=(t*s[2]*.55+s[1])%1;a.setY(k,-1+q*(6+3*Math.sin(s[0]*.5+C.i)))}a.needsUpdate=true}
function gyLaunch(G){
 const g=GRAV*EN_G,vy=Math.sqrt(2*g*9),T=2*vy/g,to=gyG(G.u,enC(G.i,G.u)+EN_CW+2.6);
 me.v.set((to.x-me.p.x)/T,vy,(to.z-me.p.z)/T);me.padFly=T+.2;me.ground=false;me.dj=true;GYS.hop=G.i;GYS.hopT=0;MSFX.gyPsch();camShake=.35;burst(me.p.clone().add(gyV(0,.5,0)),0xffffff,40,7);floatText('Pschhht !',me.p.clone().add(gyV(0,2.6,0)),'#9ff3ff');
 const sd=[-2.4,2.4,0];GYW.stars.forEach((s,i)=>{const k=(i+1)/4,tt=k*T;s.s.position.set(lerp(me.p.x,to.x,k)+sd[i],me.p.y+vy*tt-g*tt*tt/2+1.2,lerp(me.p.z,to.z,k));s.on=s.s.visible=true});
}
function gyHopsUpd(dt,t){
 const tr=gyTrial();
 for(const G of GYW.hops){const on=!!GY.s.film&&(tr!==1||G.i<=GYT.h);G.V.g.visible=true;G.J.upd(dt,t);if(!on){G.J.to=0;G.V.ring.visible=false;continue}
  G.t+=dt;const c=G.t%5.2,near=Math.hypot(me.p.x-ENCE[0]-G.u,me.p.z-ENCE[1]-G.v);const st=c<2?'calme':c<3.4?'gronde':'jet';
  if(st!==G.st){G.st=st;if(near<22&&state==='play'){if(st==='gronde')MSFX.gyGrum();if(st==='jet')MSFX.gyPetit()}}
  G.J.to=st==='jet'?1:st==='gronde'?.12:0;G.V.ring.visible=true;G.V.ring.material.color.setHex(st==='gronde'?0xffb03d:st==='jet'?0x52ff8a:0x6fe0ff);G.V.ring.scale.setScalar(st==='gronde'?1+Math.sin(t*22)*.08:1);
  if(st==='jet'&&near<1.9&&me.p.y<1.6&&!(me.padFly>0)&&state==='play'&&!GYS.asking&&!me.car&&!fight.on)gyLaunch(G);
 }
 if(me.padFly>0){me.padFly-=dt;GYS.hopT+=dt;const iv=inputVec();me.p.x+=(Math.cos(camYaw)*iv.x-Math.sin(camYaw)*iv.y)*dt*3.2;// un petit coup de joystick pour attraper les étoiles
  for(const s of GYW.stars)if(s.on&&s.s.position.distanceTo(me.p.clone().add(gyV(0,1.2,0)))<2.1){s.on=s.s.visible=false;SAVE.stars++;updHUD();SFX.star();burst(s.s.position.clone(),0xffe14d,14,4)}
  if(me.ground&&GYS.hopT>.5)me.padFly=0;
  if(!(me.padFly>0)){me.padFly=0;GYW.stars.forEach(s=>s.on=s.s.visible=false);const i=GYS.hop;GYS.hop=-1;burst(me.p.clone(),0xffffff,20,3);if(tr===1&&i===GYT.h)gyHopDone(i)}}
 for(const s of GYW.stars)if(s.on)s.s.rotation.y+=dt*3;
 for(const C of GYW.curt)gyCurtUpd(C,dt,t);
 // le rideau de glace repousse doucement : seul un geyser fait passer par-dessus
 if(!(me.padFly>0)&&GY.s.film)for(let i=0;i<3;i++){if(gyOpen(i))continue;const u=me.p.x-ENCE[0],c=enC(i,u),d=me.p.z-ENCE[1]-c,W=EN_CW+.3;if(Math.abs(d)<W){const s=d<0?-1:1;me.p.z=ENCE[1]+c+s*W;me.v.z=s*7;if(me.ground){me.v.y=3;me.ground=false}
   GYS.wallT-=1;if(performance.now()>GYS.saidT){GYS.saidT=performance.now()+9000;MSFX.gyPetit();floatText('Pschitt !',me.p.clone().add(gyV(0,2.6,0)),'#9ff3ff');if(i===GYT.h&&tr===1)say('Le rideau de glace te repousse ! Va sur le geyser qui brille, attends qu’il gronde… et envole-toi !')}}}
}
function gyHopDone(i){
 GYS.asking=true;me.v.set(0,0,0);bigText(['Wouah !','Youpi !','Super vol !'][i]);
 say(['Tu as volé par-dessus la fissure ! Ta question pour geler le geyser en pont :','Encore un beau vol ! Une question :','La dernière fissure est passée ! Une dernière question :'][i]);
 setTimeout(()=>gyAsk({kind:['sp','m','sp'][i],title:`⛲ Les rayures de tigre · fissure ${i+1}/3`},()=>{GYT.h=i+1;save();const B=GYW.bridges[i];gyBridgeSet(B,true);B.grow=.01;MSFX.ice();MSFX.gyFonte();burst(B.g.position.clone().add(gyV(0,1.5,0)),0x9ff3ff,50,7);
  if(GYT.h>=3){SFX.unlock();say('Crac ! Un pont de glace ! Les trois fissures sont passées… et un cristal gelé tombe du jet !');setTimeout(()=>monGiveCrystal(GY,0,me.p.clone().add(gyV(0,2.5,0)),'Épreuve 2 : les miroirs de glace, sur la gauche. Fais arriver le rayon de soleil jusqu’au bloc gelé !'),1500)}
  else say(pick(['Crac ! Le jet gèle et devient un pont. Au geyser suivant !','Un beau pont de glace ! Vite, le prochain geyser !']));setObjective()}),1500);
}

/* ---------- Épreuve 2 : les miroirs de glace ---------- */
function gy2Setup(){
 const n=Math.min(2,GYT.m),N=gyTurns(gyLv()),q=N/4;GYS.melt=0;GYLAMP.visible=true;GYW.lampCol.off=false;GYBLOC.visible=true;GYBLOC.scale.setScalar(1);GYBLOC.position.copy(gyG(...GY_BLOC[n]));
 GYW.mir.forEach((M,i)=>{const on=i<=n;M.g.visible=on;M.col.off=!on;if(!on)return;const sol=GY_SOL[n][i]*q;do M.k=rint(0,N-1);while(M.k===sol);M.ang=M.vis=M.k*2*Math.PI/N;gyMirPose(M)});gyRay();
}
const gyIn=i=>GY_IN[i]*Math.PI/2;
// le miroir se tourne à mi-chemin entre le rayon qui arrive et celui qui repart, comme un vrai
function gyMirPose(M){const a=gyIn(M.i),o=M.vis;let nx=Math.cos(o)-Math.cos(a),nz=Math.sin(o)-Math.sin(a);if(Math.hypot(nx,nz)<.05){nx=-Math.sin(a);nz=Math.cos(a)}M.P.rotation.y=Math.atan2(nx,nz);M.ar.rotation.y=-o}
function gyRay(){
 const n=Math.min(2,GYT.m),R=gyBeam(GYW.mir.filter(M=>M.i<=n).map(M=>M.ang),GY_BLOC[n]);
 GYBEAM.forEach((b,i)=>{const p=R.pts[i],q=R.pts[i+1];b.visible=!!q;if(!q)return;const L=Math.hypot(q[0]-p[0],q[1]-p[1]);b.position.set(ENCE[0]+(p[0]+q[0])/2,encH(...GY_LAMP)+1.7,ENCE[1]+(p[1]+q[1])/2);b.scale.y=L;b.rotation.set(0,-Math.atan2(q[1]-p[1],q[0]-p[0]),Math.PI/2,'YXZ')});
 return R.hit;
}
function gy2Say(){say(GYT.m===0?'Encelade est si blanche qu’elle renvoie presque toute la lumière du Soleil, comme un miroir ! Tourne le miroir de glace avec ton épée, pour envoyer le rayon sur le bloc gelé.':GYT.m===1?'Deux miroirs, maintenant ! Le premier doit viser le deuxième, et le deuxième vise le bloc.':'Trois miroirs ! Suis le rayon, un miroir après l’autre.')}
function gyTurn(M){
 if(gyTrial()!==2||GYS.asking||GYS.melt>0)return;me.monHit=true;const N=gyTurns(gyLv());M.k=(M.k+1)%N;M.ang=M.k*2*Math.PI/N;while(M.vis>M.ang)M.vis-=2*Math.PI;MSFX.gyTic();SFX.hit();GYS.n++;
 floatText(N===8?'Un huitième de tour !':'Un quart de tour !',M.g.position.clone().add(gyV(0,3.4,0)),'#ffe14d');
 if(gyRay()){GYS.melt=.01;MSFX.gyFonte();say(pick(['Le rayon touche la glace ! Elle fond !','En plein dedans ! La glace fond !']))}
}
function gy2Upd(dt,t){
 if(gyTrial()!==2){if(GYLAMP.visible){GYLAMP.visible=GYBLOC.visible=false;GYW.lampCol.off=true;GYBEAM.forEach(b=>b.visible=false);GYW.mir.forEach(M=>{M.g.visible=false;M.col.off=true})}return}
 for(const M of GYW.mir)if(M.g.visible){M.vis=lerp(M.vis,M.ang,Math.min(1,dt*9));gyMirPose(M)}
 GYBLOC.children[1].rotation.y+=dt*2;
 if(GYS.melt>0&&!GYS.asking){GYS.melt+=dt;GYBLOC.ice.scale.setScalar(Math.max(.05,1-GYS.melt/1.8));if(Math.random()<dt*14)burst(GYBLOC.position.clone().add(gyV(0,1.3,0)),0xffe14d,4,3);
  if(GYS.melt>1.9){GYS.asking=true;const n=GYT.m;gyAsk({kind:['sp','m','sp'][n],title:`🪞 Les miroirs de glace · bloc ${n+1}/3`},()=>{GYT.m=n+1;save();GYBLOC.ice.scale.setScalar(1);SFX.star();burst(GYBLOC.position.clone().add(gyV(0,1.5,0)),0xffe14d,40,6);
   if(GYT.m>=3){SFX.unlock();const p=GYBLOC.position.clone().add(gyV(0,2,0));GYS.asking=true;say('Le dernier bloc a fondu ! Et dedans… un cristal !');setTimeout(()=>{GYS.asking=false;monGiveCrystal(GY,1,p,'Épreuve 3 : le grand geyser, de l’autre côté ! Saute dedans, il te portera tout en haut pour attraper les flocons.')},1300)}
   else{gy2Setup();gy2Say()}setObjective()})}}
}

/* ---------- Épreuve 3 : le grand geyser et les flocons ---------- */
function gy3Setup(){const q=gyFlocQ(gyLv(),Math.min(2,GYT.f));GYS.Q=q;GYS.got=0;GYS.need=q.a+q.b;
 const L=[...Array(q.a).fill(0).map((_,i)=>GYW.flocs[i]),...Array(q.b).fill(0).map((_,i)=>GYW.flocs[7+i])];GYW.flocs.forEach(f=>f.g.visible=f.on=false);
 shuffle(L).forEach((f,i)=>{f.on=f.g.visible=true;f.a=i/L.length*Math.PI*2;f.R=4.6+(i%3)*1.3;f.y=4+(i*3.7)%7.5;f.sp=(i%2?1:-1)*(.12+Math.random()*.12)});gy3Tag()}
function gy3Tag(){GYTAG.set(`❄ ${GYS.got} / ${GYS.need}`,'#1678b0')}
function gy3Say(){say(GYT.f===0?`Le grand geyser ! Marche dedans : il te porte tout en haut. Puis plane doucement et attrape les ${GYS.need} flocons, les dorés et les bleus.`:`Encore ! Cette fois, attrape ${GYS.need} flocons.`)}
function gy3Upd(dt,t){
 const tr=gyTrial(),p=GYBV.g.position,open=tr===3||GY.s.friend;GYBIG.to=open?1:.0;GYBIG.upd(dt,t);GYBV.ring.visible=open;
 // le jet porte le chevalier
 const d=Math.hypot(me.p.x-p.x,me.p.z-p.z);if(open&&d<2.5&&state==='play'&&!me.car&&!fight.on&&!(me.padFly>0)&&me.p.y<p.y+13){if(me.ground){MSFX.gyPsch();burst(me.p.clone(),0xffffff,30,6);floatText('Pschhh !',me.p.clone().add(gyV(0,2.6,0)),'#9ff3ff')}me.ground=false;me.dj=false;me.v.y=lerp(me.v.y,me.p.y>p.y+11.6?1.5:9.5,Math.min(1,dt*5))}
 GYTAG.s.visible=tr===3&&d<30;if(GYTAG.s.visible)GYTAG.s.position.set(me.p.x,me.p.y+3.4,me.p.z);
 if(tr!==3)return;
 for(const f of GYW.flocs){if(!f.on)continue;f.a+=f.sp*dt;f.g.position.set(p.x+Math.cos(f.a)*f.R,p.y+f.y+Math.sin(t*1.3+f.i)*.4,p.z+Math.sin(f.a)*f.R);f.g.rotation.z+=dt;f.g.rotation.y=Math.sin(t+f.i)*.6;
  if(state==='play'&&!GYS.asking&&f.g.position.distanceTo(me.p.clone().add(gyV(0,1,0)))<(AGE()<=6?2.4:2)){f.on=f.g.visible=false;GYS.got++;MSFX.gyFloc();burst(f.g.position.clone(),f.i<7?0xffc23d:0x3f9dff,20,4);floatText(String(GYS.got),f.g.position.clone(),'#ffe14d');gy3Tag();
   if(GYS.got>=GYS.need)gy3Done()}}
}
function gy3Done(){
 GYS.asking=true;const n=GYT.f;SFX.power();bigText('Tous les flocons !');say(['Bravo ! Regarde bien ta récolte :','Quel vol ! Alors :','Tu voles comme un flocon ! Le dernier calcul :'][n]);
 setTimeout(()=>gyAsk({kind:['m','m','m'][n],M:GYS.Q.M,title:`❄️ Le grand geyser · vol ${n+1}/3`},()=>{GYT.f=n+1;save();
  if(GYT.f>=3){SFX.unlock();GYS.asking=true;say('Le grand geyser est si content qu’il crache un cristal !');MSFX.gyPsch();setTimeout(()=>{GYS.asking=false;monGiveCrystal(GY,2,GYBV.g.position.clone().add(gyV(0,4,0)),'')},1200)}
  else{gy3Setup();gy3Say()}setObjective()}),1500);
}

/* ---------- Cibles, carnet, mini-carte ---------- */
GY.trials=()=>[
 {d:GY.s.crys[0],e:'⛲',t:'Les rayures de tigre : monte sur le geyser qui brille et vole par-dessus les fissures',p:`${GYT.h}/3`},
 {d:GY.s.crys[1],e:'🪞',t:'Les miroirs de glace : tourne-les avec ton épée pour envoyer le rayon sur le bloc gelé',p:`${GYT.m}/3`},
 {d:GY.s.crys[2],e:'❄️',t:'Le grand geyser : laisse-toi porter tout en haut et attrape les flocons',p:`${GYT.f}/3`}];
const gyW=(u,v,t)=>[ENCE[0]+u,ENCE[1]+v,t];
// le prochain passage vers un endroit : si une fissure est entre nous et lui, on vise son pont (ou son geyser)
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

/* ---------- Session 2 : les Pschitts qui s’échappent ---------- */
function gyCatch(k){
 if(k.st!=='run'||GYS.asking)return;GYS.asking=true;me.monHit=true;k.st='ask';k.t=0;k.K.sq=1.2;MSFX.gyPetit();SFX.hit();const n=GYT.kid.filter(Boolean).length;floatText('Attrapé !',k.K.g.position.clone().add(gyV(0,2.4,0)),'#ffe14d');
 say(n===0?'Hi hi ! Tu as attrapé un Pschitt, un bébé geyser ! Il te pose une question :':n===1?'Encore un Pschitt attrapé ! Sa question :':'Le dernier Pschitt ! Sa question :');
 setTimeout(()=>gyAsk({kind:['sp','m','sp'][n],title:`💨 Le Pschitt ${n+1}/3`},()=>{GYT.kid[k.i]=true;save();k.st='fly';k.t=0;MSFX.gyPsch();const r=3-GYT.kid.filter(Boolean).length;
  if(r)say(`Pschitt ! Il s’envole vers la grotte. Encore ${r} à attraper !`);else{SFX.unlock();say('Les trois Pschitts sont rentrés ! Va devant la grotte : Geysor t’attend, assis sur son geyser.')}setObjective()}),1400);
}
function gyKidsUpd(dt,t){
 const s2=monSession(GY)===2&&!fight.on;
 for(const k of GYW.kids){const E=k.K;k.t+=dt;
  if(k.st==='run'){E.g.visible=s2;if(!s2)continue;const near=E.g.position.distanceTo(me.p);if(near<7&&k.t>1.2){// il file du côté opposé au chevalier
     const a2=Math.atan2(me.p.z-ENCE[1]-k.v,me.p.x-ENCE[0]-k.u);k.dir=angDiff(a2,k.a)>0?1:-1;k.t=0}
   const sp=(near<9?[.75,.95,1.1][gyLv()]:.35);k.a+=k.dir*sp*dt;const u=k.u+Math.cos(k.a)*5,v=k.v+Math.sin(k.a)*5;const p=gyG(u,v);E.g.rotation.y=Math.atan2(p.x-E.g.position.x,p.z-E.g.position.z);E.g.position.copy(p);E.anim(dt,t+k.i,{hop:6,happy:1,walk:1});
   if(near<1.7&&state==='play')gyCatch(k);else if(Math.random()<dt*.35&&near<25){floatText(pick(['Hi hi !','Pschitt !','Attrape-moi !']),p.clone().add(gyV(0,2.2,0)),'#fff')}}
  else if(k.st==='ask'){E.g.visible=true;E.g.rotation.y=Math.atan2(me.p.x-E.g.position.x,me.p.z-E.g.position.z);E.anim(dt,t,{talk:1,happy:1})}
  else if(k.st==='fly'){const L=GYW.lair;E.g.position.x=lerp(E.g.position.x,L.front[0],dt*1.4);E.g.position.z=lerp(E.g.position.z,L.front[1],dt*1.4);E.g.position.y=Math.sin(Math.min(1,k.t/2.4)*Math.PI)*9;E.anim(dt,t,{fly:1,steam:1});if(k.t>2.4){k.st='gone';E.g.visible=false}}
  else E.g.visible=false}
}

/* ---------- Le combat des bouchons ---------- */
function gyCorks(k,desc){const N=gyOrdre(gyLv(),k),V=k===3?[0,1,2]:[0,1,2,3];GYF.desc=desc;GYF.order=N.map((n,i)=>({n,i:V[i]})).sort((a,b)=>desc?b.n-a.n:a.n-b.n);GYF.i=0;GYF.wrong=0;GYF.st='corks';
 GYW.corks.forEach((C,i)=>{const j=V.indexOf(i);C.st=j<0?'off':'on';C.g.visible=j>=0;C.g.rotation.set(0,0,0);C.g.scale.setScalar(1);C.g.position.copy(gyG(C.u,C.v));if(j>=0){C.n=N[j];C.T.set(String(C.n),'#26214d')}});GYW.vents.forEach(v=>v.J.to=0);GYSIT.J.to=0}
function gyUncork(C){
 if(C.st!=='on'||GYF.st!=='corks')return;me.monHit=true;const w=GYF.order[GYF.i];
 if(C.i!==w.i){GYF.wrong++;SFX.no();C.sh=1;floatText('Coincé !',C.g.position.clone().add(gyV(0,4.2,0)),'#ff8fdc');if(GYF.wrong>=2){const D=GYW.corks[w.i];D.T.set(String(D.n),'#1f8a5a')}
  say(GYF.wrong>=2?`Je t’aide : c’est le ${w.n}, en vert !`:GYF.desc?'Celui-là est coincé ! Cherche le plus grand nombre qui reste.':'Celui-là est coincé ! Cherche le plus petit nombre qui reste.',true);return}
 C.st='pop';C.t=0;GYF.i++;GYF.wrong=0;MSFX.gyPop();burst(C.g.position.clone().add(gyV(0,1.5,0)),0x9ff3ff,36,7);floatText('POP !',C.g.position.clone().add(gyV(0,4,0)),'#ffe14d');GYW.vents[C.i].J.to=.75;
 if(GYF.i>=GYF.order.length)gyPression('Tous débouchés ! La pression monte sous ses fesses… et pschhht ! Geysor décolle !');
}
// PSCHHHT ! il s’envole, il tourne, il retombe avec le tournis
function gyPression(txt){GYF.st='gronde';GYF.t=0;GYF.txt=txt;MSFX.gyGrum()}
function gyFlyUpd(dt){
 if(GYF.st==='gronde'){GYF.t+=dt;if(Math.random()<dt*3)MSFX.gyGrum();if(GYF.t>1.1){GYF.st='vol';GYF.t=0;MSFX.gyPsch();camShake=.6;GYSIT.J.g.position.copy(gyG(GYF.p.x-ENCE[0],GYF.p.z-ENCE[1]));GYSIT.J.to=1;burst(GYF.p.clone().add(gyV(0,1,0)),0xffffff,70,9);bigText('Pschhht !');say(GYF.txt,true)}return}
 if(GYF.st!=='vol')return;GYF.t+=dt;const k=Math.min(1,GYF.t/2.8);GYF.jy=Math.sin(k*Math.PI)*11;if(k>.5)GYSIT.J.to=0;
 if(k>=1){GYF.jy=0;GYF.st='sol';MSFX.pop();GYM.sq=1.6;camShake=.4;burst(GYF.p.clone(),0xdff6ff,40,6);fightStun('Boum ! Il retombe sur les fesses, tout étourdi. Vite, touche-le !')}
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
    // il suit le chevalier en sautillant ; après deux ratés, il se laisse attirer plus facilement
    const aim=GYF.miss>=2?p:me.p,dx=aim.x-GYF.p.x,dz=aim.z-GYF.p.z,d=Math.hypot(dx,dz),sp=[3,3.6,4][gyLv()];if(d>1.6){GYF.p.x+=dx/d*sp*dt;GYF.p.z+=dz/d*sp*dt}
    if(d<2.1&&aim===me.p&&me.ground&&fight.t>1){const n=me.p.clone().sub(GYF.p).setY(0).normalize();me.v.x=n.x*9;me.v.z=n.z*9;me.v.y=5;me.ground=false;SFX.boing();floatText('Tu-tuut !',me.p.clone().add(gyV(0,2.6,0)),'#ff8fdc')}
    if(GYF.vt>=RUM&&!GYF.went){GYF.went=true;MSFX.gyPetit()}
    if(GYF.vt>RUM*.35&&dv()<2.3){V.J.to=0;GYF.p.x=p.x;GYF.p.z=p.z;gyPression('Bien joué ! Il a mis les pieds sur le geyser… et pschhht !');return}
    if(GYF.vt>RUM+1.6){V.J.to=0;GYF.miss++;if(GYF.miss===1)say('Presque ! Place-toi de l’autre côté du geyser orange : Geysor passera dessus pour te rejoindre.',true);gyNextVent()}}},
  {intro:'Phase 3 : quatre bouchons ! Cette fois, à l’envers : du plus grand nombre au plus petit !',hint:'Débouche les geysers : du plus grand au plus petit',nope:'Débouche d’abord les geysers !',
   begin(){GYF.p.copy(gyG(...GYW.AR));gyCorks(4,true)},again(){GYF.p.copy(gyG(...GYW.AR));gyCorks(4,true)},strike:R=>gyCorkStrike(R),upd(){}}
 ],
 win(done){
  gyArena(false);burst(GYF.p.clone().add(gyV(0,2.5,0)),0x9ff3ff,90,9);setTimeout(()=>bigText('Gagné !'),700);
  GY.s.friend=true;GY.s.date=today();SAVE.stars+=25;if(!Q.cos.own.includes('bottesgeyser'))Q.cos.own.push('bottesgeyser');save();updHUD();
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
   upd(k,dt){const t=t0();bip.position.copy(BP()).add(v(0,Math.abs(Math.sin(t*6))*.2,0));bip.lookAt(K.x-3,bip.position.y,K.z-8);if(k<.3)GYHAT.position.copy(bip.position).add(v(0,.12,0));else{const q=Math.min(1,(k-.3)/.25);const to=K.clone().add(v(0,3.6,0));GYHAT.position.lerpVectors(bip.position,to,q);GYHAT.position.y+=Math.sin(q*Math.PI)*2.4;if(q>=1&&!f2){f2=1;GYHAT.visible=false;E.hat.visible=true;E.bon.visible=false;GYBON.visible=true;E.sq=1;SFX.star();burst(to,0xffe14d,34,5);floatText('Mon chapeau !',to.clone().add(v(0,2,0)),'#ffe14d')}}E.anim(dt,t,{happy:1,hop:f2?5:0,talk:f2,salute:k>.75})},
   cam:k=>[K.clone().add(v(-2+k*2,2.8,-9.5)),K.clone().add(v(-1,2.6,0))],snap:true},
  {d:5.6,on(){gyBoots(true);SFX.power();say('Et voici ton cadeau : les bottes-geyser ! Tu les as aux pieds : tu sautes deux fois plus haut, sur toutes les planètes !')},
   upd(k,dt){const t=t0();E.anim(dt,t,{happy:1,hop:4});const c=(k*2.2)%1,y=Math.sin(c*Math.PI)*5;if(f3!==Math.floor(k*2.2)+1){f3=Math.floor(k*2.2)+1;MSFX.gyPsch();burst(KP.clone(),0xffffff,30,6)}hero.g.position.copy(KP).add(v(0,y,0));hero.armL.rotation.x=hero.armR.rotation.x=-2.6;hero.g.rotation.y=Math.PI+k*6},
   cam:k=>[KP.clone().add(v(3-k*2,2.6,-9)),KP.clone().add(v(-1.4,2.8,0))],snap:true}
 ],()=>{GYBON.visible=false;fight.on=false;GY.start();GY.lair.openDoor(true);gyLandHere(KP);showFriendCard(GY,()=>showTeaser(GY.next,()=>{done();say('Geysor est ton ami ! Essaie tes bottes : appuie sur Sauter ! Et le grand geyser te porte tout en haut quand tu veux. Pour rentrer, retourne à la Comète.')}))});
}
function gyLandHere(p){me.p.copy(p);me.v.set(0,0,0);me.padFly=0;hero.g.position.copy(p)}

/* ---------- Interactions ---------- */
if(IS_SAT){
 ITEMS.push({pos:()=>gyV(GYW.PAD[0],0,GYW.PAD[1]),r:3.4,icon:'🔵',label:'Encelade',cond:()=>!me.car&&!!GY.s.film&&!AXV.on&&!tour.on&&!fight.on&&me.p.x<600,act:()=>gyGo()});
 ITEMS.push({pos:()=>gyG(...GYW.SHIP),r:10,icon:'🚀',label:'Décoller',cond:()=>onEnc()&&!fight.on&&!GYS.asking,act:()=>gyHome()});
 ITEMS.push({pos:()=>GYM.g.position,r:6,icon:'⛲',label:'Geysor',cond:()=>onEnc()&&!!GY.s.film&&!GY.s.friend&&!fight.on&&monSession(GY)===1.5,act:()=>{say(`Chut… Geysor fait la sieste, le bonnet de Bip sur la tête. Sa grotte s’ouvrira dans ${monWaitMin(GY)} minute${monWaitMin(GY)>1?'s':''}, ou à ta prochaine visite.`);MSFX.snore()}});
 ITEMS.push({pos:()=>GYM.g.position,r:6,icon:'👢',label:'Bottes',cond:()=>onEnc()&&GY.s.friend&&!fight.on,act:()=>{GYM.sq=1;GYM.talkT=2.5;MSFX.gyPetit();const on=Q.cos.feet!=='bottesgeyser';gyBoots(on);
  say(on?'Geysor te remet tes bottes-geyser : « Pschitt ! Saute bien haut ! »':pick(['Geysor garde tes bottes au frais. Reviens les chercher quand tu veux !','Geysor : « Je range tes bottes ! Tu savais ? Sous mes pieds, il y a tout un océan caché sous la glace. »']))}});
}

/* ---------- Mise à jour ---------- */
GY.upd=(dt,t)=>{
 if(!IS_SAT)return;if(film.on)return;gySky();gyHatUpd(t);if(onEnc())beam.material.opacity*=.35;// (sur la glace blanche, le rayon éblouit vite)

 if(GYW.pad.visible){GYW.ball.rotation.y+=dt;GYW.ball.position.y=2.6+Math.sin(t*2)*.12}
 if(!onEnc()){if(GY.s.film&&!GY.s.friend&&!GYS.moving&&state==='play'&&!cut&&!me.car&&!tour.on&&!AXV.on&&!onTitan()&&monSession(GY)!==1.5&&Math.hypot(me.p.x-GYW.PAD[0],me.p.z-GYW.PAD[1])<2.4){GYS.goT+=dt;if(GYS.goT>.25){GYS.goT=0;gyGo()}}else GYS.goT=0;return}
 const tr=gyTrial();if(tr!==GYS.round){GYS.round=tr;GYS.ann=false;if(tr===2)gy2Setup();if(tr===3)gy3Setup();if(tr!==3)GYW.flocs.forEach(f=>f.g.visible=f.on=false)}
 if(tr&&!GYS.ann&&!GYS.asking&&state==='play'&&!cut&&!voixParle()){const c=[0,GYW.LAND,GYW.T2,GYW.T3][tr];if(tr===1||gyD(me.p,...c)<17){GYS.ann=true;if(tr===1)say(GYT.h===0?'Trois grandes fissures barrent la route : les savants les appellent les rayures de tigre ! Va sur le geyser qui brille, attends qu’il gronde… et envole-toi !':'On continue ! Le geyser suivant brille.');else[gy2Say,gy3Say][tr-2]()}}
 gyHopsUpd(dt,t);gy2Upd(dt,t);gy3Upd(dt,t);gyKidsUpd(dt,t);
 for(const B of GYW.bridges)if(B.grow){B.grow=Math.min(1,B.grow+dt*1.2);B.g.scale.set(1,1,B.grow);if(B.grow>=1)B.grow=0}
 if(fight.on&&fight.m===GY)return;const L=GY.lair,E=GYM;if(!GY.s.friend)L.setSlots(monCrys(GY));L.glow.material.opacity=.18+Math.sin(t*3)*.08;
 const near=gyD(me.p,...GYW.LR)<28;E.g.visible=!!GY.s.film;E.g.position.copy(gyHomeP());E.g.rotation.y=near?Math.atan2(me.p.x-E.g.position.x,me.p.z-E.g.position.z):Math.PI;
 if(!GY.s.friend){const se=monSession(GY);E.anim(dt,t,{sleep:se===1.5,cross:se!==1.5,angry:se!==1.5});if(se===1.5&&near&&Math.random()<dt*.3){MSFX.snore();floatText('Z z z…',E.g.position.clone().add(gyV(0,5,0)),'#fff')}}
 else E.anim(dt,t,{happy:1,salute:near&&Math.sin(t*.8)>.4});
 if(GY.s.film&&!GY.s.friend&&state==='play'&&!cut&&monSession(GY)===2&&!gyKidNext()&&!GYS.asking&&!(me.padFly>0)&&!GYW.kids.some(k=>k.st==='fly')&&gyD(me.p,...GYW.AR)<9)fightStart(GY);
};

/* ---------- Boss du jour : Geysor rejoint les boss de Saturne (à tour de rôle) ---------- */
GY.daily={n:'Geysor',e:'⛲',ball:0x9ff3ff,
 hello:'Geysor : « Boss du jour ! Pschhh ! » Frappe-le quand il a le tournis !',
 stun:['Geysor a le tournis ! Vite, frappe !','Son chapeau lui tombe sur les yeux ! Maintenant !','Pschhh… il n’a plus de vapeur : vas-y !'],win:'Geysor soulève son chapeau : « Bravo, chevalier ! »',
 hitT:'Frappe Geysor, il a le tournis !',waitT:'Geysor : attends qu’il ait le tournis',goT:'Va jouer avec Geysor, le boss du jour',stepT:'Bats Geysor, le boss du jour : frappe-le quand il a le tournis',
 G:null,make(){if(!this.G){const E=makeGeysor();E.g.scale.setScalar(.85);E.hat.visible=true;this.G=E}return this.G},
 upd(dt,t,phase){const E=this.G;if(!E)return;E.anim(dt,t,{dizzy:phase==='dizzy',steam:phase==='spin',happy:phase!=='dizzy',talk:phase!=='dizzy'&&Math.sin(t*2)>.5});
  if(phase==='spin')E.g.rotation.y+=dt*9;else E.g.rotation.y=Math.atan2(me.p.x-tm.p.x,me.p.z-tm.p.z)}};
jeuTest({GYT,GYW,GYF,get GYM(){return GYM},get gyTrial(){return gyTrial()},gyGo,gyHome,gyTurn,gyBeam,gyUncork,gyFlocQ,gyOrdre,gyTurns});
