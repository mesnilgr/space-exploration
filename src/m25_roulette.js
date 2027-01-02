/* ================= JOUR 25 : ROULETTE, LE MONSTRE DE LA CHANCE (Jupiter, la station Nimbus) =================
   Personnage original : Roulette, une grande roue de la chance vivante, à six parts de couleur, avec un visage rond au milieu,
   un nœud papillon rouge, une flèche rouge sur la tête (elle fait « tic, tic, tic » quand la roue tourne), deux petites jambes
   et des gants blancs. Il adore les jeux… mais il perd tout le temps !
   Gag : il joue à pile ou face contre Bip… et perd trois fois de suite. Vexé, il tourne sur lui-même de plus en plus vite,
   a le tournis et tombe sur les fesses (BOING !). Puis il chipe le dé porte-bonheur de Bip et file dans sa grotte en roulant.
   Le lieu : src/l02_jupiter.js (la station Nimbus, inventée ; Jupiter est vraie). Il vient après Aimantor.
   Session 1 : trois épreuves qui font revenir ce qui a été raté (roQ : d'abord un mot ou un calcul raté cette semaine,
   avec les mêmes moteurs que le Défi du Sablier ; sinon une question au niveau de l'enfant) :
     🎡 la grande roue des révisions (pas un gabarit) : on frappe la roue, elle tourne (tic, tic, tic…) et s'arrête sur
        « abc » (un mot), « 1+2 » (un calcul) ou une étoile (3 étoiles, et on relance) ; après chaque question, Roulette
        pousse la roue qui roule plus loin : il faut la rattraper
     🎲 les dés qui rebondissent (gabarit 'compter') : toucher tous les dés, puis compter (à 5-6 ans combien de dés,
        à 7-8 ans la somme des dés, dès 9 ans des dés pareils : une multiplication)
     🥤 le jeu des gobelets (pas un gabarit) : Roulette cache l'étoile de Bip sous un gobelet et les mélange ;
        on frappe le bon gobelet… et Roulette perd encore (« C'est pas juste ! ») ; jamais de punition
   Session 2 : trois Dédés (ses petits dés qui sautillent) à attraper (une question chacun), puis le combat en 3 phases :
     1. il roule : il roule en rond à toute vitesse ; on le frappe quand il freine et s'arrête
     2. les dés : il lance des dés (cercles rouges : ils font juste rebondir) ; frapper un dé tombé le renvoie sur lui
     3. la roue : la roue de son ventre tourne ; frapper quand la part dorée passe sous sa flèche
     La question qui recharge l'épée, c'est la roue qui la tire : un mot ou un calcul (d'abord un raté de la semaine).
   Récompense : la roue de la chance, un tour gratuit par jour, sur toutes les planètes (bouton dans le Bestiaire) :
   la roue donne des étoiles, puis une question de révision ; juste du premier coup, elles comptent double.
   Vrai fait : Jupiter a la journée la plus courte du système solaire, environ 9,9 heures (page « Jupiter Facts » de la NASA,
   science.nasa.gov/jupiter/facts, relue le 2 janvier 2027). Et pour la mémoire : on apprend mieux en étalant ses révisions
   dans le temps qu'en révisant tout d'un coup ; Hermann Ebbinghaus l'a étudié le premier, dans un livre de 1885
   (article « Spacing effect », Wikipédia en anglais, relu le 2 janvier 2027). */

/* ---------- Bruitages ---------- */
Object.assign(MSFX,{
 roTic:()=>{tone(1900,.03,'square',.07,1)},
 roDing:()=>{tone(1568,.5,'sine',.16,1);tone(2093,.6,'sine',.1,1,.08)},
 roRoule:()=>{noise(.45,.08,900);tone(150,.4,'triangle',.08,.8)},
 roBouh:()=>{sweep('sawtooth',[320,190,120],[.25,.6],.12,[900,500,300])}
});

/* ---------- La fiche (le noyau sait qu'il attend sur Jupiter grâce à « apres ») ---------- */
const RO=addMonster({id:'roulette',day:25,planet:'jupiter',apres:'aimantor',appel:'« Tic, tic, tic… DING ! » Sur la station Nimbus, une grande roue tourne toute seule.',
 n:'Roulette',e:'🎡',where:'Jupiter · la station Nimbus',crysC:0xffc23d,crysE:'🎡',
 fact:'Jupiter est la planète qui tourne le plus vite sur elle-même : sa journée, la plus courte du système solaire, dure environ 10 heures.',
 reward:'la roue de la chance 🎡 : un tour de roue gratuit chaque jour, dans ton Bestiaire, sur toutes les planètes',
 next:{id:'fouillis',e:'🧚',where:'Mars · ta base',txt:'Hi hi hi ! Sur Mars, quelqu’un a posé une plante sur la tête d’un robot… Qui met tout ce bazar dans ta base ? C’est Fouillis, le farfadet !'}});
RO.s.tr=Object.assign({r:0,e2:0,g:0,kid:[false,false,false]},RO.s.tr||{});

/* ---------- Les questions de révision : d'abord ce qui a été raté cette semaine ---------- */
// (les mêmes moteurs que le Défi du Sablier : spDefi pour les mots, la liste des calculs ratés pour le calcul)
// Aux plus jeunes (école des lettres), pas de mot imposé : askQ pose sa carte de lettres.
const roUsed=new Set();
function roQ(kind,title){const o={kind,easy:false,title};let r=null;
 if(kind==='sp'){if(spLv()===2){const x=spDefi(6).find(d=>d.flash&&!roUsed.has(d.m.w));if(x){roUsed.add(x.m.w);r=[x.m.w,x.m.e||'',null];Object.assign(r,{lv:2,m:x.m,flash:true,why:'rev',isNew:false})}}}
 else{const t=dayIdx(),a=AGE(),R=mRevS().filter(x=>t-x[3]<=7&&t>=x[3]&&!(x[5]>a)&&!roUsed.has(x[0])).reverse();
  if(R.length){const x=R[0];roUsed.add(x[0]);r={txt:x[0],ans:x[1],say:x[2],cid:x[4],rev:true};r.opts=mOptions(r)}}
 if(r){o[kind==='sp'?'w':'M']=r;Object.assign(o,{intro:'🎡 La roue fait revenir une question que tu avais ratée. Cette fois, tu vas l’avoir !'})}return o}

/* ---------- Récompense : la roue de la chance, un tour gratuit par jour, partout (bouton du Bestiaire) ---------- */
// six parts, du haut dans le sens des aiguilles d'une montre ; les étoiles gagnées (doublées si la question est juste du premier coup)
const RO_LOTS=[3,5,2,8,4,10];
function roRoue(back){
 const libre=SAVE.roue!==today(),par=RO_LOTS.map((n,i)=>`<b style="position:absolute;left:50%;top:50%;transform-origin:0 0;transform:rotate(${i*60+30}deg) translate(-50%,-92px);font:800 19px sans-serif;color:#fff;text-shadow:0 1px 3px #000">${n}⭐</b>`).join('');
 const m=openModal(`<div class="card"><div class="ctop"><span class="tag">🎡 La roue de Roulette</span><button class="x" id="rX">✕</button></div>
  <h2>${libre?'Ton tour de roue gratuit !':'Tu as déjà tourné la roue aujourd’hui'}</h2>
  <div style="position:relative;width:230px;height:246px;margin:4px auto"><div style="position:absolute;left:50%;top:-4px;transform:translateX(-50%);font-size:28px;z-index:2">🔻</div>
  <div id="rW" style="position:absolute;left:5px;top:20px;width:220px;height:220px;border-radius:50%;border:6px solid #ffc23d;box-sizing:border-box;background:conic-gradient(#e23b4e 0 60deg,#3d7bff 0 120deg,#e0a800 0 180deg,#2fae55 0 240deg,#9b59e0 0 300deg,#ff7a2f 0 360deg)">${par}</div></div>
  <p class="instr" id="rT">${libre?'Tourne la roue ! Ensuite, une question de révision : juste du premier coup, tes étoiles comptent double.':'Reviens demain pour un nouveau tour !'}</p>
  <div class="btns">${libre?'<button class="btn main" id="rGo">Tourner !</button>':''}</div></div>`,'roue');
 speak(libre?'Ton tour de roue gratuit ! Tourne la roue.':'Tu as déjà tourné la roue aujourd’hui. Reviens demain !');
 m.querySelector('#rX').onclick=()=>{SFX.tap();closeModal();back&&back()};
 const go=m.querySelector('#rGo');if(!go)return;
 go.onclick=()=>{go.disabled=true;SFX.tap();SAVE.roue=today();save();const k=rint(0,5),n=RO_LOTS[k],W=m.querySelector('#rW');
  W.style.transition='transform 3.6s cubic-bezier(.15,.85,.25,1)';W.style.transform=`rotate(${1800-(k*60+30)}deg)`;
  const tic=d=>{if(d>520||!W.isConnected)return;MSFX.roTic();setTimeout(()=>tic(d*1.13),d)};tic(55);
  setTimeout(()=>{if(!W.isConnected)return;MSFX.roDing();const t=`${n} étoiles ! Maintenant, une question de révision : juste du premier coup, et elles comptent double !`;m.querySelector('#rT').textContent=t;speak(t);
   setTimeout(()=>{if(!W.isConnected)return;closeModal();askQ(Object.assign(roQ(Math.random()<.5?'sp':'m','🎡 La roue de Roulette'),{done:first=>{const g=first?n*2:n;SAVE.stars+=g;save();updHUD();SFX.star();toast(`🎡 +${g} ⭐`);
    say(first?`Du premier coup ! Tu gagnes ${g} étoiles.`:`Bravo ! Tu gagnes ${g} étoiles.`);if(state==='menu')showMenu()}}))},3000)},3800)};
}
BEST_BTNS.push({id:'bRoue',lab:'🎡 Mon tour de roue',cond:()=>RO.s.friend,act:()=>roRoue(showBestiaire)});
// une fois par partie, Bip rappelle le tour gratuit du jour (sur toutes les planètes)
let roDit=false;
RO.always=()=>{if(roDit||!RO.s.friend||SAVE.roue===today()||state!=='play'||cut||fight.on)return;roDit=true;setTimeout(()=>say('Roulette t’offre ton tour de roue gratuit du jour ! Ouvre ton Bestiaire 🐾 pour le jouer.'),5000)};
jeuTest({RO,roQ,roRoue,RO_LOTS});
//==== LIEU jupiter ==== tout ce qui suit n’est chargé que sur la station Nimbus ; au-dessus : ce qui sert partout (fiche, cadeau)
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
// les places (zones plates de la fiche) : T1 la grande roue, T2 les dés, T3 les gobelets, FV le film (près de la Comète),
// LR2 son repaire, AR l'arène devant le repaire
const ROW={T1:[-95,-75],T2:[100,-75],T3:[-45,100],FV:[22,-26],LR2:[134,64],AR:[112,52],kids:[],cups:[],des:[]};
const ROT=RO.s.tr;
const ROS={asking:false,parle:0};
const RO_SEG=['sp','m','star','sp','m','star'];// la grande roue : abc (un mot), 1+2 (un calcul), ★ (3 étoiles, on relance)
const ROR={rot:0,r0:0,r1:0,t:0,spin:false,seg:-1,star:false,p:null,mv:null,yaw:0};// la grande roue (épreuve 1)
const ROC={st:'',t:0,k:0,sw:[],star:0,miss:0,pick:-1,t0:0};// les gobelets (épreuve 3)
const ROF={p:roV(0,0,0),st:'',t:0,k:0,miss:0,a:0,rT:0,cT:0,vu:false};
const roTrial=()=>!RO.s.film||RO.s.friend?0:!RO.s.crys[0]?1:!RO.s.crys[1]?2:!RO.s.crys[2]?3:0;
const roLv=()=>AGE()<=6?0:AGE()<=8?1:2;
const RO_PART=Math.PI/3;
// la part qui est sous la flèche du haut quand la roue a tourné de « a » (sens inverse des aiguilles d'une montre)
const roSegA=a=>Math.floor((((a%(2*Math.PI))+2*Math.PI)%(2*Math.PI))/RO_PART)%6;
// l'angle où s'arrêter pour tomber au milieu de la part k, après au moins trois tours complets
const roCible=(a0,k)=>a0-(((a0%(2*Math.PI))+2*Math.PI)%(2*Math.PI))+2*Math.PI*4+(k+.5)*RO_PART;
// la part choisie : une étoile de temps en temps (jamais deux fois de suite), sinon le genre de question voulu
function roTire(kind,etoile){const s=[];RO_SEG.forEach((x,i)=>{if(x===(etoile?'star':kind))s.push(i)});return s[rint(0,s.length-1)]}
// une question d'épreuve, au niveau normal de l'enfant (d'abord un raté de la semaine)
function roAsk(kind,title,done){ROS.asking=true;
 askQ(Object.assign(roQ(kind,title),{done:first=>{ROS.asking=false;SAVE.stars+=first?3:1;updHUD();done&&done(first)}}))}

/* ---------- 🎲 Les dés qui rebondissent : les manches (sans image : essais dans tests/roulette.test.mjs) ---------- */
function roCompte(lv,i){
 if(lv===0){const n=[3,4,5][i]+rint(0,1);return{bornes:Array.from({length:n},()=>({lab:'🎲'})),M:{txt:'Combien de dés ?',say:'Combien de dés as-tu touchés ?',ans:n,full:`Tu as touché ${n} dés !`,cid:'ext'}}}
 if(lv===1){const n=i?3:2,v=Array.from({length:n},()=>rint(1,6)),s=v.reduce((a,b)=>a+b,0);
  return{bornes:v.map(x=>({lab:'🎲 '+x})),M:{txt:v.join(' + ')+' = ?',say:`Combien font tous les dés ensemble ? ${v.join(' plus ')} ?`,ans:s,full:`${v.join(' plus ')}, ça fait ${s} !`,cid:'ext'}}}
 const n=[3,4,5][i],k=rint(2,6);
 return{bornes:Array.from({length:n},()=>({lab:'🎲 '+k})),M:{txt:`${n} × ${k} = ?`,say:`Il y a ${n} dés qui montrent ${k} chacun. Combien en tout ?`,ans:n*k,full:`${n} fois ${k}, ça fait ${n*k} !`,cid:'ext'}}}
// 🥤 les gobelets : la suite des échanges (deux places différentes à chaque fois)
function roEchanges(lv,i){const n=[[2,3,3],[3,4,5],[4,5,6]][lv][i],s=[];for(let j=0;j<n;j++){const a=rint(0,2);let b;do{b=rint(0,2)}while(b===a);s.push([a,b])}return s}
const roSwapD=(lv,i)=>[1.15,.9,.7][lv]-i*.06;

/* ---------- Les modèles ---------- */
// une texture de roue : six parts de couleur et leurs étiquettes (le haut de l'image est le haut de la roue)
function roTex(labs,cols){const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');
 for(let i=0;i<6;i++){x.beginPath();x.moveTo(128,128);x.arc(128,128,126,-Math.PI/2+i*RO_PART,-Math.PI/2+(i+1)*RO_PART);x.closePath();x.fillStyle=cols[i];x.fill();x.strokeStyle='#fff6d0';x.lineWidth=4;x.stroke()}
 x.fillStyle='#fff';x.font='bold 30px sans-serif';x.textAlign='center';x.textBaseline='middle';
 labs.forEach((l,i)=>{const a=-Math.PI/2+(i+.5)*RO_PART;x.save();x.translate(128+Math.cos(a)*84,128+Math.sin(a)*84);x.rotate(a+Math.PI/2);x.fillText(l,0,0);x.restore()});
 return new THREE.CanvasTexture(c)}
const RO_COLS=['#e23b4e','#3d7bff','#e0a800','#2fae55','#9b59e0','#ff7a2f'];
function makeRoulette(o={}){
 const g=new THREE.Group(),B=new THREE.Group();g.add(B);
 const gold=lam(0xffc23d,{emissive:0x5a3a00}),blanc=lam(0xffffff,{emissive:0x8a8a8a}),noir=lam(0x141418),rouge=lam(0xe23b4e,{emissive:0x400a10});
 // la roue du ventre : elle tourne ; sa part 0 est dorée (le bon moment de la phase 3)
 const W=new THREE.Group();W.position.y=3.4;B.add(W);
 const cols=RO_COLS.slice();cols[0]='#ffd23d';
 mesh(new THREE.CircleGeometry(2.3,36),new THREE.MeshLambertMaterial({map:roTex(['★','1','2','3','4','5'],cols),emissive:0x221100,side:THREE.DoubleSide}),0,0,0,W);
 mesh(new THREE.TorusGeometry(2.3,.22,8,40),gold,0,3.4,0,B);
 for(let i=0;i<12;i++){const a=i/12*Math.PI*2;mesh(new THREE.SphereGeometry(.13,6,5),blanc,Math.sin(a)*2.3,3.4+Math.cos(a)*2.3,.2,B)}
 // le visage, au milieu (il ne tourne pas)
 mesh(new THREE.CircleGeometry(.95,24),blanc,0,3.4,.08,B);
 const eyes=[-1,1].map(s=>{mesh(new THREE.SphereGeometry(.27,12,10),blanc,.36*s,3.62,.22,B);const p=mesh(new THREE.SphereGeometry(.13,8,6),noir,.36*s,3.62,.45,B);return{p,s}});
 const bouche=mesh(new THREE.SphereGeometry(.2,10,6),noir,0,3.08,.22,B);bouche.scale.set(1.4,.5,.4);
 for(const s of[-1,1])mesh(new THREE.ConeGeometry(.28,.5,4),rouge,.27*s,2.35,.3,B).rotation.z=s*Math.PI/2;
 // la flèche rouge sur la tête : elle montre la part gagnante (tic, tic, tic)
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
// le dé porte-bonheur de Bip (doré), et les Dédés (petits dés qui sautillent)
function makeDe(col=0xffc23d,s=1,yeux=false){const g=new THREE.Group();mesh(new THREE.BoxGeometry(s,s,s),lam(col,{emissive:col===0xffc23d?0x5a3a00:0x222222}),0,0,0,g);
 const pt=lam(col===0xffc23d?0x5a2a00:0x141418);for(const[x,y]of[[-.25,.25],[.25,-.25],[0,0]])mesh(new THREE.SphereGeometry(.09*s,6,5),pt,x*s,y*s,.5*s,g);
 for(const[x,z]of[[-.25,-.25],[.25,.25]])mesh(new THREE.SphereGeometry(.09*s,6,5),pt,x*s,.5*s,z*s,g);
 if(yeux)for(const k of[-1,1]){mesh(new THREE.SphereGeometry(.14*s,8,6),lam(0xffffff,{emissive:0x888888}),.2*k*s,.15*s,.52*s,g);mesh(new THREE.SphereGeometry(.07*s,6,5),lam(0x141418),.2*k*s,.15*s,.62*s,g)}
 return g}
// un gobelet (ouvert en bas) et l'étoile de Bip
function makeGobelet(){const g=new THREE.Group();const m=new THREE.MeshLambertMaterial({color:0xe23b4e,emissive:0x3a0a10});// (une matière à lui : le bon gobelet peut briller)
 mesh(new THREE.CylinderGeometry(.75,1.05,1.9,16,1,true),m,0,.95,0,g);
 mesh(new THREE.CircleGeometry(.75,16),m,0,1.9,0,g).rotation.x=-Math.PI/2;mesh(new THREE.TorusGeometry(1.02,.08,6,18),lam(0xffc23d),0,.05,0,g).rotation.x=Math.PI/2;return g}
// la grande roue des révisions : un pied, la roue qui tourne et sa flèche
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

/* ---------- Le décor ---------- */
let ROM=null,RODE=null,ROGR=null,ROE2=null,ROST=null,ROTAB=null;
{
 ROGR=makeGrandeRoue();ROGR.g.position.copy(roG(...ROW.T1));scene.add(ROGR.g);ROGR.g.visible=false;ROR.p=ROW.T1.slice();
 // la table des gobelets et les trois gobelets
 {const c=roG(...ROW.T3);ROTAB=mesh(new THREE.BoxGeometry(12,.35,3.4),lam(0x3d7bff,{emissive:0x0a1a40}),c.x,c.y+.18,c.z,null);scene.add(ROTAB);ROTAB.visible=false}
 ROW.cups=[0,1,2].map(i=>{const G=makeGobelet();scene.add(G);G.visible=false;return{G,i,slot:i,y:0}});
 ROST=new THREE.Mesh(starGeo,starMat);ROST.scale.setScalar(.7);scene.add(ROST);ROST.visible=false;
 {const f=Math.atan2(ROW.AR[0]-ROW.LR2[0],ROW.AR[1]-ROW.LR2[1]);RO.lair=ROW.lair=makeLair(ROW.LR2[0],ROW.LR2[1],f,0xffc23d)}
 ROM=makeRoulette();scene.add(ROM.g);ROM.g.visible=false;
 RODE=makeDe(0xffc23d,.9);scene.add(RODE);RODE.visible=false;
 // les trois Dédés (session 2)
 ROW.kids=[0,1,2].map(i=>{const g=makeDe([0xffffff,0xffe0f0,0xe0f4ff][i],1.1,true);g.visible=false;scene.add(g);return{g,i,a:i*2.1,st:'run',t:0,dir:1}});
 // 🎲 les dés qui rebondissent (gabarit 'compter')
 ROE2=gabEpreuve({mode:'compter',centre:ROW.T2,rayon:7,n:3,nom:'Les dés qui rebondissent',icone:'🎲',couleur:0xffc23d,fait:()=>ROT.e2,note:i=>{ROT.e2=i+1},
  fin:()=>{say('Bien compté ! Et le dernier dé se casse en deux… un cristal était caché dedans !');const p=me.p.clone().add(roV(0,2.5,0));
   setTimeout(()=>monGiveCrystal(RO,1,p,'Épreuve 3 : le jeu des gobelets. Suis le rayon jusqu’à la table bleue !'),1300)},
  manche:i=>{const C=roCompte(roLv(),i);return{bornes:C.bornes,consigne:i===0?'Roulette a fait tomber ses dés partout ! Touche-les tous avec ton épée, puis compte bien.':'Encore des dés ! Touche-les tous, puis compte.',court:'touche tous les dés, puis compte',question:{kind:'m',M:C.M,title:'🎲 Les dés qui rebondissent'}}}});
}
// occupé seulement pendant une question, pendant que la grande roue tourne (4 s) ou que les gobelets se mélangent (quelques secondes)
RO.busy=()=>ROS.asking||ROR.spin||(['show','mix','rev'].includes(ROC.st)&&performance.now()-ROC.t0<20000)||!!(ROE2&&ROE2.occupe());

/* ---------- Le film d'annonce (~21 s) ---------- */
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
     if(j!==lance){lance=j;SFX.tap()}if(f>.9&&vol<=j){vol=j+1;SFX.star();floatText('Bip gagne !',B0.clone().add(v(0,1.4,0)),'#9ff3ff');MSFX.roBouh();E.talkT=1}
     E.anim(dt,t,{talk:1})}
    else{piece.visible=false;const q=(k-.66)/.34;E.g.rotation.y+=dt*(4+q*18);E.anim(dt,t,{spin:10+q*30,assis:q>.8,dizzy:q>.8});if(q>.8&&!boing){boing=1;SFX.boing();camShake=.3;floatText('BOING !',E.g.position.clone().add(v(0,6,0)),'#ffd23d')}}
    bip.position.copy(B0);RODE.position.copy(bip.position).add(v(.9,-.6,.4))},
   cam:k=>[C.clone().add(v(-11,5,-3)),C.clone().lerp(B0,.35).add(v(0,2.5,0))],snap:true},
  {d:5,on(){say('Hé ! Il prend mon dé porte-bonheur ! Roulette file dans sa grotte en roulant, tout là-bas. Il faut le suivre !');SFX.star()},
   upd(k,dt){const t=t0(),L=ROW.lair;
    if(k<.35){E.anim(dt,t,{talk:1,up:1});const q=clamp(k/.3,0,1);RODE.position.lerpVectors(B0.clone().add(v(.9,-.6,.4)),E.g.position.clone().add(v(2.5,2.4,.6)),q)}
    else{const q=(k-.35)/.65;E.g.position.copy(C).lerp(roG(C.x+14,C.z+12),q);E.g.rotation.y=Math.atan2(L.x-C.x,L.z-C.z)+Math.PI/2;E.anim(dt,t,{spin:-12});RODE.position.copy(E.g.position).add(v(0,6.6,0));if(Math.random()<dt*5)MSFX.roTic()}
    bip.position.copy(B0)},
   cam:k=>[C.clone().add(v(-13,6,-6)),E.g.position.clone().add(v(0,3,0))],snap:false}
 ],()=>{scene.remove(piece);RODE.visible=false;RO.s.film=true;save();RO.start();updCam(0,true);setObjective();
  setTimeout(()=>say('Épreuve 1 : la grande roue des révisions ! Frappe la roue avec ton épée : elle choisit ta question. Les questions que tu avais ratées reviennent, pour les réussir cette fois !'),800)});
}
RO.intro=()=>roIntro();

/* ---------- Placement selon l'avancée ---------- */
const roHomeP=()=>{const L=ROW.lair;return roG(L.front[0]-L.fwd.z*7,L.front[1]+L.fwd.x*7)};
// pendant le jeu des gobelets, Roulette est derrière la table
const roTableP=()=>roG(ROW.T3[0],ROW.T3[1]-4.2);
function roCupX(s){return ROW.T3[0]+(s-1)*3.6}
RO.start=()=>{
 ROS.asking=false;ROS.parle=0;ROR.spin=false;ROR.mv=null;ROC.st='';if(fight.on&&fight.m===RO)return;
 ROW.kids.forEach(k=>{k.st=ROT.kid[k.i]?'gone':'run';k.g.visible=false});
 ROGR.g.position.copy(roG(...ROR.p));ROW.cups.forEach(c=>{c.slot=c.i;c.y=0});roDesOff();
 ROM.g.visible=false;ROM.g.scale.setScalar(1);ROM.g.position.copy(roHomeP());
 const L=RO.lair;L.setSlots(monCrys(RO));if(RO.s.friend||monSession(RO)===2)L.openDoor(true);else L.close();
};

/* ---------- 🎡 Épreuve 1 : la grande roue des révisions ---------- */
function roSpin(){
 if(ROR.spin||ROR.mv)return;const n=ROT.r,kind=['m','sp','m'][n],et=!ROR.star&&Math.random()<.25;
 ROR.seg=roTire(kind,et);ROR.r0=ROR.rot;ROR.r1=roCible(ROR.rot,ROR.seg)+(Math.random()-.5)*RO_PART*.5;ROR.t=0;ROR.spin=true;
 SFX.hit();bigText('Ça tourne !');say('La roue tourne… tic, tic, tic… Où va-t-elle s’arrêter ?')}
function roSpinUpd(dt){
 const D=ROGR.D;if(!ROR.spin){D.rotation.z=ROR.rot;return}ROR.t+=dt;const k=Math.min(1,ROR.t/3.6),e=1-Math.pow(1-k,3);
 const a=ROR.r0+(ROR.r1-ROR.r0)*e;if(roSegA(a)!==roSegA(ROR.rot))MSFX.roTic();ROR.rot=a;D.rotation.z=a;
 if(k<1)return;ROR.spin=false;MSFX.roDing();const kind=RO_SEG[roSegA(ROR.rot)],P=ROGR.g.position.clone().add(roV(0,7.5,0));
 if(kind==='star'){ROR.star=true;SAVE.stars+=3;updHUD();SFX.star();burst(P,0xffd23d,40,6);floatText('★ +3 étoiles !',P,'#ffd23d');say('Une étoile ! Trois étoiles pour toi… et tu relances la roue !');return}
 ROR.star=false;const n=ROT.r;floatText(kind==='sp'?'abc : un mot !':'1+2 : un calcul !',P,'#fff');
 say(kind==='sp'?'La roue a choisi : un mot !':'La roue a choisi : un calcul !');
 setTimeout(()=>roAsk(kind,`🎡 La grande roue ${n+1}/3`,()=>{ROT.r=n+1;save();setObjective();
  if(ROT.r<3){roPousse();return}
  say('Trois questions réussies ! La grande roue fait DING, DING, DING… et un cristal tombe de sa flèche !');const p=ROGR.g.position.clone().add(roV(0,3,2));
  setTimeout(()=>monGiveCrystal(RO,0,p,'Épreuve 2 : les dés qui rebondissent. Suis le rayon !'),1200)}),900)}
// Roulette pousse la roue : elle roule plus loin sur le pont, il faut la rattraper
function roPousse(){const[x0,z0]=ROR.p;let x,z;do{const a=Math.random()*6.28,r=6+Math.random()*7;x=ROW.T1[0]+Math.sin(a)*r;z=ROW.T1[1]+Math.cos(a)*r}while(Math.hypot(x-x0,z-z0)<8);
 ROR.mv={x0,z0,x,z,t:0,d:Math.hypot(x-x0,z-z0)};ROGR.g.rotation.y=Math.atan2(-(z-z0),x-x0);MSFX.roRoule();
 say('Hop ! Roulette a poussé la roue : elle roule plus loin ! Rattrape-la et frappe-la encore.')}
function roRoueUpd(dt,t){
 const on=roTrial()===1||RO.s.friend;ROGR.g.visible=on;if(!on)return;roSpinUpd(dt);ROGR.rond.visible=roTrial()===1&&!ROR.spin&&!ROR.mv&&!ROS.asking;
 ROGR.rond.scale.setScalar(1+Math.sin(t*5)*.06);
 if(ROR.mv){const M=ROR.mv;M.t+=dt;const k=Math.min(1,M.t/2.4),e=k*(2-k),x=M.x0+(M.x-M.x0)*e,z=M.z0+(M.z-M.z0)*e;
  // elle roule : elle tourne sur son axe autant que le chemin fait (rayon 2,6 m)
  const avant=ROGR.g.position.clone();ROGR.g.position.copy(roG(x,z));ROR.rot-=avant.distanceTo(ROGR.g.position)/2.6;ROGR.D.rotation.z=ROR.rot;
  if(k>=1){ROR.p=[M.x,M.z];ROR.mv=null;save()}return}
 // au repos, elle se tourne doucement vers le chevalier (on lit toujours ses parts)
 if(!ROR.spin){const a=Math.atan2(me.p.x-ROGR.g.position.x,me.p.z-ROGR.g.position.z);let d=a-ROGR.g.rotation.y;d=Math.atan2(Math.sin(d),Math.cos(d));ROGR.g.rotation.y+=d*Math.min(1,dt*2)}}

/* ---------- 🥤 Épreuve 3 : le jeu des gobelets ---------- */
const roCupStar=()=>ROW.cups[ROC.star];
function roCupsShow(on){ROTAB.visible=on;for(const c of ROW.cups)c.G.visible=on}
function roCupPos(c){return roG(roCupX(c.slot),ROW.T3[1],.35+c.y)}
function roManche(){if(ROC.st)return;ROC.st='show';ROC.t=0;ROC.t0=performance.now();ROC.star=rint(0,2);ROC.sw=roEchanges(roLv(),ROT.g);ROC.k=0;ROC.pick=-1;
 ROW.cups.forEach(c=>{c.y=0});ROM.talkT=2;
 say(ROT.g||ROC.miss?'Roulette : « Regarde bien l’étoile… je mélange ! »':'Roulette : « À moi de gagner ! Je cache l’étoile de Bip sous un gobelet, je mélange… et tu dois la retrouver ! »',true)}
function roCupsUpd(dt,t){
 const on=roTrial()===3;roCupsShow(on);if(!on){ROST.visible=false;return}
 ROC.t+=dt;const S=roCupStar();
 if(ROC.st==='show'){// on soulève le gobelet de l'étoile, puis on le repose
  const k=ROC.t;S.y=k<.6?0:k<1.2?(k-.6)/.6*2.2:k<2.4?2.2:k<3?2.2*(1-(k-2.4)/.6):0;if(k>3.2){ROC.st='mix';ROC.t=0}}
 else if(ROC.st==='mix'){const d=roSwapD(roLv(),ROT.g),sw=ROC.sw[ROC.k];if(!sw){ROC.st='pick';ROC.t=0;say('Où est l’étoile ? Frappe le bon gobelet avec ton épée !');
   for(const c of ROW.cups){c.G.position.copy(roCupPos(c))}}
  else{const k=Math.min(1,ROC.t/d),A=ROW.cups.find(c=>c.slot===sw[0]),B=ROW.cups.find(c=>c.slot===sw[1]);
   // les deux gobelets s'échangent en faisant un demi-tour (l'un passe devant, l'autre derrière)
   for(const[c,de,a,s]of[[A,sw[0],sw[1],1],[B,sw[1],sw[0],-1]]){const x0=roCupX(de),x1=roCupX(a),x=x0+(x1-x0)*k,z=ROW.T3[1]+Math.sin(k*Math.PI)*1.6*s;c.G.position.copy(roG(x,z,.35))}
   if(k>=1){A.slot=sw[1];B.slot=sw[0];ROC.k++;ROC.t=0;MSFX.roTic()}}}
 else if(ROC.st==='rev'){const c=ROW.cups[ROC.pick];c.y=Math.min(2.2,c.y+dt*5);if(ROC.pick!==ROC.star&&ROC.t>.9)S.y=Math.min(2.2,S.y+dt*5)}
 if(ROC.st!=='mix')for(const c of ROW.cups)c.G.position.copy(roCupPos(c));
 // l'étoile est sous son gobelet ; après deux ratés, le bon gobelet brille un peu pendant le mélange
 ROST.visible=ROC.st==='show'||ROC.st==='rev';ROST.position.copy(S.G.position).setY(H(S.G.position.x,S.G.position.z)+.95);ROST.rotation.y+=dt*3;
 for(const c of ROW.cups)c.G.children[0].material.emissive.setHex(ROC.miss>=2&&c===S&&ROC.st!=='show'?0x7a5a10:0x3a0a10);
}
function roCupHit(R){if(ROC.st!=='pick')return false;let b=null,bd=1e9;for(const c of ROW.cups){const d=Math.hypot(me.p.x-c.G.position.x,me.p.z-c.G.position.z);if(d<bd){bd=d;b=c}}
 if(!b||bd>R+1.8)return false;me.monHit=true;ROC.pick=b.i;ROC.st='rev';ROC.t=0;ROC.t0=performance.now();SFX.hit();
 if(b.i===ROC.star){SFX.star();burst(b.G.position.clone().add(roV(0,1,0)),0xffd23d,40,6);floatText('L’étoile !',b.G.position.clone().add(roV(0,3,0)),'#ffd23d');ROC.miss=0;
  // le gag : Roulette a encore perdu
  setTimeout(()=>{MSFX.roBouh();ROM.talkT=2;ROC.boude=2.4;say('Roulette : « Encore perdu ?! C’est pas juste ! » Il tourne, tourne… BOING, sur les fesses !',true);setTimeout(SFX.boing,1500)},700);
  const n=ROT.g;setTimeout(()=>{ROC.st='';roAsk(['sp','m','sp'][n],`🥤 Le jeu des gobelets ${n+1}/3`,()=>{ROT.g=n+1;save();setObjective();
   if(ROT.g<3){say('Bravo ! Roulette veut sa revanche… Attention, il va plus vite !');setTimeout(()=>{if(roTrial()===3&&!ROC.st)roManche()},2200);return}
   say('Trois fois de suite ! Roulette n’en revient pas. Sous le dernier gobelet, il y a… un cristal !');const p=roCupPos(ROW.cups[1]).add(roV(0,2,0));setTimeout(()=>monGiveCrystal(RO,2,p,''),1200)})},3200)}
 else{ROC.miss++;MSFX.roTic();floatText('Vide !',b.G.position.clone().add(roV(0,3,0)),'#fff');ROM.talkT=1.5;
  setTimeout(()=>say(ROC.miss>=2?'Raté, pas grave ! L’étoile était là. Cette fois, le bon gobelet va briller un peu. On recommence !':'Raté, pas grave ! Regarde : l’étoile était là. On recommence !'),900);
  setTimeout(()=>{if(roTrial()===3){ROC.st='';roManche()}},3600)}
 return true}

/* ---------- Session 2 : les Dédés qui sautillent ---------- */
const roKidNext=()=>{let b=null,bd=1e9;for(const k of ROW.kids){if(k.st!=='run')continue;const d=k.g.position.distanceTo(me.p);if(d<bd){bd=d;b=k}}return b};
function roCatch(k){
 if(k.st!=='run'||ROS.asking)return;ROS.asking=true;me.monHit=true;k.st='ask';SFX.hit();MSFX.roTic();const n=ROT.kid.filter(Boolean).length;floatText('Attrapé !',k.g.position.clone().add(roV(0,1.8,0)),'#ffd23d');
 say(n===0?'Tu as attrapé un Dédé, un petit dé de Roulette ! Il rentre chez lui si tu réponds à sa question :':n===1?'Encore un Dédé ! Sa question :':'Le dernier Dédé ! Sa question :');
 setTimeout(()=>roAsk(['sp','m','sp'][n],`🎲 Le Dédé ${n+1}/3`,()=>{ROT.kid[k.i]=true;save();k.st='fly';k.t=0;SFX.star();const r=3-ROT.kid.filter(Boolean).length;
  if(r)say(`Le Dédé roule vers la grotte ! Encore ${r} à attraper.`);else{SFX.unlock();say('Tous les Dédés sont rentrés ! Va devant la grotte de Roulette : il veut jouer.')}setObjective()}),1200);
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

/* ---------- Cibles, carnet, mini-carte ---------- */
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

/* ---------- Le combat de la roue ---------- */
function roCamFade(){if(ROM.g.visible)ROM.g.visible=camera.position.distanceTo(ROM.g.position.clone().add(roV(0,3,0)))>5}
const roNeed=()=>roLv()?3:2;
function roPres(R){return Math.hypot(me.p.x-ROF.p.x,me.p.z-ROF.p.z)<R+3.8}
function roBon(txt){ROF.k++;ROM.sq=1.2;MSFX.roDing();burst(ROF.p.clone().add(roV(0,4,0)),0xffd23d,30,6);floatText(txt,ROF.p.clone().add(roV(0,7.5,0)),'#ffd23d');camShake=.25}
function roRate(txt){ROF.miss++;MSFX.roTic();floatText(txt,me.p.clone().add(roV(0,3,0)),'#fff');
 if(ROF.miss===2)say(['Attends qu’il s’arrête de rouler, puis frappe !','Frappe un dé tombé par terre : il roule jusqu’à Roulette !','Attends que la part dorée soit sous sa flèche, puis frappe !'][fight.ph],true)}
function roFinPhase(txt){ROF.st='stun';fightStun(txt)}
// phase 2 : les dés lancés (un cercle rouge prévient ; tombés, ils restent un moment par terre)
function roDe(){let b=ROW.des.find(x=>!x.st);if(!b){const ring=new THREE.Mesh(new THREE.RingGeometry(1.2,1.7,24),glowM(0xff4a3d,.7));ring.rotation.x=-Math.PI/2;scene.add(ring);
  const g=makeDe(0xffffff,1.3);scene.add(g);b={ring,g,st:''};ROW.des.push(b)}
 const a=Math.random()*6.28,r=1.5+Math.random()*3;b.p=roG(me.p.x+Math.sin(a)*r,me.p.z+Math.cos(a)*r);b.from=ROF.p.clone().add(roV(0,5,0));b.st='air';b.t=0;b.ring.position.copy(b.p).add(roV(0,.12,0));b.ring.visible=true;b.g.visible=true}
function roDesUpd(dt){for(const b of ROW.des){if(!b.st)continue;b.t+=dt;
 if(b.st==='air'){const k=Math.min(1,b.t/1.4);b.g.position.lerpVectors(b.from,b.p,k);b.g.position.y+=Math.sin(k*Math.PI)*6+.65;b.g.rotation.x+=dt*8;b.g.rotation.z+=dt*6;b.ring.scale.setScalar(1.2-k*.3);
  if(k>=1){b.st='sol';b.t=0;b.ring.visible=false;SFX.tap();burst(b.p.clone().add(roV(0,.5,0)),0xffffff,16,4);b.g.rotation.set(0,Math.random()*6,0);
   if(Math.hypot(me.p.x-b.p.x,me.p.z-b.p.z)<1.8&&me.p.y<b.p.y+2){me.v.set((me.p.x-b.p.x)*3,6.5,(me.p.z-b.p.z)*3);me.ground=false;SFX.boing();floatText('BOING !',me.p.clone().add(roV(0,2.4,0)),'#ffd23d')}}}
 else if(b.st==='sol'){b.g.position.copy(b.p).add(roV(0,.65+Math.abs(Math.sin(b.t*6))*.1,0));if(b.t>6){b.st='';b.g.visible=false}}
 else if(b.st==='ret'){const k=Math.min(1,b.t/.6);b.g.position.lerpVectors(b.p,ROF.p.clone().add(roV(0,3.4,0)),k);b.g.rotation.x+=dt*14;
  if(k>=1){b.st='';b.g.visible=false;roBon(pick(['BONK ! En plein dans la roue !','Bien renvoyé !']));if(ROF.k>=roNeed())roFinPhase('« Aïe, mes dés ! » Roulette a le tournis… Vite, touche-le !')}}}}
function roDesOff(){for(const b of ROW.des){b.st='';b.ring.visible=false;b.g.visible=false}}
// phase 3 : la part dorée (la part 0) est-elle sous sa flèche ? (fenêtre plus large pour les petits)
function roDoree(){const a=((ROM.W.rotation.z%(2*Math.PI))+2*Math.PI)%(2*Math.PI);let d=a-RO_PART/2;d=Math.atan2(Math.sin(d),Math.cos(d));return Math.abs(d)<[.55,.42,.32][roLv()]}
// un grand anneau au sol autour de lui : vert ou doré quand c'est le bon moment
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
   if(ROF.t>3.4){SFX.crack();camShake=.3;fightPhase()}return}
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
     // il roule sur le chevalier : BOING, on rebondit (jamais de mal)
     if(Math.hypot(me.p.x-p.x,me.p.z-p.z)<3&&me.ground){me.v.set((me.p.x-p.x)*2.5,6,(me.p.z-p.z)*2.5);me.ground=false;SFX.boing();floatText('BOING !',me.p.clone().add(roV(0,2.4,0)),'#ffd23d')}
     if(ROF.rT<=0){ROF.st='stop';ROF.rT=[2.8,2.2,1.8][roLv()];MSFX.roBouh();floatText('Hiii… Stop !',ROF.p.clone().add(roV(0,7.5,0)),'#9ff3ff')}}
    else if(ROF.rT<=0){ROF.st='roll';ROF.rT=[3.5,3,2.6][roLv()]}}},
  {intro:'Phase 2 : Roulette lance ses dés ! Évite les cercles rouges, puis frappe un dé tombé par terre : il roule jusqu’à Roulette !',hint:'Frappe un dé tombé par terre pour le renvoyer sur Roulette',nope:'Frappe d’abord un dé tombé par terre !',
   begin(){ROF.st='act';ROF.k=0;ROF.miss=0;ROF.cT=1},again(){ROF.st='act';ROF.k=0;ROF.cT=1},
   strike(R){if(me.monHit)return false;let b=null,bd=1e9;for(const x of ROW.des){if(x.st!=='sol')continue;const d=Math.hypot(me.p.x-x.p.x,me.p.z-x.p.z);if(d<R+1.8&&d<bd){bd=d;b=x}}
    if(!b)return false;me.monHit=true;b.st='ret';b.t=0;SFX.hit();return true},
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
  RO.s.friend=true;RO.s.date=today();SAVE.stars+=25;save();updHUD();
  say('Roulette (tout doux) : « Pardon, chevalier. Je perds à tous les jeux… alors je voulais un porte-bonheur, pour gagner une fois ! »',true);setTimeout(()=>roRewardFilm(done),4800);
 }
};
// la question qui recharge l'épée : c'est la roue qui la tire (un mot ou un calcul ; d'abord un raté de la semaine)
RO.fightAsk=onOk=>{const kind=['m','sp','m'][fight.ph];MSFX.roDing();bigText(kind==='sp'?'abc : un mot !':'1+2 : un calcul !');
 setTimeout(()=>roAsk(kind,'⚔️ La roue tire ta question : réponds juste !',onOk),700)};
function roRewardFilm(done){
 const v=roV,E=ROM,K=roG(...ROW.AR),t0=()=>performance.now()/1000,KP=roG(ROW.AR[0]-5,ROW.AR[1]-6);let f1=0,f2=0,mr=null;
 E.g.visible=true;E.g.position.copy(K);me.p.copy(KP);me.v.set(0,0,0);hero.g.position.copy(KP);RODE.visible=true;
 playFilm([
  {d:6,on(){say('Roulette rend le dé porte-bonheur à Bip. Bip : « Tu sais, Roulette, on ne gagne pas toujours. Mais on peut jouer ensemble ! » Roulette rit : « Tic, tic, DING ! »',true)},
   upd(k,dt){const t=t0();E.anim(dt,t,{talk:1,content:k>.5,hop:k>.6});bip.position.copy(KP).add(v(1.2,2.3,1));const q=clamp((k-.1)/.3,0,1);RODE.position.lerpVectors(E.g.position.clone().add(v(2.5,2.4,.6)),bip.position.clone().add(v(.6,-.5,.3)),q);
    if(q>=1&&!f1){f1=1;SFX.star();floatText('Mon dé !',bip.position.clone().add(v(0,1.4,0)),'#ffd23d')}},
   cam:k=>[K.clone().add(v(-7,5,-10)),K.clone().add(v(0,3.5,0))],snap:true},
  {d:6,on(){say('Pour te dire merci, Roulette te donne un cadeau : la roue de la chance ! Un tour gratuit chaque jour, dans ton Bestiaire, sur toutes les planètes.')},
   upd(k,dt){const t=t0();E.anim(dt,t,{content:1,up:k<.3,spin:3});
    if(!f2&&k>.25){f2=1;mr=makeGrandeRoue();mr.g.scale.setScalar(.25);mr.rond.visible=false;scene.add(mr.g);SFX.power()}
    if(mr){mr.g.position.copy(K.clone().lerp(KP,Math.min(1,(k-.25)*2))).add(v(0,2.2+Math.sin(t*3)*.2,0));mr.D.rotation.z+=dt*6;mr.g.rotation.y+=dt*2;
     if(k>.8&&mr.g.visible){mr.g.visible=false;SFX.crystal();burst(hero.g.position.clone().add(v(0,1.5,0)),0xffd23d,60,6);floatText('🎡 La roue de la chance !',hero.g.position.clone().add(v(0,3,0)),'#ffd23d')}}},
   cam:k=>[K.clone().lerp(KP,.5).add(v(-8,5,-7)),K.clone().lerp(KP,.5).add(v(0,2.5,0))],snap:true}
 ],()=>{if(mr){scene.remove(mr.g);mr=null}RODE.visible=false;fight.on=false;
  RO.start();RO.lair.openDoor(true);
  showFriendCard(RO,()=>showTeaser(RO.next,()=>{done();say('Roulette est ton ami ! Chaque jour, ouvre ton Bestiaire 🐾 pour ton tour de roue gratuit.')}))});
}

/* ---------- Interactions ---------- */
ITEMS.push({pos:()=>ROM.g.position,r:7,icon:'🎡',label:'Roulette',cond:()=>!me.car&&!!RO.s.film&&!RO.s.friend&&!fight.on&&monSession(RO)===1.5,act:()=>{
 say(`Chut… Roulette fait la sieste devant sa grotte, avec le dé de Bip. Sa grotte s’ouvrira dans ${monWaitMin(RO)} minute${monWaitMin(RO)>1?'s':''}, ou à ta prochaine visite.`);MSFX.snore()}});
ITEMS.push({pos:()=>ROM.g.position,r:7,icon:'🎡',label:'Tour de roue',cond:()=>!me.car&&RO.s.friend&&!fight.on&&!tour.on&&ROM.g.visible&&SAVE.roue!==today(),act:()=>{ROM.sq=1;SFX.tap();roRoue()}});
ITEMS.push({pos:()=>ROM.g.position,r:7,icon:'🤗',label:'Câlin',cond:()=>!me.car&&RO.s.friend&&!fight.on&&!tour.on&&ROM.g.visible&&SAVE.roue===today(),act:()=>{ROM.sq=1;ROM.talkT=2;MSFX.roDing();
 say(pick(['Roulette : « Tu savais ? Jupiter tourne très vite sur elle-même : une journée y dure environ 10 heures ! »','Roulette : « Pour bien retenir, on révise un peu chaque jour. C’est pour ça que ma roue fait revenir ce que tu as raté ! »','Roulette : « Demain, reviens tourner ma roue ! Tic, tic, DING ! »']),true)}});

/* ---------- Mise à jour ---------- */
RO.upd=(dt,t)=>{
 if(film.on)return;const tr=roTrial();roRoueUpd(dt,t);roCupsUpd(dt,t);
 if(tr===1&&!ROS.parle&&state==='play'&&!cut&&Math.hypot(me.p.x-ROW.T1[0],me.p.z-ROW.T1[1])<28){ROS.parle=1;say('Voici la grande roue des révisions ! Frappe-la avec ton épée : « abc », c’est un mot ; « 1 plus 2 », c’est un calcul ; l’étoile, c’est un cadeau !')}
 if(tr===2&&!ROE2.actif&&!ROS.asking&&state==='play'&&!cut&&Math.hypot(me.p.x-ROW.T2[0],me.p.z-ROW.T2[1])<24)ROE2.ouvre();
 if(ROE2.actif)ROE2.upd(dt,t);
 if(tr===3&&!ROC.st&&!ROS.asking&&state==='play'&&!cut&&$('modal').classList.contains('hide')&&Math.hypot(me.p.x-ROW.T3[0],me.p.z-ROW.T3[1])<11)roManche();
 // s'éloigner arrête la manche des gobelets (elle recommence au retour)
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
 if(RO.s.film&&!RO.s.friend&&state==='play'&&!cut&&se===2&&!roKidNext()&&!ROS.asking&&!ROW.kids.some(k=>k.st==='fly'||k.st==='ask')&&Math.hypot(me.p.x-ROW.AR[0],me.p.z-ROW.AR[1])<12)fightStart(RO);
};

/* ---------- Boss du jour : Roulette rejoint les boss de la station Nimbus (à tour de rôle avec le Professeur Tourbillon) ---------- */
RO.daily={n:'Roulette',e:'🎡',ball:0xffc23d,
 hello:'Roulette arrive : « Boss du jour ! Tic, tic, tic… » Touche-le quand il a le tournis !',
 stun:['Roulette a le tournis ! Vite, touche-le !','Sa roue s’arrête : maintenant !','Il est tombé sur les fesses : vas-y !'],win:'Roulette fait tourner sa roue : « DING ! Bravo, chevalier ! »',
 hitT:'Touche Roulette, il a le tournis !',waitT:'Roulette : attends qu’il ait le tournis',goT:'Va jouer avec Roulette, le boss du jour',stepT:'Bats Roulette, le boss du jour : touche-le quand il a le tournis',
 G:null,make(){if(!this.G){const E=makeRoulette();E.g.scale.setScalar(.5);this.G=E}return this.G},
 upd(dt,t,phase){const E=this.G;if(!E)return;E.anim(dt,t,{dizzy:phase==='dizzy',talk:phase!=='dizzy'&&Math.sin(t*2)>.5,hop:phase==='spin',spin:phase==='spin'?12:1});
  if(phase==='spin')E.g.rotation.y+=dt*9;else E.g.rotation.y=Math.atan2(me.p.x-tm.p.x,me.p.z-tm.p.z)}};
jeuTest({ROT,ROW,ROF,ROS,ROR,ROC,get ROM(){return ROM},get ROE2(){return ROE2},get roTrial(){return roTrial()},roCompte,roEchanges,roTire,roSegA,roCible,roSpin,roManche,roCupHit,roCatch,roDoree,roAsk,RO_SEG});
