/* ================= JOUR 13 : ÉCHO, LE PERROQUET QUI RÉPÈTE TOUT (la Lune) =================
   Personnage original : un gros perroquet turquoise aux ailes orange, avec une huppe violette, un masque blanc
   et un grand bec jaune. Il habite près de la base du Capitaine Grisaille… et il a tout entendu.
   Gag : il répète les bêtises de Grisaille (« Grisaille fait des bisous à sa soucoupe ! Bisous ! Bisous ! »).
   Annonce : Bip montre son album de stickers de la Lune, presque plein. Une voix répète « …plein ! …plein ! » :
             Écho descend du ciel en piqué et se pose sur l’antenne de la base de Grisaille, raconte ses bêtises,
             puis attrape l’album dans son bec (« Mes stickers ! Mes stickers ! ») et file vers son perchoir, à l’ouest.
   Session 1 (le grand quiz de la Lune : les questions reprennent les mots et les calculs ratés) :
               🪶 les plumes d’Écho : 6 plumes qui flottent au sud de la base, certaines haut (sauter !) ; chaque plume
                  répète une bêtise de Grisaille ; une question toutes les deux plumes,
               🙈 cache-cache des Échotins : 3 bébés perroquets cachés derrière 5 rochers ; on les entend répéter
                  « Coucou ! …ou ! …ou ! » quand on s’approche ; chacun pose une question,
               📺 le quiz de Grisaille : brancher la machine (droïde), puis 3 manches au gros bouton ; à chaque bonne
                  réponse, une page de l’album s’envole au ralenti : sauter pour l’attraper.
   Session 2 : 3 Échotins qui dorment sur leurs perchoirs (une question chacun), puis le duel des cloches :
               1. Écho joue une suite de cloches : la rejouer dans le même ordre  2. la rejouer à l’envers
               3. Écho copie tout : jouer sa suite, puis le tromper en la rejouant dans un autre ordre.
               Une question par phase.
   Récompense : le sticker doré et le rang de Chevalier de la Lune ; l’album de stickers de la Lune à montrer.
   Vrai fait : les perroquets imitent les sons ; sur la Lune, sans air, il n’y a pas d’écho (le son ne voyage pas) ;
               l’écho, c’est le son qui rebondit sur une paroi et revient. */

/* ---------- Bruitages ---------- */
Object.assign(MSFX,{
 squawk:()=>{sweep('sawtooth',[900,1600,700,1400],[.08,.2,.32],.12,[1800,3200,1500,2800]);noise(.25,.08,3000)},
 echo:()=>{[0,.24,.48].forEach((d,i)=>tone(1150-i*40,.13,'square',.07*(1-i*.3),1.25,d))},
 flap:()=>{noise(.1,.12,900);noise(.1,.1,760,.15)},
 note:i=>{const f=[523,659,784,988][i%4];tone(f,.55,'triangle',.2,1);tone(f*2,.35,'sine',.06,1,.02)},
 buzz:()=>{tone(180,.35,'square',.12,1);tone(240,.35,'square',.08,1,.05)},
 ding:()=>{tone(1320,.25,'sine',.18,1);tone(1760,.3,'sine',.12,1,.12)},
 prrt:()=>{sweep('square',[300,720,250],[.1,.26],.08,[900,1700,700]);noise(.2,.1,1800)}
});

/* ---------- Le monstre ---------- */
const EC=addMonster({id:'echo',day:13,planet:'lune',n:'Écho',e:'🦜',where:'La Lune · la base de Grisaille, à l’ouest',crysC:0x2fc6b8,crysE:'🦜',
 why:'Il n’était pas méchant : Écho voulait juste qu’on lui parle ! Tout seul près de la base de Grisaille, il répétait tout ce qu’il entendait… même les bêtises.',
 fact:'Les perroquets savent imiter les sons et les voix. Mais sur la Lune, il n’y a pas d’air : le son ne voyage pas, et il n’y a jamais d’écho dehors !',
 factMore:'Sur la Terre, un écho, c’est un son qui rebondit sur une paroi (une montagne, un mur) et qui revient jusqu’à toi. Les astronautes sur la Lune se parlaient par radio, à l’intérieur de leur casque.',
 reward:'le sticker doré 🏅, le rang de Chevalier de la Lune 🌙 et l’album de stickers de la Lune',
 story:'Écho, le perroquet qui répète tout, a volé l’album de stickers de Bip ! Pour le récupérer, réussis le grand quiz de la Lune : Écho reprend les mots et les calculs que tu avais ratés. Cette fois, tu vas les avoir !',
 fightT:'Le duel des cloches : 3 phases (la même suite, à l’envers, puis le tromper)',
 wakeT:'Oh ! Écho a fini d’avoir le tournis. Écoute sa nouvelle suite !',
 nextT:['Bravo ! Écho s’ébouriffe… et il change de jeu !','Super ! Écho dit : « Super ! Super ! » Phase suivante !'],
 againT:['Ton épée est rechargée ! Écoute la nouvelle suite !','Super ! Écho rejoue : écoute bien !'],
 next:{id:'glissouille',e:'🦭',where:'Saturne · les anneaux',txt:'Une ombre toute ronde qui glisse sur le ventre… elle rate tous ses virages ! C’est Glissouille, le phoque des anneaux de Saturne. Cap sur Saturne !'}});
EC.s.tr=Object.assign({f:0,fq:0,hid:[false,false,false],droid:false,qzQ:0,qzP:0,gate:[false,false,false],rev:0,gold:false},EC.s.tr||{});
const ECT=EC.s.tr;
if(SAVE.rangLune==null)SAVE.rangLune=false;

/* ---------- Récompenses : le sticker doré, le rang de Chevalier de la Lune et l’album ---------- */
const ecGoldTex=(()=>{let cv=null;return()=>{if(cv)return cv;const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');
 const gr=x.createRadialGradient(110,100,20,128,128,128);gr.addColorStop(0,'#fff3b0');gr.addColorStop(.6,'#ffd23d');gr.addColorStop(1,'#c98a12');
 x.fillStyle=gr;x.beginPath();for(let i=0;i<32;i++){const a=i/32*Math.PI*2,r=i%2?116:128;x.lineTo(128+Math.cos(a)*r,128+Math.sin(a)*r)}x.closePath();x.fill();
 x.fillStyle='#1d2350';x.beginPath();x.arc(128,128,92,0,Math.PI*2);x.fill();
 x.fillStyle='#ffe58a';x.beginPath();x.arc(118,118,46,0,Math.PI*2);x.fill();x.fillStyle='#1d2350';x.beginPath();x.arc(140,104,42,0,Math.PI*2);x.fill();// un croissant de lune
 const star=(cx,cy,r)=>{x.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*.45:r;x.lineTo(cx+Math.cos(a)*rr,cy+Math.sin(a)*rr)}x.closePath();x.fill()};
 x.fillStyle='#ffd23d';star(168,96,16);star(150,150,9);star(98,82,7);
 x.fillStyle='#ffd23d';x.font='700 22px Fredoka,sans-serif';x.textAlign='center';x.fillText('CHEVALIER',128,190);x.font='700 18px Fredoka,sans-serif';x.fillText('DE LA LUNE',128,212);
 cv=c;return c}})();
// L’album de stickers de la Lune : un sticker par monstre ami de la Lune, le premier pas et le sticker doré
function ecStickers(){
 const L=MONS.filter(m=>m.planet==='lune');const st=L.filter(m=>m.id!=='echo').map(m=>({e:m.e,n:m.n,got:m.s.friend,how:`Deviens l’ami de ${m.n}`}));
 const po=MONS.find(m=>m.id==='poussieron');
 st.push({e:'👣',n:'Le premier pas (1969)',got:!!(po&&po.s.friend),how:'Retrouve les objets du premier pas'});
 st.push({e:'🏆',n:'Grisaille battu',got:!!(SAVE.lune&&SAVE.lune.boss),how:'Éteins le bouclier de la base de Grisaille'});
 st.push({e:'🏅',n:'Sticker doré · Chevalier de la Lune',got:!!(EC.s.friend||ECT.gold||SAVE.rangLune),how:'Gagne le duel des cloches d’Écho',gold:true});
 return st;
}
function ecShowAlbum(back){
 const st=ecStickers();const n=st.filter(s=>s.got).length;
 const cards=st.map(s=>s.got?`<div class="bcard"${s.gold?' style="background:linear-gradient(#fff6c8,#ffd23d);border-color:#c98a12"':''}>${s.gold?`<img src="${ecGoldTex().toDataURL()}" alt="" style="width:74px;height:74px;display:block;margin:0 auto">`:`<em>${s.e}</em>`}<b>${s.n}</b></div>`
  :`<div class="bcard lock"><em class="shadowE">${s.e}</em><b>???</b><p>${s.how}</p></div>`).join('');
 const m=openModal(`<div class="card" style="width:min(880px,100%)"><div class="ctop"><span class="tag">🏷️ Album de stickers de la Lune · ${n}/${st.length}</span><div style="display:flex;gap:8px"><button class="say" id="sAS">🔊</button><button class="x" id="sAX">✕</button></div></div>
  <h2>Mes stickers de la Lune</h2><p class="instr">${ECT.rev?`🦜 Avec Écho, tu as réussi ${ECT.rev} mot${ECT.rev>1?'s':''} ou calcul${ECT.rev>1?'s':''} que tu avais ratés avant. Bravo !`:'Chaque monstre ami de la Lune te donne son sticker.'}</p><div class="album best">${cards}</div></div>`,'stickers');
 const txt=`Ton album de stickers de la Lune : ${n} sticker${n>1?'s':''} sur ${st.length}.`;speak(txt);m.querySelector('#sAS').onclick=()=>speak(txt);
 m.querySelector('#sAX').onclick=()=>{SFX.tap();closeModal();if(back)back();else if(state==='menu')showMenu()};
}
jeuTest({EC,ECT,ecShowAlbum,ecStickers});
//==== LIEU lune ==== tout ce qui suit n’est chargé que sur ce monde ; au-dessus : ce qui sert partout (fiche du Bestiaire, cadeau, annonces)

/* ---------- Les modèles : Écho, et ses bébés les Échotins ---------- */
function makeEcho(o={}){
 const g=new THREE.Group();const B=new THREE.Group();B.position.y=1.05;g.add(B);
 const body=lam(o.col||0x2fc6b8,{flatShading:true}),wingM=lam(o.wing||0xff8a3d,{flatShading:true}),belly=lam(o.belly||0xfff1c9),white=lam(0xffffff),dark=lam(0x1c1a24),
  beakM=lam(0xffd23d),beakD=lam(0x3a3340),crestM=lam(o.crest||0xb06bff,{flatShading:true}),feetM=lam(0xff9a6b);
 const torso=mesh(new THREE.SphereGeometry(.8,16,12),body,0,0,0,B);torso.scale.set(1,1.15,.95);
 mesh(new THREE.SphereGeometry(.55,14,10),belly,0,-.18,.42,B).scale.set(1,1.2,.5);
 const head=new THREE.Group();head.position.set(0,1.05,.08);B.add(head);
 mesh(new THREE.SphereGeometry(.58,16,12),body,0,0,0,head);
 mesh(new THREE.SphereGeometry(.42,12,10),white,0,.04,.3,head).scale.set(1.15,.9,.55);
 const eyes=[-1,1].map(s=>{const e=new THREE.Group();e.position.set(.21*s,.14,.5);head.add(e);const w=mesh(new THREE.SphereGeometry(.15,10,8),white,0,0,0,e);w.scale.z=.6;
  const p=mesh(new THREE.SphereGeometry(.08,8,6),dark,0,0,.08,e);mesh(new THREE.SphereGeometry(.025,6,6),glowM(0xffffff),.03,.03,.13,e);return{e,w,p}});
 const beak=new THREE.Group();beak.position.set(0,-.12,.52);head.add(beak);
 const up=mesh(new THREE.ConeGeometry(.17,.46,10),beakM,0,.02,.14,beak);up.rotation.x=Math.PI/2+.45;
 const low=new THREE.Group();low.position.set(0,-.06,0);beak.add(low);const lo=mesh(new THREE.ConeGeometry(.12,.24,8),beakD,0,0,.1,low);lo.rotation.x=Math.PI/2-.2;
 const crest=[-1,0,1].map(k=>{const c=mesh(new THREE.ConeGeometry(.09,.6,6),crestM,k*.13,.55,-.08-Math.abs(k)*.05,head);c.rotation.set(-.55,0,-k*.35);return c});
 const wings=[-1,1].map(s=>{const w=new THREE.Group();w.position.set(.72*s,.25,0);B.add(w);const m=mesh(new THREE.SphereGeometry(.5,10,8),wingM,.12*s,-.35,-.05,w);m.scale.set(.32,1,.75);
  const tip=mesh(new THREE.ConeGeometry(.18,.6,6),lam(o.tip||0xffd23d,{flatShading:true}),.14*s,-1.05,-.1,w);tip.rotation.x=Math.PI;return w});
 const tail=new THREE.Group();tail.position.set(0,-.7,-.55);B.add(tail);
 [-1,0,1].map(k=>{const f=mesh(new THREE.BoxGeometry(.18,1.3,.06),k?wingM:crestM,k*.16,-.55,0,tail);f.rotation.z=k*.18;return f});tail.rotation.x=-.6;
 const feet=[-1,1].map(s=>{const f=new THREE.Group();f.position.set(.28*s,-1.0,.12);B.add(f);for(let k=-1;k<=1;k++){const t=mesh(new THREE.CylinderGeometry(.04,.04,.28,5),feetM,k*.07,0,.1,f);t.rotation.x=Math.PI/2}return f});
 const stars=new THREE.Group();stars.position.y=3.1;g.add(stars);stars.visible=false;
 for(let i=0;i<4;i++){const s=new THREE.Mesh(starGeo,starMat);s.scale.setScalar(.3);const a=i*Math.PI/2;s.position.set(Math.sin(a)*1,0,Math.cos(a)*1);stars.add(s)}
 const E={g,B,head,eyes,beak,low,crest,wings,tail,feet,stars,sq:0,shake:0,talkT:0};
 E.talk=(s=1.2)=>{E.talkT=s};
 E.anim=(dt,t,o={})=>{
  E.sq=Math.max(0,E.sq-dt*2.5);E.shake=Math.max(0,E.shake-dt);E.talkT=Math.max(0,E.talkT-dt);
  const fl=o.fly?Math.sin(t*22)*1.1:o.flap?Math.sin(t*14)*.7:Math.sin(t*2)*.05;wings[0].rotation.z=-.15-fl;wings[1].rotation.z=.15+fl;
  B.position.y=1.05+(o.hop?Math.abs(Math.sin(t*o.hop))*.5:0);
  B.rotation.x=o.fly?.5:0;B.rotation.z=o.dizzy?Math.sin(t*5)*.3:E.shake>0?Math.sin(t*40)*.25*E.shake:0;
  head.rotation.z=o.tilt?Math.sin(t*3)*.35:o.dizzy?Math.sin(t*4)*.2:0;head.rotation.y=o.look||0;
  B.scale.set(1+E.sq*.22,1-E.sq*.25,1+E.sq*.22);
  const talking=o.talk||E.talkT>0;low.rotation.x=talking?.15+Math.abs(Math.sin(t*16))*.45:.05;
  const sl=o.sleep?.12:o.dizzy?.6:1;for(const e of eyes){e.w.scale.y=sl;e.p.scale.y=sl;e.p.position.x=o.dizzy?Math.sin(t*8+e.e.position.x*9)*.05:0}
  crest.forEach((c,i)=>{c.rotation.x=-.55+(o.happy?Math.sin(t*10+i)*.2:0)-(o.shout?.4:0)});
  feet.forEach(f=>f.visible=!o.fly);tail.rotation.x=-.6+(o.fly?.5:0)+Math.sin(t*3)*.05;
  stars.visible=!!o.dizzy;stars.rotation.y+=dt*3;
 };
 return E;
}
const ecTrial=()=>!EC.s.film||EC.s.friend?0:!EC.s.crys[0]?1:!EC.s.crys[1]?2:!EC.s.crys[2]?3:0;
const ecV=(x,y,z)=>new THREE.Vector3(x,y,z);
const ecG=(x,z)=>ecV(x,H(x,z),z);
const ecNear=(p,r)=>Math.hypot(me.p.x-p[0],me.p.z-p[1])<r;
const ecFree=()=>state==='play'&&!cut&&!me.car&&$('modal').classList.contains('hide');

/* ---------- Le grand quiz : on reprend les mots et les calculs ratés ---------- */
const ecUsed=new Set();
function ecReviewWord(){
 const lv=spLv(),L=SPELL_LV[lv];const out=[];
 // mots entiers : ceux dont la dernière réponse était fausse (banque « un son par semaine »), pas trop durs
 if(L.mode==='letters'){const ceil=spCeil();for(const[k,s]of Object.entries(spInit().b)){const m=MOTS.get(k);if(m&&s[2]&&s[4]&&m.d<=ceil&&!spAttend(k)&&!ecUsed.has(k)){const r=[m.w,m.e||'',null];r.lv=2;r.m=m;r.why='rev';out.push(r)}}
  for(const e of extWords()){const m=MOTS.get(e.w);if(m&&m.d<=ceil&&!spAttend(e.w)&&!ecUsed.has(e.w)&&!out.some(x=>x[0]===e.w)){const r=[m.w,m.e||'',null];r.lv=2;r.m=m;r.why='ext';r.from=e.from;out.push(r)}}}
 if(!out.length)return null;const w=pick(out.slice(0,12));ecUsed.add(w[0]);return w;
}
const EC_OPS={'+':['plus',(a,b)=>a+b],'−':['moins',(a,b)=>a-b],'×':['fois',(a,b)=>a*b],'÷':['divisé par',(a,b)=>a/b]};
function ecReviewMath(){
 const out=[];const num=s=>+s.replace(',','.');
 for(const k of Object.keys(SAVE.m.err||{})){const e=SAVE.m.err[k],o=SAVE.m.ok[k]||0;if(!(e>0&&e>=o)||ecUsed.has(k))continue;
  const r=k.match(/^(\d+(?:,\d+)?) ([+−×÷]) (\d+(?:,\d+)?)$/);if(!r)continue;const O=EC_OPS[r[2]];const ans=+O[1](num(r[1]),num(r[3])).toFixed(2);if(!(ans>=0)||!isFinite(ans))continue;
  out.push({txt:k,say:`${r[1]} ${O[0]} ${r[3]} ?`,ans,cid:'ext',dec:!Number.isInteger(ans)})}
 for(const e of extFacts())if(!ecUsed.has(e.txt)&&!out.some(x=>x.txt===e.txt))out.push({txt:e.txt,say:e.say,ans:e.ans,cid:'ext',from:e.from,dec:!Number.isInteger(e.ans)});
 if(!out.length)return null;const M=pick(out.slice(0,12));ecUsed.add(M.txt);M.opts=mOptions(M);return M;
}
// une question au niveau normal de l’enfant ; si un mot ou un calcul raté existe, Écho le reprend
function ecAsk(o,done){
 const x={};let rev=false;
 if(o.kind==='sp'){const w=ecReviewWord();if(w){x.w=w;rev=true}}else{const M=ecReviewMath();if(M){x.M=M;rev=true}}
 askQ(Object.assign({easy:false},o,x,{intro:rev?'🦜 Écho reprend une question que tu avais ratée. Cette fois, tu vas l’avoir !':o.intro,
  done:first=>{SAVE.stars+=first?3:1;if(rev&&first){ECT.rev++;save()}updHUD();done&&done(first)}}));
}

/* ---------- Le décor (uniquement sur la Lune) ---------- */
const ECW={FE:[[-44,-80],[-54,-90],[-66,-88],[-78,-84],[-90,-82],[-100,-90]],HR:[[-92,-30],[-102,-18],[-80,-22],[-70,-34],[-88,-12]],HID:[1,3,4],
 QZ:[-46,-38],LR:[-114,-66],A:[-96,-60],GP:[[-86,-46],[-98,-44],[-110,-50]],ANT:[-76,-66],feathers:[],rocks:[],kids:[],gates:[],pillars:[],page:null};
const ECS={asking:false,saidHigh:false,rockT:0,emptyT:0,conT:0};
const ECF={p:new THREE.Vector3(),st:'wait',t:0,seq:[],inp:[],i:0,fails:0,introT:0,lit:[],hint:-1,said:{}};
let ECM=null;
const EC_COL=[{n:'Rouge',c:0xff5a4f},{n:'Bleu',c:0x4fa8ff},{n:'Jaune',c:0xffd23d},{n:'Vert',c:0x52d36b}];
const ecNP=()=>AGE()>=9?4:3;// nombre de cloches
const ecFeH=i=>{const h=[1.4,3.4,1.6,4.4,2.2,5][i];return AGE()<=6?Math.min(h,2.8):h};
function makeFeather(col){
 const g=new THREE.Group();const f=new THREE.Group();g.add(f);
 const vane=mesh(new THREE.SphereGeometry(.5,10,8),lam(col,{emissive:0x1a2a2a,flatShading:true}),0,.25,0,f);vane.scale.set(.32,1,.08);
 mesh(new THREE.CylinderGeometry(.03,.03,1.4,5),lam(0xfff4d6),0,0,0,f);
 const glow=new THREE.Mesh(new THREE.SphereGeometry(.9,12,8),glowM(col,.22));g.add(glow);f.rotation.z=.5;
 return{g,f,glow,vane};
}
if(IS_MOON){
 {const inZ=(x,z)=>ECW.FE.some(([a,b])=>Math.hypot(x-a,z-b)<4)||ECW.HR.some(([a,b])=>Math.hypot(x-a,z-b)<4)||ECW.GP.some(([a,b])=>Math.hypot(x-a,z-b)<4)||
   Math.hypot(x-ECW.QZ[0],z-ECW.QZ[1])<8||Math.hypot(x-ECW.A[0],z-ECW.A[1])<12||Math.hypot(x-ECW.LR[0],z-ECW.LR[1])<9;
  for(const c of COL)if(inZ(c.x,c.z)&&!c.id)c.off=true;
  for(const im of scene.children.filter(o=>o.isInstancedMesh&&o.count===340)){const m=new THREE.Matrix4(),p=new THREE.Vector3(),q=new THREE.Quaternion(),sc=new THREE.Vector3();let ch=false;
   for(let i=0;i<im.count;i++){im.getMatrixAt(i,m);m.decompose(p,q,sc);if(sc.x>0&&inZ(p.x,p.z)){sc.set(0,0,0);m.compose(p,q,sc);im.setMatrixAt(i,m);ch=true}}if(ch)im.instanceMatrix.needsUpdate=true}}
 ECM=makeEcho();ECM.g.scale.setScalar(1.5);scene.add(ECM.g);ECM.g.visible=false;
 EC.lair=ECW.lair=makeLair(ECW.LR[0],ECW.LR[1],Math.atan2(ECW.A[0]-ECW.LR[0],ECW.A[1]-ECW.LR[1]),0x9fd8c8);
 // épreuve 1 : les plumes qui flottent
 ECW.feathers=ECW.FE.map(([x,z],i)=>{const F=makeFeather(i%2?0xff8a3d:0x2fc6b8);F.x=x;F.z=z;F.i=i;F.base=H(x,z);F.g.position.set(x,F.base+ecFeH(i),z);scene.add(F.g);F.g.visible=false;F.fly=0;
  const ring=new THREE.Mesh(new THREE.RingGeometry(1.1,1.5,24),glowM(0x2fc6b8,.4));ring.rotation.x=-Math.PI/2;ring.position.set(x,F.base+.08,z);scene.add(ring);ring.visible=false;F.ring=ring;return F});
 // épreuve 2 : cinq rochers, trois Échotins cachés derrière
 ECW.rocks=ECW.HR.map(([x,z],i)=>{const g=new THREE.Group();g.position.copy(ecG(x,z));scene.add(g);const rk=mesh(new THREE.DodecahedronGeometry(1.6,0),lam(0x8e8f96,{flatShading:true}),0,1,0,g);rk.scale.set(1.2,.95,1);rk.rotation.y=i;
  addCol(x,z,1.7);return{g,rk,x,z,i,kid:ECW.HID.indexOf(i),wig:0,emptyAt:0}});
 ECW.kids=[0,1,2].map(k=>{const K=makeEcho({col:[0x7fe3ff,0xffb36b,0xb9f27a][k],wing:[0xb06bff,0x2fc6b8,0xff8fb1][k],crest:0xffd23d});K.g.scale.setScalar(.5);scene.add(K.g);K.g.visible=false;return{K,k,st:'hide',t:0,p:new THREE.Vector3()}});
 // épreuve 3 : la machine à quiz du Capitaine Grisaille
 {const[x,z]=ECW.QZ;const g=new THREE.Group();g.position.copy(ecG(x,z));scene.add(g);g.rotation.y=Math.atan2(ECW.ANT[0]-x,ECW.ANT[1]-z)+Math.PI;
  mesh(new THREE.BoxGeometry(3.2,2.2,1.4),lam(0x7b4bb3),0,1.1,0,g);mesh(new THREE.BoxGeometry(3.4,.2,1.6),lam(0xffc23d),0,2.25,0,g);
  const c=document.createElement('canvas');c.width=256;c.height=128;const x2=c.getContext('2d');x2.fillStyle='#1d2350';x2.fillRect(0,0,256,128);x2.fillStyle='#ffd23d';x2.font='700 54px Fredoka,sans-serif';x2.textAlign='center';x2.fillText('QUIZ',128,64);
  x2.fillStyle='#7fe3ff';x2.font='600 24px Fredoka,sans-serif';x2.fillText('du Capitaine Grisaille',128,104);
  const scr=new THREE.Mesh(new THREE.PlaneGeometry(2.6,1.3),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c)}));scr.position.set(0,1.25,.71);g.add(scr);
  const btn=mesh(new THREE.CylinderGeometry(.5,.55,.35,16),lam(0xff3b4e,{emissive:0x400010}),0,2.5,.1,g);
  mesh(new THREE.CylinderGeometry(.06,.06,2.2,6),lam(0xbfc6d6),1.3,3.3,0,g);const lamp=new THREE.Mesh(new THREE.SphereGeometry(.25,10,8),new THREE.MeshBasicMaterial({color:0x444455}));lamp.position.set(1.3,4.5,0);g.add(lamp);
  const plug=mesh(new THREE.BoxGeometry(.3,.3,.6),lam(0x2b2b33),-1.75,.4,0,g);
  const ring=new THREE.Mesh(new THREE.RingGeometry(2.6,3.1,28),glowM(0xffd23d,.45));ring.rotation.x=-Math.PI/2;ring.position.y=.08;g.add(ring);
  addCol(x,z,1.9);ECW.qz={g,btn,lamp,ring,plug,x,z,press:0}}
 // la page de l’album qui s’envole
 {const c=document.createElement('canvas');c.width=128;c.height=160;const x=c.getContext('2d');x.fillStyle='#fff8e6';x.fillRect(0,0,128,160);x.strokeStyle='#ffc23d';x.lineWidth=8;x.strokeRect(4,4,120,152);
  [[40,45,'#2fc6b8'],[88,45,'#ff8a3d'],[40,110,'#b06bff'],[88,110,'#4fa8ff']].forEach(([a,b,col])=>{x.fillStyle=col;x.beginPath();x.arc(a,b,20,0,Math.PI*2);x.fill()});
  const g=new THREE.Group();const pg=new THREE.Mesh(new THREE.PlaneGeometry(1.1,1.4),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c),side:THREE.DoubleSide}));g.add(pg);
  const gl=new THREE.Mesh(new THREE.SphereGeometry(1.1,12,8),glowM(0xffd23d,.2));g.add(gl);scene.add(g);g.visible=false;ECW.page={g,pg,gl,t:0,on:false}}
 // session 2 : trois perchoirs, un Échotin endormi sur chacun
 ECW.gates=ECW.GP.map(([x,z],i)=>{const g=new THREE.Group();g.position.copy(ecG(x,z));scene.add(g);
  mesh(new THREE.CylinderGeometry(.12,.16,3,6),lam(0x8a6a4a),0,1.5,0,g);mesh(new THREE.CylinderGeometry(.08,.08,1.8,6),lam(0x8a6a4a),0,3,0,g).rotation.z=Math.PI/2;
  const K=makeEcho({col:[0x7fe3ff,0xffb36b,0xb9f27a][i],wing:[0xb06bff,0x2fc6b8,0xff8fb1][i]});K.g.scale.setScalar(.5);K.g.position.set(0,2.95,0);g.add(K.g);
  const ring=new THREE.Mesh(new THREE.RingGeometry(1.6,2.1,24),glowM(0x2fc6b8,.45));ring.rotation.x=-Math.PI/2;ring.position.y=.08;g.add(ring);ring.visible=false;
  addCol(x,z,.4);return{g,K,ring,x,z,i,st:'sleep',t:0,asking:false}});
 // le duel : le perchoir d’Écho au milieu, et les cloches de cristal autour
 {const[x,z]=ECW.A;const g=new THREE.Group();g.position.copy(ecG(x,z));scene.add(g);
  mesh(new THREE.CylinderGeometry(.22,.3,5,8),lam(0x8a6a4a),0,2.5,0,g);mesh(new THREE.CylinderGeometry(.13,.13,2.6,6),lam(0x8a6a4a),0,5,0,g).rotation.z=Math.PI/2;
  ECW.perch={g,top:g.position.y+5.1};addCol(x,z,1)}
 for(let i=0;i<4;i++){const P={i,col:EC_COL[i],g:new THREE.Group(),on:0};scene.add(P.g);
  mesh(new THREE.CylinderGeometry(.75,.95,1.1,10),lam(0xe9edf5),0,.55,0,P.g);
  P.cr=mesh(new THREE.OctahedronGeometry(.7,0),new THREE.MeshLambertMaterial({color:P.col.c,emissive:0x111111,flatShading:true}),0,2.2,0,P.g);P.cr.scale.y=1.4;
  P.glow=new THREE.Mesh(new THREE.SphereGeometry(1.6,14,10),glowM(P.col.c,.12));P.glow.position.y=2.2;P.g.add(P.glow);
  P.ring=new THREE.Mesh(new THREE.RingGeometry(1.4,1.9,24),glowM(P.col.c,.35));P.ring.rotation.x=-Math.PI/2;P.ring.position.y=.08;P.g.add(P.ring);
  ECW.pillars.push(P)}
 // l’album de Bip, pour le film
 {const g=new THREE.Group();mesh(new THREE.BoxGeometry(.9,.12,1.15),lam(0x2fc6b8),0,0,0,g);mesh(new THREE.BoxGeometry(.8,.13,1.05),lam(0xfff8e6),.04,0,0,g);
  mesh(new THREE.CircleGeometry(.22,14),glowM(0xffd23d),0,.07,0,g).rotation.x=-Math.PI/2;scene.add(g);g.visible=false;ECW.album=g}
}
function ecLayPillars(){// les cloches en cercle autour du perchoir (3, ou 4 à partir de 9 ans)
 const n=ecNP();const[x,z]=ECW.A;
 ECW.pillars.forEach((P,i)=>{const on=i<n;P.g.visible=on;if(P.col_)P.col_.off=!on;if(!on)return;const a=i/n*Math.PI*2+.4;const px=x+Math.sin(a)*7.5,pz=z+Math.cos(a)*7.5;P.x=px;P.z=pz;P.g.position.copy(ecG(px,pz));
  if(!P.col_)P.col_=addCol(px,pz,1)});
}
if(IS_MOON)ecLayPillars();

/* ---------- Épreuve 1 : les plumes d’Écho ---------- */
const EC_GAGS=['Écho : « Grisaille chante faux sous la douche ! Douche ! Douche ! »','Écho : « Grisaille dort avec un doudou lapin ! Lapin ! Lapin ! »','Écho : « Grisaille met ses chaussettes sur les oreilles ! Oreilles ! Oreilles ! »'];
function ec1Catch(F){
 if(ECS.asking||F.i!==ECT.f||ecTrial()!==1)return;ECT.f++;save();F.fly=.01;MSFX.ding();MSFX.echo();burst(F.g.position.clone(),0x2fc6b8,36,6);burst(F.g.position.clone(),0xffd23d,20,4);
 floatText(F.i%2?'Plume-question !':'Plume !',F.g.position.clone().add(ecV(0,1.4,0)),'#7fe3ff');setObjective();
 if(ECT.f%2===0)ec1Question();
 else{say(EC_GAGS[(F.i/2)|0]+' Ha ha ! Va à la plume suivante !');setTimeout(()=>MSFX.haha&&MSFX.haha(),2600)}
}
function ec1Question(){
 if(ECS.asking)return;ECS.asking=true;const n=ECT.fq;
 say(n===0?'Hop ! Cette plume-là pose une question : Écho l’a gardée en mémoire !':n===1?'Une plume-question ! Écoute bien.':'La dernière plume-question !');
 setTimeout(()=>ecAsk({kind:['sp','m','sp'][n],title:`🪶 Les plumes d’Écho · question ${n+1}/3`},()=>{ECS.asking=false;ECT.fq=n+1;save();
  if(ECT.fq>=3)ec1Done();else say(ecFeH(ECT.f)>3?'Bravo ! La plume suivante flotte très haut : saute pour l’attraper !':'Bravo ! Va attraper la plume suivante !');setObjective()}),1500);
}
function ec1Done(){
 const F=ECW.feathers[5];say('Toutes les plumes ! Écho, surpris, laisse tomber la première page de l’album de Bip.');
 monGiveCrystal(EC,0,F.g.position.clone(),'Épreuve 2 : au nord-ouest de la base, des Échotins, les bébés d’Écho, jouent à cache-cache derrière les rochers. Approche-toi et écoute : « Coucou ! …ou ! »');
}
function ec1Upd(dt,t){
 const on=ecTrial()===1;
 for(const F of ECW.feathers){
  if(F.fly>0){F.fly+=dt;F.g.position.y+=dt*6;F.g.rotation.y+=dt*12;F.glow.material.opacity=Math.max(0,.22-F.fly*.2);if(F.fly>1.4){F.fly=0;F.g.visible=false}F.ring.visible=false;continue}
  const vis=on&&F.i>=ECT.f;F.g.visible=vis;const cur=F.i===ECT.f;F.ring.visible=vis&&cur;if(!vis)continue;
  F.g.position.y=F.base+ecFeH(F.i)+Math.sin(t*1.6+F.i)*.25;F.f.rotation.y=t*1.2+F.i;F.glow.material.opacity=cur?.3+Math.sin(t*5)*.1:.08;F.g.scale.setScalar(cur?1.25:.8);
  if(cur)F.ring.material.opacity=.3+Math.sin(t*4)*.15}
 if(!on||ECS.asking||!ecFree())return;
 if(Math.floor(ECT.f/2)>ECT.fq){ec1Question();return}
 const F=ECW.feathers[ECT.f];if(!F)return;
 const d=Math.hypot(me.p.x-F.x,me.p.z-F.z),dy=Math.abs(me.p.y+1-F.g.position.y);
 if(d<1.9&&dy<1.8)ec1Catch(F);
 else if(d<4&&ecFeH(F.i)>3&&!ECS.saidHigh){ECS.saidHigh=true;say('Elle flotte haut ! Saute sous la plume pour l’attraper : sur la Lune, on saute très haut !')}
}

/* ---------- Épreuve 2 : cache-cache des Échotins ---------- */
const ecKidsFound=()=>ECT.hid.filter(Boolean).length;
function ec2Hit(R){
 if(ecTrial()!==2||ECS.asking)return false;
 let best=null,bd=1e9;for(const r of ECW.rocks){const d=Math.hypot(r.x-me.p.x,r.z-me.p.z);if(d<R+2.2&&d<bd){bd=d;best=r}}
 if(!best)return false;ec2Open(best);return true;
}
function ec2Open(r){
 r.wig=1;SFX.hit();burst(r.g.position.clone().add(ecV(0,1.5,0)),0xb9bac0,20,4);
 const k=r.kid;
 if(k<0||ECT.hid[k]){if(performance.now()>ECS.emptyT){ECS.emptyT=performance.now()+4000;floatText('Personne !',r.g.position.clone().add(ecV(0,3.4,0)),'#fff');
   say(k<0?'Personne derrière ce rocher ! Approche-toi des autres et écoute : un Échotin répète « Coucou ! ».':'Cet Échotin est déjà rentré chez Écho !')}return}
 const K=ECW.kids[k];K.st='out';K.t=0;K.p.copy(r.g.position).add(ecV(0,2.1,0));K.K.g.visible=true;K.K.sq=1;ECS.asking=true;MSFX.squawk();MSFX.echo();
 floatText('Coucou ! …ou ! …ou !',K.p.clone().add(ecV(0,1.6,0)),'#7fe3ff');
 const n=ecKidsFound();
 say(n===0?'Trouvé ! Un Échotin, le bébé d’Écho ! Il répète tout, comme son papa. Il te pose une question que tu avais ratée… À toi !':n===1?'Encore un Échotin ! « Trouvé ! …vé ! …vé ! » Sa question :':'Le dernier Échotin ! Sa question :');
 setTimeout(()=>ecAsk({kind:['sp','m','sp'][n],title:`🙈 Cache-cache des Échotins ${n+1}/3`},()=>{ECS.asking=false;ECT.hid[k]=true;save();K.st='bye';K.t=0;MSFX.squawk();
  floatText('Bravo ! …avo ! …avo !',K.p.clone().add(ecV(0,1.6,0)),'#7fe3ff');
  if(ecKidsFound()>=3){say('Les trois Échotins sont trouvés ! Ils rapportent la deuxième page de l’album.');monGiveCrystal(EC,1,r.g.position.clone().add(ecV(0,3,0)),'Épreuve 3 : la machine à quiz du Capitaine Grisaille, au nord-est de la base. Frappe-la pour la brancher !')}
  else say(`Il s’envole rejoindre Écho. Encore ${3-ecKidsFound()} Échotin${3-ecKidsFound()>1?'s':''} caché${3-ecKidsFound()>1?'s':''} : écoute bien !`);setObjective()}),2400);
}
function ec2Upd(dt,t){
 const on=ecTrial()===2;ECS.rockT-=dt;
 for(const r of ECW.rocks){r.wig=Math.max(0,r.wig-dt*2);let w=r.wig;
  if(on&&r.kid>=0&&!ECT.hid[r.kid]&&ECW.kids[r.kid].st==='hide'){const d=Math.hypot(me.p.x-r.x,me.p.z-r.z);if(d<14){w=Math.max(w,(Math.sin(t*9)>.6?.5:0)*(1-d/14)*2);
    if(ECS.rockT<=0&&!ECS.asking){ECS.rockT=2.8;MSFX.echo();floatText('Coucou ! …ou ! …ou !',r.g.position.clone().add(ecV(0,3.6,0)),'#7fe3ff')}}}
  r.rk.rotation.z=Math.sin(t*30)*w*.12}
 for(const K of ECW.kids){if(K.st==='hide'){K.K.g.visible=false;continue}K.t+=dt;
  if(K.st==='out'){K.K.g.position.copy(K.p);K.K.g.rotation.y=Math.atan2(me.p.x-K.p.x,me.p.z-K.p.z);K.K.anim(dt,t,{hop:6,happy:1,talk:K.t<1.5,flap:1})}
  else if(K.st==='bye'){K.p.y+=dt*4;K.p.x+=(ECW.LR[0]-K.p.x)*dt*.4;K.p.z+=(ECW.LR[1]-K.p.z)*dt*.4;K.K.g.position.copy(K.p);K.K.anim(dt,t,{fly:1});if(K.t>3){K.st='gone';K.K.g.visible=false}}}
}

/* ---------- Épreuve 3 : le quiz du Capitaine Grisaille ---------- */
function ec3Act(){
 if(ecTrial()!==3||ECS.asking||!$('modal').classList.contains('hide')||performance.now()<ECS.conT)return;ECS.conT=performance.now()+2500;
 const Z=ECW.qz;Z.press=1;
 if(!ECT.droid){SFX.tap();say('La machine à quiz du Capitaine Grisaille ! Elle est débranchée. Programme le droïde pour aller brancher la prise !');
  setTimeout(()=>openDroid(()=>{ECT.droid=true;save();SFX.unlock();MSFX.ding();burst(Z.g.position.clone().add(ecV(0,3,0)),0xffd23d,40,6);
   say('Branché ! Le quiz s’allume. Frappe le gros bouton rouge : Écho va répéter la question !');setObjective()},'🔌 Brancher le quiz de Grisaille'),1500);return}
 if(ECT.qzQ>ECT.qzP){say('Attrape d’abord la page qui s’envole : saute dessous !');return}
 ECS.asking=true;MSFX.buzz();const n=ECT.qzQ;
 floatText('BZZZ !',Z.g.position.clone().add(ecV(0,4,0)),'#ff5a4f');
 say(n===0?'BZZZ ! Première question du grand quiz de la Lune !':n===1?'BZZZ ! Deuxième question !':'BZZZ ! La question finale !');
 setTimeout(()=>ecAsk({kind:['m','sp','m'][n],title:`📺 Le quiz de Grisaille · manche ${n+1}/3`},()=>{ECS.asking=false;ECT.qzQ=n+1;save();ec3Launch();setObjective()}),1400);
}
function ec3Launch(){// une page de l’album s’envole au ralenti
 const Z=ECW.qz,P=ECW.page;P.on=true;P.t=0;P.g.visible=true;P.g.position.copy(Z.g.position).add(ecV(0,3,0));SFX.power();MSFX.ding();
 say('Bonne réponse ! Une page de l’album s’envole… au ralenti, comme tout sur la Lune ! Saute pour l’attraper !');
}
function ec3Catch(){
 const P=ECW.page;if(!P.on)return;P.on=false;P.g.visible=false;ECT.qzP++;save();MSFX.ding();SFX.ok();burst(P.g.position.clone(),0xffd23d,40,6);floatText('Page attrapée !',P.g.position.clone().add(ecV(0,1.4,0)),'#ffd23d');
 if(ECT.qzP>=3){say('Les trois pages ! L’album de Bip est presque complet… mais il manque le sticker doré : Écho l’a gardé dans son repaire !');
  monGiveCrystal(EC,2,ECW.qz.g.position.clone().add(ecV(0,4,0)),'')}
 else say('Attrapée ! Frappe encore le gros bouton rouge pour la manche suivante.');setObjective();
}
function ec3Upd(dt,t){
 const Z=ECW.qz;const on=ecTrial()===3;Z.press=Math.max(0,Z.press-dt*3);Z.btn.position.y=2.5-Z.press*.15;Z.ring.visible=on&&!ECS.asking&&!ECW.page.on;Z.ring.material.opacity=.3+Math.sin(t*4)*.15;
 Z.lamp.material.color.setHex(ECT.droid||EC.s.friend?(Math.sin(t*6)>0?0xffd23d:0xff5a4f):0x444455);Z.plug.material.color.setHex(ECT.droid||EC.s.friend?0x52d36b:0x2b2b33);
 if(on&&ECT.qzQ>ECT.qzP&&!ECW.page.on){ECW.page.on=true;ECW.page.t=4;ECW.page.g.visible=true}
 const P=ECW.page;if(!P.on){P.g.visible=false;return}
 P.t+=dt;const r=3.5,a=P.t*.45;const hi=AGE()<=6?2.2:3.2;const h=P.t<1.5?3+P.t*.5:Math.max(1.4,hi-(P.t>14?(P.t-14)*.25:0));// elle redescend doucement si on ne l’attrape pas
 P.g.position.set(Z.x+Math.sin(a)*r,H(Z.x,Z.z)+h+Math.sin(t*2)*.3,Z.z+Math.cos(a)*r);P.pg.rotation.y=t*1.5;P.pg.rotation.z=Math.sin(t*2)*.3;
 if(state==='play'&&!cut&&!me.car&&P.t>1.5){const d=Math.hypot(me.p.x-P.g.position.x,me.p.z-P.g.position.z),dy=Math.abs(me.p.y+1-P.g.position.y);if(d<1.9&&dy<1.9)ec3Catch()}
}

/* ---------- Le film d’annonce (~21 s) ---------- */
function echoIntro(){
 const v=ecV,E=ECM;const[ax,az]=ECW.ANT;const ANT=v(ax,H(ax,az)+10.6,az);
 const BP=v(ax+4,H(ax+4,az+13)+2.3,az+13);const AL=ECW.album;AL.visible=true;
 const OUT=ecG(ECW.LR[0],ECW.LR[1]).add(v(0,9,0));const SKY=ANT.clone().add(v(40,40,-30));
 E.g.visible=true;E.g.scale.setScalar(1.5);E.g.position.copy(SKY);let grab=false;
 const albumAt=()=>grab?E.g.position.clone().add(v(0,1.3,0).add(v(Math.sin(E.g.rotation.y),0,Math.cos(E.g.rotation.y)).multiplyScalar(1.4))):BP.clone().add(v(0,1.4+Math.sin(performance.now()/300)*.1,.6));
 const shout=(p,txt)=>floatText(txt,p.clone().add(v(0,2.6,0)),'#7fe3ff');
 playFilm([
  {d:4.4,on(){say('Bip : « Regarde, chevalier ! Mon album de stickers de la Lune ! Il est presque plein ! »');MSFX.bipr&&MSFX.bipr()},
   upd(k,dt){const t=performance.now()/1000;bip.position.copy(BP).add(v(0,Math.abs(Math.sin(t*5))*.15,0));AL.position.copy(albumAt());AL.rotation.set(-.6,t*.8,0);E.g.position.copy(SKY)},
   cam:k=>{const a=.6+k*.4;return[BP.clone().add(v(Math.sin(a)*8,2.5,Math.cos(a)*8)),BP.clone().add(v(0,.8,0))]},snap:true},
  {d:4.6,on(){say('« …plein ! …plein ! …plein ! » Qui répète ? Oh ! C’est Écho, le perroquet qui répète tout !');MSFX.echo();setTimeout(()=>{MSFX.squawk();bigText('Écho !')},1400)},
   upd(k,dt){const t=performance.now()/1000;const q=Math.min(1,k/.55),e=1-Math.pow(1-q,3);E.g.position.lerpVectors(SKY,ANT,e);E.g.rotation.y=Math.atan2(BP.x-ANT.x,BP.z-ANT.z);
    E.anim(dt,t,{fly:q<1,talk:q>=1,happy:q>=1});if(q<1&&Math.random()<dt*20)burst(E.g.position.clone(),pick([0x2fc6b8,0xff8a3d,0xb06bff]),5,2);
    bip.position.copy(BP);AL.position.copy(albumAt())},
   cam:k=>[ANT.clone().add(v(10,-3,14)),E.g.position.clone().add(v(0,1.2,0))],snap:true},
  {d:5.2,on(){say('Écho : « Grisaille fait des bisous à sa soucoupe ! Bisous ! Bisous ! Et Grisaille a peur du noir ! Du noir ! Du noir ! »');setTimeout(()=>MSFX.haha&&MSFX.haha(),3400);
    setTimeout(()=>shout(E.g.position,'Bisous ! Bisous !'),500);setTimeout(()=>shout(E.g.position,'Peur du noir !'),2600)},
   upd(k,dt){const t=performance.now()/1000;E.g.position.copy(ANT);E.anim(dt,t,{talk:1,hop:5,tilt:1,flap:k>.5});bip.position.copy(BP).add(v(0,Math.abs(Math.sin(t*9))*.25,0));AL.position.copy(albumAt())},
   cam:k=>[ANT.clone().add(v(-4.5,.5,6)),ANT.clone().add(v(0,1.6,0))],snap:true},
  {d:4.4,on(){MSFX.flap();say('Il fonce sur l’album ! « Mes stickers ! » crie Bip. « Mes stickers ! Mes stickers ! » répète Écho… et il l’emporte vers son perchoir, à l’ouest !');setTimeout(()=>{grab=true;MSFX.squawk();shout(E.g.position,'Mes stickers ! Mes stickers !')},1300)},
   upd(k,dt){const t=performance.now()/1000;const q=Math.min(1,k/.3);
    if(!grab){E.g.position.lerpVectors(ANT,BP.clone().add(v(0,1.8,1)),q)}else{const d=OUT.clone().sub(E.g.position);if(d.length()>1)E.g.position.addScaledVector(d.normalize(),dt*14);E.g.rotation.y=Math.atan2(d.x,d.z)}
    E.anim(dt,t,{fly:1,talk:grab});AL.position.copy(albumAt());bip.position.copy(BP).add(v(0,Math.abs(Math.sin(t*12))*.3,0))},
   cam:k=>[BP.clone().add(v(6,4,9)),E.g.position.clone().lerp(BP,.4)],snap:true},
  {d:3,on(){say('Bip : « Mon album ! » Épreuve 1 : attrape les plumes qu’Écho a perdues, au sud de la base !')},
   upd(k,dt){const t=performance.now()/1000;const d=OUT.clone().sub(E.g.position);if(d.length()>1)E.g.position.addScaledVector(d.normalize(),dt*14);E.anim(dt,t,{fly:1});AL.position.copy(albumAt());bip.position.copy(BP)},
   cam:k=>[BP.clone().add(v(-3,1.5,5)),BP.clone().add(v(0,.6,0))],snap:true}
 ],()=>{AL.visible=false;EC.s.film=true;save();EC.start();setObjective()});
}
EC.ready=()=>IS_MOON&&WS.intro&&monAfter(MX)&&!tour.on&&!boss.on&&!cine.on;
EC.intro=()=>echoIntro();

/* ---------- Placement selon l’avancée ---------- */
function ecPerchPos(){const L=ECW.lair;const p=new THREE.Vector3(L.front[0],0,L.front[1]).add(new THREE.Vector3(L.fwd.z*4,0,-L.fwd.x*4));p.y=H(p.x,p.z);return p}
function ecPlace(){
 if(!IS_MOON)return;const E=ECM;E.g.scale.setScalar(1.5);E.stars.visible=false;
 if(!EC.s.film){E.g.visible=false;return}
 E.g.visible=true;const p=ecPerchPos();if(EC.s.friend)E.g.scale.setScalar(1.1);E.g.position.copy(p);E.g.rotation.y=Math.atan2(ECW.lair.fwd.x,ECW.lair.fwd.z);
}
EC.start=()=>{
 if(!IS_MOON)return;const L=ECW.lair;
 ECS.asking=false;ECS.saidHigh=false;ecLayPillars();
 ECW.feathers.forEach(F=>{F.fly=0});ECW.page.on=false;ECW.page.g.visible=false;
 ECW.kids.forEach(K=>{K.st='hide';K.K.g.visible=false});
 ECW.gates.forEach(G=>{G.asking=false;G.st=ECT.gate[G.i]?'gone':'sleep';G.t=0;G.K.g.visible=!ECT.gate[G.i];G.K.g.position.set(0,2.95,0)});
 ecClearFight();
 if(EC.s.friend)L.openDoor(true);else L.close();L.setSlots(monCrys(EC));
 ecPlace();
};
EC.busy=()=>!!(ECS.asking||ECW.gates.some(G=>G.asking)||(ecTrial()===3&&ECW.page.on));

/* ---------- Session 1 : cibles, carnet, mini-carte ---------- */
EC.trials=()=>[
 {d:EC.s.crys[0],e:'🪶',t:'Les plumes d’Écho : attrape les 6 plumes qui flottent (saute pour les plus hautes !)',p:`${ECT.f}/6`},
 {d:EC.s.crys[1],e:'🙈',t:'Cache-cache : trouve les 3 Échotins cachés derrière les rochers (écoute « Coucou ! »)',p:`${ecKidsFound()}/3`},
 {d:EC.s.crys[2],e:'📺',t:'Le quiz de Grisaille : branche la machine, puis 3 manches et 3 pages à attraper',p:`${ECT.qzP}/3`}];
EC.target=()=>{
 const tr=ecTrial();
 if(tr===1){const F=ECW.feathers[Math.min(5,ECT.f)];return[F.x,F.z,`Épreuve 1 : attrape la plume qui brille (${ECT.f}/6)${ecFeH(ECT.f)>3?' : saute !':''}`]}
 if(tr===2){// on guide vers le coin des rochers, pas vers l’Échotin
  return[-86,-24,`Épreuve 2 : trouve les Échotins derrière les rochers : approche-toi et frappe le rocher qui dit « Coucou » (${ecKidsFound()}/3)`]}
 if(tr===3){const Z=ECW.qz;if(ECW.page.on){const p=ECW.page.g.position;return[p.x,p.z,'Épreuve 3 : saute pour attraper la page qui flotte']}
  return[Z.x,Z.z,!ECT.droid?'Épreuve 3 : frappe la machine à quiz de Grisaille pour la brancher (droïde)':`Épreuve 3 : frappe le gros bouton rouge du quiz (manche ${ECT.qzQ+1}/3)`]}
 return null;
};
const ecGateNext=()=>ECW.gates.find(G=>!ECT.gate[G.i])||null;
EC.target2=()=>{const G=ecGateNext();if(G)return[G.x,G.z,`Session 2 : réveille l’Échotin qui dort sur son perchoir (${ECT.gate.filter(Boolean).length}/3)`];
 return[ECW.A[0],ECW.A[1],'Va au perchoir d’Écho, au milieu des cloches de cristal : le duel commence !']};
EC.map=(c,tx,tz)=>{
 if(!EC.s.film)return;c.font='20px sans-serif';const tr=ecTrial();
 if(tr===1){const F=ECW.feathers[Math.min(5,ECT.f)];c.fillText('🪶',tx(F.x),tz(F.z))}
 if(tr===2)c.fillText('🙈',tx(-86),tz(-24));
 if(tr===3)c.fillText('📺',tx(ECW.QZ[0]),tz(ECW.QZ[1]));
 if(monSession(EC)===2)for(const G of ECW.gates)if(!ECT.gate[G.i])c.fillText('💤',tx(G.x),tz(G.z));
 c.fillText(EC.s.friend?'😊':'🦜',tx(ECW.LR[0]),tz(ECW.LR[1]));
};

/* ---------- Session 2 : les Échotins endormis sur leurs perchoirs ---------- */
function ecGateHit(G){
 if(!G||G.asking||ECT.gate[G.i]||G!==ecGateNext()||monSession(EC)!==2)return;G.asking=true;G.st='awake';G.t=0;G.K.sq=1;SFX.hit();MSFX.squawk();
 floatText('Hein ? …ein ? …ein ?',G.g.position.clone().add(ecV(0,4.6,0)),'#7fe3ff');const k=ECT.gate.filter(Boolean).length;
 say(k===0?'Tu as réveillé un Échotin ! « Bonjour ! …jour ! …jour ! » Il te laisse passer si tu réponds à sa question.':'Encore un Échotin réveillé ! Sa question :');
 setTimeout(()=>ecAsk({kind:['sp','m','sp'][k],title:`💤 L’Échotin du perchoir ${k+1}/3`},()=>{G.asking=false;ECT.gate[G.i]=true;save();G.st='bye';G.t=0;MSFX.flap();
  floatText('Merci ! …ci ! …ci !',G.g.position.clone().add(ecV(0,4.6,0)),'#7fe3ff');
  say(ecGateNext()?`Il s’envole vers les cloches. Encore ${3-ECT.gate.filter(Boolean).length} Échotin${3-ECT.gate.filter(Boolean).length>1?'s':''} à réveiller !`:'Les trois Échotins sont réveillés ! Va au perchoir d’Écho, au milieu des cloches de cristal : le duel commence !');setObjective()}),2200);
}
function ecGatesUpd(dt,t){
 const on=IS_MOON&&monSession(EC)===2&&!fight.on;
 for(const G of ECW.gates){const done=ECT.gate[G.i];G.ring.visible=on&&!done&&G===ecGateNext();if(G.ring.visible)G.ring.material.opacity=.3+Math.sin(t*4)*.15;
  if(G.st==='sleep'){G.K.g.visible=!done;G.K.anim(dt,t,{sleep:1});if(on&&!done&&Math.random()<dt*.3&&ecNear([G.x,G.z],25))floatText('Z z z…',G.g.position.clone().add(ecV(0,4.4,0)),'#fff')}
  else if(G.st==='awake'){G.t+=dt;G.K.g.rotation.y=Math.atan2(me.p.x-G.x,me.p.z-G.z);G.K.anim(dt,t,{hop:6,talk:G.t<1.5,tilt:1})}
  else if(G.st==='bye'){G.t+=dt;G.K.g.position.y+=dt*3;G.K.g.position.x+=dt*2;G.K.anim(dt,t,{fly:1});if(G.t>2.5){G.st='gone';G.K.g.visible=false}}}
}

/* ---------- Coups d’épée pendant les épreuves ---------- */
EC.strike=R=>{
 if(!IS_MOON||me.monHit||fight.on)return false;const tr=ecTrial();
 if(tr===2&&ec2Hit(R)){me.monHit=true;return true}
 if(tr===3&&Math.hypot(ECW.QZ[0]-me.p.x,ECW.QZ[1]-me.p.z)<R+2.2){me.monHit=true;ec3Act();return true}
 if(monSession(EC)===2){const G=ecGateNext();if(G&&!G.asking&&Math.hypot(G.x-me.p.x,G.z-me.p.z)<R+1.6){me.monHit=true;ecGateHit(G);return true}}
 return false;
};
// l’Élan fait aussi bouger les rochers
EC.force=p=>{if(!IS_MOON||fight.on||ECS.asking)return;if(ecTrial()===2){for(const r of ECW.rocks)if(Math.hypot(r.x-p.x,r.z-p.z)<6){ec2Open(r);return}}};

/* ---------- Interactions ---------- */
if(IS_MOON){
 ITEMS.push({pos:()=>ECM.g.position,r:6,icon:'🦜',label:'Écho',cond:()=>!me.car&&EC.s.film&&!EC.s.friend&&!fight.on&&monSession(EC)===1.5,act:()=>{
  say(`Chut… Écho fait la sieste, la tête sous l’aile. Il répète même en dormant : « Z z z… z z z… ». Son repaire s’ouvrira dans ${monWaitMin(EC)} minute${monWaitMin(EC)>1?'s':''}, ou à ta prochaine visite.`);MSFX.snore()}});
 ITEMS.push({pos:()=>ECM.g.position,r:6,icon:'🦜',label:'Écho',cond:()=>!me.car&&EC.s.friend&&!fight.on&&!tour.on&&ECM.g.visible,act:()=>{
  ECM.sq=1;ECM.talk(2);MSFX.squawk();
  say(pick(['Écho : « Tu savais ? Sur la Lune, il n’y a pas d’air : le son ne voyage pas. Pas d’écho ! …cho ! …cho ! »','Écho : « Un écho, c’est un son qui rebondit sur une montagne et qui revient ! …vient ! »','Écho : « Les perroquets imitent les voix. Moi, j’imite le Capitaine Grisaille : « Je suis le plus beau ! » Ha ha ! »','Écho : « Bravo, Chevalier de la Lune ! …une ! …une ! »','Écho : « Pardon pour l’album de Bip. Je voulais juste qu’on me parle ! »']))}});
 ITEMS.push({pos:()=>ECW.qz.g.position,r:3.8,icon:'📺',label:'Quiz',cond:()=>!me.car&&ecTrial()===3&&!ECS.asking&&!ECW.page.on,act:()=>ec3Act()});
 ITEMS.push({pos:()=>ECW.qz.g.position,r:3.8,icon:'🏷️',label:'Stickers',cond:()=>!me.car&&EC.s.friend,act:()=>{SFX.tap();ecShowAlbum()}});
}

/* ---------- Session 2 : le duel des cloches ---------- */
function ecClearFight(){ECF.st='wait';ECF.t=0;ECF.seq=[];ECF.inp=[];ECF.i=0;ECF.hint=-1;ECW.pillars.forEach(P=>{P.on=0})}
const ecStep=()=>AGE()<=6?1.35:AGE()<=8?1.1:.9;
function ecSeqLen(){return AGE()<=6?(fight.hits===0?2:3):AGE()<=8?3:4}
function ecNewSeq(){const n=ecNP(),L=ecSeqLen();const s=[];for(let i=0;i<L;i++){let c;do{c=rint(0,n-1)}while(i>0&&c===s[i-1]);s.push(c)}return s}
function ecLight(i,who){const P=ECW.pillars[i];if(!P)return;P.on=1;MSFX.note(i);burst(P.g.position.clone().add(ecV(0,2.4,0)),P.col.c,22,4);
 floatText(P.col.n+' !',P.g.position.clone().add(ecV(0,4,0)),'#'+P.col.c.toString(16).padStart(6,'0'));
 if(who==='kid'){ECM.talk(.8);setTimeout(()=>{if(fight.on)floatText(P.col.n.slice(-3).toLowerCase()+' ! …'+P.col.n.slice(-2).toLowerCase()+' !',ECF.p.clone().add(ecV(0,4.2,0)),'#7fe3ff')},350)}}
const ecExpect=()=>fight.ph===1?ECF.seq[ECF.seq.length-1-ECF.inp.length]:ECF.seq[ECF.inp.length];
function ecShow(){ECF.st='show';ECF.t=0;ECF.i=-1;ECF.lk=null;ECF.cur=null;ECF.inp=[];ECF.hint=-1;say(fight.ph===2?'Écho répète ta suite… écoute !':'Écho chante sa suite : écoute et regarde les cloches !')}
function ecFightFail(txt){
 ECF.fails++;MSFX.prrt();ECM.talk(1.2);ECM.sq=1;floatText('PRRT ! Raté ! …té !',ECF.p.clone().add(ecV(0,4.4,0)),'#ff8fb1');ECF.st='oops';ECF.t=0;ECF.inp=[];say(txt);
}
function ecPillarHit(i){// un coup d’épée sur une cloche
 if(!fight.on||fight.mode!=='act')return;const st=ECF.st,n=ecNP();if(i>=n)return;
 if(st==='input'){
  if(i===ecExpect()){ecLight(i,'kid');ECF.inp.push(i);ECF.hint=-1;
   if(ECF.inp.length>=ECF.seq.length){ECF.st='done';ECF.t=0;setTimeout(()=>{if(fight.on&&ECF.st==='done'){ECM.sq=1;MSFX.prrt();ecFall('Écho s’emmêle les plumes : « Rouge… bleu… euh… PRRT ! » Il tombe tout étourdi ! Vite, frappe-le !')}},700)}}
  else ecFightFail(fight.ph===1?'Oups ! À l’envers : commence par la DERNIÈRE cloche qu’il a chantée. Écho rejoue sa suite !':'Oups ! Ce n’était pas la bonne cloche. Écho rejoue sa suite, regarde bien !');
  return}
 if(st==='free'){if(ECF.inp.includes(i)){floatText('Une autre couleur !',ECW.pillars[i].g.position.clone().add(ecV(0,4.6,0)),'#fff');return}
  ecLight(i,'kid');ECF.inp.push(i);if(ECF.inp.length>=n){ECF.seq=ECF.inp.slice();ECF.inp=[];ECF.st='echoWait';ECF.t=0}return}
 if(st==='predict'){if(ECF.inp.includes(i)){floatText('Une autre couleur !',ECW.pillars[i].g.position.clone().add(ecV(0,4.6,0)),'#fff');return}
  ecLight(i,'kid');ECF.inp.push(i);
  if(ECF.inp.length>=n){const same=ECF.inp.every((x,k)=>x===ECF.seq[k]);
   if(same){ECF.fails++;MSFX.prrt();ECM.talk(1.5);floatText('Je l’ai devinée ! …vinée !',ECF.p.clone().add(ecV(0,4.4,0)),'#ff8fb1');say('PRRT ! Écho a deviné : c’est la même suite ! Change l’ordre des cloches pour le tromper !');ECF.inp=[];ECF.hint=ECF.fails>=2?ECF.seq.find((x,k)=>k>0):-1}
   else{ECF.st='done';ECF.seq=ECF.inp.slice();ecFall('Écho attendait l’autre suite… « Hein ? …hein ? » Il se cogne la tête contre son perchoir ! Vite, frappe-le !')}}}
}
function ecFall(txt){ECF.landP=ecG(ECW.A[0]+2.2,ECW.A[1]+2.2);ECF.from=ECF.p.clone();ECF.ft=0;fightStun(txt)}
function ecPillarStrike(R){
 if(me.monHit)return true;let best=null,bd=1e9;for(const P of ECW.pillars){if(!P.g.visible)continue;const d=Math.hypot(P.x-me.p.x,P.z-me.p.z);if(d<R+1.8&&d<bd){bd=d;best=P}}
 if(!best)return false;me.monHit=true;
 if(['input','free','predict'].includes(ECF.st))ecPillarHit(best.i);else{MSFX.note(best.i);best.on=.6;floatText(ECF.st==='show'||ECF.st==='echo'?'Écoute d’abord !':'Attends Écho !',best.g.position.clone().add(ecV(0,4.4,0)),'#fff')}
 return true;
}
EC.fight={
 pos:()=>ECF.p,rad:()=>fight.mode==='stun'||fight.mode==='q'?1.5:1.2,
 hint:()=>fight.mode==='stun'?'Vite, frappe Écho : il a le tournis !':fight.mode==='q'?'Réponds pour recharger ton épée':fight.mode==='intro'?'Écho s’installe sur son perchoir…':
  ECF.st==='show'||ECF.st==='echo'?'Écoute et regarde la suite d’Écho':ECF.st==='input'?(fight.ph===1?'Frappe les cloches À L’ENVERS':'Frappe les cloches dans le même ordre'):ECF.st==='free'?'Frappe les cloches dans l’ordre que tu veux':ECF.st==='predict'?'Trompe Écho : un AUTRE ordre !':EC.fight.phases[fight.ph].hint,
 start(){const L=ECW.lair;L.openDoor();ECM.g.visible=true;ECF.p.copy(ecPerchPos()).add(ecV(0,1,0));ECF.introT=0;ECF.fails=0;ecLayPillars();
  say('Écho : « Un duel de cloches ? Duel ! Duel ! Je répète tout, moi ! » Écoute bien ses suites et frappe les cloches avec ton épée !',true);MSFX.squawk()},
 stun(on){if(on){ECF.st='stun'}},
 ouch(){ECM.sq=1.2;ECM.shake=1;MSFX.squawk();burst(ECF.p.clone().add(ecV(0,2,0)),0x2fc6b8,40,7);burst(ECF.p.clone().add(ecV(0,2,0)),0xff8a3d,24,5);
  floatText(pick(['Aïe ! …ïe !','Pouic ! …ouic !','Ouille ! …ouille !']),ECF.p.clone().add(ecV(0,4.4,0)),'#7fe3ff')},
 upd(dt,t){
  if(fight.mode==='win')return;const E=ECM;const top=ecV(ECW.A[0],ECW.perch.top,ECW.A[1]);
  ECW.pillars.forEach(P=>{P.on=Math.max(0,P.on-dt*1.6);const hint=ECF.hint===P.i&&ECF.st!=='show'&&Math.sin(t*8)>0;const k=Math.max(P.on,hint?.7:0);
   P.cr.material.emissive.setHex(k>.05?P.col.c:0x111111);P.cr.material.emissiveIntensity=.3+k*.7;P.glow.material.opacity=.1+k*.5;P.cr.scale.set(1+k*.2,1.4+k*.3,1+k*.2);P.cr.rotation.y+=dt*(.5+k*4)});
  if(fight.mode==='intro'){ECF.introT+=dt;ECF.p.lerp(top,Math.min(1,dt*1.5));E.g.position.copy(ECF.p);E.anim(dt,t,{fly:ECF.p.distanceTo(top)>.5});if(ECF.introT>3.6)fightPhase();return}
  if(fight.mode==='stun'||fight.mode==='q'){if(ECF.landP){ECF.ft=Math.min(1,(ECF.ft||0)+dt*1.4);ECF.p.lerpVectors(ECF.from,ECF.landP,ECF.ft);ECF.p.y+=Math.sin(ECF.ft*Math.PI)*1.5}
   E.g.position.copy(ECF.p);E.anim(dt,t,{dizzy:1});if(Math.random()<dt*.5)floatText(pick(['Ça tourne… tourne…','Rouge… bleu… ?','PRRT…']),ECF.p.clone().add(ecV(0,4,0)),'#7fe3ff');return}
  // en vol au-dessus des cloches pendant qu’il chante, sinon sur son perchoir
  let to=top;if((ECF.st==='show'||ECF.st==='echo')&&ECF.cur!=null){const P=ECW.pillars[ECF.cur];to=P.g.position.clone().add(ecV(0,4.2,0))}
  const far=ECF.p.distanceTo(to)>.4;ECF.p.lerp(to,Math.min(1,dt*4));E.g.position.copy(ECF.p);
  E.g.rotation.y+=angDiff(E.g.rotation.y,Math.atan2(me.p.x-ECF.p.x,me.p.z-ECF.p.z))*Math.min(1,dt*4);
  E.anim(dt,t,{fly:far,flap:ECF.st==='show'||ECF.st==='echo',tilt:ECF.st==='input'||ECF.st==='predict',happy:ECF.st==='oops',hop:ECF.st==='oops'?6:0});
 },
 phases:[
  {intro:'Phase 1 : Écho chante une suite de cloches. Rejoue-la dans le même ordre, avec ton épée !',hint:'Rejoue la suite d’Écho dans le même ordre',nope:'Frappe les cloches, pas Écho !',
   begin(){ECF.seq=ecNewSeq();ECF.fails=0;ECF.st='wait';ECF.t=0},again(){ECF.seq=ecNewSeq();ECF.fails=0;ECF.st='wait';ECF.t=0},strike:R=>ecPillarStrike(R),upd(dt,t){ecFightUpd(dt,t)}},
  {intro:'Phase 2 : plus difficile ! Rejoue la suite d’Écho À L’ENVERS : de la dernière cloche à la première !',hint:'Rejoue la suite à l’envers',nope:'Frappe les cloches, pas Écho !',
   begin(){ECF.seq=ecNewSeq();ECF.fails=0;ECF.st='wait';ECF.t=0},again(){ECF.seq=ecNewSeq();ECF.fails=0;ECF.st='wait';ECF.t=0},strike:R=>ecPillarStrike(R),upd(dt,t){ecFightUpd(dt,t)}},
  {intro:'Phase 3 : Écho copie tout ! Frappe toutes les cloches dans l’ordre que tu veux : il va retenir ta suite… puis trompe-le !',hint:'Frappe toutes les cloches, dans l’ordre que tu veux',nope:'Frappe les cloches, pas Écho !',
   begin(){ECF.seq=[];ECF.inp=[];ECF.fails=0;ECF.st='free';ECF.t=0;ECF.hint=-1},again(){ECF.inp=[];ECF.fails=0;ECF.st='echoWait';ECF.t=0;ECF.hint=-1},strike:R=>ecPillarStrike(R),upd(dt,t){ecFightUpd(dt,t)}}
 ],
 win(done){
  ecClearFight();ECM.sq=1.6;MSFX.squawk();camShake=.5;const hp=ECF.p.clone().add(ecV(0,3,0));burst(hp,0x2fc6b8,90,9);
  setTimeout(()=>{bigText('Gagné !');burst(hp,0xffd23d,60,7)},700);
  EC.s.friend=true;EC.s.date=today();ECT.gold=true;SAVE.rangLune=true;SAVE.stars+=25;save();updHUD();
  say('Écho (tout content) : « Bravo ! Bravo ! Tu m’as eu ! Pardon pour l’album… Je voulais juste que quelqu’un me parle. »',true);
  setTimeout(()=>fadeTo(()=>{if(me.car)mount(false);const A=ecG(ECW.A[0],ECW.A[1]);me.p.copy(A.clone().add(ecV(4,0,4)));me.p.y=H(me.p.x,me.p.z);me.v.set(0,0,0);me.yaw=Math.atan2(-4,-4);hero.g.position.copy(me.p);hero.g.rotation.y=me.yaw},()=>ecRewardFilm(done)),6500);
 }
};
function ecFightUpd(dt,t){
 ECF.t+=dt;const st=ECF.st;
 if(st==='wait'){if(ECF.t>1.6)ecShow();return}
 if(st==='show'||st==='echo'){const step=ecStep()*(ECF.fails>=2?1.35:1);const k=Math.floor(ECF.t/step);
  if(k!==ECF.i){ECF.i=k;
   if(k<ECF.seq.length){ECF.cur=ECF.seq[k];ECF.lt=ECF.t+step*.45;ECF.lk=k}
   else{ECF.cur=null;
    if(st==='echo'){ECF.st='predict';ECF.t=0;ECF.inp=[];say('Écho : « Je connais ta suite ! …suite ! » Trompe-le : frappe les cloches dans un AUTRE ordre !')}
    else{ECF.st='input';ECF.t=0;ECF.inp=[];if(ECF.fails>=2)ECF.hint=ecExpect();say(fight.ph===1?'À toi ! À l’envers : commence par la dernière cloche !':'À toi ! Frappe les cloches dans le même ordre !')}
    return}}
  // la cloche sonne quand Écho arrive au-dessus
  if(ECF.lk!=null&&ECF.t>=ECF.lt){ecLight(ECF.seq[ECF.lk]);ECM.talk(.6);ECF.lk=null}
  return}
 if(st==='echoWait'){if(ECF.t>1){ECF.st='echo';ECF.t=0;ECF.i=-1;ECF.lk=null;ECF.cur=null;say('Écho : « Je répète ! » Il chante ta suite…')}return}
 if(st==='oops'){if(ECF.t>2.2)ecShow();return}
 if(st==='input'&&ECF.fails>=2)ECF.hint=ecExpect();
}
// la question de la phase (au niveau normal ; elle reprend un mot ou un calcul raté s’il y en a)
EC.fightAsk=onOk=>ecAsk({kind:fight.ph===1?'sp':'m',title:'⚡ Recharge ton épée : réponds juste !'},onOk);
function showGoldSticker(then){
 const md=openModal(`<div class="card fact friend"><div class="ctop"><span class="tag">🏅 Le sticker doré !</span><button class="say" id="gSay">🔊</button></div>
  <div class="fcard"><img src="${ecGoldTex().toDataURL()}" alt="Sticker doré : Chevalier de la Lune" style="width:200px;height:200px;display:block;margin:6px auto;filter:drop-shadow(0 6px 14px rgba(0,0,0,.35))">
  <h2>${SAVE.name?esc(SAVE.name)+', ':''}Chevalier de la Lune !</h2><p>Écho rend l’album de Bip… avec le sticker doré, le plus rare de tous !</p><p>Tu as réussi le grand quiz de la Lune${ECT.rev?` : ${ECT.rev} mot${ECT.rev>1?'s':''} ou calcul${ECT.rev>1?'s':''} raté${ECT.rev>1?'s':''} avant, réussi${ECT.rev>1?'s':''} cette fois`:''} !</p><p class="rew">Montre ton album de stickers à tes parents !</p></div>
  <div class="btns"><button class="btn" id="gAlb">🏷️ Voir l’album</button><button class="btn main" id="gOk">Super ! ✓</button></div></div>`,'fcard');
 const txt=`Le sticker doré ! Tu deviens Chevalier de la Lune ! Écho rend l’album de Bip. ${ECT.rev?`Tu as réussi ${ECT.rev} ${ECT.rev>1?'questions':'question'} que tu avais ratées avant !`:''} Montre ton album à tes parents !`;
 speak(txt);md.querySelector('#gSay').onclick=()=>speak(txt);
 md.querySelector('#gAlb').onclick=()=>{SFX.tap();ecShowAlbum(()=>showGoldSticker(then))};
 md.querySelector('#gOk').onclick=()=>{SFX.ok();closeModal();then&&then()};
}
function ecRewardFilm(done){
 const v=ecV,E=ECM;const A=ecG(ECW.A[0],ECW.A[1]);const CP=A.clone().add(v(1,0,1));E.g.visible=true;E.g.position.copy(CP);E.g.scale.setScalar(1.5);E.g.rotation.y=Math.atan2(me.p.x-CP.x,me.p.z-CP.z);
 const AL=ECW.album;const bpos=()=>me.p.clone().add(v(0,2.4,1));let give=0;
 playFilm([
  {d:5,on(){say('Écho rend l’album à Bip : « Pardon, Bip ! …ip ! …ip ! » Bip le serre très fort. Toutes les pages sont là !');AL.visible=true;MSFX.squawk();setTimeout(()=>{give=1;MSFX.ding()},1500)},
   upd(k,dt){const t=performance.now()/1000;E.anim(dt,t,{happy:1,talk:k<.6,flap:k<.3});bip.position.copy(bpos()).add(v(0,Math.abs(Math.sin(t*8))*.2,0));
    AL.position.copy(give?bip.position.clone().add(v(0,.9,.5)):E.g.position.clone().add(v(0,2.3,.9)));AL.rotation.set(-.5,t,0)},
   cam:k=>{const m=CP.clone().lerp(me.p,.5);return[m.clone().add(v(-8,4,6)),m.add(v(0,1.8,0))]},snap:true},
  {d:5.4,on(){SFX.power();say(`Et dans l’album, un sticker tout doré : Chevalier de la Lune ! ${SAVE.name?esc(SAVE.name)+', tu':'Tu'} es Chevalier de la Lune !`);setTimeout(()=>{bigText('Chevalier de la Lune !');SFX.win();burst(me.p.clone().add(v(0,2.5,0)),0xffd23d,70,7)},1400)},
   upd(k,dt){const t=performance.now()/1000;E.anim(dt,t,{happy:1,hop:4,talk:k>.4});bip.position.copy(bpos());AL.position.copy(bip.position.clone().add(v(0,.9,.5)));AL.rotation.set(-.5,t,0)},
   cam:k=>[me.p.clone().add(v(-3.5,2.2,3.5)),me.p.clone().add(v(0,1.6,0))],snap:true},
  {d:3.6,on(){MSFX.squawk();say('Écho : « Chevalier de la Lune ! …une ! …une ! » Il est ton ami !')},
   upd(k,dt){const t=performance.now()/1000;E.anim(dt,t,{happy:1,hop:5,flap:1,talk:1});bip.position.copy(bpos())},
   cam:k=>[CP.clone().add(v(-6,3+k*2,5)),CP.clone().add(v(0,2,0))],snap:true}
 ],()=>{AL.visible=false;ecPlace();
  showGoldSticker(()=>showFriendCard(EC,()=>showTeaser(EC.next,()=>{done();
   say(WS.boss?'Écho est ton ami : il t’attend devant son perchoir, à l’ouest de la base de Grisaille. Ton album de stickers est à la machine à quiz !':'Écho est ton ami ! Il reste à trouver les trois cristaux de lune pour éteindre le bouclier du Capitaine Grisaille.')})))});
}

/* ---------- Mise à jour ---------- */
let ecIdle=0,ecSnoreT=0;
EC.upd=(dt,t)=>{
 if(!IS_MOON)return;const E=ECM;
 if(film.on)return;
 ec1Upd(dt,t);ec2Upd(dt,t);ec3Upd(dt,t);ecGatesUpd(dt,t);
 const fon=fight.on&&fight.m===EC;
 ECW.pillars.forEach(P=>{if(!fon){P.on=Math.max(0,P.on-dt*1.6);P.cr.rotation.y+=dt*.4;P.glow.material.opacity=.08+P.on*.4;P.cr.material.emissive.setHex(P.on>.05?P.col.c:0x111111)}});
 if(fon)return;
 const L=ECW.lair;if(!EC.s.friend)L.setSlots(monCrys(EC));L.glow.material.opacity=.18+Math.sin(t*3)*.08;
 if(EC.s.film&&!EC.s.friend){const se=monSession(EC);E.g.visible=true;
  if(se===1.5){E.anim(dt,t,{sleep:1});ecSnoreT+=dt;if(ecSnoreT>4&&ecNear(ECW.LR,40)){ecSnoreT=0;MSFX.snore();floatText('Z z z… z z z…',E.g.position.clone().add(ecV(0,4,0)),'#fff')}}
  else{E.anim(dt,t,{hop:2,tilt:1,talk:Math.sin(t*.7)>.8});if(Math.random()<dt*.1&&ecNear(ECW.LR,40)){MSFX.squawk();floatText(pick(['Mes stickers ! …ckers !','Grisaille a peur du noir ! …noir !','Coucou ! …ou !']),E.g.position.clone().add(ecV(0,4,0)),'#7fe3ff')}}}
 else if(EC.s.friend){E.anim(dt,t,{happy:1,hop:ecNear(ECW.LR,25)?3:0,talk:ecIdle<1.2});ecIdle+=dt;if(ecIdle>14&&state==='play'&&ecNear(ECW.LR,40)){ecIdle=0;ECM.talk(1.2);MSFX.squawk();floatText(pick(['Coucou ! …ou !','Chevalier ! …lier !','Bravo ! …avo !']),E.g.position.clone().add(ecV(0,4,0)),'#7fe3ff')}}
 // session 2 : une fois les Échotins réveillés, le duel commence au perchoir
 if(EC.s.film&&!EC.s.friend&&state==='play'&&!cut&&monSession(EC)===2&&!ecGateNext()&&!me.car&&ecNear(ECW.A,12))fightStart(EC);
};

/* ---------- Boss du jour : Écho rejoint les boss de la Lune (à tour de rôle) ---------- */
EC.daily={n:'Écho',e:'🦜',ball:0x2fc6b8,
 hello:'Écho : « Boss du jour ! …jour ! …jour ! » Frappe-le quand il a le tournis !',
 stun:['Écho a le tournis ! Vite, frappe !','« Ça tourne ! …tourne ! » Maintenant !','Il s’emmêle les plumes ! Vas-y !'],win:'Écho fait une pluie de plumes : « Bravo ! …avo ! …avo ! »',
 hitT:'Frappe Écho, il a le tournis !',waitT:'Écho : attends qu’il ait le tournis',goT:'Va jouer avec Écho, le boss du jour',stepT:'Bats Écho, le boss du jour : frappe-le quand il a le tournis',
 G:null,make(){if(!this.G){const E=makeEcho();E.g.scale.setScalar(.9);this.G=E}return this.G},
 upd(dt,t,phase){const E=this.G;if(!E)return;E.anim(dt,t,{dizzy:phase==='dizzy',fly:phase==='spin'||phase==='flee',talk:phase!=='dizzy'&&Math.sin(t*2)>.5});
  if(phase==='spin')E.g.rotation.y+=dt*9;else E.g.rotation.y=Math.atan2(me.p.x-tm.p.x,me.p.z-tm.p.z)}};
jeuTest({ECW,ECS,ECF,get ECM(){return ECM},get ecTrial(){return ecTrial()},ec1Catch,ec2Open,ec3Act,ec3Catch,ecGateHit,ecGateNext,ecPillarHit,ecExpect,ecReviewWord,ecReviewMath});
