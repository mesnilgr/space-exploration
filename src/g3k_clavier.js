/* ================= RÉPONDRE AU CLAVIER (plus de réponses à choisir) =================
   Calcul : pavé numérique comme dans la Course des Dragons. On écrit la réponse ;
     après 3 essais ratés seulement, 4 choix ; puis 2 choix ; au 5e raté, la réponse est montrée et expliquée.
   Français (kind 'fr') : la même carte de lettres, pour les notions du carnet (src/f1_francais.js).
   Orthographe : une case par lettre et un clavier AZERTY comme dans Spelling Empire.
     2 essais (les bonnes lettres restent en vert), puis le mot est montré et il faut le recopier.
     Copie flash : un mot nouveau qui a un son difficile est d'abord montré (son colorié), puis caché ;
     on l'écrit de mémoire. La phrase d'exemple est lue et affichée avec un trou à la place du mot.
   Le clavier ne s’allume qu’une fois la question lue : on écoute avant de répondre.
   Taper très vite au hasard donne le tournis 2 secondes. */
let askCur=null;
const KB_ROWS=['azertyuiop','qsdfghjklm','wxcvbn','éèêëàâîïôùûçœ'];
const normL=s=>s.toLowerCase().replace(/’/g,"'");
function mathText(M){
 if(M.dots&&M.txt==='Combien ?')return'Combien ? ?';
 return M.txt.includes('?')?M.txt:M.txt+' = ?';
}
function eqSay(M){// phrase complète lue après la réponse : « 7 fois 8, ça fait 56 »
 if(M.full)return M.full;// petits problèmes (bidons, robots…) : la phrase complète est fournie
 const s=(M.say||'').replace(/\s*\?\s*$/,'').replace(/^Combien (font|fait)\s*/i,'');
 return s&&!/combien/i.test(s)?`${s}, ça fait ${fr(M.ans)}.`:`La réponse est ${fr(M.ans)}.`;
}
function askQ(o){
 o=o||{};flashT=0;boomTick();
 const kind=o.kind||(Math.random()<.5?'sp':'m');
 if(kind==='m')return askMath(o);
 // les plus jeunes (étapes « Lettres » et « Syllabes ») : toute question de mots, même du carnet de français, devient une question de l'école des lettres (src/f0_lettres.js)
 if(ecoleOn())return askEcole(o);
 // une notion de français (src/f1_francais.js) : demandée par un monstre, ou ressortie par Bip à la place d'un mot — jamais quand le mot est imposé
 if(kind==='fr')return askFra(o);
 const F=!o.w&&fraAuto(o.easy!==false);if(F)return askFra({...o,F});
 askSpell(o);
}
function askShell(o,inner,k){
 const prog=o.prog?`<div class="prog">${Array.from({length:o.prog[1]},(_,i)=>`<i class="${i<o.prog[0]?'on':''}"></i>`).join('')}</div>`:'';
 return openModal(`<div class="card ask"><div class="ctop"><span class="tag">${o.title||'⚡ Question de Bip'}</span><button class="say" id="aSay" aria-label="Écouter">🔊</button></div>
  ${o.intro?`<p class="instr">${o.intro}</p>`:''}${inner}<p class="amsg" id="aMsg"></p>${prog}</div>`,k||'flash');
}
function askFinish(m,o,first,Qd,kh){
 removeEventListener('keydown',kh);askCur=null;const card=m.querySelector('.card.ask');
 // on laisse Bip finir sa phrase (« 4 plus 6, ça fait 10 ») avant de refermer la carte : 2 secondes de plus au maximum
 const w=o.wait||1700;apresVoix(()=>{if(card&&card.isConnected&&$('modal').dataset.k==='flash')closeModal();o.done&&o.done(first,Qd)},w,w+2000);
}
/* ---------- Calcul : le pavé ---------- */
function askMath(o){
 const M=o.M||mesAuto()||mNext(o.easy!==false);const ans=M.ans;const dec=!Number.isInteger(ans);
 const txt=mathText(M);const dots=M.dots?`<div class="dots">${M.dots.map(n=>`<span>${'<i></i>'.repeat(n)}</span>`).join('<b>+</b>')}</div>`:'';
 const keys=['1','2','3','4','5','6','⌫','7','8','9','0',dec?',':'','✓'].filter(Boolean);
 const qhtml=esc(txt).replace(/\?(?![^?]*\?)/,'<span class="qr" id="qr">?</span>');
 // une question de mesure (M.svg) : le dessin de l'instrument, à gauche de la question sur un petit écran
 const m=askShell(o,`${M.svg?`<div class="mesw${dec?' dec':''}"><div class="mes${M.svg.startsWith('<svg class="mesv large"')?' lg':''}" id="aMes">${M.svg}</div><div class="mesq">`:''}<div class="qq${M.svg||txt.length>12?' long':''}">${qhtml}</div>${dots}
  <div class="pad wait" id="aPad" style="grid-template-columns:repeat(${Math.ceil(keys.length/2)},minmax(0,1fr))">${keys.map(k=>`<button class="key${k==='✓'?' ok':k==='⌫'?' del':''}" data-k="${k}">${k}</button>`).join('')}</div>
  <div class="aopts hide" id="aOpts"></div>${M.svg?'</div></div>':''}`);
 const card=m.querySelector('.card.ask');const $a=s=>card.querySelector(s)||document.createElement('div');
 const S={stage:'pad',input:'',miss:0,shown:false,busy:false,done:false,taps:[],dizzy:0,used:new Set()};
 askCur={kind:'m',ans,M,get stage(){return S.stage},get shown(){return S.shown}};
 const setQr=()=>{const q=$a('#qr');if(!q)return;q.className='qr'+(S.stage==='pad'&&S.input?' typing':'');q.textContent=S.stage==='pad'&&S.input?S.input:'?';const ok=$a('.key.ok');if(ok)ok.disabled=!S.input};
 const show=()=>{if(S.shown||!card.isConnected)return;S.shown=true;$a('#aPad').classList.remove('wait');setQr()};
 speak(M.say);setTimeout(show,Math.min(3600,900+(M.say||'').length*55));
 $a('#aSay').onclick=()=>{SFX.tap();speak(M.say)};
 const spam=()=>{const now=performance.now();if(now<S.dizzy)return true;S.taps=S.taps.filter(t=>now-t<700);S.taps.push(now);
  if(S.taps.length>=4||(!S.shown&&S.taps.length>=3)){S.dizzy=now+2000;S.taps=[];card.classList.add('dizzy');$a('#aMsg').textContent='😵‍💫 Oh là là, tu as le tournis ! Écoute bien la question…';SFX.no();speak('Oh là là ! Tu as le tournis ! Écoute bien.');
   setTimeout(()=>{if(!card.isConnected)return;card.classList.remove('dizzy');$a('#aMsg').textContent=''},2000);return true}
  return!S.shown};
 const good=()=>{S.done=true;const first=S.miss===0;const q=$a('#qr');if(q){q.textContent=fr(ans);q.className='qr ok'}
  card.querySelectorAll('.key,.aopt').forEach(b=>b.disabled=true);SFX.ok();burstDom();mResult(M,first);
  speak((first?pick(['Bravo ! ','Exact ! ','Super ! ']):'Oui ! ')+eqSay(M));$a('#aMsg').textContent=first?'Bravo !':'Bien joué !';askFinish(m,o,first,{k:'m',M},kh)};
 const bad=v=>{S.miss++;S.used.add(v);SFX.no();S.busy=true;
  if(S.miss>=4){S.done=true;const q=$a('#qr');if(q){q.textContent=fr(ans);q.className='qr ok'}$a('#aPad').classList.add('hide');$a('#aOpts').classList.add('hide');
   $a('#aMsg').textContent=`La réponse est ${fr(ans)}. Tu la retrouveras bientôt !`;mResult(M,false);speak(eqSay(M)+' Tu la retrouveras bientôt !');o.wait=3600;askFinish(m,o,false,{k:'m',M},kh);return}
  if(S.miss<2){$a('#aPad').classList.add('no');const q=$a('#qr');if(q)q.classList.add('wrong');
   // mesure : après la première erreur, le dessin montre une aide
   const aide=M.aide&&$a('#aMes').isConnected;if(aide){$a('#aMes').innerHTML=M.aide;$a('#aMes').classList.add('aide')}
   $a('#aMsg').textContent=aide?'Pas tout à fait… Regarde, je t’aide sur le dessin !':'Pas tout à fait… Réessaie, tu peux y arriver !';speak(aide?'Pas tout à fait. Regarde le dessin, je t’aide !':'Pas tout à fait. Réessaie !');
   setTimeout(()=>{if(!card.isConnected||S.done)return;S.input='';S.busy=false;$a('#aPad').classList.remove('no');setQr()},2200);return}
  // après 2 essais : des choix, de moins en moins nombreux
  const n=S.miss===2?3:2;$a('#aMsg').textContent=S.miss===2?'Presque ! Choisis la bonne réponse 👇':'Encore un essai : plus que deux choix !';speak(S.miss===2?'Choisis parmi ces réponses.':'Plus que deux choix !');
  setTimeout(()=>{if(!card.isConnected||S.done)return;S.stage='choice';S.busy=false;$a('#aPad').classList.add('hide');setQr();
   const st=dec?.1:1,pool=[...new Set([...(M.opts||mOptions(M)),...[1,2,3,4,5,10].flatMap(d=>[+(ans+d*st).toFixed(2),+(ans-d*st).toFixed(2)])])].filter(v=>Math.abs(v-ans)>1e-6&&v>=0&&!S.used.has(v));
   const ch=shuffle([ans,...pool.slice(0,n-1)]);const box=$a('#aOpts');box.className='aopts'+(n===2?' two':'');
   box.innerHTML=ch.map(v=>`<button class="aopt" data-v="${v}">${fr(v)}</button>`).join('')},2200)};
 const submit=v=>{if(S.done||S.busy)return;if(Math.abs(v-ans)<1e-6)good();else bad(+v.toFixed?+v.toFixed(3):v)};
 const key=k=>{if(S.done||S.busy||S.stage!=='pad')return;if(spam())return;
  if(k==='⌫'){S.input=S.input.slice(0,-1);SFX.tap()}
  else if(k==='✓'){if(S.input){submit(+S.input.replace(',','.'))}return}
  else if(k===','){if(!S.input.includes(',')&&S.input.length<6){S.input=(S.input||'0')+',';SFX.tap()}}
  else if(S.input.length<6){S.input=(S.input==='0'?'':S.input)+k;SFX.tap()}
  setQr()};
 $a('#aPad').addEventListener('pointerdown',e=>{const b=e.target.closest('.key');if(!b)return;e.preventDefault();key(b.dataset.k)});
 $a('#aOpts').addEventListener('pointerdown',e=>{const b=e.target.closest('.aopt');if(!b||b.disabled)return;e.preventDefault();if(spam())return;const v=+b.dataset.v;if(Math.abs(v-ans)<1e-6){b.classList.add('yes');good()}else{b.classList.add('stone');b.disabled=true;bad(v)}});
 const kh=e=>{if(!card.isConnected||$('modal').dataset.k!=='flash'){removeEventListener('keydown',kh);return}
  if(/^[0-9]$/.test(e.key))key(e.key);else if(e.key==='Backspace')key('⌫');else if(e.key===','||e.key==='.')key(',');else if(e.key==='Enter')key('✓')};
 addEventListener('keydown',kh);
}
/* ---------- Taper partout ne sert à rien : la salade de lettres, le mot timide et le mot boomerang ----------
   - Salade de lettres : des lettres tapées au hasard (très vite, ou toujours la même, sans rapport avec le mot) s'envolent.
     Ce n'est pas compté comme un essai : le modèle n'arrive donc pas plus vite. Deux fois par question au plus, pour ne jamais bloquer.
   - Mot timide (dès 7 ans) : le mot à recopier se cache dès qu'on écrit ; on peut le revoir autant qu'on veut, mais il faut le retenir.
   - Mot boomerang : un mot recopié revient trois questions plus tard, sans modèle, avec un bonus s'il est réussi. */
const sansAcc=c=>c.normalize('NFD').replace(/[\u0300-\u036f]/g,'');
// mis : les lettres tapées ; but : celles qu'il fallait ; ms : temps moyen entre deux touches
function saladeDeLettres(mis,but,ms){
 const n=mis.length;if(n<3)return false;const a=mis.map(sansAcc),b=but.map(sansAcc);
 const bons=a.filter((c,i)=>c===b[i]).length,reste=b.slice();let communs=0;for(const c of a){const i=reste.indexOf(c);if(i>=0){reste.splice(i,1);communs++}}
 if(bons/n>.34||communs/n>=.5)return false;// un vrai essai, même raté, a des lettres du mot
 return ms<450||new Set(a).size<=Math.max(1,Math.floor(n/3));
}
const BOOM=[];// {w, n} : mots boomerang et nombre de questions à attendre
const boomTick=()=>{for(const b of BOOM)b.n--};
const boomPrend=()=>{const i=BOOM.findIndex(b=>b.n<=0);if(i<0)return null;const w=BOOM.splice(i,1)[0].w;return Object.assign([...w],w,{boom:true,flash:false,isNew:false})};
function boomLance(w){if(w.boom||BOOM.length>=3||BOOM.some(b=>b.w[0]===w[0]))return false;BOOM.push({w,n:3});return true}
/* ---------- Orthographe : les cases et le clavier ---------- */
// La phrase d'exemple avec un trou à la place du mot : « Je mets mon ＿＿＿. »
function phraseTrou(ph,word){
 const re=new RegExp('(^|[^a-zàâäçéèêëîïôöùûüœ])('+word.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+')(?![a-zàâäçéèêëîïôöùûüœ])','i');
 const m=re.exec(ph);if(!m)return'';const i=m.index+m[1].length;
 return esc(ph.slice(0,i))+'<u>'+'＿'.repeat(Math.min(6,Math.max(3,Math.round(word.length/2))))+'</u>'+esc(ph.slice(i+word.length))}
// (Depuis l'école des lettres, askQ n'arrive plus ici qu'à l'étape 2, le mot entier : les modes 'first' et 'syl' ci-dessous ne servent plus.)
function askSpell(o){
 const w=o.w||boomPrend()||spNext(o.easy!==false);const lv=w.lv??spLv(),L=SPELL_LV[lv];const word=normL(w[0]);const first=L.mode==='first',letters=L.mode==='letters';
 // M : la fiche du mot dans la banque (son, phrase, image) ; flash : mot nouveau qu'on montre avant de le cacher
 const M=w.m||MOTS.get(word)||null;
 // un mot de mission (légumes de Glouglou…) qui est dans la banque a droit, lui aussi, à sa copie flash la première fois
 const st0=M&&letters?wSt(M.w):null,flash=letters&&(w.flash??(!!M&&!w.why&&!(st0&&st0[2])&&(M.d>=2||M.fl.includes('p'))&&!seSet().has(M.w)));
 // première lettre : la lettre sans accent (île → i, étoile → e), car le clavier des plus jeunes n'a pas d'accents
 const noAcc=c=>c.normalize('NFD').replace(/[\u0300-\u036f]/g,'');
 const target=first?noAcc(word[0]):word;
 // cases : une par lettre ; espaces, apostrophes et tirets sont déjà écrits
 const cells=[...target].map(ch=>/[a-zàâäéèêëîïôöùûüçœ]/.test(ch)?{ch,v:'',lock:false}:{ch,v:ch,lock:true,fixed:true});
 const groups=L.mode==='syl'&&w[2]?w[2].split('|').map(s=>s.length):null;
 // À 5 ans, le clavier se limite aux lettres du mot (règle du propriétaire, 30 déc. 2026) : les autres touches sont éteintes, et seuls ses accents sont là.
 const juste=AGE()<=5&&!first?new Set(cells.filter(c=>!c.fixed).map(c=>c.ch)):null,tch=c=>`<button class="key${juste&&!juste.has(c)?' eteinte':''}" data-k="${c}">${c}</button>`;
 // le son du mot : colorié pendant la copie flash, et rappelé dans une bulle tant que le mot n'est pas encore su
 const st=M&&letters?wSt(M.w):null,son=M&&letters&&M.son!=='base'?SON_BY[M.son]:null;
 // la première lettre est une aide. Mot de la banque : toujours jusqu'à 6 ans ; à 7 et 8 ans, seulement pour un mot
 // qui a une difficulté et qui n'est pas encore su (un mot « acquis » a donc été écrit en entier). Sinon : jusqu'à 8 ans.
 const donne=M&&letters?AGE()<=6||AGE()<=8&&M.d>=2&&!w.known&&(!st||st[0]<=1):AGE()<=8;
 if(!first&&donne&&cells.length>2&&!cells[0].fixed){cells[0].v=cells[0].ch;cells[0].lock=true;cells[0].given=true}
 const hl=M&&M.hl&&letters?M.hl:null,inHl=i=>!!hl&&i>=hl[0]&&i<hl[0]+hl[1];
 const aide=!!hl&&(!st||st[0]<=1);
 const S0=letters?spInit():null,nouveauSon=!!(son&&w.why==='son'&&S0&&!S0.w.ann);
 if(nouveauSon){S0.w.ann=1;save()}
 const phr=M&&M.ph&&!first?M.ph:'';
 // quelques syllabes dictées dans l'évaluation nationale de CE1 (che, tra…) ne sont pas des mots
 const sylItem=!!(M&&M.fl.includes('s')),quoi=sylItem?'la syllabe':'le mot';
 const sonLine=w.boom?'🪃 Le mot boomerang est revenu ! Tu t’en souviens ?':!M||!letters?'':sylItem?'🧩 Une syllabe à écrire':w.why==='ext'?`📝 Un mot à revoir de ${esc(w.from||'un autre jeu')}`
  :w.isNew&&son?`🔤 ${nouveauSon?'Nouveau son de la semaine':son.id===sonCur().id?'Son de la semaine':'Le son'} : <b>${esc(son.t)}</b>`
  :w.isNew?'✨ Un mot nouveau':w.why?'🔁 Un mot que tu as déjà vu':'';
 const sayW=()=>speak(first?`Par quelle lettre commence le mot : ${w[0]} ?`:`${flash&&!S.shown?'Regarde bien le mot':'Écris '+quoi} : ${w[0]}.${phr?' '+phr:''}`);
 const boxes=()=>{let g=0,gi=0;return cells.map((c,i)=>{let sep='';if(groups){if(gi>=groups[g]){g++;gi=0;sep='<i class="sylsep"></i>'}gi++}
  return sep+`<div class="abox${c.fixed?' fixed':''}" data-i="${i}">${c.v}</div>`}).join('')+(first?`<span class="arest">${esc(w[0].slice(1))}</span>`:'')};
 const bulle=aide?`<span class="sonb">${esc(word.slice(hl[0],hl[0]+hl[1]))}</span>`:'';
 const clue=w[2]&&L.mode!=='syl'&&!first?`<p class="clue">${w[2]}</p>`:phr&&!sylItem?`<p class="clue">${phraseTrou(phr,word)}</p>`:'';// (une syllabe : l'exemple est seulement dit, l'écrire donnerait la réponse)
 const m=askShell(o,`${sonLine?`<p class="sonl">${sonLine}</p>`:''}<div class="emo">${w[1]||(bulle?'':'✏️')}${bulle}</div>${clue}
  <div class="acopy hide" id="aCopy"></div><div class="aboxes" id="aB">${boxes()}</div>
  <div class="kb${juste?' mot':''} wait" id="aKb">${KB_ROWS.map((r,ri)=>ri===3&&(first||!/[^a-z' -]/.test(word))?'':`<div class="krow">${[...r].filter(c=>ri<3||!juste||juste.has(c)).map(tch).join('')}${ri===2?'<button class="key del" data-k="⌫">⌫</button><button class="key ok inl" data-k="✓" disabled>✓</button>':''}</div>`).join('')}
   <div class="krow okrow"><button class="key ok wide" data-k="✓" disabled>✓ Vérifier</button></div></div>`);
 const card=m.querySelector('.card.ask');const $a=s=>card.querySelector(s)||document.createElement('div');
 const S={tries:0,copy:false,shown:false,busy:false,done:false,taps:[],dizzy:0,peek:false,frappes:[],salades:0};
 askCur={kind:'sp',ans:target,w,flash,get shown(){return S.shown}};
 const draw=()=>{card.querySelectorAll('.abox').forEach(b=>{const i=+b.dataset.i,c=cells[i];b.textContent=c.v;b.classList.toggle('on',!!c.v&&!c.fixed);b.classList.toggle('good',!!c.given&&!S.peek);b.classList.toggle('hl',S.peek&&inHl(i));b.classList.toggle('peek',S.peek&&!c.fixed)});
  const nx=S.peek?-1:cells.findIndex(c=>!c.v);card.querySelectorAll('.abox').forEach(b=>b.classList.toggle('next',+b.dataset.i===nx));card.querySelectorAll('.key.ok').forEach(b=>b.disabled=S.peek||nx>=0)};
 const show=()=>{if(S.shown||!card.isConnected)return;S.shown=true;
  if(S.peek){S.peek=false;cells.forEach(c=>{if(!c.fixed&&!c.given)c.v=''});$a('#aMsg').textContent='À toi ! Écris-le de mémoire.';SFX.tap()}
  $a('#aKb').classList.remove('wait');draw()};
 // copie flash : le mot est écrit dans les cases, son colorié ; il se cache avant qu'on puisse écrire
 const T0=performance.now(),MSG_F='👀 Regarde bien le mot… il va se cacher ! Touche-le quand tu es prêt.';
 if(flash){S.peek=true;cells.forEach(c=>{if(!c.fixed)c.v=c.ch});$a('#aMsg').textContent=MSG_F;draw();
  $a('#aB').addEventListener('pointerdown',()=>{if(S.peek&&performance.now()-T0>1500)show()})}
 if(nouveauSon)speak(`Nouveau son de la semaine : ${son.say}. ${flash?'Regarde bien le mot':'Écris '+quoi} : ${w[0]}.${phr?' '+phr:''}`);else sayW();
 setTimeout(show,(nouveauSon?3200:0)+(flash?Math.min(7500,3000+350*cells.length):first?1600:1900));$a('#aSay').onclick=()=>{SFX.tap();sayW()};
 const spam=()=>{const now=performance.now();if(now<S.dizzy)return true;S.taps=S.taps.filter(t=>now-t<500);S.taps.push(now);
  if(!S.shown&&S.taps.length>=3){S.dizzy=now+2000;S.taps=[];$a('#aMsg').textContent=flash?'👀 Regarde d’abord le mot…':'😵‍💫 Oh là là, tu as le tournis ! Écoute d’abord le mot…';if(!flash)speak('Écoute d’abord le mot !');setTimeout(()=>{if(card.isConnected&&!S.shown)$a('#aMsg').textContent=flash?MSG_F:''},2000);return true}
  return!S.shown};
 const modele=()=>hl?esc(w[0].slice(0,hl[0]))+'<b>'+esc(w[0].slice(hl[0],hl[0]+hl[1]))+'</b>'+esc(w[0].slice(hl[0]+hl[1])):esc(w[0]);
 // le mot timide : il se cache dès qu'on écrit, et revient quand on le touche
 const timide=on=>{const cp=$a('#aCopy');if(on&&(first||AGE()<=6))return;cp.classList.toggle('timide',on);if(on)$a('#aMsg').textContent='🙈 Ce mot est timide : il se cache quand tu écris ! Touche-le pour le revoir.'};
 $a('#aCopy').addEventListener('pointerdown',()=>{if(S.copy&&!S.done){SFX.tap();timide(false)}});
 const check=()=>{const guess=cells.map(c=>c.v).join('');if(cells.some(c=>!c.v)||S.busy||S.done)return;
  if(guess===target){S.done=true;card.querySelectorAll('.abox').forEach(b=>b.classList.add('good'));if(first){const b0=card.querySelector('.abox');if(b0)b0.textContent=w[0][0]}// on montre la vraie lettre (î, é…)
   card.querySelectorAll('.key').forEach(b=>b.disabled=true);SFX.ok();burstDom();$a('#aCopy').classList.remove('timide');
   const lance=S.copy&&!first&&boomLance(w);if(w.boom&&S.tries===0){SAVE.stars+=5;updHUD();toast('🪃 Boomerang attrapé ! +5 ⭐')}else if(lance)toast('🪃 Ce mot reviendra tout à l’heure…');
   const okFirst=S.tries===0&&!S.copy;spResult(w,okFirst,{flash});$a('#aMsg').textContent=okFirst?'Bravo !':'Bien joué !';
   speak((okFirst?pick(['Bravo ! ','Parfait ! ','Super ! ']):'Bien joué ! ')+(first?`${w[0]} commence par ${target}${word[0]!==target?', avec un petit accent':''}.`:w[0]));askFinish(m,o,okFirst,{k:'sp',w},kh);return}
  // des lettres tapées au hasard ? elles s'envolent, et ce n'est pas un essai
  {const li=cells.map((c,i)=>i).filter(i=>!cells[i].fixed&&!cells[i].given&&!cells[i].lock),f=S.frappes,ms=f.length>1?(f[f.length-1]-f[0])/(f.length-1):999;S.frappes=[];
   if(!S.copy&&S.salades<2&&saladeDeLettres(li.map(i=>cells[i].v),li.map(i=>cells[i].ch),ms)){
    S.salades++;S.busy=true;SFX.boing();$a('#aMsg').textContent='🥗 Oh, une salade de lettres ! Elles se sauvent… Écoute bien le mot.';
    card.querySelectorAll('.abox').forEach(b=>{if(!li.includes(+b.dataset.i)||!b.animate)return;b.animate([{transform:'none'},{transform:`translate(${(Math.random()-.5)*260}px,${-90-Math.random()*90}px) rotate(${(Math.random()-.5)*700}deg)`,opacity:0}],{duration:900,easing:'ease-out'})});
    speak(`Oh, une salade de lettres ! Elles se sauvent toutes. Écoute bien, et écris un son après l’autre : ${w[0]}.`);
    setTimeout(()=>{if(!card.isConnected)return;li.forEach(i=>cells[i].v='');S.busy=false;$a('#aMsg').textContent='Écris un son après l’autre.';draw()},1500+S.salades*1200);return}}
  SFX.no();S.busy=true;
  if(S.copy){timide(false);$a('#aMsg').textContent='Regarde bien le modèle et recopie-le.';setTimeout(()=>{if(!card.isConnected)return;cells.forEach(c=>{if(!c.fixed)c.v=''});S.busy=false;draw()},1300);return}
  S.tries++;
  // les bonnes lettres restent (vertes), les autres partent
  card.querySelectorAll('.abox').forEach(b=>{const c=cells[+b.dataset.i];if(c.fixed)return;const ok=c.v===c.ch;b.classList.add(ok?'good':'bad');if(ok)c.lock=true});
  if(S.tries>=2){S.copy=true;card.classList.add('copy');
   $a('#aMsg').textContent=first?`C’est la lettre ${target.toUpperCase()} ! Écris-la.`:'Voici le mot. Recopie-le lettre par lettre.';
   const cp=$a('#aCopy');if(first)cp.textContent=`${target.toUpperCase()} ${target}`;else cp.innerHTML=modele();cp.classList.remove('hide');timide(false);speak(first?`${w[0]} commence par la lettre ${target}. Écris-la.`:`Voici le mot ${w[0]}. Recopie-le.`);
   setTimeout(()=>{if(!card.isConnected)return;cells.forEach(c=>{if(!c.fixed&&!c.given){c.v='';c.lock=false}});card.querySelectorAll('.abox').forEach(b=>b.classList.remove('good','bad'));S.busy=false;draw()},1800);return}
  $a('#aMsg').textContent='Les lettres vertes sont justes. Corrige les autres !';
  speak('Presque ! Les lettres vertes sont justes. Écoute bien : '+w[0]);
  setTimeout(()=>{if(!card.isConnected)return;cells.forEach(c=>{if(!c.fixed&&!c.lock)c.v=''});card.querySelectorAll('.abox').forEach(b=>b.classList.remove('bad'));S.busy=false;draw()},1600)};
 const key=k=>{if(S.done||S.busy)return;if(spam())return;
  if(k==='✓'){check();return}
  if(k==='⌫'){for(let i=cells.length-1;i>=0;i--){const c=cells[i];if(c.v&&!c.fixed&&!c.lock){c.v='';S.frappes.pop();break}}SFX.tap();draw();return}
  if(juste&&!juste.has(k))return;// (un vrai clavier branché sur la tablette : les lettres éteintes ne répondent pas non plus)
  const i=cells.findIndex(c=>!c.v);if(i<0)return;cells[i].v=k;SFX.tap();draw();const t=performance.now(),vite=S.frappes.length&&t-S.frappes[S.frappes.length-1]<180;S.frappes.push(t);if(!vite)direLettre(k);if(S.copy)timide(true);
  if(first||cells.every(c=>c.v)&&target.length<=3)setTimeout(check,250)};
 $a('#aKb').addEventListener('pointerdown',e=>{const b=e.target.closest('.key');if(!b||b.disabled)return;e.preventDefault();key(b.dataset.k)});
 const kh=e=>{if(!card.isConnected||$('modal').dataset.k!=='flash'){removeEventListener('keydown',kh);return}
  if(e.key==='Backspace'){e.preventDefault();key('⌫')}else if(e.key==='Enter')key('✓');else if(e.key.length===1&&/[a-zàâéèêëîïôùûçœ'-]/i.test(e.key))key(normL(e.key))};
 addEventListener('keydown',kh);
}

/* ---------- Les moments où l’on pose une question ---------- */
// Monter dans le glisseur : la question met le contact. En descendre : une question en posant le pied.
let lastMomentT=-1e9;const momentOk=()=>{const t=performance.now();if(t-lastMomentT<60000||flashT<20)return false;lastMomentT=t;return true};
function mountAsk(){if(!momentOk()){mount(true);return}askQ({title:'🛵 Mets le contact : réponds pour démarrer !',done:first=>{SAVE.stars+=first?2:1;updHUD();mount(true)}})}
function dismountAsk(){mount(false)}// descendre du glisseur : plus de question (trop de questions d'affilée)
// Les robots renvoyés dans les étoiles : une question tous les deux robots.
let poofN=0;
function robotPoofAsk(){poofN++;if(poofN%5||cut||race.on||!momentOk())return;setTimeout(()=>{if(state==='play'&&!boss.on)askQ({title:'⭐ Robot renvoyé dans les étoiles : une question !',done:first=>{SAVE.stars+=first?2:1;updHUD();if(first)grantPower(8)}})},700)}
