/* ================= LE DÉFI DU SABLIER ET L'ARCHE =================
   Le Défi du Sablier : la révision de la semaine, en trois manches (les mots, les calculs, la surprise). Les mots et les calculs ratés
   ces 7 derniers jours reviennent, mêlés à des réussites ; un mot raté revient avec son modèle. Jamais de chrono : le sablier gagne
   un grain de temps par bonne réponse du premier coup. Chaque réponse est notée par les moteurs habituels (spNote, mResult).
   L'Arche : les seize Égarés, tombés hors de leur époque, qu'on recueille le samedi puis qu'on ramène chez eux (à partir du 9 janvier 2027).
   Pour un monstre du samedi : sablierManche(k,{fin:(grains,n)=>…,theme:i=>M}), archeAjoute(id), archeRentre(id).
   Le thème rend une question par numéro : mesQ('calendrier') pour un instrument, fraQ('pluriel') pour une notion de français, ou une question de calcul. */

/* ---------- Les calculs ratés gardent leur date ---------- */
const mRevS=()=>SAVE.m.rev||(SAVE.m.rev=[]);
// un calcul d'entraînement raté est gardé avec sa date et l'âge réglé ce jour-là (les 40 derniers) ; réussi du premier coup, il sort de la liste.
// Les calculs propres à une épreuve (« Tu as attrapé 3 flocons… ») ne sont pas gardés : hors de leur histoire, ils ne veulent rien dire.
function mRevNote(Q,first){if(!Q||!Q.cid||Q.cid==='ext'||!Q.txt||!Q.say)return;const R=mRevS(),i=R.findIndex(x=>x[0]===Q.txt);if(i>=0)R.splice(i,1);
 if(!first){R.push([Q.txt,Q.ans,Q.say,dayIdx(),Q.cid,AGE()]);if(R.length>40)R.shift()}}
// n calculs pour le défi : la moitié au plus sont des calculs ratés ces 7 derniers jours, les autres sont faciles, et on finit sur un facile.
// Un calcul raté quand le jeu était réglé pour un plus grand ne revient pas chez un plus petit (tablette partagée).
function mDefi(n){const t=dayIdx(),a=AGE(),R=mRevS().filter(x=>t-x[3]<=7&&t>=x[3]&&!(x[5]>a)).reverse().slice(0,Math.floor(n/2)),out=[];
 for(let i=0;out.length<n;i++){if(R[i]){const Q={txt:R[i][0],ans:R[i][1],say:R[i][2],cid:R[i][4],rev:true};Q.opts=mOptions(Q);out.push(Q)}if(out.length<n)out.push(mNext(true))}
 return out}

/* ---------- Le Défi du Sablier ---------- */
const SABLIER_NOMS=['Les mots de la semaine','Les calculs de la semaine','La manche surprise'];
const sablierN=()=>AGE()<=6?3:4;
const sablierS=()=>{const S=SAVE.sab&&typeof SAVE.sab==='object'?SAVE.sab:(SAVE.sab={});if(S.j!==today()){S.j=today();S.m=[null,null,null]}return S};
// les questions d'une manche, prêtes pour askQ
function sablierQuestions(k,o){const n=sablierN();
 if(k===0){if(spLv()!==2)return Array.from({length:n},()=>({kind:'sp',easy:true}));
  const D=spDefi(n).map(x=>{const w=[x.m.w,x.m.e||'',null];w.lv=2;w.m=x.m;w.flash=x.flash;w.why='rev';w.isNew=false;return{kind:'sp',w}});
  while(D.length<n)D.push({kind:'sp',easy:true});return D}
 if(k===1)return mDefi(n).map(M=>({kind:'m',M}));
 // la surprise : un thème donné par le monstre du samedi, sinon un mot, un calcul… et les instruments de la boîte à mesures s'il y en a
 // (le thème rend une question de calcul ou de mesure, ou bien une question du carnet de français : fraQ('pluriel'))
 const outils=mesOuverts().length>0,carnet=fraOuverts().length>0,theme=t=>t&&t.fra?{kind:'fr',F:t}:{kind:'m',M:t};
 return Array.from({length:n},(_,i)=>o&&o.theme?theme(o.theme(i)):i%2?(outils?{kind:'m',M:mesQ()}:{kind:'m',easy:false}):carnet?{kind:'fr',F:fraQ()}:{kind:'sp',easy:false})}
const sablierGrains=(g,n)=>`<div class="sabl">${Array.from({length:n},(_,i)=>`<i class="${i<g?'on':''}">⏳</i>`).join('')}</div>`;
let sablierCur=null;
// une manche : une carte d'annonce, les questions l'une après l'autre, puis les grains gagnés. o.fin(grains,n) ; o.sansCartes pour un monstre qui raconte lui-même.
function sablierManche(k,o){o=o||{};const Qs=sablierQuestions(k,o),n=Qs.length,T={k,n,i:0,grains:0,fini:false};sablierCur=T;
 const fin=()=>{T.fini=true;sablierCur=null;const S=sablierS(),neuf=S.m[k]===null;if(neuf||T.grains>S.m[k]){if(neuf){SAVE.stars+=T.grains}S.m[k]=T.grains}save();
  if(o.sansCartes)return o.fin&&o.fin(T.grains,n);
  const txt=T.grains===n?'Pas une seule erreur !':T.grains?'Bien joué !':'Tu as tout retrouvé, avec un peu d’aide.';
  const m=openModal(`<div class="card"><div class="emo">⏳</div><h2>${SABLIER_NOMS[k]} : terminé !</h2>${sablierGrains(T.grains,n)}
   <p class="instr">${txt} ${T.grains?`Tu gagnes ${T.grains} grain${T.grains>1?'s':''} de temps${neuf?` et ${T.grains} ⭐`:''}.`:'Le sablier t’attend demain.'}</p>
   <div class="btns"><button class="btn main" id="sbOk">Continuer</button></div></div>`,'sablier');
  SFX.unlock();speak(`${SABLIER_NOMS[k]} : terminé ! ${txt}`);m.querySelector('#sbOk').onclick=()=>{SFX.tap();closeModal();o.fin&&o.fin(T.grains,n)}};
 const suivant=()=>{if(T.i>=n)return fin();const q=Qs[T.i];askQ({...q,title:`⏳ ${SABLIER_NOMS[k]}`,prog:[T.i,n],done:first=>{if(first)T.grains++;T.i++;setTimeout(suivant,450)}})};
 if(o.sansCartes)return suivant();
 const m=openModal(`<div class="card"><div class="ctop"><span class="tag">⏳ Défi du Sablier · manche ${k+1} sur 3</span><button class="x" id="sbX">✕</button></div>
  <div class="emo">${['✏️','🔢','🎁'][k]}</div><h2>${SABLIER_NOMS[k]}</h2>
  <p class="instr">${[`${n} mots reviennent. Ceux que tu as ratés cette semaine sont d’abord montrés.`,`${n} calculs reviennent, avec ceux qui t’ont résisté cette semaine.`,`${n} questions surprises !`][k]} Pas de chrono : prends ton temps.</p>
  <div class="btns"><button class="btn main" id="sbGo">C’est parti !</button></div></div>`,'sablier');
 speak(`${SABLIER_NOMS[k]}. Pas de chrono : prends ton temps.`);
 m.querySelector('#sbGo').onclick=()=>{SFX.tap();closeModal();suivant()};
 m.querySelector('#sbX').onclick=()=>{SFX.tap();sablierCur=null;closeModal();(o.quitte||sablierOuvre)()};
}
// le défi du jour, depuis le menu : les trois manches, puis l'Arche quand elle existe
const sablierFerme=()=>{SFX.tap();closeModal();if(state==='menu')showMenu()};
function sablierOuvre(){const S=sablierS(),n=sablierN(),k=S.m.findIndex(x=>x===null),tot=S.m.reduce((a,x)=>a+(x||0),0);$('bParents').classList.add('hide');
 const m=openModal(`<div class="card"><div class="ctop"><span class="tag">⏳ Le Défi du Sablier</span><button class="x" id="soX">✕</button></div>
  <h2>${k<0?'Le sablier est plein pour aujourd’hui !':'La révision de la semaine'}</h2>
  <div class="sabm">${SABLIER_NOMS.map((t,i)=>`<div class="${S.m[i]!==null?'fait':''}"><b>${['✏️','🔢','🎁'][i]} Manche ${i+1}</b>${t}<br>${S.m[i]!==null?`${S.m[i]} grain${S.m[i]>1?'s':''} sur ${n} ✓`:'à jouer'}</div>`).join('')}</div>
  <p class="instr">${k<0?`Tu as gagné ${tot} grain${tot>1?'s':''} de temps. Reviens demain !`:'Les mots et les calculs qui t’ont résisté reviennent. Chaque bonne réponse du premier coup donne un grain de temps.'}</p>
  <div class="btns">${k<0?'<button class="btn" id="soRe">Rejouer une manche</button>':`<button class="btn main" id="soGo">${S.m.some(x=>x!==null)?'Manche suivante':'C’est parti !'}</button>`}${SAVE.arche?'<button class="btn" id="soAr">🚢 L’Arche</button>':''}${mesOuverts().length?'<button class="btn" id="soMes">🧰 Boîte à mesures</button>':''}${fraOuverts().length?'<button class="btn" id="soFra">📒 Carnet de français</button>':''}</div></div>`,'sablier');
 speak(k<0?'Le sablier est plein pour aujourd’hui ! Reviens demain.':'Le Défi du Sablier : la révision de la semaine. '+SABLIER_NOMS[k]+' !');
 m.querySelector('#soX').onclick=sablierFerme;
 const go=m.querySelector('#soGo'),re=m.querySelector('#soRe'),ar=m.querySelector('#soAr'),bm=m.querySelector('#soMes');
 if(bm)bm.onclick=()=>{SFX.tap();mesBoite(sablierOuvre)};
 const bf=m.querySelector('#soFra');if(bf)bf.onclick=()=>{SFX.tap();fraCarnet(sablierOuvre)};
 if(go)go.onclick=()=>{SFX.tap();sablierManche(k,{fin:sablierOuvre})};
 if(re)re.onclick=()=>{SFX.tap();sablierManche(Math.floor(Math.random()*3),{fin:sablierOuvre})};
 if(ar)ar.onclick=()=>{SFX.tap();archeMontre(sablierOuvre)};
}
// le samedi, le bouton du menu brille tant que le défi du jour n'est pas fini
function sablierBadge(){const k=today().split('-'),sam=new Date(+k[0],k[1]-1,+k[2]).getDay()===6,S=SAVE.sab;$('mSab').textContent='⏳ Défi du Sablier'+(sam&&!(S&&S.j===today()&&S.m&&S.m.every(x=>x!==null))?' ✨':'')}
$('mSab').addEventListener('click',()=>{audioInit();SFX.tap();$('menu').classList.add('hide');sablierOuvre()});

/* ---------- L'Arche : les seize Égarés ---------- */
// id, nom, image, d'où il vient, samedi où on le recueille, jour où il rentre chez lui
const ARCHE=[
 ['aube','Aube','🌅','le premier matin de l’univers','2027-01-09','2027-06-19'],
 ['oeuf','l’Œuf','🥚','le temps des dinosaures','2027-01-16','2027-05-15'],
 ['pterosaure','le bébé ptérosaure','🦅','le temps des dinosaures','2027-01-23','2027-05-08'],
 ['goutte','la Goutte de la première pluie','💧','la jeune Terre','2027-01-30','2027-05-29'],
 ['mammouth','le bébé mammouth','🦣','le temps des mammouths','2027-02-06','2027-05-01'],
 ['chaton','le chaton à dents de sabre','🐯','le temps des mammouths','2027-02-13','2027-05-01'],
 ['etincelle','Étincelle','🌟','le temps des premières étoiles','2027-02-20','2027-06-12'],
 ['minus','Minus, le petit atome','⚛️','le temps des premiers atomes','2027-02-27','2027-06-19'],
 ['triceratops','le bébé tricératops','🦖','le temps des dinosaures','2027-03-06','2027-05-08'],
 ['tiktaalik','le petit Tiktaalik','🐟','avant les dinosaures','2027-03-13','2027-05-22'],
 ['trilobite','le bébé trilobite','🐚','avant les dinosaures','2027-03-20','2027-05-22'],
 ['caillou','le Caillou de Lune','🌑','la jeune Terre','2027-03-27','2027-05-29'],
 ['bulle','la Bulle d’oxygène','🫧','la jeune Terre','2027-04-03','2027-05-29'],
 ['libellule','la petite libellule géante','🦋','avant les dinosaures','2027-04-10','2027-05-22'],
 ['rhinoceros','le petit rhinocéros laineux','🦏','le temps des mammouths','2027-04-17','2027-05-01'],
 ['galaxie','le bébé galaxie','🌀','le temps des premières galaxies','2027-04-24','2027-06-05']];
const archeS=()=>{const A=SAVE.arche&&typeof SAVE.arche==='object'?SAVE.arche:(SAVE.arche={});A.e=A.e||{};A.r=A.r||{};return A};
const archeA=id=>ARCHE.find(x=>x[0]===id);
// un Égaré monte dans l'Arche (true la première fois) ; il rentre chez lui (true la première fois, et seulement s'il était à bord)
function archeAjoute(id){if(!archeA(id))return false;const A=archeS();if(A.e[id])return false;A.e[id]=today();save();return true}
function archeRentre(id){if(!archeA(id))return false;const A=archeS();if(!A.e[id]||A.r[id])return false;A.r[id]=today();save();return true}
function archeMontre(retour){const A=archeS(),n=ARCHE.filter(x=>A.e[x[0]]).length,r=ARCHE.filter(x=>A.r[x[0]]).length;retour=typeof retour==='function'?retour:()=>{if(state==='menu')showMenu()};$('bParents').classList.add('hide');
 const m=openModal(`<div class="card"><div class="ctop"><span class="tag">🚢 L’Arche · ${n} sur ${ARCHE.length} à bord</span><button class="x" id="arX">✕</button></div>
  <h2>${r?`${r} Égaré${r>1?'s':''} ${r>1?'sont rentrés':'est rentré'} chez ${r>1?'eux':'lui'}`:'Les Égarés'}</h2>
  <div class="arche">${ARCHE.map(x=>A.e[x[0]]?`<div class="${A.r[x[0]]?'rentre':''}"><em>${x[2]}</em><b>${esc(x[1].charAt(0).toUpperCase()+x[1].slice(1))}</b><br>${A.r[x[0]]?(x[0]==='aube'?'a retrouvé son premier matin':'rentré chez lui ✓'):'vient de : '+esc(x[3])}</div>`:`<div class="vide"><em>${x[2]}</em>?</div>`).join('')}</div>
  <p class="instr">Ils sont tombés hors de leur époque. On les recueille, puis on les ramène chez eux.</p></div>`,'arche');
 m.querySelector('#arX').onclick=()=>{SFX.tap();closeModal();retour()};
}
jeuTest({sablierOuvre,sablierManche,sablierQuestions,sablierS,sablierBadge,mDefi,mRevNote,spDefi,archeAjoute,archeRentre,archeMontre,archeS,ARCHE,get sablierCur(){return sablierCur}});
