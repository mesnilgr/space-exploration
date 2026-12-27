/* ================= JOUR 18 : TAMBOURIX, LE MONSTRE-TAMBOUR (Saturne) =================
   Personnage original : un gros tambour violet debout, cerclé d’or, avec une peau de tambour sur le ventre, une tête ronde,
   deux antennes-baguettes à pompon rouge et deux baguettes dans les mains. Son cri : « Boum, boum, tac ! »
   Gag : il veut faire danser les Ronchonbots ; ils essaient sa chorégraphie… et BADABOUM ! ils tombent tous en tas.
   Annonce : Bip montre son glaçophone (un xylophone en glace : ding, ding, ding !). « Boum, boum, tac ! » Tambourix arrive
             en tapant sur son ventre, fait danser trois Ronchonbots qui s’écroulent en tas, chipe les trois baguettes
             du glaçophone et file en dansant vers sa grotte, au nord-ouest de la Comète.
   Session 1 (au nord-ouest) — le mode rythme :
     🥁 les tambours de glace : frapper le tambour pile quand l’anneau doré qui se resserre le touche (en rythme) ;
        3 tambours, une question après chacun,
     🔢 l’orchestre des Ronchonbots : réveiller un Ronchonbot batteur, écouter ce qu’il joue et compter les coups
        (5-6 ans : compter ; 7-8 ans : des BOUM puis des TAC, combien en tout ; 9 ans et plus : des mesures de 3 ou 4 temps) ;
        la réponse s’écrit au pavé (3 batteurs = 3 questions),
     🎶 le motif : Tambourix a écrit un motif deux fois sur la partition (rouge, bleu, bleu…) ; le continuer en frappant
        les tambours de couleur ; 3 motifs de plus en plus longs, une question après chacun.
   Session 2 : 3 Tambourinets endormis (toc toc, une question chacun), puis le duel de rythme, 3 manches de plus en plus
     rapides : 1. frapper sur le BOUM doré (le 4e temps) 2. lui renvoyer ses notes de musique 3. continuer son motif sur
     ses tambours : ses Ronchonbots dansent… et lui tombent dessus. Une question par manche.
   Récompense : la danse de victoire (toucher Tambourix pour danser avec lui) et le coup Tambour (après le Tourbillon,
     l’épée tape le sol : BOUM !).
   Vrai fait : Saturne envoie des ondes radio ; la sonde Cassini les a enregistrées et, transformées en sons, on dirait
               une drôle de chanson. Dans l’espace il n’y a pas d’air : un vrai tambour y serait muet. */

/* ---------- Bruitages ---------- */
Object.assign(MSFX,{
 tbBoum:(d=0)=>{tone(130,.34,'sine',.5,.42,d);tone(65,.42,'sine',.32,.8,d);noise(.12,.22,170,d)},
 tbTac:(d=0)=>{noise(.1,.32,2500,d);tone(270,.07,'triangle',.14,.7,d)},
 tbDing:(d=0)=>{tone(1568,.5,'sine',.14,1,d);tone(3136,.3,'sine',.05,1,d)},
 tbCry:()=>{MSFX.tbBoum(0);MSFX.tbBoum(.24);MSFX.tbTac(.48)},
 tbTick:()=>{tone(1250,.04,'square',.045,1)},
 tbPile:()=>{for(let i=0;i<6;i++){noise(.12,.25,700+i*320,i*.09);tone(320-i*35,.1,'square',.06,.6,i*.09)}tone(85,.5,'sine',.4,.5,.56)},
 tbRoll:()=>{for(let i=0;i<9;i++)noise(.06,.16+i*.02,2300,i*.055);MSFX.tbBoum(.5)},
 tbYay:()=>{[523,659,784,1047].forEach((f,i)=>tone(f,.14,'triangle',.12,1,i*.1))},
 tbGla:()=>{[1047,1319,1568].forEach((f,i)=>MSFX.tbDing(i*.22));tone(2093,.5,'sine',.06,1,.66)}
});

/* ---------- Les modèles ---------- */
const tbV=(x,y,z)=>new THREE.Vector3(x,y,z);

/* ---------- Le monstre ---------- */
const TB=addMonster({id:'tambourix',day:18,planet:'saturne',n:'Tambourix',e:'🥁',where:'Saturne · les anneaux',crysC:0xffc23d,crysE:'🥁',
 why:'Il n’était pas méchant : Tambourix adore la musique… mais personne ne voulait danser avec lui ! Alors il a pris les baguettes de Bip pour jouer tout seul, de plus en plus fort.',
 fact:'Saturne fait de la musique ! Elle envoie des ondes radio dans l’espace. La sonde Cassini les a enregistrées : transformées en sons, on dirait une drôle de chanson qui siffle et qui grince.',
 factMore:'Dans l’espace, il n’y a pas d’air : on n’entendrait aucun tambour ! Mais les ondes radio voyagent dans le vide, comme la lumière. La sonde Cassini a tourné autour de Saturne pendant 13 ans, de 2004 à 2017.',
 reward:'la danse de victoire 💃 (touche Tambourix pour danser avec lui) et le coup Tambour 🥁',
 story:'Tambourix, le monstre-tambour, a chipé les trois baguettes du glaçophone de Bip ! Va jouer avec lui au nord-ouest de la Comète : les trois épreuves de rythme donnent les trois cristaux qui ouvrent sa grotte.',
 fightT:'Le duel de rythme : 3 manches de plus en plus rapides (frapper sur le BOUM doré, renvoyer ses notes, continuer son motif), puis le toucher quand il a le tournis',
 wakeT:'Tambourix a repris son rythme ! Recommence le même truc.',
 nextT:['Bravo ! « Boum, boum, tac ! » Attention, il joue plus vite !','Super ! Manche suivante, encore plus vite !'],
 againT:['Ton épée est rechargée ! Encore une fois !','Super ! Il reprend son rythme… recommence !'],
 next:{id:'geysor',e:'⛲',where:'Encelade · une petite lune de Saturne',txt:'Pschhh ! De grands jets d’eau gelée montent vers le ciel… et un chapeau s’envole jusque dans l’espace ! C’est Geysor, sur Encelade, une petite lune de Saturne.'}});
TB.s.tr=Object.assign({ry:0,ct:0,mo:0,kid:[false,false,false]},TB.s.tr||{});
const TBS={asking:false,play:false,ann:false,round:-1,told:false,toldT:0,titan:false,hush:0,missSaid:0};
const TBH={t:0,drum:0};// la danse du chevalier, le coup Tambour

/* ---------- Récompenses : la danse de victoire et le coup Tambour ---------- */
if(TB.s.friend&&!SAVE.moves.includes('tambour'))SAVE.moves.push('tambour');// le coup reste acquis, partout
MOVES.push({id:'tambour',n:'Tambour',e:'🥁',how:'Deviens l’ami de Tambourix',d:'Touche Épée trois fois de suite : après ton Tourbillon, BOUM ! ton épée tape le sol comme un tambour et fait une onde de choc.'});
const tbSaber0=startSaber;
startSaber=function(){tbSaber0();if(me.mv==='spin'&&me.atk===me.atkDur&&hasMove('tambour')&&!me.car)TBH.drum=MV_DUR.spin+.03};
function tbDrumUpd(dt){if(!TBH.drum)return;TBH.drum-=dt;if(TBH.drum>0)return;TBH.drum=0;if(state!=='play'||me.car)return;
 MSFX.tbBoum();setTimeout(()=>MSFX.tbTac(),180);camShake=.3;wave(me.p,0xffc23d);burst(me.p.clone().add(tbV(0,.4,0)),0xffc23d,26,5);floatText('BOUM !',me.p.clone().add(tbV(0,2.6,0)),'#ffe14d');
 me.hitSet.clear();me.bossHit=false;me.monHit=false;strike(4.6,false)}
// la danse du chevalier : bras en l’air, hanches qui balancent (par-dessus l’animation normale)
function tbDancePose(t){const h=hero,k=Math.sin(t*7);h.armL.rotation.set(-2.6+k*.5,0,-.35);h.armR.rotation.set(-2.6-k*.5,0,.35);h.hips.position.y=.95+Math.abs(Math.sin(t*7))*.16;
 h.torso.rotation.y=Math.sin(t*3.5)*.5;h.legL.rotation.x=Math.max(0,k)*.9;h.legR.rotation.x=Math.max(0,-k)*.9;h.g.rotation.y=me.yaw+Math.sin(t*1.75)*Math.PI*.4}
// sur toutes les planètes : la danse du chevalier, le coup Tambour, la musique baissée pendant le rythme, et Bip prévient (une fois)
function tbHush(){return TBS.hush>0}
TB.always=(dt,t)=>{
 TBS.hush=Math.max(0,TBS.hush-dt);tbDrumUpd(dt);
 if(TBH.t>0){TBH.t-=dt;tbDancePose(t)}
 if(TB.s.friend||TB.s.film||!monAfter(BM)||state!=='play'||cut||tour.on||boss.on)return;
 if(IS_SAT){if(!TBS.titan&&onTitan()&&!fight.on&&$('modal').classList.contains('hide')){TBS.toldT+=dt;if(TBS.toldT>8){TBS.titan=true;MSFX.tbCry();say('Boum, boum, tac ! Tu entends ? Ça vient des anneaux de Saturne ! Retourne à la Comète et décolle pour voir qui joue du tambour.')}}return}
 if(TBS.told||monCur())return;
 TBS.toldT+=dt;if(TBS.toldT>10&&$('modal').classList.contains('hide')){TBS.told=true;MSFX.tbCry();say('Bip bip ! Un message radio de Saturne : « Boum, boum, tac ! » Quelqu’un joue du tambour sur les anneaux… Monte dans la Comète et touche Saturne !')}
};
jeuTest({TB,TBS,TBH,tbHush});
//==== LIEU saturne ==== tout ce qui suit n’est chargé que sur ce monde ; au-dessus : ce qui sert partout (fiche du Bestiaire, cadeau, annonces)
const TB_COL=[0xff5a4f,0x4fa8ff,0xffd23d],TB_NOM=['rouge','bleu','jaune'];
const tbSound=c=>[MSFX.tbBoum,MSFX.tbTac,MSFX.tbDing][c]();
const tbG=(x,z,h=0)=>tbV(x,H(x,z)+h,z);
function makeTambourix(o={}){
 const g=new THREE.Group(),B=new THREE.Group();g.add(B);
 const body=lam(o.col||0x8f5bd8),dark=lam(o.dark||0x5a2f9a),gold=lam(0xffc23d,{emissive:0x4a3000}),wood=lam(0xe8c88a),red=lam(0xff5a4f),white=lam(0xffffff),black=lam(0x15131c),pink=lam(0xff8fb0);
 mesh(new THREE.CylinderGeometry(1.25,1.25,1.7,24),body,0,1.35,0,B);
 for(const y of[.52,2.18])mesh(new THREE.TorusGeometry(1.27,.12,8,28),gold,0,y,0,B).rotation.x=Math.PI/2;
 for(let i=0;i<10;i++){const a=i/10*Math.PI*2;const c=mesh(new THREE.CylinderGeometry(.035,.035,1.75,5),gold,Math.sin(a)*1.28,1.35,Math.cos(a)*1.28,B);c.rotation.y=a;c.rotation.x=.45}// les cordes en zigzag
 // le ventre : une peau de tambour qui vibre
 const belly=new THREE.Group();belly.position.set(0,1.35,1.16);B.add(belly);
 const skin=mesh(new THREE.CircleGeometry(.78,26),new THREE.MeshLambertMaterial({color:0xfff1d0,emissive:0x2a2010}),0,0,.1,belly);
 mesh(new THREE.TorusGeometry(.8,.08,8,26),gold,0,0,.1,belly);
 const glow=new THREE.Mesh(new THREE.RingGeometry(.9,1.2,32),glowM(0xffe14d,.0));glow.position.z=.14;belly.add(glow);
 const head=new THREE.Group();head.position.y=2.95;B.add(head);
 mesh(new THREE.SphereGeometry(.85,18,14),body,0,0,0,head);
 const eyes=[-1,1].map(s=>{const w=mesh(new THREE.SphereGeometry(.26,12,10),white,.3*s,.15,.66,head);const p=mesh(new THREE.SphereGeometry(.12,10,8),black,.3*s,.15,.89,head);return{w,p,s}});
 const lids=[-1,1].map(s=>{const l=mesh(new THREE.SphereGeometry(.28,12,8,0,Math.PI*2,0,Math.PI/2),body,.3*s,.16,.67,head);l.rotation.x=.25;l.visible=false;return l});
 for(const s of[-1,1])mesh(new THREE.SphereGeometry(.12,8,6),pink,.55*s,-.16,.62,head);
 const mouth=mesh(new THREE.TorusGeometry(.22,.05,6,16,Math.PI),black,0,-.28,.77,head);
 const brows=[-1,1].map(s=>mesh(new THREE.BoxGeometry(.3,.07,.06),dark,.3*s,.5,.74,head));
 for(const s of[-1,1]){const a=mesh(new THREE.CylinderGeometry(.04,.04,.75,6),wood,.3*s,.95,0,head);a.rotation.z=-.3*s;mesh(new THREE.SphereGeometry(.13,8,6),red,.42*s,1.3,0,head)}
 const arms=[-1,1].map(s=>{const A=new THREE.Group();A.position.set(1.22*s,1.95,.15);B.add(A);mesh(new THREE.CapsuleGeometry(.16,.45,4,8),body,0,-.32,0,A);
  const st=new THREE.Group();st.position.set(0,-.7,0);A.add(st);const sk=mesh(new THREE.CylinderGeometry(.05,.05,1.1,6),wood,0,0,.5,st);sk.rotation.x=Math.PI/2;mesh(new THREE.SphereGeometry(.13,8,6),red,0,0,1.05,st);A.stick=st;return A});
 const legs=[-1,1].map(s=>{const L=new THREE.Group();L.position.set(.55*s,.5,0);B.add(L);mesh(new THREE.CylinderGeometry(.2,.22,.45,8),dark,0,-.2,0,L);mesh(new THREE.SphereGeometry(.3,10,8),dark,0,-.42,.15,L).scale.set(1,.5,1.4);return L});
 const stars=new THREE.Group();stars.position.y=4.3;g.add(stars);stars.visible=false;
 for(let i=0;i<4;i++){const st=new THREE.Mesh(starGeo,starMat);st.scale.setScalar(.45);const a=i*Math.PI/2;st.position.set(Math.sin(a)*1,0,Math.cos(a)*1);stars.add(st)}
 const E={g,B,head,belly,skin,glow,eyes,lids,mouth,brows,arms,legs,stars,beat:0,side:0,sq:0,talkT:0};
 E.hit=side=>{E.beat=1;E.side=side===undefined?1-E.side:side};
 E.anim=(dt,t,o={})=>{
  E.beat=Math.max(0,E.beat-dt*5);E.sq=Math.max(0,E.sq-dt*2.5);E.talkT=Math.max(0,E.talkT-dt);const b=E.beat;
  belly.scale.set(1+b*.14,1+b*.14,1);skin.position.z=.1+b*.14;
  arms.forEach((A,i)=>{const s=i?1:-1,m=E.side===i?b:0,dn=o.dance?Math.sin(t*8+i*Math.PI):0;
   A.rotation.x=o.dance?-1.6+dn*.8:-.45-m*1.2;A.rotation.z=o.dance?s*(.9+dn*.3):s*.2;A.rotation.y=o.dance?0:-s*.55});
  const hop=o.hop?Math.abs(Math.sin(t*o.hop))*.45:0;
  B.position.y=hop;B.rotation.z=(o.dance?Math.sin(t*6)*.18:0)+(o.tilt||0);B.scale.set(1+E.sq*.15,1-E.sq*.15,1+E.sq*.15);
  legs.forEach((L,i)=>L.rotation.x=o.dance||o.walk?Math.sin(t*(o.walk?11:8)+i*Math.PI)*.55:0);
  const talk=o.talk||E.talkT>0,happy=o.happy||talk||o.dance;
  mouth.rotation.z=happy?Math.PI:0;mouth.scale.set(1,talk?.6+Math.abs(Math.sin(t*14))*1.2:1,1);
  for(const e of eyes){e.p.position.x=.3*e.s+(o.dizzy?Math.sin(t*9+e.s)*.07:0);e.p.position.y=.15+(o.dizzy?Math.cos(t*9+e.s)*.07:0)}
  lids.forEach(l=>l.visible=!!o.sleep);brows.forEach((br,i)=>br.rotation.z=(happy?.08:-.32)*(i?1:-1));
  stars.visible=!!o.dizzy;stars.rotation.y+=dt*3;
  glow.material.opacity=o.gold?.55+Math.sin(t*16)*.3:0;
 };
 E.anim(0,0);return E;
}
// un tambour de couleur, avec un anneau doré qui se resserre (le temps) et un halo
function makeDrumT(c,r=1.1,h=1){
 const g=new THREE.Group();
 mesh(new THREE.CylinderGeometry(r,r*1.06,h,22),lam(c,{emissive:0x141010}),0,h/2,0,g);
 for(const y of[.08,h-.04])mesh(new THREE.TorusGeometry(r*1.03,.07,6,24),lam(0xffc23d),0,y,0,g).rotation.x=Math.PI/2;
 const skin=mesh(new THREE.CylinderGeometry(r*.97,r*.97,.06,22),new THREE.MeshLambertMaterial({color:0xfff1d0,emissive:0x000000}),0,h+.02,0,g);
 const ring=new THREE.Mesh(new THREE.RingGeometry(1,1.16,40),glowM(0xffe14d,.8));ring.rotation.x=-Math.PI/2;ring.position.y=h+.12;g.add(ring);ring.visible=false;
 const halo=new THREE.Mesh(new THREE.SphereGeometry(r*1.6,12,8),glowM(c,0));halo.position.y=h*.6;g.add(halo);
 const lamps=[0,1,2,3].map(i=>{const l=new THREE.Mesh(new THREE.SphereGeometry(.16,8,6),new THREE.MeshBasicMaterial({color:0x40405a}));const a=-Math.PI*.35+i*Math.PI*.23;l.position.set(Math.sin(a)*(r+.45),h+.25,Math.cos(a)*(r+.45));g.add(l);l.visible=false;return l});
 const D={g,skin,ring,halo,lamps,r,h,c,sq:0,lit:0,tw:0};
 D.hit=()=>{D.sq=1;D.lit=1};
 D.setLamps=(n,of)=>lamps.forEach((l,i)=>{l.visible=i<of;l.material.color.setHex(i<n?0x52ff8a:0x40405a)});
 D.upd=(dt,t)=>{D.sq=Math.max(0,D.sq-dt*4);D.lit=Math.max(0,D.lit-dt*2.5);skin.scale.set(1,1-D.sq*.6,1);g.scale.set(1+D.sq*.06,1-D.sq*.08,1+D.sq*.06);
  skin.material.emissive.setHex(D.lit>.05?0x806020:0);halo.material.opacity=D.lit*.35+(D.tw?(.18+Math.sin(t*8)*.12):0)};
 return D;
}
// une note de musique (tête, queue, petit drapeau)
function makeNoteT(c){const g=new THREE.Group();const m=glowM(c);
 const hd=new THREE.Mesh(new THREE.SphereGeometry(.26,10,8),m);hd.scale.set(1.25,.9,1);g.add(hd);
 const st=new THREE.Mesh(new THREE.CylinderGeometry(.04,.04,.8,6),m);st.position.set(.27,.4,0);g.add(st);
 const fl=new THREE.Mesh(new THREE.BoxGeometry(.3,.1,.06),m);fl.position.set(.4,.74,0);fl.rotation.z=-.5;g.add(fl);return g}
// la partition : le motif écrit deux fois, puis des cases vides à remplir
function makeBoardT(){
 const g=new THREE.Group();scene.add(g);g.visible=false;
 const bg=mesh(new THREE.BoxGeometry(1,1,.2),lam(0x1d2350),0,0,0,g),fr=mesh(new THREE.BoxGeometry(1,1,.1),lam(0xffc23d),0,0,-.08,g);
 const legs=[-1,1].map(()=>mesh(new THREE.CylinderGeometry(.1,.1,2.8,6),lam(0xbfc6d6),0,-1.9,-.05,g));
 const slots=[];for(let i=0;i<15;i++){const d=new THREE.Mesh(new THREE.CircleGeometry(.24,18),new THREE.MeshBasicMaterial({color:0xffffff}));d.position.z=.12;g.add(d);
  const r=new THREE.Mesh(new THREE.RingGeometry(.19,.27,20),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.85}));r.position.z=.12;g.add(r);slots.push({d,r,sh:0,col:0})}
 const Bd={g,slots,n:0,L:0,unit:[],shown:0,filled:0};
 Bd.setup=unit=>{const L=unit.length,N=3*L,sp=.62,gap=.32,W=N*sp+2*gap+.9;Bd.unit=unit;Bd.L=L;Bd.n=N;Bd.shown=0;Bd.filled=0;
  bg.scale.set(W,1.3,1);fr.scale.set(W+.3,1.6,1);legs[0].position.x=-W/2+.5;legs[1].position.x=W/2-.5;
  slots.forEach((S,i)=>{S.d.visible=S.r.visible=false;S.sh=0;if(i>=N)return;const x=(i-(N-1)/2)*sp+(Math.floor(i/L)-1)*gap;S.d.position.x=S.r.position.x=x;S.col=unit[i%L];S.d.material.color.setHex(TB_COL[S.col])})};
 Bd.upd=(dt,t)=>{if(!g.visible)return;const L=Bd.L;slots.forEach((S,i)=>{if(i>=Bd.n)return;S.sh=Math.max(0,S.sh-dt*3);const y=Math.sin(S.sh*30)*S.sh*.15;S.d.position.y=S.r.position.y=y;
  if(i<2*L){S.d.visible=i<Bd.shown;S.r.visible=false}else{const j=i-2*L;S.d.visible=j<Bd.filled;S.r.visible=!S.d.visible&&Bd.shown>=2*L;S.r.material.opacity=j===Bd.filled?.55+Math.sin(t*8)*.35:.5}})};
 return Bd;
}
// le glaçophone de Bip : un petit xylophone en barres de glace, et ses trois baguettes
function makeGlaco(){
 const g=new THREE.Group();scene.add(g);
 for(const s of[-1,1])mesh(new THREE.BoxGeometry(.16,.7,2.6),lam(0x8a5a2a),s*.9,.35,0,g);
 const bars=[0,1,2,3,4].map(i=>{const b=mesh(new THREE.BoxGeometry(2.2-i*.25,.14,.38),new THREE.MeshLambertMaterial({color:[0xcfefff,0xbfe6ff,0xd6f0ff,0xb8e2ff,0xe6f7ff][i],emissive:0x2a5a78,transparent:true,opacity:.92}),0,.76,-1+i*.5,g);return b});
 const sticks=[0,1,2].map(i=>{const s=new THREE.Group();s.position.set(-.6+i*.6,.92,1.35);g.add(s);const k=mesh(new THREE.CylinderGeometry(.04,.04,.9,6),lam(0xe8c88a),0,0,0,s);k.rotation.x=Math.PI/2;mesh(new THREE.SphereGeometry(.11,8,6),glowM(TB_COL[i]),0,0,.45,s);return s});
 return{g,bars,sticks};
}
const TBT=TB.s.tr;
const tbTrial=()=>!TB.s.film||TB.s.friend?0:!TB.s.crys[0]?1:!TB.s.crys[1]?2:!TB.s.crys[2]?3:0;
// Tambourix vient le lendemain de Brumax (ou aussitôt après lui en mode « Rejouer la mission »), sur les anneaux (pas sur Titan)
TB.ready=()=>IS_SAT&&WS.intro&&monAfter(BM)&&!onTitan()&&!AXV.on&&!tour.on&&!boss.on&&!cine.on;
const tbLv=()=>AGE()<=6?0:AGE()<=8?1:2;
// les épreuves gardent le niveau normal de l’enfant ; M : une question de calcul préparée (compter les coups)
function tbAsk(o,done){TBS.asking=true;askQ(Object.assign({easy:false},o,{done:first=>{TBS.asking=false;SAVE.stars+=first?3:1;updHUD();done&&done(first)}}))}
// ce que joue un Ronchonbot batteur (0 = BOUM rouge, 1 = TAC bleu), et la question qui va avec
function tbCountQ(lv,n){
 n=clamp(n,0,2);
 if(lv<=0){const k=[rint(3,4),rint(4,5),rint(5,6)][n];
  return{seq:Array(k).fill(0),gap:0,M:{txt:'Coups de tambour : ?',say:'Combien de coups de tambour as-tu entendus ?',ans:k,full:`${k} coups de tambour ! Bien compté !`,cid:'ext'}}}
 if(lv===1){const a=rint(2,3)+(n>1?1:0),b=rint(1,2)+(n>0?1:0);
  return{seq:[...Array(a).fill(0),...Array(b).fill(1)],gap:a,M:{txt:'Coups en tout : ?',say:'Il a joué des BOUM, puis des TAC. Combien de coups en tout ?',ans:a+b,full:`${a} BOUM et ${b} TAC : ${a} plus ${b}, ça fait ${a+b} coups !`,cid:'ext'}}}
 const m=n===0?3:n===1?4:pick([3,4]),k=n===0?rint(2,3):rint(3,4);const seq=[];for(let i=0;i<k;i++)for(let j=0;j<m;j++)seq.push(j?1:0);
 return{seq,gap:m,M:{txt:`${k} mesures de ${m} temps : ? temps`,say:`Il a joué ${k} mesures. Chaque mesure a ${m} temps : un BOUM, puis des TAC. Combien de temps en tout ?`,ans:k*m,full:`${k} fois ${m}, ça fait ${k*m} temps !`,cid:'ext'}};
}
// les motifs (0 rouge, 1 bleu, 2 jaune) : de plus en plus longs ; les couleurs sont mélangées à chaque partie
function tbMotif(lv,n){
 const base=[[[0,1],[0,0,1],[0,1,1]],[[0,1,1],[0,1,2],[0,0,1,2]],[[0,1,2,1],[0,0,1,2],[0,1,1,2,2]]][clamp(lv,0,2)][clamp(n,0,2)];
 const map=lv<=0?(Math.random()<.5?[0,1,2]:[1,0,2]):shuffle([0,1,2]);return base.map(c=>map[c]);
}

/* ---------- Le décor (uniquement sur les anneaux de Saturne, au nord-ouest de la Comète) ---------- */
const TBW={T1:[-62,108],T2:[-100,104],T3:[-80,141],AR:[-101,124],LR:[-124,124],GLA:[-56,100],
 D1:[[-67,106],[-62,111],[-57,106]],BAND:[[-104,98],[-98,104],[-104,110]],D3:[[-85,139],[-80,139],[-75,139]],FD:[[-105,118],[-101,130],[-96,119]],
 KIDS:[[-75,120],[-90,112],[-90,134]],
 drums1:[],band:[],drums3:[],fdrums:[],board:null,fboard:null,kids:[],dancers:[],gla:null};
const TB1={t:0,beats:0,last:-1,good:0,miss:0};
const TB2={B:null,seq:[],i:0,t:0,pp:.6,Q:null,notes:[],gap:0};
const TB3={unit:[],st:'idle',i:0,t:0,pos:0,wrong:0};
const TBF={p:tbV(0,0,0),t:0,bt:0,beat:0,gold:false,notes:[],back:0,throwT:0,unit:[],st:'idle',i:0,pos:0,wrong:0,show:0};
let TBM=null;
const tbNear=([x,z],r)=>Math.hypot(me.p.x-x,me.p.z-z)<r;
if(IS_SAT){
 {const inZ=(x,z)=>[TBW.T1,TBW.T2,TBW.T3,TBW.AR,TBW.GLA].some(([a,b])=>Math.hypot(x-a,z-b)<12)||Math.hypot(x-TBW.LR[0],z-TBW.LR[1])<10||TBW.KIDS.some(([a,b])=>Math.hypot(x-a,z-b)<4);
  for(const c of COL)if(inZ(c.x,c.z)&&!c.id)c.off=true;
  for(const im of scene.children.filter(o=>o.isInstancedMesh&&o.count===260)){const m=new THREE.Matrix4(),p=new THREE.Vector3(),q=new THREE.Quaternion(),sc=new THREE.Vector3();let ch=false;
   for(let i=0;i<im.count;i++){im.getMatrixAt(i,m);m.decompose(p,q,sc);if(sc.x>0&&inZ(p.x,p.z)){sc.set(0,0,0);m.compose(p,q,sc);im.setMatrixAt(i,m);ch=true}}if(ch)im.instanceMatrix.needsUpdate=true}}
 TBM=makeTambourix();scene.add(TBM.g);TBM.g.visible=false;
 TB.lair=TBW.lair=makeLair(TBW.LR[0],TBW.LR[1],Math.PI/2,0xe0c8ff);
 TBW.gla=makeGlaco();TBW.gla.g.position.copy(tbG(...TBW.GLA));TBW.gla.g.rotation.y=Math.PI/2;
 TBW.drums1=TBW.D1.map(([x,z],i)=>{const D=makeDrumT(0xcfefff,1.15,1.1);D.g.position.copy(tbG(x,z));scene.add(D.g);D.col=addCol(x,z,1.2);D.x=x;D.z=z;D.i=i;return D});
 TBW.band=TBW.BAND.map(([x,z],i)=>{const R=makeRobot();R.g.position.copy(tbG(x,z));R.g.rotation.y=Math.PI/2;scene.add(R.g);
  const D=makeDrumT(TB_COL[0],.42,.45);D.g.rotation.x=Math.PI/2;D.g.position.set(0,.95,.78);R.g.add(D.g);
  return{R,D,i,x,z,st:'sleep',t:0,col:addCol(x,z,1)}});
 TBW.drums3=TBW.D3.map(([x,z],i)=>{const D=makeDrumT(TB_COL[i],1,1);D.g.position.copy(tbG(x,z));scene.add(D.g);D.col=addCol(x,z,1.05);D.x=x;D.z=z;D.i=i;return D});
 TBW.board=makeBoardT();TBW.board.g.position.copy(tbG(TBW.T3[0],TBW.T3[1]+5,3.3));TBW.board.g.rotation.y=Math.PI;
 TBW.fdrums=TBW.FD.map(([x,z],i)=>{const D=makeDrumT(TB_COL[i],1,1);D.g.position.copy(tbG(x,z));scene.add(D.g);D.g.visible=false;D.x=x;D.z=z;D.i=i;return D});
 TBW.fboard=makeBoardT();TBW.fboard.g.position.copy(tbG(TBW.AR[0]-6,TBW.AR[1]+8,4.2));TBW.fboard.g.rotation.y=Math.PI*.75;// à côté de lui, pas derrière
 // les Tambourinets (session 2) et les trois Ronchonbots danseurs (le gag)
 TBW.kids=TBW.KIDS.map(([x,z],i)=>{const K=makeTambourix({col:[0xff8fb0,0x6fc8ff,0x9be07a][i],dark:[0xc0507a,0x2a7ac0,0x4a9a3a][i]});K.g.scale.setScalar(.42);K.g.position.copy(tbG(x,z));K.g.rotation.y=Math.PI/2;scene.add(K.g);K.g.visible=false;return{K,i,x,z,st:'sleep',t:0}});
 TBW.dancers=[0,1,2].map(i=>{const R=makeRobot();scene.add(R.g);R.g.visible=false;return{R,i,st:'idle',t:0,home:tbV(0,0,0),rot:tbV(0,0,0)}});
}
const tbDancerSpot=()=>{const tr=tbTrial();return tr===2?[TBW.T2[0]+8,TBW.T2[1]-6,Math.PI]:tr===3?[TBW.T3[0]+10,TBW.T3[1]+1,-Math.PI/2]:[TBW.T1[0]-2,TBW.T1[1]-8,Math.PI]};
function tbDancersAt(x,z,face=Math.PI){const px=Math.cos(face),pz=-Math.sin(face);// en rang, côte à côte
 TBW.dancers.forEach((d,i)=>{d.home.copy(tbG(x+px*(i-1)*2.4,z+pz*(i-1)*2.4));d.face=face;d.R.g.position.copy(d.home);d.R.g.rotation.set(0,face,0);d.st='idle';d.t=0;d.at=null;d.R.g.visible=true})}
// la chorégraphie ratée : ils dansent… et BADABOUM, ils tombent en tas (fall = true)
function tbDance(fall,at){for(const d of TBW.dancers){d.st='dance';d.t=-d.i*.12;d.fall=fall;d.stay=3.2;d.at=at||null}}
function tbDancersUpd(dt,t){
 for(const d of TBW.dancers){if(!d.R.g.visible)continue;const g=d.R.g;d.t+=dt;
  if(d.st==='idle'){g.position.y=d.home.y+Math.abs(Math.sin(t*3+d.i))*.12;g.rotation.z=Math.sin(t*2+d.i)*.06;g.rotation.x=0}
  else if(d.st==='dance'){const k=Math.max(0,d.t);g.position.y=d.home.y+Math.abs(Math.sin(k*7))*.7;g.rotation.y+=dt*(d.i===1?-6:6);g.rotation.z=Math.sin(k*9)*.3;
   if(k>2.3&&d.fall){d.st='fall';d.t=0;d.from=g.position.clone();if(d.i===0){MSFX.tbPile();setTimeout(()=>floatText('BADABOUM !',TBW.dancers[1].R.g.position.clone().add(tbV(0,2.8,0)),'#ffe14d'),450)}}
   else if(k>2.6&&!d.fall){d.st='idle';MSFX.tbYay()}}
  else if(d.st==='fall'){const k=Math.min(1,d.t/.6);const to=(d.at||TBW.dancers[1].home).clone().add(tbV((d.i-1)*.5,d.at?3.4+d.i*.6:d.i===1?0:.8+d.i*.35,0));g.position.lerpVectors(d.from,to,k);g.position.y+=Math.sin(k*Math.PI)*1.2;
   g.rotation.x=lerp(0,[1.4,-1.6,2.6][d.i],k);g.rotation.z=lerp(g.rotation.z,[.6,-.4,1.2][d.i],k);if(k>=1){d.st='pile';d.t=0;if(d.i===2)burst(to.clone(),0xd9d4ea,30,5)}}
  else if(d.st==='pile'){if(d.t>(d.stay||3.2)){d.st='idle';g.position.copy(d.home);g.rotation.set(0,d.face,0);if(d.i===0)floatText('On se relève !',d.home.clone().add(tbV(0,2.6,0)),'#fff')}}}
}

/* ---------- Le film d’annonce (~22 s) ---------- */
function tbIntro(){
 const v=tbV,E=TBM,G=TBW.gla;const C=tbG(TBW.GLA[0]-3,TBW.GLA[1]+2);const BP=tbG(TBW.GLA[0]+1.6,TBW.GLA[1]+1.5,1.7);const OUT=tbG(TBW.LR[0]+10,TBW.LR[1]);
 G.sticks.forEach(s=>s.visible=true);E.g.visible=true;E.g.scale.setScalar(1.2);E.g.position.copy(C.clone().add(v(-14,0,6)));E.g.position.y=H(E.g.position.x,E.g.position.z);
 tbDancersAt(C.x-4,C.z-3.5,0);
 let bt=0,piled=0,grab=0;const t0=()=>performance.now()/1000;const face=p=>{E.g.rotation.y=Math.atan2(p.x-E.g.position.x,p.z-E.g.position.z)};
 const drumWalk=(dt,to,spd)=>{bt+=dt;if(bt>.42){bt=0;E.hit();(E.side?MSFX.tbBoum:MSFX.tbTac)()}E.g.position.lerp(to,Math.min(1,dt*spd));E.g.position.y=H(E.g.position.x,E.g.position.z);face(to)};
 playFilm([
  {d:4.6,on(){E.g.visible=false;say('Bip : « Écoute, chevalier ! Mon glaçophone, un xylophone en glace : ding, ding, ding ! »');MSFX.tbGla()},
   upd(k,dt){const t=t0();bip.position.copy(BP).add(v(0,Math.abs(Math.sin(t*5))*.15,0));G.bars.forEach((b,i)=>b.position.y=.76+(Math.sin(t*8-i)>.85?.05:0))},
   cam:k=>[BP.clone().add(v(4,.8+k*.6,4)),tbG(TBW.GLA[0],TBW.GLA[1],.9)],snap:true},
  {d:5,on(){E.g.visible=true;say('« Boum, boum, tac ! » Qui arrive en tapant sur son ventre ? C’est Tambourix, le monstre-tambour !');setTimeout(()=>bigText('Tambourix !'),700);MSFX.tbCry()},
   upd(k,dt){const t=t0();drumWalk(dt,C.clone().add(v(-3,0,1)),1.4);E.anim(dt,t,{walk:1,talk:k>.3&&k<.6})},
   cam:k=>[C.clone().add(v(6,3.5,8)),E.g.position.clone().add(v(0,2.2,0))],snap:true},
  {d:5.6,on(){say('Il veut faire danser les Ronchonbots. Ils essaient sa danse, ils tournent, ils sautent… et BADABOUM ! Ils tombent tous en tas !');tbDance(true);TBW.dancers.forEach(d=>d.stay=9)},
   upd(k,dt){const t=t0();bt+=dt;if(bt>.4){bt=0;E.hit();(E.side?MSFX.tbBoum:MSFX.tbTac)()}E.anim(dt,t,{dance:k>.55?0:1,happy:1,talk:k>.6});face(TBW.dancers[1].R.g.position);tbDancersUpd(dt,t)},
   cam:k=>[C.clone().add(v(3,4,-9)),TBW.dancers[1].R.g.position.clone().add(v(0,1,0))],snap:true},
  {d:4.4,on(){say('Il chipe les trois baguettes du glaçophone… et file en dansant vers sa grotte, au nord-ouest !');MSFX.tbCry()},
   upd(k,dt){const t=t0();tbDancersUpd(dt,t);if(!grab&&k>.2){grab=1;SFX.star();G.sticks.forEach(s=>{burst(s.getWorldPosition(v(0,0,0)),0xffe14d,12,3);s.visible=false})}
    if(k<.25){E.g.position.lerp(tbG(TBW.GLA[0]-1.6,TBW.GLA[1]),Math.min(1,dt*3));E.g.position.y=H(E.g.position.x,E.g.position.z);E.anim(dt,t,{walk:1,happy:1})}
    else{drumWalk(dt,OUT,.7);E.anim(dt,t,{dance:1,happy:1})}},
   cam:k=>[C.clone().add(v(7,5,6)),E.g.position.clone().add(v(0,2,0))],snap:true},
  {d:3.2,on(){say('Bip : « Mes baguettes ! » Épreuve 1 : les tambours de glace, juste à côté. Frappe-les en rythme !')},
   upd(k,dt){const t=t0();bip.position.copy(BP).add(v(0,Math.abs(Math.sin(t*12))*.3,0));E.g.visible=false;tbDancersUpd(dt,t)},
   cam:k=>[BP.clone().add(v(3,.6,2)),BP.clone()],snap:true}
 ],()=>{TB.s.film=true;save();TB.start();setObjective()});
}
TB.intro=()=>tbIntro();

/* ---------- Placement selon l’avancée ---------- */
function tbHome(){const L=TBW.lair;return tbG(L.front[0]+2,L.front[1]+5)}
function tbPlace(){
 if(!IS_SAT)return;const E=TBM;E.g.visible=!!TB.s.film;E.g.scale.setScalar(TB.s.friend?1:1.2);if(!TB.s.film)return;
 E.g.position.copy(tbHome());E.g.rotation.y=Math.PI/2;
}
TB.start=()=>{
 if(!IS_SAT)return;TBS.asking=false;TBS.play=false;TBS.round=-1;TBS.ann=false;TB2.B=null;tb2NotesClear();TB3.st='idle';tbFNotesClear();
 TBW.gla.sticks.forEach(s=>s.visible=!TB.s.film||TB.s.friend);
 TBW.drums1.forEach(D=>{D.ring.visible=false;D.setLamps(0,0)});
 TBW.band.forEach(b=>{const done=b.i<TBT.ct||TB.s.crys[1];b.st=done?'down':'sleep';b.t=0;b.R.g.position.copy(tbG(b.x,b.z));b.R.g.rotation.set(done?-1.45:0,Math.PI/2,0)});
 TBW.board.g.visible=false;TBW.fboard.g.visible=false;TBW.fdrums.forEach(D=>D.g.visible=false);
 TBW.kids.forEach(k=>{k.st=TBT.kid[k.i]||TB.s.friend?'gone':'sleep';k.K.g.visible=false});
 if(TB.s.friend)TB.lair.openDoor(true);else TB.lair.close();TB.lair.setSlots(monCrys(TB));
 const[dx,dz,df]=TB.s.friend?[TBW.LR[0]+14,TBW.LR[1]-4,-Math.PI/2]:tbDancerSpot();if(TB.s.film)tbDancersAt(dx,dz,df);else TBW.dancers.forEach(d=>d.R.g.visible=false);
 tbPlace();
};
TB.busy=()=>!!(TBS.asking||TBS.play);

/* ---------- Épreuve 1 : les tambours de glace (frapper en rythme) ---------- */
const tb1Per=()=>[1.35,1.15,1][tbLv()];
const tb1Need=()=>[3,4,4][tbLv()];
const tb1Win=()=>[.36,.29,.25][tbLv()]+(TB1.miss>=8?.1:0);// on aide un peu après beaucoup d’essais
function tb1Setup(){TB1.t=0;TB1.beats=0;TB1.last=-1;TB1.good=0;TB1.miss=0;TBW.drums1.forEach((D,i)=>D.setLamps(i<TBT.ry?tb1Need():0,i<=TBT.ry?tb1Need():0))}
function tb1Say(){say(TBT.ry===0?'Les tambours de glace ! Sur les anneaux, il n’y a pas d’air pour porter le son : la musique arrive par la radio de ton casque. Regarde l’anneau doré : il se resserre… Frappe le tambour juste quand il le touche. BOUM !':
 pick(['Le tambour suivant ! Attends que l’anneau doré touche le tambour… et BOUM !','Encore un tambour ! Écoute le tic-tac et frappe en rythme.']))}
function tb1Hit(){
 if(tbTrial()!==1||TBS.asking||TBT.ry>=3)return;const D=TBW.drums1[TBT.ry];D.hit();me.monHit=true;MSFX.tbBoum();
 const P=tb1Per(),off=Math.min(TB1.t,P-TB1.t),id=TB1.beats+(TB1.t>P/2?1:0),top=D.g.position.clone().add(tbV(0,2.2,0));
 if(off<=tb1Win()&&id!==TB1.last){TB1.last=id;TB1.good++;burst(top,0xffe14d,24,4);floatText(pick(['En rythme !','Pile !','BOUM !']),top.clone().add(tbV(0,.6,0)),'#ffe14d');D.setLamps(TB1.good,tb1Need());
  if(TB1.good>=tb1Need())tb1Done();return}
 TB1.miss++;floatText(id===TB1.last?'Une fois par temps !':TB1.t<P/2?'Trop tard !':'Trop tôt !',top,'#ff8fdc');
 if(performance.now()-TBS.missSaid>9000){TBS.missSaid=performance.now();say(pick(['Presque ! Attends que l’anneau doré touche le tambour, et frappe à ce moment-là.','Écoute le tic-tac : tic… tic… et BOUM quand l’anneau touche !']))}
}
function tb1Done(){
 TBS.asking=true;const n=TBT.ry,D=TBW.drums1[n];D.ring.visible=false;MSFX.tbRoll();burst(D.g.position.clone().add(tbV(0,2,0)),0xffe14d,40,6);tbDance(n===2);
 say(['Bravo, tu joues en rythme ! Les Ronchonbots essaient de danser… Ta question :','Super rythme ! Une question :','Le dernier tambour ! Regarde les Ronchonbots… BADABOUM ! Une dernière question :'][n]);
 setTimeout(()=>tbAsk({kind:['m','sp','m'][n],title:`🥁 Les tambours de glace · tambour ${n+1}/3`},()=>{TBT.ry=n+1;save();tb1Setup();
  if(TBT.ry>=3){SFX.unlock();say('Les trois tambours chantent ! Et regarde : un cristal sort du dernier tambour…');setTimeout(()=>monGiveCrystal(TB,0,TBW.drums1[2].g.position.clone().add(tbV(0,2,0)),'Épreuve 2 : l’orchestre des Ronchonbots ! Ils dorment avec leurs tambours, un peu plus à l’ouest. Réveille-les avec ton épée et compte bien les coups.'),1200)}
  else tb1Say();setObjective()}),1500);
}
function tb1Upd(dt,t){
 const on=tbTrial()===1;
 TBW.drums1.forEach((D,i)=>{D.upd(dt,t);D.tw=on&&i===TBT.ry&&!TBS.asking;if(!on||i!==TBT.ry||TBS.asking)D.ring.visible=false});
 if(!on||TBS.asking||state!=='play'||cut||TBT.ry>=3)return;// (le dernier tambour est fini : le cristal arrive)
 const D=TBW.drums1[TBT.ry];if(Math.hypot(me.p.x-D.x,me.p.z-D.z)>12){D.ring.visible=false;return}
 TBS.hush=.5;const P=tb1Per();TB1.t+=dt;if(TB1.t>=P){TB1.t-=P;TB1.beats++;MSFX.tbTick()}
 // l’anneau doré se resserre jusqu’au bord du tambour : on frappe quand il le touche
 const k=TB1.t/P,s=D.r*(1+(1-k)*1.8);D.ring.visible=true;D.ring.scale.set(s,s,1);D.ring.material.opacity=.3+.65*k;
 const hot=Math.min(TB1.t,P-TB1.t)<=tb1Win();D.ring.material.color.setHex(hot?0x52ff8a:0xffe14d);
}

/* ---------- Épreuve 2 : l’orchestre des Ronchonbots (compter les temps) ---------- */
function tb2NotesClear(){for(const n of TB2.notes)scene.remove(n.g);TB2.notes.length=0}
function tb2Wake(b){
 if(tbTrial()!==2||TBS.asking||TBS.play||b.st!=='sleep')return;me.monHit=true;SFX.hit();
 const n=TBT.ct,Q=tbCountQ(tbLv(),n);TB2.B=b;TB2.seq=Q.seq;TB2.Q=Q.M;TB2.gap=Q.gap;TB2.i=-1;TB2.t=-1.6;TB2.pp=[.75,.62,.48][tbLv()];TBS.play=true;tb2NotesClear();
 b.st='play';b.t=0;floatText('Bip ?',b.R.g.position.clone().add(tbV(0,2.6,0)),'#fff');
 say(n===0?'Un Ronchonbot batteur se réveille ! Écoute bien ce qu’il joue, et compte les coups de tambour.':pick(['Chut… il va jouer. Compte bien !','Écoute et compte !']));
}
function tb2Upd(dt,t){
 for(const b of TBW.band){b.D.upd(dt,t);const g=b.R.g;b.t+=dt;
  if(b.st==='sleep'){g.rotation.z=Math.sin(t*1.2+b.i)*.08;if(tbTrial()===2&&Math.random()<dt*.25&&tbNear([b.x,b.z],30))floatText('Z z z…',g.position.clone().add(tbV(0,2.4,0)),'#fff');b.D.tw=tbTrial()===2&&!TBS.play&&!TBS.asking}
  else if(b.st==='play'){g.rotation.z=0;b.D.tw=0}
  else if(b.st==='dance'){g.position.y=H(b.x,b.z)+Math.abs(Math.sin(b.t*7))*.6;g.rotation.y=Math.PI/2+b.t*7;if(b.t>2){b.st='fall';b.t=0}}
  else if(b.st==='fall'){const k=Math.min(1,b.t/.5);g.position.y=H(b.x,b.z);g.rotation.set(-1.45*k,Math.PI/2+.3,0);if(k>=1){b.st='down';MSFX.thud&&MSFX.thud();burst(g.position.clone().add(tbV(0,.5,0)),0xd9d4ea,20,4);floatText('BADABOUM !',g.position.clone().add(tbV(0,2,0)),'#ffe14d')}}
  else if(b.st==='down'){b.D.tw=0}}
 for(const n of TB2.notes){n.g.position.y=lerp(n.g.position.y,n.y,Math.min(1,dt*6));n.g.rotation.y+=dt*.8}
 if(!TB2.B||!TBS.play)return;
 TBS.hush=1;TB2.t+=dt;const B=TB2.B;
 while(TB2.t>=TB2.pp&&TB2.i<TB2.seq.length){TB2.t-=TB2.pp;TB2.i++;if(TB2.i>=TB2.seq.length)break;
  const c=TB2.seq[TB2.i];B.D.hit();tbSound(c);
  // chaque coup laisse une note qui flotte au-dessus du batteur : on peut aussi les compter des yeux (rangées, avec un espace entre les groupes)
  const g=makeNoteT(TB_COL[c]);const gp=TB2.gap?Math.floor(TB2.i/TB2.gap):0,N=TB2.seq.length,ng=TB2.gap?Math.ceil(N/TB2.gap):1;
  const x=(TB2.i-(N-1)/2)*.62+(gp-(ng-1)/2)*.45;const base=B.R.g.position;g.position.set(base.x+1.2,base.y+2.2,base.z-x);scene.add(g);TB2.notes.push({g,y:base.y+3.2})}
 if(TB2.i>=TB2.seq.length&&TB2.t>.9){TBS.play=false;const n=TBT.ct;TBS.asking=true;
  tbAsk({kind:'m',M:TB2.Q,title:`🔢 L’orchestre des Ronchonbots · batteur ${n+1}/3`},()=>{TBT.ct=n+1;save();B.st='dance';B.t=0;MSFX.tbYay();tb2NotesClear();TB2.B=null;
   say(n<2?pick(['Il essaie de danser… il tourne, il tourne… BADABOUM ! Ha ha ! Réveille le batteur suivant.','Bravo ! Il danse… et patatras, il tombe sur les fesses ! Au suivant !']):'Le dernier batteur danse… BADABOUM ! L’orchestre est fini !');
   if(TBT.ct>=3)setTimeout(()=>{SFX.unlock();monGiveCrystal(TB,1,B.R.g.position.clone().add(tbV(0,2,0)),'Épreuve 3 : le motif ! Va voir la partition de Tambourix, au nord, et continue sa musique sur les tambours de couleur.')},2600);
   setObjective()})}
}

/* ---------- Épreuve 3 : le motif (continuer la musique) ---------- */
function tb3New(){const n=Math.min(2,TBT.mo);TB3.unit=tbMotif(tbLv(),n);TB3.st='show';TB3.i=-1;TB3.t=-1;TB3.pos=0;TB3.wrong=0;TBW.board.setup(TB3.unit);TBW.board.g.visible=true;TBW.drums3.forEach(D=>D.tw=0)}
function tb3Say(){say(TBT.mo===0?'La partition de Tambourix ! Il joue un motif deux fois : regarde les couleurs et écoute. Ensuite, c’est à toi : continue le motif en frappant les tambours de couleur, dans l’ordre.':pick(['Un motif plus long ! Écoute, regarde… puis continue-le.','Nouveau motif ! Regarde bien la partition.']))}
function tb3Hit(D){
 if(tbTrial()!==3||TBS.asking)return;me.monHit=true;D.hit();tbSound(D.i);
 if(TB3.st!=='play'){if(TB3.st==='show')floatText('Écoute d’abord !',D.g.position.clone().add(tbV(0,2.2,0)),'#ff8fdc');return}
 const want=TB3.unit[TB3.pos];const Bd=TBW.board;
 if(D.i===want){TB3.pos++;Bd.filled=TB3.pos;burst(D.g.position.clone().add(tbV(0,1.6,0)),TB_COL[D.i],16,3);TBW.drums3.forEach(x=>x.tw=0);
  if(TB3.pos>=TB3.unit.length)tb3Done();return}
 TB3.wrong++;SFX.no();const S=Bd.slots[2*Bd.L+TB3.pos];if(S)S.sh=1;floatText('Boing !',D.g.position.clone().add(tbV(0,2.2,0)),'#ff8fdc');
 if(TB3.wrong===1)say('Hi hi ! Regarde la partition : le motif recommence toujours pareil. Quelle couleur va dans la case qui clignote ?');
 if(TB3.wrong>=2){TBW.drums3[want].tw=1;if(TB3.wrong===2)say(`Je t’aide : c’est le tambour ${TB_NOM[want]}, il brille !`)}
}
function tb3Done(){
 TB3.st='done';TBS.asking=true;const n=TBT.mo;MSFX.tbRoll();TBW.board.slots.forEach((S,i)=>{if(i<TBW.board.n)S.sh=.6});tbDance(n!==1);
 say(['Bravo, tu as continué le motif ! Les Ronchonbots dansent dessus… Ta question :','Super motif ! Cette fois, ils réussissent leur danse ! Une question :','Le motif est complet ! Une dernière question :'][n]);
 setTimeout(()=>tbAsk({kind:['sp','m','sp'][n],title:`🎶 Le motif · motif ${n+1}/3`},()=>{TBT.mo=n+1;save();
  if(TBT.mo>=3){TBW.board.g.visible=false;TB3.st='idle';SFX.unlock();say('Les trois motifs sont joués ! La partition s’envole… et un cristal tombe !');setTimeout(()=>monGiveCrystal(TB,2,TBW.board.g.position.clone(),''),1200)}
  else{tb3New();tb3Say()}setObjective()}),1500);
}
function tb3Upd(dt,t){
 TBW.drums3.forEach(D=>D.upd(dt,t));TBW.board.upd(dt,t);
 const on=tbTrial()===3;if(!on){TBW.board.g.visible=false;return}
 if(TB3.st==='show'){if(!TBS.ann||TBS.asking||state!=='play')return;TBS.play=true;TBS.hush=1;TB3.t+=dt;// (busy seulement pendant les quelques secondes où le motif est joué)
 const pp=[.7,.6,.5][tbLv()];
  while(TB3.t>=pp){TB3.t-=pp;TB3.i++;const L=TB3.unit.length;if(TB3.i>=2*L){TB3.st='play';TBS.play=false;say(pick(['À toi ! Continue le motif.','À toi de jouer la suite !']));break}
   const c=TB3.unit[TB3.i%L];const D=TBW.drums3[c];D.hit();tbSound(c);TBW.board.shown=TB3.i+1;if(TBM&&TBM.g.visible&&TB3.i%L===0)TBM.hit()}}
 if(TB3.st==='play'&&tbNear(TBW.T3,14))TBS.hush=.5;
}

/* ---------- Session 1 : cibles, carnet, mini-carte ---------- */
TB.trials=()=>[
 {d:TB.s.crys[0],e:'🥁',t:'Les tambours de glace : frappe le tambour quand l’anneau doré le touche',p:`${TBT.ry}/3`},
 {d:TB.s.crys[1],e:'🔢',t:'L’orchestre des Ronchonbots : réveille les batteurs et compte les coups',p:`${TBT.ct}/3`},
 {d:TB.s.crys[2],e:'🎶',t:'Le motif : continue la musique de Tambourix sur les tambours de couleur',p:`${TBT.mo}/3`}];
TB.target=()=>{
 const tr=tbTrial();if(!tr)return null;
 if(tr===1){const D=TBW.drums1[Math.min(2,TBT.ry)];return[D.x,D.z,`Épreuve 1 · les tambours de glace : frappe en rythme (${TBT.ry}/3)`]}
 if(tr===2){const b=TBW.band.find(x=>x.st==='sleep')||TBW.band[0];return[b.x,b.z,`Épreuve 2 · l’orchestre : réveille un batteur et compte les coups (${TBT.ct}/3)`]}
 return[TBW.T3[0],TBW.T3[1]-3,`Épreuve 3 · le motif : continue la musique de Tambourix (${TBT.mo}/3)`];
};
const tbKidNext=()=>TBW.kids.find(k=>!TBT.kid[k.i]&&k.st==='sleep')||null;
TB.target2=()=>{const k=tbKidNext();if(k)return[k.x,k.z,`Session 2 : réveille le Tambourinet qui dort (${TBT.kid.filter(Boolean).length}/3)`];
 return[TBW.AR[0],TBW.AR[1],'Va devant la grotte de Tambourix : le duel de rythme commence !']};
TB.map=(c,tx,tz)=>{
 if(!TB.s.film)return;c.font='20px sans-serif';const tr=tbTrial();
 if(tr===1)c.fillText('🥁',tx(TBW.T1[0]),tz(TBW.T1[1]));if(tr===2)c.fillText('🔢',tx(TBW.T2[0]),tz(TBW.T2[1]));if(tr===3)c.fillText('🎶',tx(TBW.T3[0]),tz(TBW.T3[1]));
 if(monSession(TB)===2)for(const k of TBW.kids)if(!TBT.kid[k.i])c.fillText('💤',tx(k.x),tz(k.z));
 c.fillText(TB.s.friend?'😊':'🥁',tx(TBW.LR[0]),tz(TBW.LR[1]));
};
TB.strike=R=>{
 if(!IS_SAT||me.monHit||fight.on||TBS.asking)return false;const tr=tbTrial();
 const near=(x,z,r)=>Math.hypot(x-me.p.x,z-me.p.z)<R+r;
 if(tr===1){const D=TBW.drums1[TBT.ry];if(D&&near(D.x,D.z,1.4)){tb1Hit();return true}}
 if(tr===2&&!TBS.play){let best=null,bd=1e9;for(const b of TBW.band){if(b.st!=='sleep')continue;const d=Math.hypot(b.x-me.p.x,b.z-me.p.z);if(d<R+1.3&&d<bd){bd=d;best=b}}if(best){tb2Wake(best);return true}}
 if(tr===3){let best=null,bd=1e9;for(const D of TBW.drums3){const d=Math.hypot(D.x-me.p.x,D.z-me.p.z);if(d<R+1.2&&d<bd){bd=d;best=D}}if(best){tb3Hit(best);return true}}
 if(monSession(TB)===2){const k=tbKidNext();if(k&&near(k.x,k.z,1.4)){me.monHit=true;tbKidWake(k);return true}}
 return false;
};
TB.force=p=>{if(!IS_SAT||fight.on||TBS.asking)return;if(tbTrial()===1){const D=TBW.drums1[TBT.ry];if(D&&Math.hypot(D.x-p.x,D.z-p.z)<5)tb1Hit()}};

/* ---------- Session 2 : les Tambourinets endormis ---------- */
function tbKidWake(k){
 if(k.st!=='sleep'||TBS.asking)return;TBS.asking=true;k.st='ask';k.t=0;SFX.hit();MSFX.tbCry();k.K.sq=1;const n=TBT.kid.filter(Boolean).length;
 floatText('Toc toc !',k.K.g.position.clone().add(tbV(0,2.4,0)),'#ffe14d');
 say(n===0?'Toc toc ! Un Tambourinet, le bébé de Tambourix, dormait là. Il te laisse passer si tu réponds à sa question !':n===1?'Encore un Tambourinet tout ensommeillé ! Sa question :':'Le dernier Tambourinet ! Sa question :');
 setTimeout(()=>tbAsk({kind:['sp','m','sp'][n],title:`💤 Le Tambourinet ${n+1}/3`},()=>{TBT.kid[k.i]=true;save();k.st='run';k.t=0;MSFX.tbYay();
  if(tbKidNext())say(`Le Tambourinet file en dansant vers la grotte ! Encore ${3-TBT.kid.filter(Boolean).length} à réveiller.`);
  else{SFX.unlock();say('Tous les Tambourinets sont réveillés ! Va devant la grotte de Tambourix : le duel de rythme commence !')}setObjective()}),1400);
}
function tbKidsUpd(dt,t){
 const s2=IS_SAT&&monSession(TB)===2&&!fight.on;
 for(const k of TBW.kids){const E=k.K;k.t+=dt;
  if(k.st==='sleep'){E.g.visible=s2;if(!s2)continue;E.anim(dt,t,{sleep:1});if(Math.random()<dt*.3&&tbNear([k.x,k.z],30))floatText('Z z z…',E.g.position.clone().add(tbV(0,2,0)),'#fff')}
  else if(k.st==='ask'){E.g.visible=true;E.anim(dt,t,{talk:1,hop:3});if(Math.random()<dt*2.5)E.hit()}
  else if(k.st==='run'){const L=TBW.lair,to=tbG(L.front[0],L.front[1]);E.g.position.lerp(to,Math.min(1,dt*.7));E.g.position.y=H(E.g.position.x,E.g.position.z);E.g.rotation.y=Math.atan2(to.x-E.g.position.x,to.z-E.g.position.z);E.anim(dt,t,{dance:1,hop:9});if(k.t>4){k.st='gone';E.g.visible=false}}
  else E.g.visible=false}
}

/* ---------- Interactions ---------- */
if(IS_SAT){
 ITEMS.push({pos:()=>TBM.g.position,r:6,icon:'🥁',label:'Tambourix',cond:()=>!me.car&&!AXV.on&&TB.s.film&&!TB.s.friend&&!fight.on&&monSession(TB)===1.5,act:()=>{
  say(`Chut… Tambourix fait la sieste devant sa grotte, sa baguette sur le ventre. Son repaire s’ouvrira dans ${monWaitMin(TB)} minute${monWaitMin(TB)>1?'s':''}, ou à ta prochaine visite.`);MSFX.snore()}});
 ITEMS.push({pos:()=>TBM.g.position,r:6,icon:'💃',label:'Danser',cond:()=>!me.car&&!AXV.on&&TB.s.friend&&!fight.on&&!tour.on,act:()=>{tbParty();
  say(pick(['Tambourix : « Boum, boum, tac ! La danse de victoire ! »','Tambourix : « Tu savais ? Saturne envoie des ondes radio : transformées en sons, on dirait une chanson ! »','Tambourix : « Dans l’espace, pas d’air : mon tambour serait muet ! Ici, Bip met la musique dans ton casque. »','Tambourix : « Un, deux, trois, quatre : une mesure à quatre temps ! »','Tambourix : « Les Ronchonbots dansent… presque bien ! BADABOUM ! »']))}});
}
// la danse de victoire : Tambourix joue, le chevalier danse, les Ronchonbots aussi (et retombent)
function tbParty(){TBH.t=4.2;TBM.talkT=2;TBM.party=4.2;MSFX.tbCry();setTimeout(()=>MSFX.tbYay(),600);tbDance(Math.random()<.6);for(let k=0;k<3;k++)setTimeout(()=>burst(me.p.clone().add(tbV(0,2.5,0)),TB_COL[k],24,5),k*500)}

/* ---------- Session 2 : le duel de rythme ---------- */
function tbFNotesClear(){for(const n of TBF.notes)scene.remove(n.m);TBF.notes.length=0}
function tbNoteThrow(){const m=makeNoteT(pick(TB_COL));m.scale.setScalar(1.6);scene.add(m);m.position.copy(TBF.p).add(tbV(0,2.4,0));
 const d=me.p.clone().sub(TBF.p);d.y=0;d.normalize();TBF.notes.push({m,v:d.multiplyScalar([3.4,4.3,5][tbLv()]),st:'go',t:0});TBM.hit();(TBM.side?MSFX.tbBoum:MSFX.tbTac)()}
function tbF3New(){TBF.unit=tbMotif(tbLv(),[0,1,2][tbLv()]);TBF.st='show';TBF.i=-1;TBF.t=-1;TBF.pos=0;TBF.wrong=0;TBW.fboard.setup(TBF.unit);TBW.fboard.g.visible=true;TBW.fdrums.forEach(D=>{D.g.visible=true;D.tw=0});
 say('Tambourix joue son motif, deux fois. Regarde la partition… puis continue-le sur ses tambours !',true)}
TB.fight={
 pos:()=>TBF.p,rad:()=>1.8,
 hint:()=>fight.mode==='stun'?'Vite, touche Tambourix : il a le tournis !':fight.mode==='q'?'Réponds pour recharger ton épée':fight.mode==='intro'?'Tambourix arrive en jouant du tambour…':TB.fight.phases[fight.ph].hint,
 start(){TB.lair.openDoor();TBM.g.visible=true;TBM.g.scale.setScalar(1.2);TBF.p.copy(tbG(TBW.LR[0]+8,TBW.LR[1]));TBF.t=0;TBF.gold=false;tbFNotesClear();
  tbDancersAt(TBW.AR[0]-5,TBW.AR[1],Math.PI/2);
  say('Tambourix : « Boum, boum, tac ! Personne ne veut danser avec moi… alors on fait un duel de rythme ! »',true);MSFX.tbCry()},
 stun(on){},
 ouch(){TBM.sq=1.3;MSFX.tbBoum();burst(TBF.p.clone().add(tbV(0,2.5,0)),0xffc23d,26,5);floatText(pick(['Bouboum !','Aïe, mon ventre !','Ça résonne !']),TBF.p.clone().add(tbV(0,4.6,0)),'#ffe14d')},
 upd(dt,t){
  if(fight.mode==='win')return;const E=TBM;E.g.position.copy(TBF.p);TBS.hush=1;
  TBW.fdrums.forEach(D=>D.upd(dt,t));TBW.fboard.upd(dt,t);tbDancersUpd(dt,t);
  if(fight.mode==='intro'){TBF.t+=dt;const to=tbG(...TBW.AR);TBF.p.lerp(to,Math.min(1,dt*1.2));TBF.p.y=H(TBF.p.x,TBF.p.z);if(Math.random()<dt*3)E.hit();E.anim(dt,t,{walk:1,talk:TBF.t<2});E.g.rotation.y=Math.atan2(me.p.x-TBF.p.x,me.p.z-TBF.p.z);if(TBF.t>3.6)fightPhase();return}
  if(fight.mode==='stun'||fight.mode==='q'){E.anim(dt,t,{dizzy:1});E.g.rotation.y+=dt*2;if(Math.random()<dt*.5)floatText(pick(['Ça tourne…','Boum… boum… ouille…','Mes baguettes !']),TBF.p.clone().add(tbV(0,4.6,0)),'#ffe14d');return}
  E.anim(dt,t,{gold:TBF.gold,happy:1,dance:fight.ph===2&&TBF.st==='play'});E.g.rotation.y=Math.atan2(me.p.x-TBF.p.x,me.p.z-TBF.p.z);
 },
 phases:[
  {intro:'Manche 1, tout doux : Tambourix compte un, deux, trois… et au quatrième temps, son ventre devient doré. Frappe-le sur le BOUM doré !',hint:'Frappe Tambourix quand son ventre est doré (le 4e temps)',nope:'Attends le BOUM doré !',
   begin(){TBF.bt=0;TBF.beat=0;TBF.gold=false;TBW.fdrums.forEach(D=>D.g.visible=false);TBW.fboard.g.visible=false},again(){TBF.bt=0;TBF.beat=0;TBF.gold=false},
   strike(R){if(me.monHit||Math.hypot(TBF.p.x-me.p.x,TBF.p.z-me.p.z)>R+2.2)return false;me.monHit=true;
    if(TBF.gold){TBF.gold=false;floatText('En rythme !',TBF.p.clone().add(tbV(0,4.6,0)),'#52ff8a');MSFX.tbBoum();fightStun('Pile sur le BOUM ! Tambourix a le tournis. Vite, touche-le !')}
    else{SFX.no();TBM.sq=1;MSFX.tbTac();floatText('Pas en rythme !',TBF.p.clone().add(tbV(0,4.6,0)),'#ff8fdc');if(Math.random()<.4)say('Hi hi ! Boum, boum, tac, raté ! Attends le BOUM doré.',true)}return true},
   upd(dt,t){const P=[.85,.72,.62][tbLv()];TBF.bt+=dt;if(TBF.bt>=P){TBF.bt-=P;TBF.beat=(TBF.beat+1)%4;TBM.hit();const top=TBF.p.clone().add(tbV(0,4.4,0));
     if(TBF.beat===3){MSFX.tbBoum();floatText('BOUM !',top,'#ffe14d')}else{MSFX.tbTac();floatText(String(TBF.beat+1),top,'#fff')}}
    TBF.gold=TBF.beat===3}},
  {intro:'Manche 2, plus vite ! Tambourix lance des notes de musique en rythme. Renvoie-les-lui avec ton épée !',hint:'Frappe ses notes pour les lui renvoyer',nope:'Renvoie-lui ses notes !',
   begin(){TBF.gold=false;TBF.back=0;TBF.throwT=1.4;tbFNotesClear()},again(){TBF.back=0;TBF.throwT=1.4;tbFNotesClear()},
   strike(R){for(const n of TBF.notes){if(n.st!=='go')continue;if(Math.hypot(n.m.position.x-me.p.x,n.m.position.z-me.p.z)<R+1.3){n.st='back';n.t=0;me.monHit=true;SFX.hit();tbSound(rint(0,2));floatText('Paf !',n.m.position.clone().add(tbV(0,1.3,0)),'#ffe14d');return true}}return false},
   upd(dt,t){TBF.throwT-=dt;if(TBF.throwT<=0&&TBF.notes.filter(n=>n.st==='go').length<(AGE()<=6?1:2)){TBF.throwT=[2.7,2.1,1.7][tbLv()];tbNoteThrow()}
    for(let i=TBF.notes.length-1;i>=0;i--){const n=TBF.notes[i];n.t+=dt;
     if(n.st==='go'){n.m.position.addScaledVector(n.v,dt);n.m.position.y=H(n.m.position.x,n.m.position.z)+1+Math.abs(Math.sin(n.t*4.5))*1.3;n.m.rotation.y+=dt*3;
      if(Math.hypot(n.m.position.x-me.p.x,n.m.position.z-me.p.z)<1.1){const d=me.p.clone().sub(n.m.position);d.y=0;me.p.addScaledVector(d.normalize(),1.1);SFX.boing();floatText('Tsoing !',me.p.clone().add(tbV(0,2.4,0)),'#ff8fdc');n.st='pop'}
      if(n.t>9)n.st='pop'}
     else if(n.st==='back'){const to=TBF.p.clone().add(tbV(0,2.6,0));n.m.position.lerp(to,Math.min(1,dt*5));n.m.rotation.z+=dt*10;
      if(n.m.position.distanceTo(to)<.9){n.st='pop';TBF.back++;TBM.sq=1;MSFX.tbBoum();floatText('BOÏNG !',to.clone().add(tbV(0,1.5,0)),'#ffe14d');
       if(TBF.back>=(AGE()<=6?1:2)){tbFNotesClear();fightStun('Sa note lui revient sur le nez : BOÏNG ! Tambourix a le tournis. Vite, touche-le !');return}}}
     if(n.st==='pop'){burst(n.m.position.clone(),0xffe14d,10,3);scene.remove(n.m);TBF.notes.splice(i,1)}}}},
  {intro:'Manche 3, très vite ! Tambourix joue un motif sur ses tambours. Continue-le… et ses Ronchonbots vont essayer de danser.',hint:'Continue le motif de Tambourix sur ses tambours',nope:'Continue d’abord son motif !',
   begin(){TBF.gold=false;tbFNotesClear();tbF3New()},again(){tbF3New()},
   strike(R){if(me.monHit)return false;let best=null,bd=1e9;for(const D of TBW.fdrums){const d=Math.hypot(D.x-me.p.x,D.z-me.p.z);if(d<R+1.2&&d<bd){bd=d;best=D}}if(!best)return false;me.monHit=true;best.hit();tbSound(best.i);
    if(TBF.st!=='play'){floatText('Écoute d’abord !',best.g.position.clone().add(tbV(0,2.2,0)),'#ff8fdc');return true}
    const want=TBF.unit[TBF.pos],Bd=TBW.fboard;
    if(best.i===want){TBF.pos++;Bd.filled=TBF.pos;TBW.fdrums.forEach(x=>x.tw=0);burst(best.g.position.clone().add(tbV(0,1.6,0)),TB_COL[best.i],16,3);
     if(TBF.pos>=TBF.unit.length){TBF.st='done';tbDance(true,TBF.p.clone());TBW.dancers.forEach(d=>d.stay=6);MSFX.tbRoll();
      setTimeout(()=>{if(!fight.on||fight.mode!=='act')return;TBM.sq=1.5;burst(TBF.p.clone().add(tbV(0,3,0)),0xd9d4ea,40,6);fightStun('Les Ronchonbots dansent sur ta musique… et BADABOUM ! Ils tombent tous sur Tambourix ! Vite, touche-le !')},2900)}
     return true}
    TBF.wrong++;SFX.no();const S=Bd.slots[2*Bd.L+TBF.pos];if(S)S.sh=1;floatText('Boing !',best.g.position.clone().add(tbV(0,2.2,0)),'#ff8fdc');
    if(TBF.wrong>=2){TBW.fdrums[want].tw=1;if(TBF.wrong===2)say(`Je t’aide : c’est le tambour ${TB_NOM[want]}, il brille !`,true)}else say('Hi hi ! Regarde la partition : la case qui clignote, quelle couleur ?',true);return true},
   upd(dt,t){if(TBF.st!=='show')return;TBF.t+=dt;const pp=[.62,.5,.42][tbLv()];
    while(TBF.t>=pp){TBF.t-=pp;TBF.i++;const L=TBF.unit.length;if(TBF.i>=2*L){TBF.st='play';say('À toi ! Continue le motif sur ses tambours.',true);break}
     const c=TBF.unit[TBF.i%L];TBW.fdrums[c].hit();tbSound(c);TBW.fboard.shown=TBF.i+1;TBM.hit()}}}
 ],
 win(done){
  tbFNotesClear();TBW.fboard.g.visible=false;TBW.fdrums.forEach(D=>D.g.visible=false);burst(TBF.p.clone().add(tbV(0,2.5,0)),0xffc23d,90,9);setTimeout(()=>bigText('Gagné !'),700);
  TB.s.friend=true;TB.s.date=today();SAVE.stars+=25;unlockMove('tambour',true);save();updHUD();
  say('Tambourix (tout content) : « Boum… tac ! Tu as le rythme, chevalier ! Pardon pour les baguettes… je voulais juste quelqu’un pour danser avec moi. »',true);
  setTimeout(()=>tbRewardFilm(done),4500);
 }
};
TB.fightAsk=onOk=>tbAsk({kind:['m','sp','m'][fight.ph],title:'⚡ Recharge ton épée : réponds juste !'},onOk);
function tbRewardFilm(done){
 const v=tbV,E=TBM,G=TBW.gla;const C=tbG(TBW.GLA[0]-2.5,TBW.GLA[1]);E.g.position.copy(tbG(C.x-3,C.z+2.5));E.g.scale.setScalar(1.1);const BP=tbG(TBW.GLA[0]+1.6,TBW.GLA[1]+1.5,1.7);
 const KP=tbG(C.x-.5,C.z-3);let back=0,bt=0;tbDancersAt(C.x-5,C.z-4,0);TBW.dancers.forEach(d=>d.stay=3);
 const face=p=>{E.g.rotation.y=Math.atan2(p.x-E.g.position.x,p.z-E.g.position.z)};
 playFilm([
  {d:5,on(){say('Tambourix rend les trois baguettes : une, deux, trois ! Bip rejoue de son glaçophone : ding, ding, ding !');setTimeout(()=>{back=1;G.sticks.forEach(s=>{s.visible=true;burst(s.getWorldPosition(v(0,0,0)),0xffe14d,14,3)});SFX.star()},1200);setTimeout(()=>MSFX.tbGla(),2200)},
   upd(k,dt){const t=performance.now()/1000;E.anim(dt,t,{happy:1,talk:k<.4});face(BP);bip.position.copy(BP).add(v(0,Math.abs(Math.sin(t*6))*.15,0))},
   cam:k=>[C.clone().add(v(7,3.5,6)),C.clone().add(v(0,1.8,0))],snap:true},
  {d:6,on(){say('Et maintenant… la danse de victoire ! Tambourix joue, le chevalier danse, et les Ronchonbots aussi… presque ! BADABOUM !');TBH.t=6;tbDance(true);MSFX.tbCry()},
   upd(k,dt){const t=performance.now()/1000;bt+=dt;if(bt>.4){bt=0;E.hit();(E.side?MSFX.tbBoum:MSFX.tbTac)()}E.anim(dt,t,{dance:1,happy:1});face(KP);
    me.p.copy(KP);hero.g.position.copy(KP);tbDancersUpd(dt,t);if(Math.random()<dt*3)burst(KP.clone().add(v((Math.random()-.5)*4,2+Math.random()*2,(Math.random()-.5)*4)),pick(TB_COL),10,3)},
   cam:k=>[KP.clone().add(v(7,3,-4+k*6)),KP.clone().add(v(-1.5,1.6,1))],snap:true},
  {d:4.4,on(){SFX.win();bigText('Tambourix est ton ami !');say('Tu gagnes la danse de victoire, et un nouveau coup : le coup Tambour ! Boum, boum, tac !')},
   upd(k,dt){const t=performance.now()/1000;E.anim(dt,t,{happy:1,hop:6});tbDancersUpd(dt,t)},
   cam:k=>[C.clone().add(v(-6,4+k*2,7)),E.g.position.clone().add(v(0,2.2,0))],snap:true}
 ],()=>{TBH.t=0;tbPlace();TB.start();
  showFriendCard(TB,()=>showTeaser(TB.next,()=>{done();showUnlock('tambour');
   say('Tambourix est ton ami : il t’attend devant sa grotte, au nord-ouest. Touche-le pour la danse de victoire ! Et essaie ton coup Tambour : trois fois Épée.')}))});
}

/* ---------- Mise à jour ---------- */
let tbIdle=0,tbSnoreT=0,tbBeatT=0;
TB.upd=(dt,t)=>{
 if(!IS_SAT)return;const E=TBM;
 if(film.on)return;
 const tr=tbTrial();if(tr!==TBS.round){TBS.round=tr;TBS.ann=false;if(tr===1)tb1Setup();if(tr===3){tb3New()}if(tr&&TB.s.film&&!fight.on){const[x,z,f]=tbDancerSpot();tbDancersAt(x,z,f)}}
 if(tr&&!TBS.ann&&!TBS.asking&&state==='play'&&!cut&&!me.car){const c=[0,TBW.T1,TBW.T2,TBW.T3][tr];if(tbNear(c,15)){TBS.ann=true;if(tr===1)tb1Say();if(tr===2)say(TBT.ct===0?'L’orchestre des Ronchonbots ! Ils dorment, leur tambour sur le ventre. Touche un batteur avec ton épée : il va jouer. Compte bien les coups !':'Réveille le batteur suivant !');if(tr===3)tb3Say()}}
 tb1Upd(dt,t);tb2Upd(dt,t);tb3Upd(dt,t);tbKidsUpd(dt,t);
 const fon=fight.on&&fight.m===TB;if(fon)return;tbDancersUpd(dt,t);
 const L=TBW.lair;if(!TB.s.friend)L.setSlots(monCrys(TB));L.glow.material.opacity=.18+Math.sin(t*3)*.08;
 const near=tbNear(TBW.LR,40);
 if(TB.s.film&&!TB.s.friend){const se=monSession(TB);E.g.visible=true;E.g.position.copy(tbHome());E.g.rotation.y=Math.PI/2;
  if(se===1.5){E.anim(dt,t,{sleep:1});tbSnoreT+=dt;if(tbSnoreT>4&&near){tbSnoreT=0;MSFX.snore();floatText('Z z z… boum…',E.g.position.clone().add(tbV(0,4.6,0)),'#fff')}}
  else{tbBeatT+=dt;if(tbBeatT>.5){tbBeatT=0;E.hit()}E.anim(dt,t,{happy:1,hop:4});if(Math.random()<dt*.08&&near){MSFX.tbCry();floatText(pick(['Boum, boum, tac !','Qui veut danser ?','Mes baguettes !']),E.g.position.clone().add(tbV(0,4.6,0)),'#ffe14d')}}}
 else if(TB.s.friend){const party=(E.party||0)>0;if(party){E.party-=dt;tbBeatT+=dt;if(tbBeatT>.4){tbBeatT=0;E.hit();(E.side?MSFX.tbBoum:MSFX.tbTac)()}}
  E.anim(dt,t,{happy:1,dance:party,hop:near&&!party?3:0,talk:tbIdle<1.2});tbIdle+=dt;if(tbIdle>14&&state==='play'&&near){tbIdle=0;E.talkT=1.2;E.hit();MSFX.tbCry();floatText(pick(['Boum, boum, tac !','On danse ?','Un, deux, trois, quatre !']),E.g.position.clone().add(tbV(0,4.6,0)),'#ffe14d')}}
 // session 2 : une fois les Tambourinets réveillés, le duel commence devant la grotte
 if(TB.s.film&&!TB.s.friend&&state==='play'&&!cut&&monSession(TB)===2&&!tbKidNext()&&!TBS.asking&&!me.car&&tbNear(TBW.AR,9))fightStart(TB);
};

/* ---------- Boss du jour : Tambourix rejoint les boss de Saturne (à tour de rôle) ---------- */
TB.daily={n:'Tambourix',e:'🥁',ball:0xffc23d,
 hello:'Tambourix : « Boss du jour ! Boum, boum, tac ! » Frappe-le quand il a le tournis !',
 stun:['Tambourix a le tournis ! Vite, frappe !','Il s’est emmêlé les baguettes ! Maintenant !','Boum… boum… il tourne : vas-y !'],win:'Tambourix joue un roulement de tambour : « Bravo, chevalier ! »',
 hitT:'Frappe Tambourix, il a le tournis !',waitT:'Tambourix : attends qu’il ait le tournis',goT:'Va jouer avec Tambourix, le boss du jour',stepT:'Bats Tambourix, le boss du jour : frappe-le quand il a le tournis',
 G:null,make(){if(!this.G){const E=makeTambourix();E.g.scale.setScalar(.8);this.G=E}return this.G},
 upd(dt,t,phase){const E=this.G;if(!E)return;if(phase!=='dizzy'&&Math.random()<dt*2.5)E.hit();E.anim(dt,t,{dizzy:phase==='dizzy',dance:phase==='spin',happy:phase!=='dizzy',talk:phase!=='dizzy'&&Math.sin(t*2)>.5});
  if(phase==='spin')E.g.rotation.y+=dt*9;else E.g.rotation.y=Math.atan2(me.p.x-tm.p.x,me.p.z-tm.p.z)}};
jeuTest({TBT,TBW,TBF,TB1,TB2,TB3,get TBM(){return TBM},get tbTrial(){return tbTrial()},tb1Hit,tb2Wake,tb3Hit,tbKidWake,tbKidNext,tbCountQ,tbMotif,tbParty});
