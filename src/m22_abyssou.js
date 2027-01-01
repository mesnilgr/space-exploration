/* ================= JOUR 22 : ABYSSOU, LE GENTIL MONSTRE SOUS LA GLACE (Europe, la lune de glace de Jupiter) =================
   Personnage original : Abyssou, une grosse boule turquoise et douce qui vit dans l'océan sous la glace d'Europe. Il a des taches qui
   brillent dans le noir, deux nageoires, une petite antenne avec une lumière au bout, et de grands yeux. Il fait « Blub, blub, bloup ! ».
   Gag : il fait des bulles en forme de cœur… et une bulle géante attrape Bip, qui s'envole dedans puis retombe sur les fesses (POP !).
   Il chipe la lampe de Bip et replonge dans sa fissure.
   Le lieu : src/l03_europe.js. Personne n'a jamais vu l'océan d'Europe : celui du jeu est imaginé, Bip le dit en descendant.
   Quand on plonge, le côté sud du lieu devient le fond de l'océan (abSous : brume bleu nuit, plafond de glace, bulles, casque).
   Session 1 :
     ⛏️ le forage (pas un gabarit) : frapper la foreuse quand sa lumière est verte ; trois couches de glace, une question par couche ;
        au fond, l'eau jaillit avec le premier cristal, puis on descend dans le sous-marin bulle de Bip
     🔦 la lampe (gabarit 'choisir') : dans l'océan tout noir, allumer seulement les méduses qui suivent la règle ; le cristal de lumière
        devient la lampe du chevalier
     🔊 les sons (pas un gabarit) : trois bouées sonar font « ping » et « pong » ; on compte ce qu'on entend (et ce qu'on voit clignoter)
   Session 2 : trois Bullons (ses bébés bulles) qui s'échappent (une question chacun), puis le cache-cache en 3 manches :
     1. les bulles-cœurs : il se cache dans une anémone ; des bulles en forme de cœur trahissent sa cachette
     2. la lampe : dans le noir, seuls ses yeux brillent ; l'éclairer avec la lampe de cristal
     3. les bulles copies : il se cache dans une bulle géante parmi des bulles vides ; la sienne fait des cœurs
   Puis il ramène le chevalier à la surface. Récompense : le sous-marin bulle, pour explorer l'océan d'Europe.
   Vrai fait : sous sa glace, Europe cache sans doute un océan d'eau salée.
   Faits relus le 30 décembre 2026 sur la page « Europa: Facts » de la NASA (science.nasa.gov/jupiter/jupiter-moons/europa/europa-facts). */

/* ---------- Bruitages ---------- */
Object.assign(MSFX,{
 abBlub:()=>{[0,.08,.17,.27].forEach((d,i)=>tone(220+i*90,.09,'sine',.16,2.4,d));noise(.25,.05,700)},
 abRire:()=>{[0,.12,.24,.36].forEach((d,i)=>tone(700-i*60,.1,'triangle',.12,1.5,d))},
 abForet:()=>{noise(.35,.25,1800);tone(140,.3,'sawtooth',.08,1.2);tone(2400,.1,'triangle',.06,.6,.1)},
 abPing:()=>tone(1320,.35,'sine',.22,.5),
 abPong:()=>tone(440,.45,'sine',.26,.6)
});

/* ---------- La fiche (le noyau sait qu'il attend sur Europe grâce à « apres ») ---------- */
const AB=addMonster({id:'abyssou',day:22,planet:'europe',apres:'orage',appel:'« Blub, blub, bloup ! » Quelqu’un fait des bulles sous la glace d’Europe.',
 n:'Abyssou',e:'🫧',where:'Europe · la lune de glace de Jupiter',crysC:0x7fe3ff,crysE:'🫧',
 fact:'Sous sa glace, Europe cache sans doute un océan d’eau salée.',
 reward:'le sous-marin bulle 🫧 (pour explorer l’océan d’Europe)',
 next:{id:'volcanix',e:'🌋',where:'Io · la lune volcanique de Jupiter',txt:'Atchoum ! Sur Io, une autre lune de Jupiter, quelqu’un éternue des nuages jaunes qui sentent l’œuf pourri… C’est Volcanix, le cracheur de soufre !'}});
AB.s.tr=Object.assign({f:0,h:0,trou:false,vu:false,e2:0,son:[false,false,false],bul:[false,false,false]},AB.s.tr||{});
jeuTest({AB});
//==== LIEU europe ==== tout ce qui suit n’est chargé que sur Europe ; au-dessus : ce qui sert partout (fiche)
Object.assign(AB,{
 why:'Il n’était pas méchant : Abyssou se sentait tout seul dans le noir, sous la glace. Il a pris la lampe de Bip pour y voir clair… et pour qu’on vienne jouer avec lui !',
 factMore:'Les savants pensent que la glace est épaisse de 15 à 25 kilomètres. Cet océan contiendrait peut-être deux fois plus d’eau que tous les océans de la Terre.',
 story:'Abyssou, un gentil monstre de l’océan caché sous la glace, a chipé la lampe de Bip ! Fore la glace, puis trouve dans l’océan la lampe des méduses et les sons des bouées : trois cristaux ouvrent sa grotte.',
 fightT:'Le cache-cache sous l’eau : 3 manches (les bulles-cœurs, la lampe, les bulles copies), puis le toucher quand il rit trop',
 wakeT:'Abyssou a filé se cacher ! Recommence le même truc.',
 nextT:['Trouvé ! « Blub ! » Il se cache autrement…','Bravo ! Dernière manche : les bulles copies !'],
 againT:['Ta lampe est rechargée ! Il se cache encore !','Super ! Encore une partie de cache-cache !']});
const abV=(x,y,z)=>new THREE.Vector3(x,y,z);
const abG=(x,z,h=0)=>abV(x,H(x,z)+h,z);
// les places : DR la foreuse (sur la glace, près de la Comète) ; sous l'eau : OC le milieu de l'océan, LD l'arrivée sous le trou,
// LT les méduses, BU les bouées sonar, AR l'arène du cache-cache, LR sa grotte, SP les anémones où il se cache
const ABW={DR:[0,-46],OC:[0,112],OR:44,LD:[0,82],LT:[-22,100],BU:[[24,92],[30,112],[-28,128]],AR:[0,122],LR:[0,145],
 SP:[[-13,126],[13,126],[-10,111],[10,111],[0,104]],buoys:[],spots:[],kids:[],kelp:[]};
const ABT=AB.s.tr;
const ABS={asking:false,ecoute:false,sub:false,bT:0,parle:false,parle3:false,hT:0};
const EU={sous:false};
const ABF={p:abV(0,0,0),st:'',t:0,spot:0,lit:0,help:0,dit:false,bub:[]};
const ABD={t:0,miss:0,cd:0,vert:false};
const abTrial=()=>!AB.s.film||AB.s.friend?0:!AB.s.crys[0]?1:!AB.s.crys[1]?2:!AB.s.crys[2]?3:0;
const abLv=()=>AGE()<=6?0:AGE()<=8?1:2;
const abNb=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,' ');

/* ---------- Les questions (sans image : essais dans tests/abyssou.test.mjs) ---------- */
// les calculs du forage : une réponse entière qu'on tape au pavé ; la phrase complète est dite après la réponse
function abCalc(lv,i){
 const k=(i+rint(0,9))%3;
 if(lv===0){
  if(k===0){const a=rint(1,5),b=rint(1,5);return{txt:`${a} + ${b} = ?`,say:`${a} blocs de glace, puis encore ${b}. Combien en tout ?`,ans:a+b,full:`${a} plus ${b}, ça fait ${a+b} !`,cid:'ext'}}
  if(k===1){const a=rint(1,9);return{txt:`10 − ${a} = ?`,say:`10 bulles. ${a} éclatent. Combien en reste-t-il ?`,ans:10-a,full:`10 moins ${a}, ça fait ${10-a} !`,cid:'ext'}}
  const a=rint(1,5);return{txt:`${a} + ${a} = ?`,say:`${a} cœurs, puis encore ${a} cœurs. Combien en tout ?`,ans:2*a,full:`${a} plus ${a}, ça fait ${2*a} !`,cid:'ext'}}
 if(lv===1){
  if(k===0){const a=rint(2,6)*10,b=rint(1,9-a/10)*10;return{txt:`${a} + ${b} = ?`,say:`La foreuse descend de ${a} mètres, puis de ${b} mètres. Combien en tout ?`,ans:a+b,full:`${a} plus ${b}, ça fait ${a+b} !`,cid:'ext'}}
  if(k===1){const a=rint(2,8)*10;return{txt:`100 − ${a} = ?`,say:`Il y a 100 mètres de glace. On en a foré ${a}. Combien en reste-t-il ?`,ans:100-a,full:`100 moins ${a}, ça fait ${100-a} !`,cid:'ext'}}
  const a=rint(11,49),b=rint(1,4)*10;return{txt:`${a} + ${b} = ?`,say:`Combien font ${a} plus ${b} ?`,ans:a+b,full:`${a} plus ${b}, ça fait ${a+b} !`,cid:'ext'}}
 if(k===0){const a=rint(1,9)*100+rint(1,9)*10;return{txt:`1 000 − ${a} = ?`,say:`Il y a 1000 mètres de glace. On en a foré ${a}. Combien en reste-t-il ?`,ans:1000-a,full:`1000 moins ${a}, ça fait ${1000-a} !`,cid:'ext'}}
 if(k===1){const a=rint(3,9),b=rint(3,9);return{txt:`${a} × ${b} = ?`,say:`Combien font ${a} fois ${b} ?`,ans:a*b,full:`${a} fois ${b}, ça fait ${a*b} !`,cid:'ext'}}
 const a=rint(12,99);return{txt:`${a} × 10 = ?`,say:`Combien font ${a} fois 10 ?`,ans:a*10,full:`${a} fois 10, ça fait ${a*10} !`,cid:'ext'}}
// les bouées sonar : les groupes de sons qu'elles jouent, et la question qui va avec
function abSonar(lv){
 if(lv===0){const n=rint(3,7);return{g:[n],M:{txt:'Combien de « ping » ?',say:'Combien de ping as-tu entendus ?',ans:n,full:`Il y avait ${n} ping !`,cid:'ext'}}}
 if(lv===1){const a=rint(3,7),b=rint(3,8);return{g:[a,b],M:{txt:'ping + pong = ?',say:'Des ping, puis des pong. Combien de sons en tout ?',ans:a+b,full:`${a} ping et ${b} pong, ça fait ${a+b} sons !`,cid:'ext'}}}
 const n=rint(2,5),k=rint(2,4);return{g:Array(k).fill(n),M:{txt:'Combien de sons en tout ?',say:'Des groupes de sons, tous pareils. Combien de sons en tout ?',ans:k*n,full:`${k} groupes de ${n} : ${k} fois ${n}, ça fait ${k*n} sons !`,cid:'ext'}}}
// les méduses de la lampe : on allume seulement celles qui suivent la règle (au moins deux bonnes, au moins une fausse)
function abTire(bons,faux,n){const nb=n<=4?2:rint(2,3),B=shuffle(bons.slice()).slice(0,nb),F=shuffle(faux.slice()).slice(0,n-nb);return shuffle([...B.map(l=>({lab:String(l),bon:true})),...F.map(l=>({lab:String(l),bon:false}))])}
const abDe=(a,b,f)=>{const r=[];for(let x=a;x<=b;x++)if(f(x))r.push(x);return r};
function abMeduses(lv,i){
 // [la règle au pluriel (« les nombres … »), la même au singulier (« dont le nombre est … »), le test, et l'intervalle des nombres]
 const R=lv===0?[['plus grands que 5','plus grand que 5',x=>x>5],['plus petits que 5','plus petit que 5',x=>x<5],['plus grands que 5','plus grand que 5',x=>x>5]][i]
  :lv===1?[['pairs','pair',x=>x%2===0,1,20],['10'],['plus grands que 50','plus grand que 50',x=>x>50,10,99]][i]
  :[['24'],['de la table de 5','dans la table de 5',x=>x%5===0,10,99],['entre 100 et 200','entre 100 et 200',x=>x>100&&x<200,50,299]][i];
 const n=lv===0?4:5,calc=R.length===1;let bornes;
 if(R[0]==='10'){const b=[],f=[];for(let a=1;a<=9;a++){b.push(`${a}+${10-a}`);f.push(`${a}+${9-a}`);if(a<=8)f.push(`${a}+${11-a}`)}bornes=abTire(b,f.filter(x=>!/\+0$/.test(x)),n)}
 else if(R[0]==='24')bornes=abTire(['3×8','4×6','6×4','8×3','2×12','20+4','30−6','12+12'],['5×5','3×7','4×5','6×5','20+3','30−5','2×11','13+12'],n);
 else{const[,,f,a=1,b=10]=R;bornes=abTire(abDe(a,b,x=>x!==5&&f(x)),abDe(a,b,x=>x!==5&&!f(x)),n)}
 return{bornes,consigne:`${i?'Encore des méduses !':'Il fait tout noir… mais ces méduses peuvent briller !'} Allume avec ton épée seulement les méduses ${calc?'dont le calcul fait '+R[0]:'dont le nombre est '+R[1]}. Laisse les autres dans le noir.`,
  court:calc?'les calculs qui font '+R[0]:'les nombres '+R[0]}}
// une question d'épreuve : calcul ('c' : ceux du forage, 'm' : ceux de Bip) ou mot choisi par le moteur ('sp'), au niveau normal de l'enfant
function abAsk(kind,title,done,M){ABS.asking=true;const o={kind,easy:false,title};if(kind==='c'){o.kind='m';o.M=abCalc(abLv(),rint(0,2))}if(M){o.kind='m';o.M=M}
 askQ(Object.assign(o,{done:first=>{ABS.asking=false;SAVE.stars+=first?3:1;updHUD();done&&done(first)}}))}

/* ---------- Les bulles (cœurs et rondes) : des images toujours face à la caméra ---------- */
function abBulleTex(coeur){const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');
 if(coeur){x.beginPath();x.moveTo(64,112);x.bezierCurveTo(8,74,6,30,38,22);x.bezierCurveTo(54,18,62,30,64,40);x.bezierCurveTo(66,30,74,18,90,22);x.bezierCurveTo(122,30,120,74,64,112);x.closePath();
  const g=x.createRadialGradient(54,50,6,64,64,64);g.addColorStop(0,'rgba(255,240,250,.85)');g.addColorStop(.6,'rgba(255,140,200,.55)');g.addColorStop(1,'rgba(255,90,170,.8)');x.fillStyle=g;x.fill();x.lineWidth=5;x.strokeStyle='rgba(255,220,240,.95)';x.stroke()}
 else{x.beginPath();x.arc(64,64,54,0,Math.PI*2);x.fillStyle='rgba(160,230,255,.18)';x.fill();x.lineWidth=5;x.strokeStyle='rgba(200,245,255,.85)';x.stroke()}
 x.fillStyle='rgba(255,255,255,.9)';x.beginPath();x.ellipse(44,44,11,7,-.6,0,Math.PI*2);x.fill();return new THREE.CanvasTexture(c)}
const AB_TC=abBulleTex(true),AB_TR=abBulleTex(false),ABB=[];
function abBulle(pos,coeur,o={}){let b=ABB.find(x=>!x.on);if(!b){if(ABB.length>=80)return null;const s=new THREE.Sprite(new THREE.SpriteMaterial({map:AB_TR,transparent:true,depthWrite:false}));scene.add(s);b={s,on:false};ABB.push(b)}
 b.s.material.map=coeur?AB_TC:AB_TR;Object.assign(b,{on:true,t:0,life:o.life||2.6,v:o.v||abV((Math.random()-.5)*.4,1.4+Math.random()*.6,(Math.random()-.5)*.4),sz:o.sz||(coeur?.7:.35),ph:Math.random()*6});
 b.s.position.copy(pos);b.s.visible=true;b.s.scale.setScalar(b.sz);return b}
function abBullesUpd(dt){for(const b of ABB){if(!b.on)continue;b.t+=dt;b.s.position.addScaledVector(b.v,dt);b.s.position.x+=Math.sin(b.t*4+b.ph)*dt*.5;
 const k=b.t/b.life;b.s.scale.setScalar(b.sz*(.6+Math.min(1,b.t*3)*.4));b.s.material.opacity=k>.8?(1-k)*5:1;if(k>=1){b.on=false;b.s.visible=false}}}
function abBullesClear(){for(const b of ABB){b.on=false;b.s.visible=false}}

/* ---------- Les modèles ---------- */
function makeAbyssou(o={}){
 const g=new THREE.Group(),B=new THREE.Group();g.add(B);
 const peau=lam(o.col||0x5fd0e6,{emissive:o.emi||0x0a3a4a}),ventre=lam(0xc9f6ff,{emissive:0x1a4a58}),blanc=lam(0xffffff,{emissive:0x8a8a8a}),noir=lam(0x101420),rose=lam(0xff9ac8,{emissive:0x5a1a38});
 const corps=new THREE.Group();corps.position.y=1.8;B.add(corps);const parts=[];
 const body=mesh(new THREE.SphereGeometry(1.5,22,16),peau,0,0,0,corps);body.scale.set(1.15,.95,1.1);parts.push(body);
 const bel=mesh(new THREE.SphereGeometry(1.1,16,12),ventre,0,-.38,.78,corps);bel.scale.set(1,.85,.6);parts.push(bel);
 // les taches qui brillent dans le noir
 const spots=[];for(let i=0;i<9;i++){const a=i/9*Math.PI*2,s=mesh(new THREE.SphereGeometry(.15+(i%3)*.04,8,6),glowM(0x9ff3ff),Math.sin(a)*1.35,.55+Math.cos(a*2)*.3,-.35+Math.cos(a)*.75,corps);spots.push(s);parts.push(s)}
 // les yeux (ils brillent un peu : en phase 2, on ne voit qu'eux dans le noir)
 const yeux=new THREE.Group();corps.add(yeux);
 const eyes=[-1,1].map(s=>{const w=mesh(new THREE.SphereGeometry(.42,14,12),blanc,.55*s,.45,1.22,yeux);w.scale.z=.6;const p=mesh(new THREE.SphereGeometry(.2,10,8),noir,.55*s,.43,1.45,yeux);
  mesh(new THREE.SphereGeometry(.07,6,5),glowM(0xffffff),.62*s,.55,1.55,yeux);return{p,s}});
 const smile=mesh(new THREE.TorusGeometry(.32,.07,6,14,Math.PI),noir,0,-.12,1.5,corps);smile.rotation.z=Math.PI;parts.push(smile);
 const bouche=mesh(new THREE.SphereGeometry(.2,12,8),noir,0,-.15,1.52,corps);bouche.visible=false;
 for(const s of[-1,1])parts.push(mesh(new THREE.SphereGeometry(.16,8,6),rose,.95*s,-.02,1.2,corps));
 const fins=[-1,1].map(s=>{const F=new THREE.Group();F.position.set(1.55*s,-.3,.2);corps.add(F);const m=mesh(new THREE.SphereGeometry(.7,12,8),peau,.35*s,0,0,F);m.scale.set(1,.25,.6);parts.push(m);return F});
 const queue=new THREE.Group();queue.position.set(0,-.2,-1.6);corps.add(queue);for(const s of[-1,1]){const m=mesh(new THREE.SphereGeometry(.6,12,8),peau,.4*s,.25,-.4,queue);m.scale.set(.9,.25,1);m.rotation.y=.5*s;parts.push(m)}
 // l'antenne et sa petite lumière
 const ant=new THREE.Group();ant.position.set(0,1.25,.25);corps.add(ant);const tige=mesh(new THREE.CylinderGeometry(.05,.07,1.1,6),peau,0,.5,0,ant);tige.rotation.x=.4;parts.push(tige);
 const lum=mesh(new THREE.SphereGeometry(.24,10,8),glowM(0xffb86b),0,1.05,.25,ant);parts.push(lum);
 const stars=new THREE.Group();stars.position.y=4.3;g.add(stars);stars.visible=false;for(let i=0;i<4;i++){const s=new THREE.Mesh(starGeo,starMat);s.scale.setScalar(.45);const a=i*Math.PI/2;s.position.set(Math.sin(a)*1.3,0,Math.cos(a)*1.3);stars.add(s)}
 const E={g,B,corps,yeux,sq:0,talkT:0};
 E.yeuxSeuls=on=>{for(const p of parts)p.visible=!on;bouche.visible=false};
 E.anim=(dt,t,o={})=>{
  E.sq=Math.max(0,E.sq-dt*2.5);E.talkT=Math.max(0,E.talkT-dt);const talk=o.talk||E.talkT>0;
  corps.position.y=1.8+Math.sin(t*1.6)*.25+(o.laugh?Math.abs(Math.sin(t*12))*.25:0);B.rotation.z=o.dizzy?Math.sin(t*5)*.25:Math.sin(t*1.1)*.06;
  corps.scale.set(1+E.sq*.22,1-E.sq*.2,1+E.sq*.22);
  fins.forEach((F,i)=>{const s=i?1:-1;F.rotation.z=s*(Math.sin(t*(o.swim?9:3)+i)*.45)});queue.rotation.y=Math.sin(t*(o.swim?8:2.5))*.4;
  ant.rotation.z=Math.sin(t*2.1)*.25;lum.scale.setScalar(1+Math.sin(t*5)*.15);
  bouche.visible=!!o.blow;smile.visible=!o.blow&&parts[0].visible;if(talk&&!o.blow)smile.scale.y=.6+Math.abs(Math.sin(t*12))*.8;else smile.scale.y=1;
  for(const s of spots)s.scale.setScalar(1+Math.sin(t*3+s.position.x*3)*.2);
  for(const e of eyes){e.p.position.x=.55*e.s+(o.dizzy?Math.sin(t*9+e.s)*.1:0);e.p.position.y=.43+(o.dizzy?Math.cos(t*9+e.s)*.1:0)}
  stars.visible=!!o.dizzy;stars.rotation.y+=dt*3};
 E.anim(0,0);return E;
}
// la lampe de Bip (il la chipe, puis la rend)
function makeLampe(){const g=new THREE.Group();const c=mesh(new THREE.CylinderGeometry(.22,.3,.8,12),lam(0xffc23d,{emissive:0x5a3a00}),0,0,0,g);c.rotation.x=Math.PI/2;
 const v=mesh(new THREE.CircleGeometry(.28,16),glowM(0xfff6c0),0,0,.41,g);const h=mesh(new THREE.ConeGeometry(.6,1.4,14,1,true),glowM(0xfff2a0,.25),0,0,1.1,g);h.rotation.x=-Math.PI/2;return g}
// le sous-marin bulle : jaune, avec un hublot, une tourelle et une hélice (l'avant vers +z)
function makeSousMarin(){const g=new THREE.Group(),B=new THREE.Group();g.add(B);const jaune=lam(0xffc23d,{emissive:0x4a3000});
 const c=mesh(new THREE.CapsuleGeometry(1,2.4,6,14),jaune,0,0,0,B);c.rotation.x=Math.PI/2;
 for(const s of[-1,1]){const w=mesh(new THREE.CircleGeometry(.42,18),glowM(0x7fe3ff),1.01*s,.15,.4,B);w.rotation.y=s*Math.PI/2;mesh(new THREE.TorusGeometry(.45,.07,6,18),lam(0x8a6a20),1.02*s,.15,.4,B).rotation.y=s*Math.PI/2}
 mesh(new THREE.CylinderGeometry(.4,.5,.8,12),jaune,0,1.1,.2,B);mesh(new THREE.CylinderGeometry(.06,.06,.8,6),lam(0x666666),0,1.8,.4,B);
 const phare=mesh(new THREE.SphereGeometry(.3,10,8),glowM(0xfff6c0),0,.1,2.15,B);
 const helice=new THREE.Group();helice.position.set(0,0,-2.3);B.add(helice);for(let i=0;i<3;i++){const p=mesh(new THREE.BoxGeometry(.18,.9,.06),lam(0x5b6fd6),0,.35,0,helice);p.position.set(Math.sin(i*2.1)*.35,Math.cos(i*2.1)*.35,0);p.rotation.z=-i*2.1}
 return{g,B,helice,phare}}
// la foreuse : un trépied, une mèche qui tourne, une lumière rouge, jaune puis verte
function makeForeuse(){const g=new THREE.Group();const gris=lam(0x8f9aa8,{emissive:0x1a2028}),or=lam(0xffc23d,{emissive:0x4a3000});
 for(let i=0;i<3;i++){const a=i/3*Math.PI*2,l=mesh(new THREE.CylinderGeometry(.12,.12,5.4,6),gris,Math.sin(a)*1.4,2.5,Math.cos(a)*1.4,g);l.rotation.set(Math.cos(a)*.3,0,-Math.sin(a)*.3)}
 mesh(new THREE.BoxGeometry(1.4,.9,1.4),or,0,5,0,g);
 const meche=new THREE.Group();meche.position.y=3.6;g.add(meche);mesh(new THREE.CylinderGeometry(.18,.18,3,8),gris,0,0,0,meche);
 for(let k=0;k<5;k++){const s=mesh(new THREE.TorusGeometry(.32,.06,5,10),gris,0,-1.2+k*.5,0,meche);s.rotation.x=Math.PI/2+.3}
 const pointe=mesh(new THREE.ConeGeometry(.35,.8,8),or,0,-1.9,0,meche);pointe.rotation.x=Math.PI;
 const feu=mesh(new THREE.SphereGeometry(.38,14,10),glowM(0xff5f7f),0,5.75,0,g);const halo=mesh(new THREE.SphereGeometry(.7,12,8),glowM(0xff5f7f,.25),0,5.75,0,g);
 const anneau=new THREE.Mesh(new THREE.RingGeometry(2.4,2.9,30),glowM(0xff5f7f,.6));anneau.rotation.x=-Math.PI/2;anneau.position.y=.1;g.add(anneau);
 return{g,meche,feu,halo,anneau}}

/* ---------- Le décor ---------- */
let ABM=null,ABL=null,ABSUB=null,ABFOR=null,ABTROU=null,ABFISS=null,ABE2=null,ABOCG=null,ABCASQ=null,ABBEAM=null;
{
 // sur la glace : la foreuse, la fissure (avant), puis le trou d'eau (après)
 const d=abG(...ABW.DR);ABFOR=makeForeuse();ABFOR.g.position.copy(d);scene.add(ABFOR.g);addCol(d.x,d.z,1.6);
 ABTROU=new THREE.Group();ABTROU.position.copy(d).add(abV(6,.05,0));scene.add(ABTROU);
 {const w=new THREE.Mesh(new THREE.CircleGeometry(2.2,28),lam(0x0b3a66,{emissive:0x0a2a4a}));w.rotation.x=-Math.PI/2;ABTROU.add(w);const r=new THREE.Mesh(new THREE.TorusGeometry(2.3,.35,6,24),lam(0xeaf6ff,{emissive:0x3a6a8a}));r.rotation.x=Math.PI/2;ABTROU.add(r)}
 ABFISS=new THREE.Group();ABFISS.position.copy(ABTROU.position);scene.add(ABFISS);
 for(let k=0;k<5;k++){const b=mesh(new THREE.BoxGeometry(.18,.06,2.2+k*.4),lam(0x3a4a5a),0,.02,0,ABFISS);b.rotation.y=k*.7;b.position.x=(k-2)*.3}
 // sous l'eau : un groupe caché tant qu'on n'a pas plongé
 ABOCG=new THREE.Group();ABOCG.visible=false;scene.add(ABOCG);
 const oc=abG(...ABW.OC);
 const plafond=new THREE.Mesh(new THREE.PlaneGeometry(130,130,1,1),new THREE.MeshLambertMaterial({color:0xbfe6ff,emissive:0x1a4a6a,transparent:true,opacity:.85,side:THREE.DoubleSide}));plafond.rotation.x=Math.PI/2;plafond.position.set(oc.x,oc.y+19,oc.z);ABOCG.add(plafond);
 const ld=abG(...ABW.LD);const col=new THREE.Mesh(new THREE.CylinderGeometry(2.6,4.2,19,18,1,true),glowM(0x9fe8ff,.16));col.position.set(ld.x,ld.y+9.5,ld.z);ABOCG.add(col);
 // des algues qui ondulent, des rochers, des anémones qui brillent
 const algue=lam(0x2f9a7a,{emissive:0x0a3a2a});
 for(let i=0;i<46;i++){const a=i*2.39,r=8+(i*7.3)%34,x=ABW.OC[0]+Math.sin(a)*r,z=ABW.OC[1]+Math.cos(a)*r;if(Math.hypot(x-ABW.LT[0],z-ABW.LT[1])<10||Math.hypot(x-ABW.AR[0],z-ABW.AR[1])<15||Math.hypot(x-ABW.LD[0],z-ABW.LD[1])<6||Math.hypot(x-ABW.LR[0],z-ABW.LR[1])<9)continue;
  const G=new THREE.Group();G.position.copy(abG(x,z));ABOCG.add(G);const h=2+(i%4)*.9;const m=mesh(new THREE.BoxGeometry(.25,h,.08),algue,0,h/2,0,G);G.userData.ph=i;ABW.kelp.push(G)}
 ABW.SP.forEach(([x,z],i)=>{const G=new THREE.Group();G.position.copy(abG(x,z));ABOCG.add(G);mesh(new THREE.DodecahedronGeometry(1.3,0),lam(0x5a6a7a,{flatShading:true}),0,.6,0,G);
  const c=[0xff8fd8,0x9ff3ff,0xffd27f][i%3];for(let k=0;k<7;k++){const a=k/7*Math.PI*2,t=mesh(new THREE.CylinderGeometry(.08,.14,1.4,5),glowM(c),Math.sin(a)*.6,1.7,Math.cos(a)*.6,G);t.rotation.set(Math.cos(a)*.4,0,-Math.sin(a)*.4)}
  ABW.spots.push({G,x,z,i})});
 // les bouées sonar : un flotteur, une antenne, un anneau qui clignote à chaque son
 ABW.buoys=ABW.BU.map(([x,z],i)=>{const G=new THREE.Group();G.position.copy(abG(x,z));ABOCG.add(G);mesh(new THREE.CylinderGeometry(.08,.08,3,6),lam(0x8f9aa8),0,1.5,0,G);
  const f=mesh(new THREE.SphereGeometry(.8,14,10),lam(0xff7f3f,{emissive:0x5a2008}),0,3.2,0,G);const R=new THREE.Mesh(new THREE.TorusGeometry(1.3,.12,6,24),glowM(0x9ff3ff,.25));R.rotation.x=Math.PI/2;R.position.y=3.2;G.add(R);
  const tag=gabEtiquette('🔊',{taille:.7});tag.position.y=4.8;G.add(tag);return{G,R,x,z,i,fl:0}});
 // la grotte d'Abyssou, au fond de l'océan (elle ne se voit que sous l'eau)
 {const f=Math.atan2(ABW.AR[0]-ABW.LR[0],ABW.AR[1]-ABW.LR[1]);AB.lair=ABW.lair=makeLair(ABW.LR[0],ABW.LR[1],f,0x7fd8ff);ABOCG.add(ABW.lair.g);ABW.lair.col.off=true}
 ABM=makeAbyssou();scene.add(ABM.g);ABM.g.visible=false;
 ABL=makeLampe();scene.add(ABL);ABL.visible=false;
 ABSUB=makeSousMarin();scene.add(ABSUB.g);ABSUB.g.visible=false;
 // les trois Bullons, ses bébés bulles (session 2)
 ABW.kids=[0,1,2].map(i=>{const g=new THREE.Group();const b=new THREE.Mesh(new THREE.SphereGeometry(.8,16,12),new THREE.MeshLambertMaterial({color:0xc9f6ff,emissive:0x2a6a8a,transparent:true,opacity:.55}));g.add(b);
  const K=makeAbyssou({col:[0xffb0d8,0xb0ffd0,0xfff0a0][i],emi:0x3a3a3a});K.g.scale.setScalar(.22);K.g.position.y=-.45;g.add(K.g);ABOCG.add(g);return{g,K,i,a:i*2.1,st:'run',t:0,dir:1}});
 // le casque à bulle du chevalier, et la lampe de cristal (un cône de lumière devant lui)
 ABCASQ=new THREE.Mesh(new THREE.SphereGeometry(.5,16,12),new THREE.MeshLambertMaterial({color:0xd8f6ff,emissive:0x2a5a6a,transparent:true,opacity:.35,depthWrite:false}));ABCASQ.visible=false;hero.head.add(ABCASQ);
 ABBEAM=new THREE.Mesh(new THREE.ConeGeometry(2.4,10,18,1,true),new THREE.MeshBasicMaterial({color:0xfff2a0,transparent:true,opacity:.16,depthWrite:false,side:THREE.DoubleSide}));ABBEAM.rotation.x=-Math.PI/2;ABBEAM.position.set(0,1.3,5);ABBEAM.visible=false;hero.g.add(ABBEAM);
 // 🔦 la lampe : les méduses (gabarit 'choisir')
 ABE2=gabEpreuve({mode:'choisir',centre:ABW.LT,rayon:7,n:3,nom:'La lampe',icone:'🔦',couleur:0xff8fd8,fait:()=>ABT.e2,note:i=>{ABT.e2=i+1},
  bonne:d=>{const b=ABE2.B.find(x=>x.d===d);if(b)for(let k=0;k<4;k++)abBulle(b.g.position.clone().add(abV(0,2.4,0)),k%2===0)},
  fin:()=>{say('Toutes les bonnes méduses brillent ! Et regarde : elles ont fait naître un cristal de lumière. Ce sera ta lampe sous l’eau !');const p=me.p.clone().add(abV(0,2.5,0));
   setTimeout(()=>{monGiveCrystal(AB,1,p,'Épreuve 3 : les bouées sonar. Va les écouter, et compte bien les sons !');ABBEAM.visible=EU.sous},1300)},
  manche:i=>{const M=abMeduses(abLv(),i);M.question=i===1?{kind:'m',easy:false,M:abCalc(abLv(),i),title:'🔦 La lampe'}:{kind:'sp',easy:false,title:'🔦 La lampe'};return M}});
}
AB.busy=()=>ABS.asking||ABS.ecoute||!!(ABE2&&ABE2.occupe());// (seulement pendant une question ou l'écoute d'une bouée : jamais pendant une épreuve entière)

/* ---------- Sous l'eau : on plonge, on remonte ---------- */
const ABA={};
{const u=window.__sky.material.uniforms;Object.assign(ABA,{h0:u.h.value.clone(),t0:u.t.value.clone(),f0:scene.fog.color.clone(),n0:scene.fog.near,r0:scene.fog.far,he0:hemi.color.clone(),hg0:hemi.groundColor.clone(),hi0:hemi.intensity,si0:sun.intensity,
 H:new THREE.Color(0x0b3a66).convertLinearToSRGB(),T:new THREE.Color(0x020a1c).convertLinearToSRGB()})}
function abSous(on){
 EU.sous=on;const u=window.__sky.material.uniforms;skyGroup.visible=!on;ABOCG.visible=on;ABCASQ.visible=on;ABW.lair.col.off=!on;ABBEAM.visible=on&&!!AB.s.crys[1];
 if(on){u.h.value.copy(ABA.H);u.t.value.copy(ABA.T);scene.fog.color.setHex(0x06223f);scene.fog.near=4;scene.fog.far=64;hemi.color.setHex(0x7fc4ff);hemi.groundColor.setHex(0x0a2a3a);hemi.intensity=1;sun.intensity=.35}
 else{u.h.value.copy(ABA.h0);u.t.value.copy(ABA.t0);scene.fog.color.copy(ABA.f0);scene.fog.near=ABA.n0;scene.fog.far=ABA.r0;hemi.color.copy(ABA.he0);hemi.groundColor.copy(ABA.hg0);hemi.intensity=ABA.hi0;sun.intensity=ABA.si0;
  if(ABE2.actif)ABE2.ferme();if(ABS.sub){ABS.sub=false;if(me.car)mount(false)}}
}
const abPose=(x,z)=>{me.p.copy(abG(x,z));me.v.set(0,0,0);hero.g.position.copy(me.p);updCam(0,true)};
// le sous-marin bulle de Bip descend dans le trou (le premier voyage dit que cet océan est imaginé)
function abPlonge(){
 if(film.on||fight.on||EU.sous)return;if(me.car)mount(false);const v=abV,first=!ABT.vu,T=ABTROU.position.clone(),ld=abG(...ABW.LD),t0=()=>performance.now()/1000;
 playFilm([
  {d:first?5:3,on(){ABSUB.g.visible=true;MSFX.splash();say(first?'Le sous-marin bulle de Bip sort de la Comète ! Monte vite : on descend dans le trou, sous la glace !':'Plouf ! On redescend dans l’océan.')},
   upd(k){const t=t0();ABSUB.g.position.copy(T).add(v(0,.6-k*2.4+Math.sin(t*3)*.1,0));ABSUB.g.rotation.set(.15*k,0,0);ABSUB.helice.rotation.z+=.3;if(Math.random()<.3)abBulle(T.clone().add(v((Math.random()-.5)*2,.4,(Math.random()-.5)*2)),false);abBullesUpd(1/60)},
   cam:k=>[T.clone().add(v(5,4.5-k,7)),T.clone().add(v(0,0,0))],snap:true},
  {d:first?7:3.5,on(){abSous(true);ABS.bT=0;if(first)say('Voici l’océan sous la glace ! Personne ne l’a jamais vu pour de vrai : ici, dans le jeu, on l’imagine. Il fait tout noir… sauf ce qui brille !')},
   upd(k,dt){const t=t0();ABSUB.g.position.copy(ld).add(v(2.5,17-k*14.5+Math.sin(t*2)*.1,0));ABSUB.g.rotation.set(.35*(1-k),0,0);ABSUB.helice.rotation.z+=dt*12;if(Math.random()<dt*14)abBulle(ABSUB.g.position.clone().add(v((Math.random()-.5)*1.5,-1,-1.5)),Math.random()<.3);abBullesUpd(dt)},
   cam:k=>[ld.clone().add(v(-7,5+k*1.5,8)),ABSUB.g.position.clone()],snap:true}
 ],()=>{if(!EU.sous)abSous(true);// (film passé avant le deuxième plan : on arrive quand même sous l'eau)
  ABT.vu=true;save();ABSUB.g.position.copy(ld).add(v(2.5,2.5,0));ABSUB.g.rotation.set(0,0,0);abPose(ABW.LD[0]-2,ABW.LD[1]+3);setObjective();
  if(first)setTimeout(()=>say(abTrial()===2?'Tu as un casque à bulle : tu peux respirer sous l’eau ! Va vers les méduses : on va allumer la lumière.':'Tu as un casque à bulle : tu peux respirer sous l’eau ! Suis le rayon.'),600)});
}
function abRemonte(){if(film.on||fight.on)return;if(me.car)mount(false);abSous(false);const T=ABTROU.position;abPose(T.x+2.5,T.z+3);MSFX.splash();burst(me.p.clone().add(abV(0,1,0)),0x9ff3ff,30,5);say(pick(['Pfiou ! De retour sur la glace.','Splash ! On est remontés sur la glace d’Europe.']));setObjective()}

/* ---------- Le film d'annonce (~21 s) ---------- */
function abIntro(){
 const v=abV,E=ABM,C=ABTROU.position.clone(),t0=()=>performance.now()/1000;let pop=0,gros=null,boum=0,vol=0;
 const B0=C.clone().add(v(3.5,2.2,2.5));
 playFilm([
  {d:5,on(){ABL.visible=true;ABFISS.visible=true;say('Bip bip ! Nous sommes sur Europe, la lune de glace de Jupiter. Regarde comme Jupiter est énorme ! Chut… tu entends ? Blub, blub… sous la glace !')},
   upd(k,dt){const t=t0();bip.position.copy(B0).add(v(0,Math.sin(t*3)*.12,0));bip.lookAt(C.x,bip.position.y,C.z);ABL.position.copy(bip.position).add(v(.5,.1,.3));ABL.rotation.set(0,Math.atan2(C.x-B0.x,C.z-B0.z),0);
    if(k>.5&&Math.random()<dt*5){abBulle(C.clone().add(v((Math.random()-.5)*2,.3,(Math.random()-.5)*2)),true);if(Math.random()<.3)MSFX.abBlub()}abBullesUpd(dt)},
   cam:k=>[C.clone().add(v(9-k*2,2+k*2,9)),C.clone().add(v(-14,12,-24))],snap:true},
  {d:5.5,on(){E.g.visible=true;E.g.scale.setScalar(1);E.talkT=3;MSFX.ice();MSFX.abBlub();say('CRAC ! « Blub, blub, bloup ! » Qui sort de la glace ? C’est Abyssou, le gentil monstre qui vit sous la glace !');setTimeout(()=>film.on&&bigText('Abyssou !'),1200)},
   upd(k,dt){const t=t0();const q=Math.min(1,k*2.5);E.g.position.copy(C).add(v(0,-3.5+q*2.6,0));E.g.rotation.y=Math.atan2(B0.x-C.x,B0.z-C.z);E.anim(dt,t,{talk:k<.6,swim:1});
    if(!pop&&q>=1){pop=1;burst(C.clone().add(v(0,1,0)),0xe6f6ff,50,7);film.shake=.4}if(Math.random()<dt*3)abBulle(E.g.position.clone().add(v(0,3.4,1)),true);abBullesUpd(dt);bip.position.copy(B0)},
   cam:k=>[C.clone().add(v(4,2.6,7)),E.g.position.clone().add(v(0,2.2,0))],snap:true},
  {d:6,on(){say('Il fait des bulles… en forme de cœur ! Oh, une bulle géante ! Elle attrape Bip ! Bip s’envole dedans… et POP ! Bip tombe sur les fesses !')},
   upd(k,dt){const t=t0();E.anim(dt,t,{blow:k<.3,laugh:k>.6});
    if(!gros&&k>.2){gros=abBulle(E.g.position.clone().add(v(0,2,1.6)),true,{sz:3.2,life:99,v:v(0,0,0)});MSFX.abBlub()}
    if(gros&&k<.75){const q=clamp((k-.2)/.15,0,1);gros.s.position.lerpVectors(E.g.position.clone().add(v(0,2,1.6)),B0.clone().add(v(0,(k-.35>0?(k-.35)*6:0),0)),q);if(q>=1)bip.position.copy(gros.s.position).add(v(0,-.3,0))}
    if(gros&&k>=.75&&!boum){boum=1;gros.on=false;gros.s.visible=false;MSFX.pop();SFX.boing();burst(bip.position.clone(),0xff8fd8,40,6);floatText('POP !',bip.position.clone().add(v(0,1.4,0)),'#ff8fd8');for(let i=0;i<8;i++)abBulle(bip.position.clone(),true)}
    if(boum){bip.position.y=Math.max(B0.y-1.2,bip.position.y-dt*9);bip.rotation.z=.6}abBullesUpd(dt)},
   cam:k=>[C.clone().add(v(3,3.5,10)),C.clone().lerp(B0,.5).add(v(0,2.5,0))],snap:true},
  {d:5,on(){bip.rotation.z=0;bip.position.copy(B0);say('Hé ! Il a pris ma lampe ! Et il replonge sous la glace ! Sans lampe, l’océan est tout noir… Il faut forer la glace pour le suivre !')},
   upd(k,dt){const t=t0();if(k<.45){E.anim(dt,t,{laugh:1});const q=clamp((k-.1)/.25,0,1);ABL.position.lerpVectors(B0.clone().add(v(.5,.1,.3)),E.g.position.clone().add(v(.9,2.2,1.3)),q);
     if(q>=1&&!vol){vol=1;SFX.star();floatText('Ma lampe !',bip.position.clone().add(v(0,1.2,0)),'#ffe14d')}}
    else{E.anim(dt,t,{swim:1});E.g.position.y-=dt*3.2;ABL.position.copy(E.g.position).add(v(.9,2.2,1.3));if(Math.random()<dt*8)abBulle(C.clone().add(v((Math.random()-.5)*2,.3,(Math.random()-.5)*2)),Math.random()<.5)}
    bip.position.copy(B0).add(v(0,Math.abs(Math.sin(t*(vol?10:3)))*.25,0));abBullesUpd(dt)},
   cam:k=>[C.clone().add(v(7,4,8)),C.clone().add(v(0,1,0))],snap:true}
 ],()=>{ABL.visible=false;bip.rotation.z=0;abBullesClear();AB.s.film=true;save();AB.start();updCam(0,true);setObjective()});
}
AB.intro=()=>abIntro();

/* ---------- Placement selon l'avancée ---------- */
const abHomeP=()=>{const L=ABW.lair;return abG(L.front[0]-L.fwd.z*5,L.front[1]+L.fwd.x*5)};
AB.start=()=>{
 ABS.asking=false;ABS.ecoute=false;ABS.parle=false;ABS.parle3=false;if(fight.on&&fight.m===AB)return;abSous(false);abBullesClear();
 ABFOR.meche.position.y=3.6-ABT.f*.5;ABTROU.visible=ABT.trou;ABFISS.visible=!ABT.trou;
 ABW.kids.forEach(k=>{k.st=ABT.bul[k.i]?'gone':'run';k.g.visible=false});
 ABM.g.visible=false;ABM.yeuxSeuls(false);ABM.g.scale.setScalar(1);ABM.g.position.copy(abHomeP());
 ABSUB.g.visible=ABT.trou;ABSUB.g.position.copy(abG(...ABW.LD)).add(abV(2.5,2.5,0));
 const L=AB.lair;L.setSlots(monCrys(AB));if(AB.s.friend||monSession(AB)===2)L.openDoor(true);else L.close();
};

/* ---------- ⛏️ Épreuve 1 : le forage ---------- */
// la lumière : rouge, puis jaune, puis verte (on frappe pendant le vert) ; le vert dure plus longtemps pour les petits et après deux essais ratés
const abCycle=()=>{const lv=abLv(),vert=[1.1,.8,.6][lv]*(ABD.miss>=2?1.6:1);return{r:[1.3,1.1,1][lv],j:.6,v:vert}};
const abVert=()=>{const c=abCycle(),p=ABD.t%(c.r+c.j+c.v);return p>c.r+c.j};
const abCoups=()=>abLv()?3:2;// coups réussis par couche de glace
function abDrillHit(){
 if(abTrial()!==1||ABS.asking||ABD.cd>0)return false;ABD.cd=.45;const d=ABFOR.g.position;
 if(!abVert()){ABD.miss++;MSFX.hic();ABFOR.meche.rotation.z=.25;burst(d.clone().add(abV(0,3,0)),0xffffff,16,3);floatText(pick(['Hic ! Trop tôt !','Attends le vert !','Hic ! Pas encore !']),d.clone().add(abV(0,6.8,0)),'#ff6f9f');
  // le gag : la foreuse a le hoquet et éternue de la neige sur Bip
  burst(bip.position.clone(),0xffffff,20,3);if(ABD.miss===2)say('Presque ! Attends que la lumière devienne verte, puis frappe la foreuse.');return true}
 ABD.miss=0;ABT.h++;save();MSFX.abForet();SFX.hit();burst(d.clone().add(abV(0,.4,0)),0xe6f6ff,28,6);floatText(pick(['KRRR !','Ça creuse !','Krrr-krrr !']),d.clone().add(abV(0,6.8,0)),'#9ff3ff');
 ABFOR.meche.position.y=3.6-(ABT.f+ABT.h/abCoups())*.5;setObjective();
 if(ABT.h>=abCoups()){const n=ABT.f;ABT.h=0;save();SFX.crack();camShake=.4;say(['CRAC ! La première couche de glace est cassée ! Réponds à la question pour continuer :','CRAC ! Deuxième couche ! Une question :','CRAC ! La dernière couche ! Une question, et on arrive à l’eau !'][n]);
  setTimeout(()=>abAsk(['c','sp','c'][n],`⛏️ Le forage : couche ${n+1}/3`,()=>{ABT.f=n+1;save();setObjective();if(ABT.f<3){say('La foreuse repart ! Frappe-la quand la lumière est verte.');return}abJet()}),1100)}
 return true}
// le trou est percé : l'eau jaillit avec le premier cristal, puis on descend
function abJet(){const T=ABTROU.position.clone();ABT.trou=true;save();ABFISS.visible=false;ABTROU.visible=true;MSFX.splash();SFX.unlock();camShake=.6;
 for(let i=0;i<4;i++)setTimeout(()=>{burst(T.clone().add(abV(0,1+i,0)),0x9ff3ff,40,8);for(let k=0;k<6;k++)abBulle(T.clone().add(abV((Math.random()-.5)*2,.5,(Math.random()-.5)*2)),k%2===0)},i*250);
 say('SPLASH ! Le trou est percé : l’eau de l’océan jaillit… avec un cristal !');
 setTimeout(()=>{monGiveCrystal(AB,0,T.clone().add(abV(0,2.5,0)),'');ABSUB.g.visible=true;setTimeout(()=>{if(!film.on&&!EU.sous)abPlonge()},3200)},1400)}

/* ---------- 🔊 Épreuve 3 : les bouées sonar ---------- */
function abEcoute(b){
 if(ABS.asking||ABS.ecoute||ABT.son[b.i]||!$('modal').classList.contains('hide'))return;ABS.ecoute=true;const S=abSonar(abLv()),lv=abLv(),pas=[.6,.45,.38][lv];let t=.8;
 say(pick(['Chut… Écoute la bouée, et compte !','Écoute bien, et regarde l’anneau qui clignote !']));
 S.g.forEach((n,gi)=>{for(let j=0;j<n;j++){const grave=lv===1&&gi===1;setTimeout(()=>{if(!ABS.ecoute)return;(grave?MSFX.abPong:MSFX.abPing)();b.fl=1;b.R.material.color.setHex(grave?0xffb86b:0x9ff3ff)},(t+1.4)*1000);t+=pas}t+=.9});
 setTimeout(()=>{if(!ABS.ecoute)return;ABS.ecoute=false;const n=ABT.son.filter(Boolean).length;
  abAsk('m',`🔊 La bouée ${n+1}/3`,()=>{ABT.son[b.i]=true;save();SFX.star();burst(b.G.position.clone().add(abV(0,3.2,0)),0x9ff3ff,30,5);const r=3-ABT.son.filter(Boolean).length;setObjective();
   if(r)say(`La bouée chante de joie ! Encore ${r} bouée${r>1?'s':''} à écouter.`);else{say('Les trois bouées sont réparées ! Elles ont fait remonter un cristal du fond !');const p=me.p.clone().add(abV(0,2.5,0));setTimeout(()=>monGiveCrystal(AB,2,p,''),1300)}},S.M)},(t+1.6)*1000);
}
const abBouee=R=>{let b=null,bd=1e9;for(const x of ABW.buoys){if(ABT.son[x.i])continue;const d=Math.hypot(me.p.x-x.x,me.p.z-x.z);if(d<R+2&&d<bd){bd=d;b=x}}return b};

/* ---------- Session 2 : les Bullons qui s'échappent ---------- */
const abKidNext=()=>{let b=null,bd=1e9;for(const k of ABW.kids){if(k.st!=='run')continue;const d=k.g.position.distanceTo(me.p);if(d<bd){bd=d;b=k}}return b};
function abCatch(k){
 if(k.st!=='run'||ABS.asking)return;ABS.asking=true;me.monHit=true;k.st='ask';MSFX.pop();SFX.hit();const n=ABT.bul.filter(Boolean).length;floatText('Attrapé !',k.g.position.clone().add(abV(0,1.6,0)),'#ff8fd8');
 say(n===0?'Tu as attrapé un Bullon, un bébé d’Abyssou dans sa bulle ! Il rentre chez lui si tu réponds à sa question :':n===1?'Encore un Bullon ! Sa question :':'Le dernier Bullon ! Sa question :');
 setTimeout(()=>abAsk(['sp','m','sp'][n],`🫧 Le Bullon ${n+1}/3`,()=>{ABT.bul[k.i]=true;save();k.st='fly';k.t=0;SFX.star();const r=3-ABT.bul.filter(Boolean).length;
  if(r)say(`Le Bullon file vers la grotte ! Encore ${r} à attraper.`);else{SFX.unlock();say('Tous les Bullons sont rentrés ! Va devant la grotte : Abyssou veut jouer à cache-cache.')}setObjective()}),1200);
}
function abKidsUpd(dt,t){
 const s2=monSession(AB)===2&&!fight.on&&EU.sous;
 for(const k of ABW.kids){k.t+=dt;const g=k.g;k.K.anim(dt,t,{swim:1});
  if(k.st==='run'){g.visible=s2;if(!s2)continue;const near=Math.hypot(g.position.x-me.p.x,g.position.z-me.p.z);if(near<6&&k.t>1.5){k.dir=-k.dir;k.t=0}
   k.a+=k.dir*(near<9?[.4,.55,.7][abLv()]:.28)*dt;g.position.copy(abG(ABW.AR[0]+Math.cos(k.a)*10,ABW.AR[1]-4+Math.sin(k.a)*8,1.6+Math.abs(Math.sin(t*2+k.i))*.8))}
  else if(k.st==='ask')g.visible=true;
  else if(k.st==='fly'){const L=ABW.lair;g.position.x=lerp(g.position.x,L.front[0],dt*1.3);g.position.z=lerp(g.position.z,L.front[1],dt*1.3);g.position.y+=dt*1.5;if(k.t>2.4){k.st='gone';g.visible=false}}
  else g.visible=false}
}

/* ---------- Cibles, carnet, mini-carte ---------- */
AB.trials=()=>[
 {d:AB.s.crys[0],e:'⛏️',t:'Le forage : frappe la foreuse quand la lumière est verte',p:`${ABT.f}/3`},
 {d:AB.s.crys[1],e:'🔦',t:'La lampe : sous l’eau, allume seulement les bonnes méduses',p:`${ABT.e2}/3`},
 {d:AB.s.crys[2],e:'🔊',t:'Les bouées sonar : écoute et compte les sons',p:`${ABT.son.filter(Boolean).length}/3`}];
const abPlongeCible=txt=>[ABTROU.position.x,ABTROU.position.z,txt];
AB.target=()=>{const tr=abTrial();if(!tr)return null;
 if(tr===1)return[ABW.DR[0],ABW.DR[1],`Épreuve 1 · ${AB.trials()[0].t} (${ABT.f}/3)`];
 if(!EU.sous)return abPlongeCible('Plonge dans l’océan : touche « Plonger » près du trou dans la glace');
 if(tr===2)return ABE2.cible()||[ABW.LT[0],ABW.LT[1],`Épreuve 2 · ${AB.trials()[1].t} (${ABT.e2}/3)`];
 const b=ABW.buoys.find(x=>!ABT.son[x.i]);return b?[b.x,b.z,`Épreuve 3 · ${AB.trials()[2].t} (${ABT.son.filter(Boolean).length}/3)`]:null};
AB.target2=()=>{if(!EU.sous)return abPlongeCible('Session 2 : plonge par le trou, Abyssou t’attend dans l’océan !');const k=abKidNext();
 return k?[k.g.position.x,k.g.position.z,`Session 2 : attrape les Bullons avec ton épée (${ABT.bul.filter(Boolean).length}/3)`]:[ABW.AR[0],ABW.AR[1],'Va devant la grotte d’Abyssou : la partie de cache-cache commence !']};
AB.map=(c,tx,tz)=>{
 if(!AB.s.film)return;c.font='18px sans-serif';const tr=abTrial();
 if(!EU.sous){c.fillText(ABT.trou?'🤿':'⛏️',tx(ABTROU.position.x),tz(ABTROU.position.z));return}
 if(tr===2){if(ABE2.actif)ABE2.carte(c,tx,tz);else c.fillText('🔦',tx(ABW.LT[0]),tz(ABW.LT[1]))}
 else if(tr===3)for(const b of ABW.buoys)if(!ABT.son[b.i])c.fillText('🔊',tx(b.x),tz(b.z));
 if(monSession(AB)===2)for(const k of ABW.kids)if(k.st==='run'&&k.g.visible)c.fillText('🫧',tx(k.g.position.x),tz(k.g.position.z));
 c.fillText('⬆️',tx(ABW.LD[0]),tz(ABW.LD[1]));c.font='20px sans-serif';c.fillText(AB.s.friend?'😊':'🫧',tx(ABW.LR[0]),tz(ABW.LR[1]))};
AB.strike=R=>{
 if(me.monHit||fight.on||ABS.asking||ABS.ecoute)return false;const tr=abTrial();
 if(tr===1&&!EU.sous&&Math.hypot(me.p.x-ABW.DR[0],me.p.z-ABW.DR[1])<R+2.6){me.monHit=true;abDrillHit();return true}
 if(!EU.sous)return false;
 if(tr===2&&ABE2.frappe(R))return true;
 if(tr===3){const b=abBouee(R);if(b){me.monHit=true;abEcoute(b);return true}}
 if(monSession(AB)===2){const k=abKidNext();if(k&&k.g.visible&&Math.hypot(k.g.position.x-me.p.x,k.g.position.z-me.p.z)<R+1.6){abCatch(k);return true}}
 return false};

/* ---------- Le cache-cache sous l'eau (le combat) ---------- */
function abCamFade(){if(ABM.g.visible)ABM.g.visible=camera.position.distanceTo(ABM.g.position.clone().add(abV(0,1.8,0)))>3.8*ABM.g.scale.x}
const abSpotP=i=>abG(...ABW.SP[i]);
// il file dans une autre cachette (jamais la même)
function abCache(){const n=ABW.SP.length;let s=rint(0,n-1);if(s===ABF.spot)s=(s+1+rint(0,n-2))%n;ABF.spot=s;ABF.p.copy(abSpotP(s));ABF.st='cache';ABF.t=0;ABF.lit=0;ABF.help=0;ABF.dit=false;ABM.g.visible=false;ABM.yeuxSeuls(false)}
function abTrouve(txt){ABF.st='vu';ABF.t=0;ABM.yeuxSeuls(false);ABM.g.visible=true;ABM.g.position.copy(ABF.p).add(abV(0,.6,0));ABM.sq=1.5;MSFX.abRire();SFX.haha&&SFX.haha();for(let i=0;i<6;i++)abBulle(ABF.p.clone().add(abV(0,2.5,0)),true);
 floatText(pick(['Trouvé !','Blub ! Trouvé !','Hi hi, perdu !']),ABF.p.clone().add(abV(0,5,0)),'#ff8fd8');fightStun(txt)}
const abSpotNear=R=>{let b=null,bd=1e9;for(const s of ABW.spots){const d=Math.hypot(me.p.x-s.x,me.p.z-s.z);if(d<R+2.4&&d<bd){bd=d;b=s}}return b};
function abVide(s){MSFX.pop();for(let i=0;i<4;i++)abBulle(abSpotP(s.i).add(abV(0,2,0)),false);floatText(pick(['Plop ! Personne !','Bloup ! Vide !','Rien ici !']),abSpotP(s.i).add(abV(0,3.5,0)),'#9ff3ff')}
function abBullesGeantes(){
 if(!ABF.bub.length)for(let i=0;i<4;i++){const g=new THREE.Group();const b=new THREE.Mesh(new THREE.SphereGeometry(1.6,18,14),new THREE.MeshLambertMaterial({color:0xc9f6ff,emissive:0x2a6a8a,transparent:true,opacity:.45,depthWrite:false}));b.position.y=1.8;g.add(b);
  const K=makeAbyssou({col:0x8fdcf0});K.g.scale.setScalar(.42);K.g.position.y=.6;g.add(K.g);scene.add(g);ABF.bub.push({g,K,i,a:i*Math.PI/2,on:false,vrai:false})}
 const n=abLv()?4:3,vrai=rint(0,n-1);ABF.bub.forEach((B,i)=>{B.on=i<n;B.vrai=i===vrai;B.g.visible=B.on;B.a=i/n*Math.PI*2});ABF.st='bulles';ABF.t=0;ABF.help=0;ABF.dit=false;ABM.g.visible=false}
const abBubHide=()=>ABF.bub.forEach(B=>{B.on=false;B.g.visible=false});
AB.fight={
 pos:()=>ABF.p,rad:()=>2.2,
 hint:()=>fight.mode==='stun'?'Vite, touche Abyssou : il rit trop pour s’enfuir !':fight.mode==='q'?'Réponds pour recharger ta lampe':fight.mode==='intro'?'Abyssou sort de sa grotte en faisant des bulles…':AB.fight.phases[fight.ph].hint,
 start(){AB.lair.openDoor();ABM.g.visible=true;ABM.g.scale.setScalar(1.1);ABF.p.copy(abHomeP());ABF.t=0;ABF.st='';abBubHide();
  say('Abyssou : « Blub, blub ! Tu veux la lampe ? Alors trouve-moi ! On joue à cache-cache ! »',true);ABM.talkT=3;MSFX.abBlub()},
 stun(on){},
 ouch(){ABM.sq=1.4;MSFX.abRire();burst(ABF.p.clone().add(abV(0,2,0)),0xff8fd8,40,7);floatText(pick(['Hi hi, ça chatouille !','Blub ! Touché !','Bloup !']),ABF.p.clone().add(abV(0,5,0)),'#ff8fd8')},
 upd(dt,t){
  if(fight.mode==='win')return;const E=ABM;
  if(fight.mode==='intro'){ABF.t+=dt;ABF.p.lerp(abG(...ABW.AR),Math.min(1,dt*1.1));E.g.visible=true;E.g.position.copy(ABF.p);E.g.rotation.y=Math.atan2(me.p.x-ABF.p.x,me.p.z-ABF.p.z);E.anim(dt,t,{talk:ABF.t<2,swim:1});
   if(Math.random()<dt*3)abBulle(E.g.position.clone().add(abV(0,3,0)),true);if(ABF.t>3.4){E.g.visible=false;burst(ABF.p.clone().add(abV(0,2,0)),0xc9f6ff,40,6);MSFX.abBlub();fightPhase()}return}
  if(fight.mode==='stun'||fight.mode==='q'){E.g.visible=true;E.yeuxSeuls(false);E.g.position.copy(ABF.p).add(abV(0,.6,0));E.anim(dt,t,{dizzy:1,laugh:1});E.g.rotation.y+=dt*1.5;abCamFade();return}},
 phases:[
  {intro:'Manche 1 : les bulles-cœurs ! Abyssou se cache dans une anémone. Regarde bien : ses bulles en forme de cœur montrent où il est ! Va le toucher.',hint:'Trouve l’anémone d’où sortent les bulles-cœurs',nope:'Trouve-le d’abord !',
   begin(){abCache()},again(){abCache()},
   strike(R){if(ABF.st!=='cache'||me.monHit)return false;const s=abSpotNear(R);if(!s)return false;me.monHit=true;if(s.i===ABF.spot)abTrouve('Trouvé ! Abyssou rit tellement qu’il ne peut plus bouger… Vite, touche-le !');else abVide(s);return true},
   upd(dt,t){if(ABF.st!=='cache')return;ABF.t+=dt;ABF.help+=dt;const p=abSpotP(ABF.spot);if(Math.random()<dt*[2.6,2,1.6][abLv()])abBulle(p.clone().add(abV((Math.random()-.5),2.2,(Math.random()-.5))),true);
    if(ABF.help>20&&!ABF.dit){ABF.dit=true;say('Regarde bien les bulles en forme de cœur : elles sortent de sa cachette !',true)}
    if(Math.hypot(me.p.x-p.x,me.p.z-p.z)<2.9)abTrouve('Trouvé ! Abyssou rit tellement qu’il ne peut plus bouger… Vite, touche-le !')}},
  {intro:'Manche 2 : la lampe ! Il fait tout noir, il ne fait plus de bulles. Mais ses yeux brillent un peu… Tourne-toi vers lui : ta lampe de cristal va l’éblouir !',hint:'Éclaire Abyssou avec ta lampe : tourne-toi vers ses yeux qui brillent',nope:'Éclaire-le d’abord avec ta lampe !',
   begin(){abCache();ABBEAM.visible=true},again(){abCache();ABBEAM.visible=true},
   strike(R){if(ABF.st!=='cache'||me.monHit)return false;const s=abSpotNear(R);if(!s)return false;me.monHit=true;if(s.i===ABF.spot)abTrouve('Trouvé ! Il est tout ébloui… Vite, touche-le !');else abVide(s);return true},
   upd(dt,t){if(ABF.st!=='cache')return;const E=ABM;ABF.t+=dt;ABF.help+=dt;const p=abSpotP(ABF.spot);
    // seuls ses yeux se voient, au-dessus de l'anémone
    E.g.visible=true;E.yeuxSeuls(true);E.g.position.copy(p).add(abV(0,.4+Math.sin(t*2)*.2,0));E.g.rotation.y=Math.atan2(me.p.x-p.x,me.p.z-p.z);E.anim(dt,t,{});
    if(ABF.t>[9,6.5,5][abLv()]){ABF.t=0;const n=ABW.SP.length;ABF.spot=(ABF.spot+1+rint(0,n-2))%n;ABF.p.copy(abSpotP(ABF.spot));ABF.lit=0;MSFX.abBlub();for(let i=0;i<5;i++)abBulle(p.clone().add(abV(0,1.5,0)),false)}
    const d=abV(p.x-me.p.x,0,p.z-me.p.z),L=d.length(),f=abV(Math.sin(me.yaw),0,Math.cos(me.yaw));
    if(L<11&&(L<2.5||d.normalize().dot(f)>.82))ABF.lit+=dt;else ABF.lit=Math.max(0,ABF.lit-dt*.5);
    if(ABF.lit>.5)abTrouve('Ouh ! Ça brille ! Abyssou est tout ébloui… Vite, touche-le !');
    else if(ABF.help>22&&!ABF.dit){ABF.dit=true;say('Cherche deux petits yeux qui brillent dans le noir, et tourne-toi vers eux !',true)}}},
  {intro:'Manche 3 : les bulles copies ! Abyssou s’est caché dans une bulle géante, avec des bulles qui lui ressemblent. Seule la sienne fait des bulles en forme de cœur. Touche la bonne !',hint:'Touche la bulle géante qui fait des cœurs',nope:'Trouve la bonne bulle !',
   begin(){ABBEAM.visible=true;abBullesGeantes()},again(){abBullesGeantes()},
   strike(R){if(ABF.st!=='bulles'||me.monHit)return false;let b=null,bd=1e9;for(const B of ABF.bub){if(!B.on)continue;const d=Math.hypot(B.g.position.x-me.p.x,B.g.position.z-me.p.z);if(d<R+2.4&&d<bd){bd=d;b=B}}
    if(!b)return false;me.monHit=true;
    if(b.vrai){ABF.p.copy(b.g.position).setY(H(b.g.position.x,b.g.position.z));abBubHide();burst(ABF.p.clone().add(abV(0,2,0)),0xc9f6ff,50,7);MSFX.pop();abTrouve('POP ! C’était la bonne bulle ! Abyssou rit aux éclats… Vite, touche-le !')}
    else{b.on=false;b.g.visible=false;MSFX.pop();burst(b.g.position.clone().add(abV(0,1.8,0)),0xc9f6ff,30,6);floatText('Plop ! Une bulle vide !',b.g.position.clone().add(abV(0,4,0)),'#9ff3ff')}return true},
   upd(dt,t){if(ABF.st!=='bulles')return;ABF.help+=dt;const sp=[.25,.35,.45][abLv()];
    for(const B of ABF.bub){if(!B.on)continue;B.a+=dt*sp;const p=abG(ABW.AR[0]+Math.sin(B.a)*8,ABW.AR[1]+Math.cos(B.a)*8,.3+Math.sin(t*1.5+B.i)*.4);B.g.position.copy(p);B.K.anim(dt,t,{swim:1});B.g.rotation.y=B.a+Math.PI/2;
     if(B.vrai&&Math.random()<dt*[2.4,1.8,1.4][abLv()])abBulle(p.clone().add(abV(0,3.6,0)),true);else if(!B.vrai&&Math.random()<dt*1.4)abBulle(p.clone().add(abV(0,3.6,0)),false)}
    if(ABF.help>22&&!ABF.dit){ABF.dit=true;say('Les bulles vides font des bulles rondes. La bulle d’Abyssou fait des cœurs !',true)}}}
 ],
 win(done){
  abBubHide();ABBEAM.visible=!!EU.sous;burst(ABF.p.clone().add(abV(0,2,0)),0xff8fd8,90,9);setTimeout(()=>bigText('Gagné !'),700);
  AB.s.friend=true;AB.s.date=today();SAVE.stars+=25;save();updHUD();
  say('Abyssou (tout doux) : « Blub… Pardon, chevalier. J’étais tout seul dans le noir. Avec la lampe, je voulais que quelqu’un vienne jouer avec moi ! »',true);setTimeout(()=>abRewardFilm(done),4800);
 }
};
AB.fightAsk=onOk=>abAsk(['c','sp','m'][fight.ph],'🔦 Recharge ta lampe : réponds juste !',onOk);
function abRewardFilm(done){
 const v=abV,E=ABM,K=abG(...ABW.AR),ld=abG(...ABW.LD),t0=()=>performance.now()/1000,KP=abG(ABW.AR[0]-4,ABW.AR[1]-4);let f1=0,f2=0;
 E.g.visible=true;E.yeuxSeuls(false);E.g.position.copy(K);E.g.scale.setScalar(1.1);me.p.copy(KP);me.v.set(0,0,0);hero.g.position.copy(KP);ABL.visible=true;
 playFilm([
  {d:6,on(){say('Abyssou rend la lampe de Bip… et lui fait plein de bulles en forme de cœur !',true)},
   upd(k,dt){const t=t0();E.anim(dt,t,{talk:1,laugh:k>.6});bip.position.copy(KP).add(v(1,2.3,1));const q=clamp((k-.2)/.3,0,1);ABL.position.lerpVectors(E.g.position.clone().add(v(.9,2.2,1.3)),bip.position.clone().add(v(.5,.1,.3)),q);
    if(q>=1&&!f1){f1=1;SFX.star();floatText('Ma lampe !',bip.position.clone().add(v(0,1.4,0)),'#ffe14d')}if(Math.random()<dt*5)abBulle(E.g.position.clone().add(v(0,3.4,1)),true);abBullesUpd(dt)},
   cam:k=>[K.clone().add(v(-3,3.5,-11)),K.clone().add(v(0,2.5,0))],snap:true},
  {d:5.5,on(){say('Et maintenant, Abyssou te ramène à la surface, sur son dos ! Accroche-toi !')},
   upd(k,dt){const t=t0();const p=K.clone().lerp(ld,Math.min(1,k*1.4)).add(v(0,k*k*18,0));E.g.position.copy(p);E.g.rotation.y=Math.atan2(ld.x-K.x,ld.z-K.z);E.anim(dt,t,{swim:1,laugh:1});
    hero.g.position.copy(p).add(v(0,3.2,0));bip.position.copy(p).add(v(1.4,3.6,0));ABL.position.copy(bip.position).add(v(.5,.1,.3));if(Math.random()<dt*10)abBulle(p.clone().add(v((Math.random()-.5)*2,1,-1.5)),Math.random()<.4);abBullesUpd(dt)},
   cam:k=>[ABM.g.position.clone().add(v(-9,2-k*3,-5)),ABM.g.position.clone().add(v(0,3,0))],snap:false},
  {d:6,on(){abSous(false);E.g.position.copy(ABTROU.position).add(v(0,-1.4,0));ABSUB.g.visible=true;MSFX.splash();say('SPLASH ! De retour sur la glace ! Et voici ton cadeau : le sous-marin bulle ! Il t’attend sous l’eau, près du trou, pour explorer l’océan quand tu veux.')},
   upd(k,dt){const t=t0(),T=ABTROU.position;E.anim(dt,t,{laugh:1});E.g.position.copy(T).add(v(0,-1.4+Math.min(1,k*3)*.6,0));hero.g.position.copy(T).add(v(3,0,2.5));bip.position.copy(T).add(v(4.2,2.3,1.5));ABL.position.copy(bip.position).add(v(.5,.1,.3));
    ABSUB.g.position.copy(T).add(v(-3.2,.4+Math.sin(t*2)*.15,1));ABSUB.helice.rotation.z+=dt*10;if(!f2&&k>.35){f2=1;SFX.crystal();burst(ABSUB.g.position.clone().add(v(0,1.5,0)),0xffc23d,50,6);floatText('🫧 Le sous-marin bulle !',ABSUB.g.position.clone().add(v(0,3,0)),'#ffe14d')}
    if(Math.random()<dt*4)abBulle(E.g.position.clone().add(v(0,3,1)),true);abBullesUpd(dt)},
   cam:k=>[ABTROU.position.clone().add(v(2-k*3,4,10)),ABTROU.position.clone().add(v(0,1,0))],snap:true}
 ],()=>{ABL.visible=false;abBullesClear();fight.on=false;AB.start();AB.lair.openDoor(true);const T=ABTROU.position;abPose(T.x+3,T.z+2.5);
  showFriendCard(AB,()=>showTeaser(AB.next,()=>{done();say('Abyssou est ton ami ! Plonge par le trou quand tu veux : ton sous-marin bulle t’attend sous la glace, et Abyssou aussi.')}))});
}

/* ---------- Interactions ---------- */
ITEMS.push({pos:()=>ABFOR.g.position,r:5,icon:'⛏️',label:'Forer',cond:()=>abTrial()===1&&!EU.sous&&!me.car&&!ABS.asking&&!fight.on,act:()=>abDrillHit()});
ITEMS.push({pos:()=>ABTROU.position,r:4.5,icon:'🤿',label:'Plonger',cond:()=>ABT.trou&&!EU.sous&&!me.car&&!fight.on&&!ABS.asking&&!film.on,act:()=>abPlonge()});
ITEMS.push({pos:()=>abV(ABW.LD[0],0,ABW.LD[1]),r:4,icon:'⬆️',label:'Remonter',cond:()=>EU.sous&&!me.car&&!fight.on&&!ABS.asking&&!ABS.ecoute,act:()=>abRemonte()});
// le cadeau : piloter le sous-marin bulle dans l'océan (le glisseur, habillé en sous-marin)
ITEMS.push({pos:()=>ABSUB.g.position,r:4.5,icon:'🫧',label:'Sous-marin',cond:()=>EU.sous&&AB.s.friend&&!me.car&&!fight.on&&!ABS.asking,act:()=>{
 car.p.copy(ABSUB.g.position).setY(H(ABSUB.g.position.x,ABSUB.g.position.z));me.yaw=Math.atan2(ABW.OC[0]-car.p.x,ABW.OC[1]-car.p.z);car.col.off=false;car.spd=0;car.air=false;mount(true);car.yaw=me.yaw;camYaw=me.yaw+Math.PI;ABS.sub=true;
 say('Glou glou ! Le sous-marin bulle démarre. Pousse vers où tu veux aller, le bouton Turbo fait foncer !')}});
ITEMS.push({pos:()=>ABM.g.position,r:6,icon:'🫧',label:'Abyssou',cond:()=>EU.sous&&!me.car&&!!AB.s.film&&!AB.s.friend&&!fight.on&&monSession(AB)===1.5,act:()=>{
 say(`Chut… Abyssou fait la sieste dans une grosse bulle, avec la lampe de Bip. Sa grotte s’ouvrira dans ${monWaitMin(AB)} minute${monWaitMin(AB)>1?'s':''}, ou à ta prochaine visite.`);MSFX.snore()}});
ITEMS.push({pos:()=>ABM.g.position,r:6,icon:'💞',label:'Bulles',cond:()=>EU.sous&&!me.car&&AB.s.friend&&!fight.on&&!tour.on&&ABM.g.visible,act:()=>{ABM.sq=1;ABM.talkT=2;MSFX.abBlub();
 for(let i=0;i<10;i++)setTimeout(()=>abBulle(ABM.g.position.clone().add(abV((Math.random()-.5)*2,3.4,1)),true),i*120);
 say(pick(['Abyssou : « Tu savais ? Mon océan contiendrait peut-être deux fois plus d’eau que tous les océans de la Terre ! »','Abyssou : « Blub ! Des bulles en forme de cœur, rien que pour toi ! »','Abyssou : « Au-dessus de moi, la glace est épaisse de plusieurs kilomètres ! »']),true)}});

/* ---------- Mise à jour ---------- */
AB.upd=(dt,t)=>{
 if(film.on)return;abBullesUpd(dt);ABD.cd=Math.max(0,ABD.cd-dt);const tr=abTrial();
 // la foreuse : la mèche tourne, la lumière change de couleur (un petit « ding » quand elle passe au vert)
 if(tr===1){ABD.t+=dt;const vert=abVert(),c=abCycle(),p=ABD.t%(c.r+c.j+c.v),col=vert?0x52f06b:p>c.r?0xffd23d:0xff5f7f;
  ABFOR.feu.material.color.setHex(col);ABFOR.halo.material.color.setHex(col);ABFOR.anneau.material.color.setHex(col);ABFOR.anneau.scale.setScalar(vert?1.1+Math.sin(t*14)*.06:1);
  if(vert&&!ABD.vert&&Math.hypot(me.p.x-ABW.DR[0],me.p.z-ABW.DR[1])<14)tone(1500,.08,'sine',.08,1);ABD.vert=vert;ABFOR.meche.rotation.y+=dt*(vert?9:3);ABFOR.meche.rotation.z*=.9}
 else{ABFOR.feu.material.color.setHex(0x52f06b);ABFOR.halo.material.color.setHex(0x52f06b);ABFOR.anneau.visible=false}
 if(tr===1&&!ABS.parle&&state==='play'&&!cut&&Math.hypot(me.p.x-ABW.DR[0],me.p.z-ABW.DR[1])<16){ABS.parle=true;say('Voici la foreuse de Bip ! Frappe-la avec ton épée, ou touche « Forer », quand sa lumière devient verte. Pas avant : elle aurait le hoquet !')}
 // des bulles-cœurs s'échappent de la fissure : Abyssou est juste dessous
 if(!EU.sous&&!AB.s.friend&&AB.s.film&&Math.random()<dt*.8){const T=ABTROU.position;abBulle(T.clone().add(abV((Math.random()-.5)*2,.3,(Math.random()-.5)*2)),true)}
 if(EU.sous){
  // on flotte un peu : la moitié de la pesanteur, et l'océan a un bord (« trop loin dans le noir »)
  if(!me.car&&!me.ground&&me.v.y<0)me.v.y+=GRAV*.45*dt;
  const P=me.car?car.p:me.p,dx=P.x-ABW.OC[0],dz=P.z-ABW.OC[1],d=Math.hypot(dx,dz);if(d>ABW.OR){P.x=ABW.OC[0]+dx/d*ABW.OR;P.z=ABW.OC[1]+dz/d*ABW.OR;if(me.car)car.spd*=.5;
   ABS.hT-=dt;if(ABS.hT<=0){ABS.hT=8;say('Trop loin dans le noir ! Reste près de la lumière.')}}else ABS.hT=Math.max(0,ABS.hT-dt);
  ABS.bT-=dt;if(ABS.bT<=0){ABS.bT=.35;abBulle(P.clone().add(abV((Math.random()-.5)*3,.5+Math.random()*2,(Math.random()-.5)*3)),false,{sz:.2+Math.random()*.25})}
  for(const k of ABW.kelp)k.rotation.z=Math.sin(t*1.3+k.userData.ph)*.2;
  for(const b of ABW.buoys){b.fl=Math.max(0,b.fl-dt*3);b.R.scale.setScalar(1+b.fl*.5);b.R.material.opacity=.25+b.fl*.7}
  if(ABS.sub){if(!me.car)ABS.sub=false;else{sp.g.visible=false;ABSUB.g.position.copy(car.p).add(abV(0,1.4,0));ABSUB.g.rotation.set(0,car.yaw,0);ABSUB.helice.rotation.z+=dt*(4+Math.abs(car.spd));if(Math.random()<dt*6)abBulle(ABSUB.g.position.clone().add(abV(-Math.sin(car.yaw)*2.4,0,-Math.cos(car.yaw)*2.4)),false)}}
  if(tr===2&&!ABE2.actif&&!ABS.asking&&state==='play'&&!cut&&Math.hypot(me.p.x-ABW.LT[0],me.p.z-ABW.LT[1])<24)ABE2.ouvre();
  if(tr===3&&!ABS.parle3&&state==='play'&&!cut){ABS.parle3=true;say('Les bouées sonar sont muettes ! Touche une bouée avec ton épée : elle va faire des sons. Compte-les bien !')}}
 if(ABE2.actif)ABE2.upd(dt,t);
 abKidsUpd(dt,t);
 if(fight.on&&fight.m===AB)return;const L=AB.lair,M=ABM;if(!AB.s.friend)L.setSlots(monCrys(AB));L.glow.material.opacity=.18+Math.sin(t*3)*.08;
 M.g.visible=EU.sous&&!!AB.s.film;if(!M.g.visible)return;M.yeuxSeuls(false);
 const near=me.p.distanceTo(M.g.position)<30,se=monSession(AB),c=abHomeP();
 if(AB.s.friend){const a=t*.4;M.g.position.copy(c).add(abV(Math.sin(a)*4,.8,Math.cos(a)*4));M.g.rotation.y=a+Math.PI/2;M.anim(dt,t,{swim:1,laugh:near&&Math.sin(t*.7)>.6});if(near&&Math.random()<dt*1.5)abBulle(M.g.position.clone().add(abV(0,3.4,0)),true)}
 else{M.g.position.copy(c).add(abV(0,.4,0));
  if(se===1.5){M.anim(dt,t,{});if(near&&Math.random()<dt*.3){MSFX.snore();floatText('Z z z…',M.g.position.clone().add(abV(0,5,0)),'#fff')}}
  else{M.g.rotation.y=Math.sin(t*.5)*.8;M.anim(dt,t,{talk:Math.sin(t*.9)>.7});if(near&&Math.random()<dt*1.2)abBulle(M.g.position.clone().add(abV(0,3.4,1)),true)}}
 if(AB.s.film&&!AB.s.friend&&EU.sous&&state==='play'&&!cut&&se===2&&!abKidNext()&&!ABS.asking&&!ABW.kids.some(k=>k.st==='fly'||k.st==='ask')&&Math.hypot(me.p.x-ABW.AR[0],me.p.z-ABW.AR[1])<12)fightStart(AB);
};

/* ---------- Boss du jour : Abyssou rejoint les boss d'Europe (à tour de rôle avec le Professeur Tourbillon) ---------- */
AB.daily={n:'Abyssou',e:'🫧',ball:0x7fe3ff,
 hello:'Abyssou sort du trou : « Boss du jour ! Blub, blub ! » Touche-le quand il a le tournis !',
 stun:['Abyssou a le tournis ! Vite, touche-le !','Il rit trop pour bouger ! Maintenant !','Plein de bulles-cœurs : vas-y !'],win:'Abyssou fait une pluie de bulles-cœurs : « Bravo, chevalier ! »',
 hitT:'Touche Abyssou, il a le tournis !',waitT:'Abyssou : attends qu’il ait le tournis',goT:'Va jouer avec Abyssou, le boss du jour',stepT:'Bats Abyssou, le boss du jour : touche-le quand il a le tournis',
 G:null,make(){if(!this.G){const E=makeAbyssou();E.g.scale.setScalar(.7);this.G=E}return this.G},
 upd(dt,t,phase){const E=this.G;if(!E)return;E.anim(dt,t,{dizzy:phase==='dizzy',laugh:phase==='dizzy',talk:phase!=='dizzy'&&Math.sin(t*2)>.5,swim:1});
  if(phase==='spin')E.g.rotation.y+=dt*9;else E.g.rotation.y=Math.atan2(me.p.x-tm.p.x,me.p.z-tm.p.z)}};
jeuTest({ABT,ABW,ABF,ABS,ABD,EU,get ABM(){return ABM},get ABE2(){return ABE2},get abTrial(){return abTrial()},abCalc,abSonar,abMeduses,abDrillHit,abVert,abPlonge,abRemonte,abSous,abEcoute,abCatch,abAsk,abCache});
