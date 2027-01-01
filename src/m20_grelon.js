/* ================= JOUR 20 : MADAME GRÊLON ET LE CAPITAINE GRISAILLE EN SURF D'ANNEAUX (Saturne) =================
   Personnage original : Madame Grêlon, un gros nuage de grêle tout rond, lavande, avec des lunettes rondes roses, un chignon de nuage
   piqué d'une étoile dorée et une planche de surf turquoise. Elle surfe sur les anneaux en criant « Youhouuu ! » et laisse tomber
   des grêlons partout (« Paf ! Paf ! »). Le Capitaine Grisaille (son secret : il voulait des tempêtes pour faire du surf !) la suit
   sur sa propre planche.
   Gag : Grisaille veut faire comme elle, va trop vite, rate le virage… et part en orbite (« Au secouuurs ! ») : on le voit tourner
   dans le ciel pendant toute la mission. Madame Grêlon, elle, chipe l'album de stickers de Saturne de Bip.
   Session 1 : la révision de Saturne, trois épreuves sur gabarit (src/g2x_gabarits.js), et des questions qui reprennent d'abord
   les mots et les calculs ratés cette semaine (spDefi, mRevS : les mêmes moteurs que le Défi du Sablier) :
     🧊 les balises gelées (mode 'ordre' : du plus petit au plus grand, puis à l'envers, comme les bouchons de Geysor)
     🎯 les grêlons du calcul (mode 'choisir' : seulement ceux qui suivent la règle)
     ❄️ le compte des grêlons (mode 'compter' : tous les toucher, puis la question au pavé)
   Session 2 : trois Grêlounets (bébés nuages) rendent chacun un sticker, puis le combat en 3 phases :
     1. la pluie de glaçons : esquiver les ombres rouges ; quand elle n'a plus de grêle, elle recharge, toute dégonflée : la frapper
     2. le tennis des grêlons : lui renvoyer son gros grêlon avec l'épée
     3. Grisaille retombe de son orbite avec l'album : le rattraper en luge ; il fonce dans Madame Grêlon (BONG !)
   Récompense : le coup Anneau tournoyant (partout) et l'album de stickers de Saturne, avec le sticker d'or (à montrer aux parents).
   Vrai fait : Saturne a plus de 270 lunes connues (274 depuis l'annonce de 128 nouvelles petites lunes en mars 2025). */

/* ---------- Bruitages ---------- */
Object.assign(MSFX,{
 grYou:()=>{sweep('sine',[520,980,720,1180],[.3,.62,1],.16,[900,1800,1200,2000]);tone(1400,.3,'triangle',.05,1.3,.7)},
 grPaf:()=>{noise(.1,.22,4600);tone(1900,.07,'triangle',.09,.5)},
 grBonk:()=>{tone(310,.2,'square',.1,.45);noise(.16,.22,2200);tone(150,.3,'sine',.2,.6,.05)},
 grRing:()=>{[784,1046,1318,1568,2093].forEach((f,i)=>tone(f,.25,'sine',.1,1.02,i*.07));noise(.5,.06,6000,.1)},
 grOrb:()=>{sweep('sawtooth',[180,420,900],[.4,1],.08,[600,1400,2600]);noise(.9,.08,3000)}
});

/* ---------- La fiche ---------- */
const GR=addMonster({id:'grelon',day:20,planet:'saturne',n:'Madame Grêlon',e:'🏄',where:'Saturne · les anneaux, à l’est',crysC:0xd6dcff,crysE:'🌨️',
 fact:'Saturne a plus de 270 lunes connues : c’est la planète qui en a le plus ! Titan est très grande, mais la plupart sont de petits cailloux de glace et de roche, larges de quelques kilomètres.',
 reward:'le coup Anneau tournoyant 💫 et l’album de stickers de Saturne, avec le sticker d’or',
 next:{id:'orage',e:'⛈️',where:'Jupiter · la plus grosse planète',txt:'Brrr… Des éclairs partout ! Une énorme tempête rouge gronde sur Jupiter, la plus grosse planète du système solaire. Elle s’électrocute toute seule et elle a les cheveux en pétard ! C’est le Grand Orage.'}});
GR.s.tr=Object.assign({e1:0,e2:0,e3:0,kid:[false,false,false]},GR.s.tr||{});
const GRS={asking:false,told:false,toldT:0};
const GRH={t:0,hit:0,R:null};// l'Anneau tournoyant

/* ---------- Récompense : le coup Anneau tournoyant, sur toutes les planètes ---------- */
if(GR.s.friend&&!SAVE.moves.includes('anneau'))SAVE.moves.push('anneau');
MOVES.push({id:'anneau',n:'Anneau tournoyant',e:'💫',how:'Deviens l’ami de Madame Grêlon',d:'Touche Épée quatre fois de suite : ton épée boomerang laisse un anneau de glace qui tourne autour de toi, comme les anneaux de Saturne, et renvoie les robots dans les étoiles !'});
const grSaber0=startSaber;
// l'anneau part avec l'épée boomerang (ou avec le Tourbillon, pour qui n'a pas encore le boomerang)
startSaber=function(){grSaber0();if(hasMove('anneau')&&!me.car&&me.atk===me.atkDur&&(me.mv==='boom'||me.mv==='spin'&&!hasMove('boom'))&&GRH.t<=0){GRH.t=1.7;GRH.hit=0;MSFX.grRing();floatText('Anneau tournoyant !',me.p.clone().add(new THREE.Vector3(0,3.6,0)),'#d6dcff')}};
function grRingUpd(dt){
 if(!GRH.R){const g=new THREE.Group(),m=lam(0xeaf6ff,{emissive:0x6a7ab8,flatShading:true}),G=new THREE.IcosahedronGeometry(.32,0);GRH.C=[];for(let i=0;i<12;i++){const c=new THREE.Mesh(G,m);g.add(c);GRH.C.push(c)}
  const r=new THREE.Mesh(new THREE.TorusGeometry(1,.03,6,40),glowM(0xbfd8ff,.55));r.rotation.x=Math.PI/2;g.add(r);GRH.T=r;g.visible=false;scene.add(g);GRH.R=g}
 const g=GRH.R;if(GRH.t<=0){g.visible=false;return}GRH.t-=dt;const k=1-GRH.t/1.7;g.visible=state!=='menu';
 g.position.copy(me.p).add(new THREE.Vector3(0,1.1+Math.sin(k*9)*.15,0));g.rotation.y+=dt*11;g.rotation.z=Math.sin(k*6)*.12;const r=Math.max(.3,1+Math.min(1,k*3)*2.8-(k>.85?(k-.85)*16:0));GRH.C.forEach((c,i)=>{const a=i/12*Math.PI*2;c.position.set(Math.cos(a)*r,0,Math.sin(a)*r)});GRH.T.scale.set(r,r,1);
 // deux passages de l'anneau : chacun touche tout ce qui est autour
 if(GRH.hit<2&&k>(GRH.hit?.6:.2)&&state==='play'){GRH.hit++;me.hitSet.clear();me.bossHit=false;me.monHit=false;strike(4.4,false);burst(me.p.clone().add(new THREE.Vector3(0,1.1,0)),0xd6dcff,22,6)}
}
// partout : l'anneau ; et Bip prévient (une fois) quand Madame Grêlon surfe sur les anneaux pendant qu'on est ailleurs
GR.always=dt=>{
 grRingUpd(dt);
 if(GRS.told||state!=='play'||cut||GR.s.friend||GR.s.film||!monAfter(GY)||tour.on||boss.on||fight.on)return;
 if(SAT?!(onTitan()||onEnc()):monCur())return;
 GRS.toldT+=dt;if(GRS.toldT>10&&$('modal').classList.contains('hide')&&!voixParle()){GRS.told=true;MSFX.grYou();say(SAT?'Bip bip ! « Youhouuu ! » Tu entends ? Quelqu’un surfe sur les anneaux de Saturne ! Retourne à la Comète et décolle pour voir.':'Bip bip ! Un message radio de Saturne : « Youhouuu ! Ça glisse ! » Quelqu’un surfe sur les anneaux… Monte dans la Comète et touche Saturne !')}
};
jeuTest({GR,GRS,GRH});
//==== LIEU saturne ==== tout ce qui suit n’est chargé que sur ce monde ; au-dessus : ce qui sert partout (fiche du Bestiaire, cadeau, annonces)
Object.assign(GR,{
 why:'Elle n’était pas méchante : Madame Grêlon voulait juste quelqu’un pour surfer avec elle… et elle adore les stickers ! Maintenant, elle surfe avec toi, et même avec le Capitaine Grisaille.',
 factMore:'En mars 2025, des savants ont annoncé d’un coup 128 nouvelles petites lunes de Saturne, trouvées avec de grands télescopes : cela fait 274 lunes connues. Deux petites lunes, Pan et Daphnis, tournent même au milieu des anneaux.',
 story:'Madame Grêlon, un nuage de grêle qui surfe sur les anneaux, a chipé l’album de stickers de Saturne de Bip ! Et le Capitaine Grisaille est parti en orbite. Les trois épreuves de la révision de Saturne donnent les trois cristaux qui ouvrent sa grotte, à l’est.',
 fightT:'Le combat de grêle : 3 phases (la frapper quand elle recharge, lui renvoyer son grêlon, rattraper Grisaille en luge), puis la toucher quand elle a le tournis',
 wakeT:'Madame Grêlon a rechargé sa grêle ! Recommence le même truc.',
 nextT:['Bravo ! « Youhouuu ! » Attention, elle change de truc !','Super ! Dernière phase !'],
 againT:['Ton épée est rechargée ! Encore une fois !','Super ! Elle refait le même truc… recommence !']});
const grV=(x,y,z)=>new THREE.Vector3(x,y,z);
const grG=(x,z,h=0)=>grV(x,H(x,z)+h,z);
const GRW={T1:[92,48],T2:[100,92],T3:[136,40],AR:[134,82],LR:[154,98],KC:[[112,66],[122,104],[148,60]],SCENE:[30,-22],kids:[],hail:[]};
const GRT=GR.s.tr;
const GRF={p:grV(0,0,0),y:0,st:'',t:0,n:0,a:0,ball:null,miss:0,g:{p:grV(0,0,0),a:0,st:'orbit',t:0,from:grV(0,0,0)}};
let GRM=null,GRIS=null,GRALB=null,GRBOARD=null;
const grTrial=()=>!GR.s.film||GR.s.friend?0:!GR.s.crys[0]?1:!GR.s.crys[1]?2:!GR.s.crys[2]?3:0;
// Madame Grêlon vient le lendemain de Geysor (ou aussitôt après lui en mode « Rejouer la mission »), sur les anneaux
GR.ready=()=>SAT&&WS.intro&&monAfter(GY)&&!onTitan()&&!onEnc()&&!AXV.on&&!tour.on&&!boss.on&&!cine.on;
const grLv=()=>AGE()<=6?0:AGE()<=8?1:2;

/* ---------- Les questions : d'abord ce qui a été raté cette semaine, sinon une question au niveau de l'enfant ---------- */
const grUsed=new Set();
// un mot raté ces 7 derniers jours (banque « un son par semaine »), montré d'abord comme au Défi du Sablier
function grRevSp(){if(spLv()!==2)return null;const x=spDefi(6).find(d=>d.flash&&!grUsed.has(d.m.w));if(!x)return null;grUsed.add(x.m.w);
 const w=[x.m.w,x.m.e||'',null];w.lv=2;w.m=x.m;w.flash=true;w.why='rev';w.isNew=false;return w}
// un calcul raté ces 7 derniers jours (jamais un calcul d'un plus grand sur une tablette partagée)
function grRevM(){const t=dayIdx(),a=AGE(),R=mRevS().filter(x=>t-x[3]<=7&&t>=x[3]&&!(x[5]>a)&&!grUsed.has(x[0])).reverse();if(!R.length)return null;const r=R[0];grUsed.add(r[0]);
 const M={txt:r[0],ans:r[1],say:r[2],cid:r[4],rev:true};M.opts=mOptions(M);return M}
function grQ(kind,title){const o={kind,easy:false,title};const r=kind==='sp'?grRevSp():grRevM();
 if(r){o[kind==='sp'?'w':'M']=r;o.intro='🌨️ Madame Grêlon reprend une question que tu avais ratée cette semaine. Cette fois, tu vas l’avoir !'}return o}
function grAsk(kind,title,done){GRS.asking=true;askQ(Object.assign(grQ(kind,title),{done:first=>{GRS.asking=false;SAVE.stars+=first?3:1;updHUD();done&&done(first)}}))}

/* ---------- Les manches des trois épreuves (sans image : essais dans tests/grelon.test.mjs) ---------- */
function grNombres(lv,k){const[min,max]=[[1,10],[10,99],[100,999]][lv],s=new Set();while(s.size<k)s.add(rint(min,max));return[...s]}
// 🧊 les balises gelées : dans l'ordre, puis à l'envers, puis dans l'ordre avec une balise de plus
function grOrdre(lv,i){const n=(lv?[4,4,5]:[3,4,4])[i],sens=i===1?-1:1;
 return{sens,bornes:grNombres(lv,n).map(v=>({lab:String(v),v})),
  consigne:i===0?'Madame Grêlon a gelé les balises de Saturne ! Frappe-les avec ton épée dans l’ordre : du plus petit nombre au plus grand.':i===1?'Maintenant à l’envers : du plus grand nombre au plus petit !':'Encore une balise de plus ! Du plus petit au plus grand.',
  court:sens<0?'du plus grand au plus petit':'du plus petit au plus grand'}}
// 🎯 les grêlons du calcul : frapper seulement ceux qui suivent la règle (au moins 2 bons et 2 pas bons)
function grChoix(lv,i){
 const mel=(bons,faux)=>shuffle([...bons.map(l=>({lab:l,bon:true})),...faux.map(l=>({lab:l,bon:false}))]);
 const paire=s=>{const a=rint(1,s-1);return`${a}+${s-a}`};
 if(lv===0){
  if(i===0){const b=shuffle([6,7,8,9,10]).slice(0,3),f=shuffle([1,2,3,4,5]).slice(0,2);return{bornes:mel(b.map(String),f.map(String)),consigne:'Frappe seulement les grêlons plus grands que 5 !',court:'les nombres plus grands que 5'}}
  if(i===1){const b=shuffle([1,2,3]).slice(0,2),f=shuffle([4,5,6,7,8,9]).slice(0,3);return{bornes:mel(b.map(String),f.map(String)),consigne:'Cette fois, seulement les grêlons plus petits que 4 !',court:'les nombres plus petits que 4'}}
  return{bornes:mel(shuffle(['2+3','4+1','5+0','1+4','3+2']).slice(0,3),shuffle(['2+2','3+3','1+1','4+2']).slice(0,2)),consigne:'Seulement les grêlons qui font 5 !',court:'les calculs qui font 5'}}
 if(lv===1){const s=[10,8,12][i],bons=new Set(),faux=new Set();
  while(bons.size<3)bons.add(paire(s));while(faux.size<2){const a=rint(1,s),b=rint(1,s);if(a+b!==s)faux.add(`${a}+${b}`)}
  return{bornes:mel([...bons],[...faux]),consigne:`Frappe seulement les grêlons qui font ${s} !`,court:`les calculs qui font ${s}`}}
 const s=[24,36,48][i],d=[];for(let a=2;a<=12;a++)if(s%a===0&&s/a<=12)d.push(`${a}×${s/a}`);const faux=new Set();
 while(faux.size<2){const a=rint(3,9),b=rint(3,9);if(a*b!==s)faux.add(`${a}×${b}`)}
 return{bornes:mel(shuffle(d).slice(0,3),[...faux]),consigne:`Frappe seulement les grêlons qui font ${s} !`,court:`les calculs qui font ${s}`}}
// ❄️ le compte des grêlons : tous les toucher, puis la question au pavé sur ce qu'on a touché
function grCompte(lv,i){
 if(lv===0){const n=[3,4,5][i]+rint(0,1);return{bornes:Array.from({length:n},()=>({lab:'❄'})),M:{txt:'Combien de grêlons ?',say:'Combien de grêlons as-tu touchés ?',ans:n,full:`Tu as touché ${n} grêlons !`,cid:'ext'}}}
 if(lv===1){const n=i?3:2,v=Array.from({length:n},()=>rint(1,i?6:9)),s=v.reduce((a,b)=>a+b,0);
  return{bornes:v.map(x=>({lab:String(x)})),M:{txt:v.join(' + ')+' = ?',say:`Combien font tous les nombres des grêlons ensemble ? ${v.join(' plus ')} ?`,ans:s,full:`${v.join(' plus ')}, ça fait ${s} !`,cid:'ext'}}}
 const n=[3,4,5][i],k=rint(3,9);
 return{bornes:Array.from({length:n},()=>({lab:String(k)})),M:{txt:`${n} × ${k} = ?`,say:`Il y a ${n} grêlons qui valent ${k} chacun. Combien en tout ?`,ans:n*k,full:`${n} fois ${k}, ça fait ${n*k} !`,cid:'ext'}}}

/* ---------- Les modèles ---------- */
function makeBoard(c=0x2fd6c8){const g=new THREE.Group();const b=mesh(new THREE.CylinderGeometry(1,1,.16,22),lam(c,{emissive:0x0c4a44}),0,0,0,g);b.scale.set(.75,1,2.3);
 const s=mesh(new THREE.BoxGeometry(.18,.18,3.6),lam(0xffc23d,{emissive:0x5a3a00}),0,.04,0,g);s.scale.y=.6;mesh(new THREE.ConeGeometry(.16,.4,6),lam(0xffffff),0,-.22,-1.6,g).rotation.x=Math.PI;return g}
function makeGrelon(o={}){
 const g=new THREE.Group(),B=new THREE.Group();g.add(B);
 const cl=lam(o.col||0xd6dcff,{emissive:o.emi||0x3c4280}),dk=lam(o.dark||0x9ea6ea,{emissive:0x23285e}),white=lam(0xffffff,{emissive:0x6a6a72}),black=lam(0x15131c),pink=lam(0xff8fc0),gold=lam(0xffc23d,{emissive:0x5a3a00});
 const body=new THREE.Group();body.position.y=.5;B.add(body);
 for(const[x,y,z,r]of[[0,1.9,0,1.5],[1.2,1.6,.1,1.05],[-1.2,1.6,.1,1.05],[.7,2.8,-.1,1],[-.7,2.8,-.1,1],[0,3.2,-.3,.9],[1.95,1.3,-.2,.7],[-1.95,1.3,-.2,.7],[0,1.15,.5,1.05]])mesh(new THREE.SphereGeometry(r,14,10),cl,x,y,z,body);
 const bot=mesh(new THREE.SphereGeometry(1.7,16,8),dk,0,1,0,body);bot.scale.set(1.35,.32,1);
 const eyes=[-1,1].map(s=>{const w=mesh(new THREE.SphereGeometry(.33,14,12),white,.46*s,2.15,1.38,body);w.scale.z=.6;const p=mesh(new THREE.SphereGeometry(.15,10,8),black,.46*s,2.13,1.58,body);return{p,s}});
 for(const s of[-1,1])mesh(new THREE.TorusGeometry(.4,.06,6,20),pink,.46*s,2.15,1.6,body);mesh(new THREE.BoxGeometry(.3,.06,.06),pink,0,2.2,1.62,body);
 for(const s of[-1,1])mesh(new THREE.SphereGeometry(.22,8,6),lam(0xffa8c8),1*s,1.72,1.3,body).scale.z=.4;
 const mouth=mesh(new THREE.SphereGeometry(.2,12,8),black,0,1.55,1.55,body);mouth.scale.set(1.2,.45,.5);
 mesh(new THREE.SphereGeometry(.55,12,10),cl,0,3.95,-.35,body);const star=mesh(new THREE.OctahedronGeometry(.28),gold,.35,4.3,-.2,body);
 const arms=[-1,1].map(s=>{const A=new THREE.Group();A.position.set(1.65*s,1.9,.5);body.add(A);mesh(new THREE.SphereGeometry(.36,10,8),cl,0,-.35,0,A);return A});
 const board=makeBoard();board.position.y=.12;B.add(board);
 const stars=new THREE.Group();stars.position.y=5.2;g.add(stars);stars.visible=false;for(let i=0;i<4;i++){const s=new THREE.Mesh(starGeo,starMat);s.scale.setScalar(.45);const a=i*Math.PI/2;s.position.set(Math.sin(a)*1.2,0,Math.cos(a)*1.2);stars.add(s)}
 const E={g,B,body,board,mouth,stars,sq:0,talkT:0,puff:1};
 E.anim=(dt,t,o={})=>{
  E.sq=Math.max(0,E.sq-dt*2.5);E.talkT=Math.max(0,E.talkT-dt);const talk=o.talk||E.talkT>0;E.puff=lerp(E.puff,o.tired?.72:1,Math.min(1,dt*3));
  body.position.y=.5+(o.surf?Math.sin(t*3)*.12:Math.sin(t*1.6)*.18)+(o.laugh?Math.abs(Math.sin(t*14))*.18:0);B.rotation.z=o.dizzy?Math.sin(t*5)*.2:o.surf?Math.sin(t*1.5)*.18:0;
  const br=Math.sin(t*2)*.02;body.scale.set(E.puff*(1+E.sq*.2+br),E.puff*(1-E.sq*.22-br)*(o.tired?.85:1),E.puff*(1+E.sq*.2+br));
  arms.forEach((A,i)=>{const s=i?1:-1;A.rotation.z=o.wave||o.laugh?s*(2.2+Math.sin(t*10+i)*.4):o.surf?s*(1.2+Math.sin(t*2+i)*.2):s*(.3+Math.sin(t*2+i)*.06)});
  mouth.scale.y=talk||o.laugh?.45+Math.abs(Math.sin(t*13))*.7:o.tired?.25:.45;star.rotation.y+=dt*2;
  for(const e of eyes){e.p.position.x=.46*e.s+(o.dizzy?Math.sin(t*9+e.s)*.1:0);e.p.position.y=2.13+(o.dizzy?Math.cos(t*9+e.s)*.1:0)}
  stars.visible=!!o.dizzy;stars.rotation.y+=dt*3};
 E.anim(0,0);return E;
}
// le Capitaine Grisaille, sans sa soucoupe, sur une planche de surf rouge
function makeGris(){const B=makeBoss();B.saucer.visible=false;B.shield.visible=false;B.dizzy.visible=false;const bd=makeBoard(0xff6f61);bd.position.y=.9;B.g.add(bd);B.g.scale.setScalar(.75);B.board=bd;return B}
// l'album de stickers de Bip
function makeAlbum(){const g=new THREE.Group();mesh(new THREE.BoxGeometry(1.1,.18,.8),lam(0x7b4bb3,{emissive:0x2a1250}),0,0,0,g);mesh(new THREE.BoxGeometry(1.02,.2,.72),lam(0xfff6e0),.04,0,0,g);const s=new THREE.Mesh(starGeo,starMat);s.scale.setScalar(.5);s.rotation.x=-Math.PI/2;s.position.y=.11;g.add(s);return g}
const GR_HG=new THREE.IcosahedronGeometry(.36,0);
function grHailMake(){const m=new THREE.Mesh(GR_HG,lam(0xf4fbff,{emissive:0x5a6a90,flatShading:true}));m.castShadow=true;scene.add(m);m.visible=false;
 const r=new THREE.Mesh(new THREE.RingGeometry(.8,1.15,24),glowM(0xff5f7f,.7));r.rotation.x=-Math.PI/2;scene.add(r);r.visible=false;return{m,r,on:false,x:0,z:0,y:0,t:0,d:0,big:false}}
// un grêlon qui tombe : son ombre rouge prévient, puis PAF ! (jamais de mal : on rebondit en riant)
function grHail(x,z,d=1,y=12){let h=GRW.hail.find(h=>!h.on);if(!h){h=grHailMake();GRW.hail.push(h)}Object.assign(h,{on:true,x,z,y,t:0,d});h.r.position.set(x,H(x,z)+.08,z);h.r.visible=true;h.m.visible=true;h.m.position.set(x,H(x,z)+y,z);return h}
function grHailUpd(dt){for(const h of GRW.hail){if(!h.on)continue;h.t+=dt;const k=Math.min(1,h.t/h.d),y=H(h.x,h.z);h.m.position.y=y+h.y*(1-k*k);h.m.rotation.x+=dt*6;h.r.scale.setScalar(.6+k*.6);
 if(k>=1){h.on=false;h.m.visible=h.r.visible=false;burst(grV(h.x,y+.4,h.z),0xeaf6ff,14,4);if(Math.random()<.5)MSFX.grPaf();
  if(state==='play'&&!me.car&&Math.hypot(me.p.x-h.x,me.p.z-h.z)<1.3&&me.p.y-H(me.p.x,me.p.z)<1.5){me.v.y=5;me.ground=false;MSFX.grBonk();floatText(pick(['Bonk ! Brrr !','Paf ! Ça chatouille !','Glagla !']),me.p.clone().add(grV(0,2.6,0)),'#d6dcff')}}}}
function grHailClear(){for(const h of GRW.hail){h.on=false;h.m.visible=h.r.visible=false}}

/* ---------- Le décor (seulement sur les anneaux de Saturne) ---------- */
let GRE1=null,GRE2=null,GRE3=null;
if(SAT){
 {const c=grG(...GRW.LR),f=Math.atan2(GRW.AR[0]-GRW.LR[0],GRW.AR[1]-GRW.LR[1]);GR.lair=GRW.lair=makeLair(c.x,c.z,f,0xdcd6ff)}
 GRM=makeGrelon();scene.add(GRM.g);GRM.g.visible=false;
 GRIS=makeGris();scene.add(GRIS.g);GRIS.g.visible=false;
 GRALB=makeAlbum();scene.add(GRALB);GRALB.visible=false;
 GRW.kids=GRW.KC.map(([x,z],i)=>{const K=makeGrelon({col:[0xffc4e4,0xc8f2ff,0xfff0b0][i],dark:[0xe08ab8,0x7ec8e8,0xe0c060][i],emi:[0x5a2a48,0x1a4a5a,0x5a4a10][i]});K.g.scale.setScalar(.38);K.board.visible=false;scene.add(K.g);K.g.visible=false;return{K,i,x,z,a:i*2.1,st:'run',t:0,dir:1}});
 const fini=i=>()=>{const n=['Les balises sont dégelées ! Et sous la dernière… un cristal !','Tous les bons grêlons sont tombés ! Un cristal brille dans la neige !','Bien compté ! Madame Grêlon a laissé tomber un cristal !'][i];say(n);
  const p=me.p.clone().add(grV(0,2.5,0));setTimeout(()=>monGiveCrystal(GR,i,p,['Épreuve 2 : les grêlons du calcul. Suis le rayon !','Épreuve 3 : le compte des grêlons. Suis le rayon !',''][i]),1300)};
 GRE1=gabEpreuve({mode:'ordre',centre:GRW.T1,rayon:7,n:3,nom:'Les balises gelées',icone:'🧊',couleur:0x9fd8ff,fait:()=>GRT.e1,note:i=>{GRT.e1=i+1},fin:fini(0),
  manche:i=>{const M=grOrdre(grLv(),i);GRE1.o.sens=M.sens;M.question=grQ(['sp','m','sp'][i],'🧊 Les balises gelées');return M}});
 GRE2=gabEpreuve({mode:'choisir',centre:GRW.T2,rayon:7.5,n:3,nom:'Les grêlons du calcul',icone:'🎯',couleur:0xd6b8ff,fait:()=>GRT.e2,note:i=>{GRT.e2=i+1},fin:fini(1),
  manche:i=>{const M=grChoix(grLv(),i);M.question=grQ(['m','sp','m'][i],'🎯 Les grêlons du calcul');return M}});
 GRE3=gabEpreuve({mode:'compter',centre:GRW.T3,rayon:6.5,n:3,nom:'Le compte des grêlons',icone:'❄️',couleur:0xbff4ff,fait:()=>GRT.e3,note:i=>{GRT.e3=i+1},fin:fini(2),
  manche:i=>{const C=grCompte(grLv(),i);return{bornes:C.bornes,consigne:i===0?'Madame Grêlon a fait tomber des grêlons ! Touche-les tous avec ton épée, puis compte bien.':'Encore des grêlons ! Touche-les tous, puis compte.',court:'touche tous les grêlons, puis compte',question:{kind:'m',M:C.M,title:'❄️ Le compte des grêlons'}}}});
}
const grEp=()=>[null,GRE1,GRE2,GRE3][grTrial()]||null;
GR.busy=()=>GRS.asking||!!(GRE1&&(GRE1.occupe()||GRE2.occupe()||GRE3.occupe()));// (jamais pendant une épreuve entière)

/* ---------- Grisaille en orbite ---------- */
let grOrbSaid=false;
function grOrbitUpd(dt,t){
 const G=GRF.g,on=!!GR.s.film&&!GR.s.friend&&G.st==='orbit'&&!film.on;if(G.st==='orbit')GRIS.g.visible=on;if(!on)return;
 const a=t*.13;GRIS.g.position.set(Math.cos(a)*95,62+Math.sin(a*2)*6,Math.sin(a)*95);GRIS.g.rotation.set(t*1.3,t*.8,t*.5);
 if(Math.random()<dt*.12)floatText(pick(['Au secouuurs !','Je tourne, je tourne !','Arrêtez la planète !']),GRIS.g.position.clone().add(grV(0,4,0)),'#ffe14d');
 if(!grOrbSaid&&state==='play'&&!cut&&!GRS.asking&&!voixParle()&&$('modal').classList.contains('hide')&&GR.s.film&&!fight.on){grOrbSaid=true;say('Regarde là-haut ! Le Capitaine Grisaille tourne autour de Saturne, comme une petite lune. Il est en orbite ! Il redescendra… un jour.')}
}

/* ---------- Le film d'annonce (~22 s) ---------- */
function grIntro(){
 const v=grV,E=GRM,G=GRIS,C=grG(...GRW.SCENE),t0=()=>performance.now()/1000,L=GRW.lair;let gag=0,lol=0,steal=0;
 const curve=k=>C.clone().add(v(46-k*40,14-k*10.5,-24+k*22));// l'arrivée en surf, du ciel jusqu'à la glace (de l'est : la Comète reste derrière la caméra)
 const dir=Math.atan2(-40,22);
 playFilm([
  {d:5,on(){GRALB.visible=true;say('Bip bip ! Regarde mon album de stickers de Saturne : Glissouille, Anneaurex, Pixelor, Brumax, Tambourix et Geysor. Tous nos amis des anneaux !')},
   upd(k,dt){const t=t0();bip.position.copy(C).add(v(0,2.2+Math.sin(t*3)*.12,0));bip.lookAt(C.x+4,bip.position.y,C.z+7);GRALB.position.copy(bip.position).add(v(.9,-.35,.5));GRALB.rotation.set(-.5,t*.6,0)},
   cam:k=>[C.clone().add(v(4-k*1.5,3,7)),C.clone().add(v(0,2,0))],snap:true},
  {d:5.5,on(){E.g.visible=true;E.g.scale.setScalar(1);G.g.visible=true;GRF.g.st='film';MSFX.grYou();say('« Youhouuu ! » Qui arrive en surfant sur les anneaux ? C’est Madame Grêlon, un gros nuage de grêle ! Et derrière elle… le Capitaine Grisaille !');setTimeout(()=>film.on&&bigText('Madame Grêlon !'),1200)},
   upd(k,dt){const t=t0(),p=curve(k);E.g.position.copy(p);E.g.rotation.y=dir+Math.sin(t)*.2;E.anim(dt,t,{surf:1,wave:k>.6,talk:k<.4});
    G.g.position.copy(curve(Math.max(0,k-.18))).add(v(0,.4,0));G.g.rotation.set(0,dir,Math.sin(t*4)*.2);if(Math.random()<dt*5)grHail(p.x+(Math.random()-.5)*4,p.z+(Math.random()-.5)*4,.9,3);grHailUpd(dt);
    bip.position.copy(C).add(v(0,2.2,0));GRALB.position.copy(bip.position).add(v(.9,-.35,.5))},
   cam:k=>[C.clone().add(v(-7,4,-9)),curve(k).add(v(0,2,0))],snap:true},
  {d:6,on(){say('Grisaille veut faire comme elle… mais il va bien trop vite ! Il rate le virage… et hop, le voilà parti en orbite ! « Au secouuurs ! »')},
   upd(k,dt){const t=t0(),c=C.clone().add(v(4,4,-1));E.g.position.copy(c).add(v(Math.sin(t*1.2)*3,0,Math.cos(t*1.2)*3));E.anim(dt,t,{surf:1,laugh:k>.6});
    if(k<.38){G.g.position.copy(curve(.82+k*.5)).add(v(0,.4,0));}else{if(!gag){gag=1;MSFX.grOrb();film.shake=.6;floatText('Au secouuurs !',G.g.position.clone().add(v(0,3,0)),'#ffe14d')}const q=(k-.38)/.62;G.g.position.y+=dt*(8+q*22);G.g.position.x+=dt*6;G.g.rotation.x+=dt*6;G.g.rotation.z+=dt*4}
    if(k>.62&&!lol){lol=1;floatText('Ha ha ha !',E.g.position.clone().add(v(0,5.5,0)),'#d6dcff')}grHailUpd(dt);bip.position.copy(C).add(v(0,2.2,0));GRALB.position.copy(bip.position).add(v(.9,-.35,.5))},
   cam:k=>[C.clone().add(v(-9,3,-10)),k<.38?C.clone().add(v(0,4,0)):GRIS.g.position.clone().lerp(C,.15)],snap:true},
  {d:5.5,on(){say('Madame Grêlon souffle un grand coup… et chipe l’album de Bip ! « Oh, des stickers ! J’adore ! » Elle file vers sa grotte, à l’est. Suivons le rayon !')},
   upd(k,dt){const t=t0();G.g.visible=false;const c=C.clone().add(v(2,3,1));
    if(k<.5){E.g.position.lerp(c,Math.min(1,dt*2));E.anim(dt,t,{wave:1,talk:1});const q=clamp((k-.2)/.25,0,1);GRALB.position.lerpVectors(bip.position.clone().add(v(.9,-.35,.5)),E.g.position.clone().add(v(1.8,2.2,.8)),q);GRALB.rotation.y+=dt*8;
     if(q>=1&&!steal){steal=1;SFX.star();burst(GRALB.position.clone(),0xffc23d,24,5);floatText('Hé ! Mon album !',bip.position.clone().add(v(0,1.2,0)),'#ffe14d')}}
    else{const to=grG(L.front[0],L.front[1],1);E.g.position.lerp(to,Math.min(1,dt*.9));E.g.rotation.y=Math.atan2(to.x-E.g.position.x,to.z-E.g.position.z);E.anim(dt,t,{surf:1,laugh:1});GRALB.position.copy(E.g.position).add(v(1.8,2.2,.8))}
    bip.position.copy(C).add(v(0,2.2+Math.abs(Math.sin(t*(steal?10:3)))*.25,0))},
   cam:k=>[C.clone().add(v(6,4,10)),k<.5?C.clone().add(v(-1,2.5,2)):GRM.g.position.clone()],snap:true}
 ],()=>{GRALB.visible=false;grHailClear();GRF.g.st='orbit';GR.s.film=true;save();GR.start();updCam(0,true);setObjective()});
}
GR.intro=()=>grIntro();

/* ---------- Placement selon l'avancée ---------- */
const grHomeP=()=>{const L=GRW.lair;return grG(L.front[0]-L.fwd.z*4,L.front[1]+L.fwd.x*4)};
GR.start=()=>{
 if(!SAT)return;GRS.asking=false;GRF.g.st='orbit';GRIS.g.visible=false;grHailClear();if(GRE1)for(const E of[GRE1,GRE2,GRE3])if(E.actif)E.ferme();
 GRW.kids.forEach(k=>{k.st=GRT.kid[k.i]?'gone':'run';k.K.g.visible=false});
 GRM.g.visible=!!GR.s.film;GRM.g.scale.setScalar(1);GRM.g.position.copy(grHomeP());
 const L=GR.lair;L.setSlots(monCrys(GR));if(GR.s.friend||monSession(GR)===2)L.openDoor(true);else L.close();
 if(GR.s.friend){GRIS.g.visible=true;GRF.g.st='ami'}
};

/* ---------- Cibles, carnet, mini-carte ---------- */
GR.trials=()=>[
 {d:GR.s.crys[0],e:'🧊',t:'Les balises gelées : frappe-les dans l’ordre des nombres',p:`${GRT.e1}/3`},
 {d:GR.s.crys[1],e:'🎯',t:'Les grêlons du calcul : frappe seulement ceux qui suivent la règle',p:`${GRT.e2}/3`},
 {d:GR.s.crys[2],e:'❄️',t:'Le compte des grêlons : touche-les tous, puis compte',p:`${GRT.e3}/3`}];
GR.target=()=>{const tr=grTrial();if(!tr)return null;const E=grEp(),c=[GRW.T1,GRW.T2,GRW.T3][tr-1];
 return(E&&E.cible())||[c[0],c[1],`Épreuve ${tr} · ${GR.trials()[tr-1].t} (${[GRT.e1,GRT.e2,GRT.e3][tr-1]}/3)`]};
const grKidNext=()=>{let b=null,bd=1e9;for(const k of GRW.kids){if(k.st!=='run')continue;const d=k.K.g.position.distanceTo(me.p);if(d<bd){bd=d;b=k}}return b};
GR.target2=()=>{const k=grKidNext();return k?[k.K.g.position.x,k.K.g.position.z,`Session 2 : attrape le Grêlounet qui a un sticker (${GRT.kid.filter(Boolean).length}/3)`]:[GRW.AR[0],GRW.AR[1],'Va devant la grotte de Madame Grêlon : le combat commence !']};
GR.map=(c,tx,tz)=>{
 if(!GR.s.film||onTitan()||onEnc())return;c.font='20px sans-serif';const tr=grTrial();const E=grEp();if(E&&E.actif)E.carte(c,tx,tz);else if(tr){const p=[GRW.T1,GRW.T2,GRW.T3][tr-1];c.fillText(['','🧊','🎯','❄️'][tr],tx(p[0]),tz(p[1]))}
 if(monSession(GR)===2)for(const k of GRW.kids)if(k.st==='run'&&k.K.g.visible)c.fillText('☁️',tx(k.K.g.position.x),tz(k.K.g.position.z));c.fillText(GR.s.friend?'😊':'🏄',tx(GRW.LR[0]),tz(GRW.LR[1]));
};
GR.strike=R=>{
 if(!SAT||me.monHit||fight.on||GRS.asking)return false;const E=grEp();if(E&&E.frappe(R))return true;
 if(monSession(GR)===2){const k=grKidNext();if(k&&k.K.g.visible&&Math.hypot(k.K.g.position.x-me.p.x,k.K.g.position.z-me.p.z)<R+1.4){grCatch(k);return true}}
 return false};

/* ---------- Session 2 : les Grêlounets et leurs stickers ---------- */
function grCatch(k){
 if(k.st!=='run'||GRS.asking)return;GRS.asking=true;me.monHit=true;k.st='ask';k.K.sq=1.2;MSFX.grPaf();SFX.hit();const n=GRT.kid.filter(Boolean).length;floatText('Attrapé !',k.K.g.position.clone().add(grV(0,2.2,0)),'#ffe14d');
 say(n===0?'Hi hi ! Un Grêlounet, un bébé nuage ! Il serre un sticker de Bip. Il te le rend si tu réponds à sa question :':n===1?'Encore un Grêlounet ! Sa question :':'Le dernier Grêlounet ! Sa question :');
 setTimeout(()=>grAsk(['sp','m','sp'][n],`☁️ Le Grêlounet ${n+1}/3`,()=>{GRT.kid[k.i]=true;save();k.st='fly';k.t=0;SFX.star();floatText('🏷️ Un sticker !',me.p.clone().add(grV(0,2.8,0)),'#ffe14d');const r=3-GRT.kid.filter(Boolean).length;
  if(r)say(`Bip a récupéré un sticker ! Encore ${r} Grêlounet${r>1?'s':''} à attraper.`);else{SFX.unlock();say('Tous les stickers des Grêlounets sont rentrés ! Va devant la grotte : Madame Grêlon t’attend sur sa planche.')}setObjective()}),1300);
}
function grKidsUpd(dt,t){
 const s2=monSession(GR)===2&&!fight.on;
 for(const k of GRW.kids){const E=k.K;k.t+=dt;
  if(k.st==='run'){E.g.visible=s2;if(!s2)continue;const near=Math.hypot(E.g.position.x-me.p.x,E.g.position.z-me.p.z);if(near<6&&k.t>1.5){k.dir=-k.dir;k.t=0}
   k.a+=k.dir*(near<9?[.5,.65,.8][grLv()]:.3)*dt;const p=grG(k.x+Math.cos(k.a)*4.5,k.z+Math.sin(k.a)*4.5,.4+Math.abs(Math.sin(t*2+k.i))*.6);E.g.rotation.y=Math.atan2(p.x-E.g.position.x,p.z-E.g.position.z);E.g.position.copy(p);E.anim(dt,t+k.i,{laugh:near<9,wave:1});
   if(Math.random()<dt*.3&&near<25)floatText(pick(['Hi hi !','Paf, paf !','Attrape-moi !']),p.clone().add(grV(0,2.2,0)),'#fff')}
  else if(k.st==='ask'){E.g.visible=true;E.g.rotation.y=Math.atan2(me.p.x-E.g.position.x,me.p.z-E.g.position.z);E.anim(dt,t,{talk:1})}
  else if(k.st==='fly'){const L=GRW.lair;E.g.position.x=lerp(E.g.position.x,L.front[0],dt*1.3);E.g.position.z=lerp(E.g.position.z,L.front[1],dt*1.3);E.g.position.y+=dt*2;E.anim(dt,t,{wave:1});if(k.t>2.4){k.st='gone';E.g.visible=false}}
  else E.g.visible=false}
}

/* ---------- Le combat de grêle ---------- */
// la pluie de glaçons : un grêlon toutes les 1,45 s, 1,2 s ou 1 s selon l'âge, 5, 6 ou 7 en tout ; quand le dernier est tombé, elle recharge.
// (on ne lance plus rien après le dernier : sinon, avec un grêlon qui tombe pendant plus d'une seconde, elle ne rechargeait jamais)
function grPluie(R,dt,lv,tombe){R.t+=dt;if(R.n<[5,6,7][lv]){if(R.t>[1.45,1.2,1][lv]){R.t=0;R.n++;return'grele'}return null}return tombe?null:'recharge'}
function grBallClear(){if(GRF.ball){scene.remove(GRF.ball.m);GRF.ball=null}}
// Madame Grêlon ne bouche jamais la caméra : tout près d'elle, on la cache (elle surfe autour du chevalier)
function grCamFade(){GRM.g.visible=camera.position.distanceTo(GRM.g.position.clone().add(grV(0,2.4,0)))>4.2*GRM.g.scale.x}
// au début d'une phase, le chevalier et la caméra regardent Madame Grêlon
function grFace(){me.yaw=Math.atan2(GRF.p.x-me.p.x,GRF.p.z-me.p.z);camYaw=me.yaw+Math.PI}
function grTired(txt){GRF.st='tired';GRF.t=0;grBallClear();MSFX.grBonk();GRM.sq=1.5;fightStun(txt)}
GR.lugeLock=()=>fight.ph===2;// (phase 3 : on reste sur la luge, voir gsLockCar)
GR.fight={
 pos:()=>GRF.p,rad:()=>GRF.y>2.5?.4:2,
 hint:()=>fight.mode==='stun'?(me.car?'Vite, fonce sur Madame Grêlon avec ta luge : elle a le tournis !':'Vite, frappe Madame Grêlon : elle recharge !'):fight.mode==='q'?'Réponds pour recharger ton épée':fight.mode==='intro'?'Madame Grêlon sort de sa grotte en surfant…':GR.fight.phases[fight.ph].hint,
 start(){GR.lair.openDoor();GRM.g.visible=true;GRM.g.scale.setScalar(1.25);GRF.p.copy(grHomeP());GRF.y=1;GRF.t=0;GRF.st='';GRF.miss=0;grBallClear();
  say('Madame Grêlon : « Youhouuu ! Tu veux tes stickers ? Attrape-moi si tu peux ! Attention… il va grêler ! »',true);GRM.talkT=3;MSFX.grYou()},
 stun(on){},
 ouch(){GRM.sq=1.4;MSFX.grBonk();burst(GRF.p.clone().add(grV(0,2.5,0)),0xeaf6ff,40,7);floatText(pick(['Ouille, mes lunettes !','Pouic !','Ma planche !']),GRF.p.clone().add(grV(0,5,0)),'#d6dcff')},
 upd(dt,t){
  if(fight.mode==='win')return;const E=GRM;grHailUpd(dt);
  const face=()=>{E.g.rotation.y=Math.atan2(me.p.x-GRF.p.x,me.p.z-GRF.p.z)};
  if(fight.mode==='intro'){GRF.t+=dt;const to=grG(...GRW.AR);GRF.p.lerp(to,Math.min(1,dt*1.4));GRF.y=lerp(GRF.y,4,dt);E.g.position.copy(GRF.p).setY(H(GRF.p.x,GRF.p.z)+GRF.y);face();E.anim(dt,t,{surf:1,talk:GRF.t<2});if(GRF.t>3.4)fightPhase();return}
  if(fight.mode==='stun'||fight.mode==='q'){GRF.y=lerp(GRF.y,.2,Math.min(1,dt*3));E.g.position.copy(GRF.p).setY(H(GRF.p.x,GRF.p.z)+GRF.y);E.anim(dt,t,{dizzy:1,tired:1});E.g.rotation.y+=dt*1.5;
   if(fight.mode==='stun'&&me.car&&Math.abs(car.spd)>2&&Math.hypot(car.p.x-GRF.p.x,car.p.z-GRF.p.z)<4.4){car.spd=-5;fightHit()}
   grGrisUpd(dt,t);grCamFade();return}
  E.g.position.copy(GRF.p).setY(H(GRF.p.x,GRF.p.z)+GRF.y);grGrisUpd(dt,t);grCamFade();
 },
 phases:[
  {intro:'Phase 1 : la pluie de glaçons ! Regarde les ombres rouges par terre et esquive les grêlons. Quand elle n’a plus de grêle, elle recharge : frappe-la !',hint:'Esquive les grêlons ; frappe-la quand elle recharge',nope:'Attends qu’elle recharge !',
   begin(){GRF.st='rain';GRF.n=0;GRF.t=0;grFace()},again(){GRF.st='rain';GRF.n=0;GRF.t=0},
   upd(dt,t){const E=GRM;if(GRF.st!=='rain')return;GRF.y=lerp(GRF.y,5.5,Math.min(1,dt*2));
    const a=grG(...GRW.AR),to=a.clone().sub(me.p).setY(0);if(to.length()<2)to.set(Math.sin(t*.3),0,Math.cos(t*.3));to.setLength(7);const want=me.p.clone().add(to);if(want.distanceTo(a)>14)want.sub(a).setLength(14).add(a);GRF.p.lerp(want,Math.min(1,dt*.7));E.anim(dt,t,{talk:1,wave:1});E.g.rotation.y=Math.atan2(me.p.x-GRF.p.x,me.p.z-GRF.p.z);
    const q=grPluie(GRF,dt,grLv(),GRW.hail.some(h=>h.on));
    if(q==='grele'){const r=AGE()<=6?1.6:1;grHail(me.p.x+(Math.random()-.5)*r*2,me.p.z+(Math.random()-.5)*r*2,1.1);if(Math.random()<.5)floatText('Paf !',GRF.p.clone().add(grV(0,GRF.y+3,0)),'#fff')}
    if(q==='recharge')grTired('Plus de grêle ! Madame Grêlon recharge, toute dégonflée. Vite, frappe-la !')}},
  {intro:'Phase 2 : le tennis des grêlons ! Elle surfe autour de toi et te lance un gros grêlon. Renvoie-le-lui avec ton épée, juste quand il arrive !',hint:'Renvoie son gros grêlon avec ton épée',nope:'Renvoie-lui son grêlon !',
   begin(){GRF.st='surf';GRF.t=0;GRF.miss=0;GRF.a=Math.atan2(GRF.p.x-GRW.AR[0],GRF.p.z-GRW.AR[1]);grFace()},again(){GRF.st='surf';GRF.t=0},
   strike(R,f){const b=GRF.ball;if(!b||b.back||me.monHit)return false;if(b.m.position.distanceTo(me.p.clone().add(grV(0,1,0)))>R+1.6)return false;
    me.monHit=true;b.back=true;SFX.hit();MSFX.grPaf();burst(b.m.position.clone(),0xffffff,20,5);floatText('Renvoyé !',b.m.position.clone().add(grV(0,1.5,0)),'#ffe14d');return true},
   upd(dt,t){const E=GRM;if(GRF.st!=='surf')return;GRF.a+=dt*[.24,.3,.36][grLv()];const R=14,a=GRW.AR;GRF.p.copy(grG(a[0]+Math.sin(GRF.a)*R,a[1]+Math.cos(GRF.a)*R));GRF.y=lerp(GRF.y,1.4,Math.min(1,dt*2));
    E.g.rotation.y=GRF.a+Math.PI/2;E.anim(dt,t,{surf:1,talk:Math.sin(t*1.2)>.6});
    const b=GRF.ball;
    if(!b){GRF.t+=dt;if(GRF.t>2.2){GRF.t=0;const m=new THREE.Mesh(GR_HG,lam(0xf4fbff,{emissive:0x7a8ab8,flatShading:true}));m.scale.setScalar(2.4);m.position.copy(GRF.p).add(grV(0,GRF.y+2,0));scene.add(m);
      const sp=(AGE()<=6?5.5:7)*(GRF.miss>=2?.75:1);GRF.ball={m,v:me.p.clone().add(grV(0,1,0)).sub(m.position).setLength(sp),back:false,life:0};MSFX.grYou();floatText('Et hop !',GRF.p.clone().add(grV(0,GRF.y+4,0)),'#fff')}}
    else{b.life+=dt;b.m.rotation.x+=dt*5;
     if(b.back){const to=GRF.p.clone().add(grV(0,GRF.y+2,0));b.m.position.add(to.sub(b.m.position).setLength(Math.min(18*dt,to.length())));if(b.m.position.distanceTo(GRF.p.clone().add(grV(0,GRF.y+2,0)))<1.2)grTired('BONK ! Son propre grêlon sur le nez ! Elle tombe de sa planche… Vite, frappe-la !')}
     else{b.m.position.addScaledVector(b.v,dt);if(b.m.position.distanceTo(me.p.clone().add(grV(0,1,0)))<1.1){grBallClear();GRF.miss++;me.v.y=4.5;me.ground=false;MSFX.grBonk();floatText('Bonk ! Brrr !',me.p.clone().add(grV(0,2.6,0)),'#d6dcff');
       if(GRF.miss===1||GRF.miss===3)say('Presque ! Frappe le gros grêlon avec ton épée, juste quand il arrive tout près de toi.',true)}
      else if(b.life>6)grBallClear()}}}},
  {intro:'Phase 3 : le Capitaine Grisaille retombe de son orbite… avec l’album ! Saute sur la luge et rattrape-le !',hint:'Rattrape Grisaille avec ta luge',nope:'Rattrape d’abord Grisaille !',
   begin(){grBallClear();grLugeGo();const G=GRF.g;G.st='fall';G.t=0;G.from.set(GRW.AR[0]+12,60,GRW.AR[1]);GRIS.g.visible=true;MSFX.grOrb();GRF.st='hover'},
   again(){grLugeGo();const G=GRF.g;G.st='loop';GRF.st='hover';say('Grisaille : « Hé hé ! Tu ne m’attraperas pas ! »',true)},
   upd(dt,t){const E=GRM;GRF.y=lerp(GRF.y,3,Math.min(1,dt*2));GRF.p.lerp(grG(...GRW.AR),Math.min(1,dt));E.anim(dt,t,{laugh:Math.sin(t)>0,talk:1});E.g.rotation.y=Math.atan2(GRIS.g.position.x-GRF.p.x,GRIS.g.position.z-GRF.p.z)}}
 ],
 win(done){
  grBallClear();grHailClear();burst(GRF.p.clone().add(grV(0,2.5,0)),0xd6dcff,90,9);setTimeout(()=>bigText('Gagné !'),700);if(me.car)mount(false);
  GR.s.friend=true;GR.s.date=today();SAVE.stars+=25;save();updHUD();
  say('Madame Grêlon (toute penaude) : « Pardon, chevalier… Je voulais juste quelqu’un pour surfer avec moi. »',true);setTimeout(()=>grRewardFilm(done),4500);
 }
};
GR.fightAsk=onOk=>grAsk(['m','sp','m'][fight.ph],'⚡ Recharge ton épée : réponds juste !',onOk);
// phase 3 : la luge arrive sous les pieds du chevalier
function grLugeGo(){if(me.car)return;sp.g.visible=true;car.col.off=false;car.p.set(me.p.x,H(me.p.x,me.p.z)+.6,me.p.z);car.yaw=me.yaw;car.spd=0;car.air=false;mount(true);say('Hop ! Ta luge ! Pousse vers Grisaille pour le rattraper, le bouton Turbo fait foncer.')}
// Grisaille : il tombe de son orbite, puis surfe en rond autour de l'arène (dans l'autre sens) ; rattrapé, il fonce dans Madame Grêlon
function grGrisUpd(dt,t){
 const G=GRF.g,B=GRIS.g,a=GRW.AR;if(!fight.on||fight.ph<2)return;G.t+=dt;
 if(G.st==='fall'){const k=Math.min(1,G.t/2.2);B.position.set(G.from.x,lerp(G.from.y,H(G.from.x,G.from.z),k*k),G.from.z);B.rotation.set(G.t*6,0,0);
  if(k>=1){G.st='loop';G.a=Math.atan2(G.from.x-a[0],G.from.z-a[1]);B.rotation.set(0,0,0);MSFX.splash();camShake=.4;burst(B.position.clone(),0xffffff,60,8);floatText('SPLOUF !',B.position.clone().add(grV(0,3,0)),'#9ff3ff');say('Grisaille : « Ouf ! J’ai fait le tour de Saturne ! Madame Grêlon, envoyez-moi l’album ! » Rattrape-le avec ta luge !',true);GRALB.visible=true}return}
 if(G.st==='loop'&&fight.mode==='act'){G.a-=dt*[.55,.66,.78][grLv()];const p=grG(a[0]+Math.sin(G.a)*12,a[1]+Math.cos(G.a)*12);B.rotation.set(0,Math.atan2(p.x-B.position.x,p.z-B.position.z),Math.sin(t*3)*.2);B.position.copy(p);
  GRALB.visible=true;GRALB.position.copy(B.position).add(grV(0,3.6,0));GRALB.rotation.y+=dt*3;if(Math.random()<dt*.5)floatText(pick(['Hé hé !','Youpi, je surfe !','Attrape-moi !']),B.position.clone().add(grV(0,4.4,0)),'#ffe14d');
  if(state==='play'&&me.car&&car.p.distanceTo(B.position)<(AGE()<=6?6:5)){G.st='crash';G.t=0;G.from.copy(B.position);MSFX.grOrb();floatText('Oh non ! Je ne sais pas freiner !',B.position.clone().add(grV(0,4,0)),'#ffe14d')}return}
 if(G.st==='crash'){const k=Math.min(1,G.t/.9),to=GRF.p.clone().add(grV(0,GRF.y,0));B.position.lerpVectors(G.from,to,k);B.rotation.y+=dt*12;GRALB.position.copy(B.position).add(grV(0,3.6,0));
  if(k>=1){G.st='dizzy';G.t=0;MSFX.bong();camShake=.6;burst(to.clone().add(grV(0,2,0)),0xffe14d,50,8);floatText('BONG !',to.clone().add(grV(0,5,0)),'#ffe14d');B.position.copy(grG(GRF.p.x+3,GRF.p.z));
   grTired('BONG ! Grisaille a foncé tout droit dans Madame Grêlon ! Elle a le tournis : fonce sur elle avec ta luge !')}return}
 if(G.st==='dizzy'){B.rotation.y+=dt*2;GRIS.dizzy.visible=true;GRIS.dizzy.rotation.y+=dt*3;if(fight.mode==='act'){GRIS.dizzy.visible=false;G.st='loop'}}
}
function grRewardFilm(done){
 const v=grV,E=GRM,K=grG(...GRW.AR),t0=()=>performance.now()/1000,KP=grG(GRW.AR[0]-4,GRW.AR[1]-3);let f1=0,f2=0;
 E.g.position.copy(K).add(v(0,.6,0));E.g.scale.setScalar(1.1);GRIS.g.visible=true;GRIS.dizzy.visible=false;GRIS.g.position.copy(K).add(v(3.4,0,1));GRIS.g.rotation.set(0,-Math.PI/2,0);me.p.copy(KP);me.v.set(0,0,0);hero.g.position.copy(KP);
 playFilm([
  {d:6,on(){GRALB.visible=true;say('Le Capitaine Grisaille : « Moi aussi, je voulais juste surfer… » Madame Grêlon : « Alors surfons tous ensemble ! Et voici ton album, Bip… avec un cadeau dedans : le sticker d’or ! »',true)},
   upd(k,dt){const t=t0();E.anim(dt,t,{happy:1,talk:1,wave:k>.5});bip.position.copy(KP).add(v(1,2.3,1));const q=clamp((k-.45)/.3,0,1);GRALB.position.lerpVectors(E.g.position.clone().add(v(1.4,2.4,.8)),bip.position.clone().add(v(.8,-.3,.4)),q);GRALB.rotation.y+=dt*4;
    if(q>=1&&!f1){f1=1;SFX.star();burst(GRALB.position.clone(),0xffd23d,40,6);floatText('Le sticker d’or !',GRALB.position.clone().add(v(0,1.5,0)),'#ffe14d')}GRIS.g.rotation.z=Math.sin(t*3)*.15},
   cam:k=>[K.clone().add(v(-2,3.5,-11)),K.clone().add(v(0,2.5,0))],snap:true},
  {d:6,on(){unlockMove('anneau',true);GRH.t=1.7;GRH.hit=2;MSFX.grRing();say('Et voici ton nouveau coup : l’Anneau tournoyant ! Touche Épée quatre fois de suite : un anneau de glace tourne autour de toi, comme les anneaux de Saturne !')},
   upd(k,dt){const t=t0();hero.g.position.copy(KP);hero.g.rotation.y=k*14;if(GRH.t<.3&&k<.8){GRH.t=1.7;GRH.hit=2}E.anim(dt,t,{surf:1,laugh:1});GRIS.g.rotation.y+=dt;
    if(!f2&&k>.2){f2=1;floatText('Anneau tournoyant !',KP.clone().add(v(0,3,0)),'#d6dcff')}},
   cam:k=>[KP.clone().add(v(5-k*3,3,-8)),KP.clone().add(v(0,1.5,0))],snap:true}
 ],()=>{GRALB.visible=false;fight.on=false;GR.start();GR.lair.openDoor(true);me.p.copy(KP);hero.g.position.copy(KP);
  grAlbum(()=>showFriendCard(GR,()=>showTeaser(GR.next,()=>{done();say('Madame Grêlon est ton amie ! Essaie l’Anneau tournoyant : touche Épée quatre fois de suite. Et touche-la quand tu veux pour revoir ton album de stickers.')})))});
}
// l'album de stickers de Saturne : à montrer aux parents
function grAlbum(then){
 const S=MONS.filter(m=>m.planet==='saturne'&&m.id!=='grelon');const st=S.map(m=>`<div class="bcard${m.s.friend?'':' lock'}"><em>${m.s.friend?m.e:'❔'}</em><b>${m.s.friend?m.n:'???'}</b></div>`).join('')+(GR.s.friend?`<div class="bcard"><em>🌟</em><b>Sticker d’or · ${GR.n}</b></div>`:'');
 const md=openModal(`<div class="card" style="width:min(820px,100%)"><div class="ctop"><span class="tag">🏷️ Mon album de stickers de Saturne</span><button class="say" id="gaSay">🔊</button></div>
  <h2>Mes stickers de Saturne</h2><p class="instr">${GR.s.friend?'Tous les amis des anneaux sont rentrés dans l’album, avec le sticker d’or de Madame Grêlon ! Montre-le à tes parents !':'Il manque encore des stickers…'}</p><div class="album best">${st}</div>
  <div class="btns"><button class="btn main" id="gaOk">Super !</button></div></div>`,'stickers');
 const txt=GR.s.friend?'Ton album de stickers de Saturne est complet, avec le sticker d’or ! Montre-le à tes parents !':'Il manque encore des stickers dans ton album.';parler(txt);
 md.querySelector('#gaSay').onclick=()=>parler(txt);md.querySelector('#gaOk').onclick=()=>{SFX.ok();closeModal();then&&then()};
}

/* ---------- Interactions ---------- */
if(SAT){
 ITEMS.push({pos:()=>GRM.g.position,r:6,icon:'🏄',label:'Madame Grêlon',cond:()=>!me.car&&!!GR.s.film&&!GR.s.friend&&!fight.on&&monSession(GR)===1.5,act:()=>{
  say(`Chut… Madame Grêlon fait la sieste sur sa planche, l’album de Bip sous le bras. Sa grotte s’ouvrira dans ${monWaitMin(GR)} minute${monWaitMin(GR)>1?'s':''}, ou à ta prochaine visite.`);MSFX.snore()}});
 ITEMS.push({pos:()=>GRM.g.position,r:6,icon:'🏷️',label:'Album',cond:()=>!me.car&&GR.s.friend&&!fight.on&&!tour.on&&GRM.g.visible,act:()=>{GRM.sq=1;GRM.talkT=2;MSFX.grYou();
  say(pick(['Madame Grêlon : « Tu savais ? Saturne a plus de 270 lunes ! Moi, je les connais toutes… enfin, presque. »','Madame Grêlon : « Youhouuu ! Voici ton album de stickers ! »','Le Capitaine Grisaille : « Je surfe beaucoup mieux maintenant… je ne pars presque plus en orbite ! »']),true);setTimeout(()=>{if(state==='play')grAlbum()},2600)}});
}

/* ---------- Mise à jour ---------- */
GR.upd=(dt,t)=>{
 if(!SAT)return;if(film.on)return;grOrbitUpd(dt,t);if(!(fight.on&&fight.m===GR))grHailUpd(dt);grKidsUpd(dt,t);
 const tr=grTrial(),E=grEp();
 // une épreuve s'ouvre quand le chevalier arrive : Bip dit alors la consigne
 if(E&&!E.actif&&!GRS.asking&&state==='play'&&!cut){const c=[GRW.T1,GRW.T2,GRW.T3][tr-1];if(Math.hypot(me.p.x-c[0],me.p.z-c[1])<26)E.ouvre()}
 for(const X of[GRE1,GRE2,GRE3])if(X&&X.actif)X.upd(dt,t);
 if(fight.on&&fight.m===GR)return;const L=GR.lair,M=GRM;if(!GR.s.friend)L.setSlots(monCrys(GR));L.glow.material.opacity=.18+Math.sin(t*3)*.08;
 const near=me.p.distanceTo(M.g.position)<30,se=monSession(GR);M.g.visible=!!GR.s.film;
 if(GR.s.friend){const a=t*.5,c=grHomeP();M.g.position.copy(c).add(grV(Math.sin(a)*3,.6,Math.cos(a)*3));M.g.rotation.y=a+Math.PI/2;M.anim(dt,t,{surf:1,laugh:near&&Math.sin(t*.7)>.6});
  GRIS.g.visible=true;GRIS.dizzy.visible=false;GRIS.g.position.copy(c).add(grV(-Math.sin(a)*3,.3,-Math.cos(a)*3));GRIS.g.rotation.set(0,a-Math.PI/2,Math.sin(t*2)*.15)}
 else if(GR.s.film){const c=grHomeP();if(se===1.5){M.g.position.copy(c).add(grV(0,.2,0));M.anim(dt,t,{tired:1});if(near&&Math.random()<dt*.3){MSFX.snore();floatText('Z z z…',M.g.position.clone().add(grV(0,5,0)),'#fff')}}
  else{const a=t*.6;M.g.position.copy(c).add(grV(Math.sin(a)*5,.8,Math.cos(a)*5));M.g.rotation.y=a+Math.PI/2;M.anim(dt,t,{surf:1,laugh:Math.sin(t*.8)>.7});if(near&&Math.random()<dt*.8)grHail(M.g.position.x+(Math.random()-.5)*6,M.g.position.z+(Math.random()-.5)*6,.8,4)}}
 if(GR.s.film&&!GR.s.friend&&state==='play'&&!cut&&se===2&&!grKidNext()&&!GRS.asking&&!GRW.kids.some(k=>k.st==='fly')&&Math.hypot(me.p.x-GRW.AR[0],me.p.z-GRW.AR[1])<12)fightStart(GR);
};

/* ---------- Boss du jour : Madame Grêlon rejoint les boss de Saturne (à tour de rôle) ---------- */
GR.daily={n:'Madame Grêlon',e:'🏄',ball:0xd6dcff,
 hello:'Madame Grêlon : « Boss du jour ! Youhouuu ! » Frappe-la quand elle a le tournis !',
 stun:['Madame Grêlon a le tournis ! Vite, frappe !','Elle a perdu ses lunettes ! Maintenant !','Plus de grêle… elle recharge : vas-y !'],win:'Madame Grêlon fait une figure sur sa planche : « Bravo, chevalier ! »',
 hitT:'Frappe Madame Grêlon, elle a le tournis !',waitT:'Madame Grêlon : attends qu’elle ait le tournis',goT:'Va jouer avec Madame Grêlon, le boss du jour',stepT:'Bats Madame Grêlon, le boss du jour : frappe-la quand elle a le tournis',
 G:null,make(){if(!this.G){const E=makeGrelon();E.g.scale.setScalar(.75);this.G=E}return this.G},
 upd(dt,t,phase){const E=this.G;if(!E)return;E.anim(dt,t,{dizzy:phase==='dizzy',surf:phase==='spin',laugh:phase!=='dizzy'&&Math.sin(t*2)>.5});
  if(phase==='spin')E.g.rotation.y+=dt*9;else E.g.rotation.y=Math.atan2(me.p.x-tm.p.x,me.p.z-tm.p.z)}};
jeuTest({GRT,GRW,GRF,get GRM(){return GRM},get GRIS(){return GRIS},get grTrial(){return grTrial()},get GRE1(){return GRE1},get GRE2(){return GRE2},get GRE3(){return GRE3},grOrdre,grChoix,grCompte,grQ,grCatch,grAlbum,grLugeGo});
