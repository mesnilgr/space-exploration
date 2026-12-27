/* ================= UN SON PAR SEMAINE : LE MOTEUR =================
   Ce fichier choisit le prochain mot à écrire et retient ce que l'enfant sait. Aucun affichage ici.

   Chaque semaine a son son (SONS, dans edu_mots.js). Une question d'orthographe est :
     - un mot NOUVEAU du son de la semaine (les plus simples et les plus fréquents d'abord) ;
     - ou une RÉVISION d'un mot déjà vu, au bon moment : le jour même, le lendemain, puis 3, 7, 21 et 60 jours après
       (un mot réussi d'emblée, sans l'avoir vu, saute directement à 7 ou 21 jours) ;
     - ou un mot nouveau « de base » (petits mots, mots sans son difficile) pour les questions rapides.
   On explore : un mot déjà vu ne revient que lorsqu'il est dû, et les mots jamais vus passent devant.
   Jamais trop dur : la difficulté maximale (le « niveau ») dépend de l'âge. Les deux premiers jours d'un son,
   on le découvre avec ses mots les plus simples ; ensuite on mélange des mots simples et des mots du niveau
   de l'enfant, dont la part suit ses réussites (5 à 25 % des mots nouveaux). Le niveau monte quand l'enfant
   réussit du premier coup, sans modèle, 85 % des mots de son niveau (sur 10 au moins), et redescend s'il en rate deux sur trois.
   Copie flash : la première fois, un mot qui ne s'écrit pas « comme il se prononce » est montré quelques
   secondes, son colorié, puis caché ; l'enfant l'écrit de mémoire. Il revient ensuite sans modèle.
   Un mot « moyen » ou plus difficile, raté avant que son son ait été étudié, attend la semaine de ce son
   (spAttend) : il reviendra alors montré, son colorié, au lieu de revenir « à froid ».

   Ce que le jeu retient (dans SAVE.sp, recopié dans 'etoiles.stats', jamais effacé) :
     ok[mot], err[mot]  réussites du premier coup sans modèle, et erreurs (comme avant)
     b[mot] = [boîte 0-6, jour où il est dû, nombre de fois montré, dernier jour, 1 si la dernière réponse était fausse]
     w = { i: numéro du son de la semaine, d0: jour où il a commencé, auto: avancer tout seul, ann: déjà annoncé }
     act[jour] = [mots montrés, réussis du premier coup]   (le suivi des 90 derniers jours)
     dc = niveau gagné ou perdu par rapport à l'âge (-2 à +2) ; top = [réussis, montrés] pour les mots du niveau ;
     bas = jour de la dernière descente ; last = dernières réponses ; nd = [jour, mots nouveaux ce jour-là]
     pl[mot], sy[mot] = [réussites, erreurs] pour « première lettre » et « syllabes » (les plus jeunes)
   « Acquis » = boîte 3 ou plus : écrit de mémoire, sans modèle, deux jours différents (ou réussi d'emblée). */
const SP_INT=[0,0,1,3,7,21,60];                    // jours avant la prochaine révision, selon la boîte
const SP_BASE={5:1,6:1,7:2,8:3,9:4,10:5,11:5};     // difficulté maximale de départ, selon l'âge
const SP_NEW={5:6,6:8,7:10,8:12,9:14,10:16,11:16}; // mots nouveaux par jour, selon l'âge
const SP_MED=[0,10,25];                            // mots acquis pour la médaille de bronze, puis d'argent ; l'or : 60 % du son
const dayIdx=()=>Math.floor(Date.parse(today()+'T00:00:00Z')/864e5);
const spRecent=[];
function spInit(){
 const S=SAVE.sp;
 if(S.v===3&&S.b&&S.w)return S;
 // décembre 2026 : passage au son de la semaine. Rien n'est effacé : ok et err restent tels quels.
 const t=dayIdx();
 S.ok=S.ok||{};S.err=S.err||{};S.b=S.b||{};S.act=S.act||{};S.med=S.med||{};S.pl=S.pl||{};S.sy=S.sy||{};
 S.w=S.w||{i:0,d0:t,auto:true,ann:0};
 if(S.lv>2)S.lv=2;
 // les mots déjà rencontrés reviennent peu à peu (les mots sus : étalés sur dix jours), pas tous le premier jour
 let n=0;for(const k of[...new Set([...Object.keys(S.ok),...Object.keys(S.err)])].sort()){
  if(S.b[k])continue;const ok=S.ok[k]||0,er=S.err[k]||0;n++;
  S.b[k]=ok>=2&&er*2<=ok?[3,t+1+n%10,ok+er,t-8,0]:ok>er?[2,t+n%4,ok+er,t-8,0]:[1,t,ok+er,t-8,er>ok?1:0]}
 S.last=[];S.v=3;return S}
// Le son de la semaine. Il avance tout seul 7 jours après avoir commencé, jamais de deux sons d'un coup,
// et seulement si l'enfant a vu au moins 12 mots du son (ou tous) : sinon il reste une semaine de plus, pas davantage.
// Tant que l'enfant en est à « première lettre » ou « syllabes », la première semaine n'a pas commencé.
function sonTick(){const S=spInit(),t=dayIdx();
 if(S.w.i>=SONS.length)S.w.i=SONS.length-1;if(S.w.i<0)S.w.i=0;
 if(S.lv===0||S.lv===1){S.w.d0=t;return false}
 if(S.w.auto===false||S.w.i>=SONS.length-1||t-S.w.d0<7)return false;
 if(t-S.w.d0<14){const c=spCeil();let n=0,tot=0;for(const m of SON_MOTS[SONS[S.w.i].id])if(m.d<=c){tot++;const x=S.b[m.w];if(x&&x[2])n++}
  if(n<Math.min(12,tot))return false}
 S.w.i++;S.w.d0=t;S.w.ann=0;return true}
function sonCur(){sonTick();return SONS[SAVE.sp.w.i]}
function sonSet(i){const S=spInit();S.w.i=Math.max(0,Math.min(SONS.length-1,i));S.w.d0=dayIdx();S.w.ann=0}
const sonJour=()=>Math.min(7,dayIdx()-spInit().w.d0+1); // 1er, 2e… jour de la semaine en cours
function spCeil(){const S=spInit();return Math.max(1,Math.min(5,(SP_BASE[AGE()]||3)+(S.dc||0)))}
const spCap=()=>spInit().cap||SP_NEW[AGE()]||12;
const wSt=w=>spInit().b[w]||null;
// état d'un mot : 'nouveau' (jamais montré), 'cours', 'acquis', 'revoir' (dernière réponse fausse)
function wEtat(w){const s=wSt(w);if(!s||!s[2])return'nouveau';return s[4]?'revoir':s[0]>=3?'acquis':'cours'}
// Un mot « moyen » ou plus, pas encore acquis, dont le son vient plus tard : il attend la semaine de ce son.
function spAttend(w){const S=spInit(),m=MOTS.get(w),s=S.b[w];if(!m||m.d<3||m.son==='base'||s&&s[0]>=3)return null;const x=SON_BY[m.son];return x&&x.i>S.w.i?x:null}
// Mots déjà sus dans un autre jeu de la famille (Spelling Empire…) : on ne les montre pas d'abord, on vérifie.
let seCache=null,seRates=null,seAt=0;
function seLire(){const n=Date.now();if(seCache&&n-seAt<15000)return;seAt=n;seCache=new Set();seRates=new Set();
 try{for(const[id,g]of otherGames())for(const s of Object.values(g.mots||{})){if(!s||!s.mot)continue;const k=String(s.mot).toLowerCase(),ok=s.ok||0,er=s.rate||0;
  if(ok>=2&&er*2<=ok)seCache.add(k);else if(er>ok)seRates.add(k)}}catch(e){}}
function seSet(){seLire();return seCache}
// mots plus souvent ratés que réussis dans un autre jeu : une seule réussite ici ne suffit pas à les dire acquis
function seRate(){seLire();return seRates}
const pickTop=(a,k)=>a[Math.floor(Math.random()*Math.min(k,a.length))];
// Part des mots nouveaux pris au niveau maximal de l'enfant : elle suit ses dernières réponses (sans modèle).
function spPart(){const L=spInit().last||[];if(L.length<8)return .15;const r=L.reduce((x,y)=>x+y,0)/L.length;return r>=.85?.25:r>=.7?.15:.05}
// Un mot nouveau du son. pool : mots jamais vus, du plus simple au plus difficile, tous permis.
// Jours 1 et 2 du son : pas encore de mots du niveau maximal, on découvre le son. Les grands ne commencent pas par les mots de CP.
function spNeuf(pool,ceil){const p=sonJour()<=2?0:spPart(),r=Math.random();
 const H=pool.filter(m=>m.d===ceil),M=pool.filter(m=>m.d===ceil-1);
 if(ceil>=2&&H.length&&r<p)return pickTop(H,3);
 if(ceil>=3&&M.length&&r<p+.3)return pickTop(M,3);
 const bas=pool.filter(m=>m.d>=ceil-2);return pickTop(bas.length?bas:pool,3)}
/** Le prochain mot de la banque. easy : question rapide (décollage, glisseur…) → mots courts, sans copie flash. */
function spPick(easy){
 const S=spInit();sonTick();
 const t=dayIdx(),ceil=spCeil(),cur=SONS[S.w.i],debut=sonJour()<=2;
 const seen=w=>{const s=S.b[w];return!!(s&&s[2])};
 const maxL=AGE()<=7?6:8,court=m=>m.w.length<=maxL&&m.d<=Math.min(2,ceil);
 const va=m=>m.d<=ceil&&!spRecent.includes(m.w)&&(!easy||court(m));   // le mot convient à cette question
 const neuf=m=>va(m)&&!seen(m.w)&&(!easy||m.d===1);
 const nd=S.nd&&S.nd[0]===t?S.nd[1]:0,canNew=nd<spCap();
 // révisions dues : d'abord les mots en cours d'apprentissage (boîtes 1 et 2), puis les autres ; les plus anciens d'abord
 const appr=[],long=[];
 for(const k in S.b){const s=S.b[k];if(!s[2]||s[1]>t)continue;const m=MOTS.get(k);if(!m||!va(m)||spAttend(k))continue;(s[0]<=2?appr:long).push(m)}
 const parDu=(a,b)=>S.b[a.w][1]-S.b[b.w][1]||S.b[a.w][0]-S.b[b.w][0];appr.sort(parDu);long.sort(parDu);
 const week=canNew?(SON_MOTS[cur.id]||[]).filter(neuf):[];
 const back=[];if(canNew)for(let i=0;i<S.w.i&&back.length<8;i++)for(const m of SON_MOTS[SONS[i].id])if(neuf(m)){back.push(m);if(back.length>=8)break}
 const base=canNew?SON_MOTS.base.filter(neuf).slice(0,10):[];
 // On tire au sort parmi ce qui existe. Les deux premiers jours d'un son : surtout ses mots, peu de vieilles révisions.
 const rien=!week.length&&!back.length;
 const src=[['appr',appr,easy?30:35],['long',long,debut?8:15],['son',week,easy?(debut?45:30):(debut?60:45)],
  ['retard',back,week.length?(easy?0:5):40],['base',base,easy?25:rien?40:5]].filter(x=>x[1].length&&x[2]>0);
 let m=null,why='';
 if(src.length){let r=Math.random()*src.reduce((a,x)=>a+x[2],0);const x=src.find(x=>(r-=x[2])<0)||src[src.length-1];
  why=x[0]==='appr'||x[0]==='long'?'rev':x[0];m=x[0]==='son'?spNeuf(x[1],ceil):pickTop(x[1],x[0]==='base'?5:3)}
 if(!m){// rien de nouveau aujourd'hui et rien de dû : on consolide les mots les moins sûrs, les plus anciens d'abord
  const known=[];for(const k in S.b){const s=S.b[k];if(!s[2])continue;const x=MOTS.get(k);if(x&&va(x)&&!spAttend(k))known.push(x)}
  known.sort((a,b)=>S.b[a.w][0]-S.b[b.w][0]||S.b[a.w][3]-S.b[b.w][3]);
  if(known.length){m=pickTop(known,6);why='rev'}}
 if(!m){m=pickTop(SON_MOTS.base.filter(x=>!spRecent.includes(x.w)&&x.d<=Math.max(1,ceil)),20);why='base'}
 spRecent.push(m.w);if(spRecent.length>6)spRecent.shift();
 const isNew=!seen(m.w),known=seSet().has(m.w),s0=S.b[m.w],oublie=!!(s0&&s0[2]&&s0[0]<=1&&t-s0[3]>=7);
 // copie flash : pour un mot nouveau qui ne s'écrit pas « comme il se prononce », ou jamais su et pas revu depuis une semaine
 const flash=!easy&&(isNew||oublie)&&!known&&(m.d>=2||m.fl.includes('p'));
 return{m,why,flash,isNew,known}}
/** Note une réponse. first : réussi du premier coup. flash : le mot venait d'être montré. Rend les événements à fêter. */
function spNote(word,first,flash){
 const S=spInit(),t=dayIdx(),m=MOTS.get(word),ev={};
 const s=S.b[word]||(S.b[word]=[0,t,0,t,0]);const wasNew=!s[2],box0=s[0];
 s[2]++;s[3]=t;
 const a=S.act[t]||(S.act[t]=[0,0]);a[0]++;if(first)a[1]++;
 if(wasNew)S.nd=S.nd&&S.nd[0]===t?[t,S.nd[1]+1]:[t,1];
 if(first&&flash){s[0]=Math.max(s[0],1);s[1]=t;s[4]=0}// recopié de mémoire juste après l'avoir vu : il reviendra sans modèle
 else if(first){S.ok[word]=(S.ok[word]||0)+1;s[4]=0;
  // réussi d'emblée, sans l'avoir vu : le mot est su. On le revérifie dans 7 jours, ou 21 s'il est bien en dessous du niveau de l'enfant.
  s[0]=wasNew?(seRate().has(word)?2:seSet().has(word)||m&&m.d<=spCeil()-2?5:4):Math.min(6,s[0]+1);s[1]=t+SP_INT[s[0]]}
 else{S.err[word]=(S.err[word]||0)+1;s[0]=s[0]>=3?s[0]-2:1;s[4]=1;s[1]=t}
 if(m&&!flash){// la difficulté suit l'enfant
  S.last=(S.last||[]).concat(first?1:0).slice(-20);
  const c=spCeil();
  if(m.d>=c){const T=S.top||(S.top=[0,0]);T[1]++;if(first)T[0]++;
   // (après une descente, on attend deux semaines avant de remonter : pas de va-et-vient)
   if(T[1]>=10&&T[0]/T[1]>=.85&&c<5&&(S.dc||0)<2&&t-(S.bas??-99)>=14){S.dc=(S.dc||0)+1;S.top=[0,0];ev.plus=spCeil()}
   else if(T[1]>=6&&T[0]*3<=T[1]&&c>1&&(S.dc||0)>-2){S.dc=(S.dc||0)-1;S.top=[0,0];S.bas=t;ev.moins=spCeil()}
   else if(T[1]>=20)S.top=[Math.round(T[0]/2),Math.round(T[1]/2)]}}
 if(m&&m.son!=='base'&&box0<3&&s[0]>=3){// un mot de plus est acquis : médaille du son ?
  const st=sonStats(m.son),lvl=st.acq>=Math.max(SP_MED[2]+1,Math.ceil(st.tot*.6))?3:st.acq>=SP_MED[2]?2:st.acq>=SP_MED[1]?1:0;
  if(lvl>(S.med[m.son]||0)){S.med[m.son]=lvl;ev.med=[m.son,lvl]}}
 const ks=Object.keys(S.act);if(ks.length>100)for(const k of ks)if(+k<t-90)delete S.act[k];
 return ev}
// Le Défi du Sablier (révision de la semaine) : n mots vus ces 7 derniers jours. D'abord ceux dont la dernière réponse était fausse :
// ils reviennent avec leur modèle (flash). Entre deux, et pour finir, un mot réussi cette semaine : on termine sur une réussite.
// Rien n'est noté ici : chaque réponse passe par spNote, comme d'habitude. Rend moins de n mots si la semaine a été courte.
function spDefi(n){const S=spInit(),t=dayIdx(),ceil=spCeil(),rates=[],bons=[];
 for(const k in S.b){const s=S.b[k];if(!s[2]||t-s[3]>7||t<s[3])continue;const m=MOTS.get(k);if(!m||m.d>ceil)continue;(s[4]?rates:bons).push(m)}
 const recent=(a,b)=>S.b[b.w][3]-S.b[a.w][3]||(a.w<b.w?-1:1);rates.sort(recent);bons.sort((a,b)=>S.b[a.w][0]-S.b[b.w][0]||recent(a,b));
 const out=[],nr=Math.min(rates.length,Math.floor(n/2));
 for(let i=0;out.length<n;i++){const r=i<nr?rates[i]:null,b=bons[i];if(!r&&!b)break;if(r)out.push({m:r,flash:true});if(b&&out.length<n)out.push({m:b,flash:false})}
 if(out.length>1&&out[out.length-1].flash){const i=out.findIndex(x=>!x.flash);if(i>=0)out.push(out.splice(i,1)[0])}
 return out}
// « première lettre » et « syllabes » : on ne dit pas que le mot est su, on compte à part
function spNoteJeune(mode,word,first){const S=spInit(),t=dayIdx(),k=mode==='first'?'pl':'sy';
 const s=S[k][word]||(S[k][word]=[0,0]);s[first?0:1]++;const a=S.act[t]||(S.act[t]=[0,0]);a[0]++;if(first)a[1]++;
 S.last=(S.last||[]).concat(first?1:0).slice(-10)}
// Mots pour les plus jeunes : mots simples avec une image. mode 'first' : première lettre ; 'syl' : syllabes.
function spPickJeune(mode){const S=spInit(),k=mode==='first'?'pl':'sy';
 const pool=SON_MOTS.base.filter(m=>m.d===1&&m.e&&m.w.length>=2&&m.w.length<=8&&/^[a-zéèêàâîôûç]+$/.test(m.w)&&(mode==='first'||m.syl)&&!spRecent.includes(m.w));
 const neufs=pool.filter(m=>!S[k][m.w]),rates=pool.filter(m=>S[k][m.w]&&S[k][m.w][1]>S[k][m.w][0]);
 const m=rates.length&&Math.random()<.3?pickTop(rates,5):neufs.length?pickTop(neufs,6):pickTop(pool,pool.length);
 spRecent.push(m.w);if(spRecent.length>6)spRecent.shift();return m}
/** Où en est un son : { tot, vus, acq, cours, rev, neufs } (tous les mots du son, toutes difficultés). */
function sonStats(id){const o={tot:0,vus:0,acq:0,cours:0,rev:0,neufs:0};
 for(const m of SON_MOTS[id]||[]){o.tot++;const e=wEtat(m.w);if(e==='nouveau')o.neufs++;else{o.vus++;if(e==='acquis')o.acq++;else if(e==='revoir')o.rev++;else o.cours++}}
 return o}
/** Les n prochains mots nouveaux, dans l'ordre où ils arriveront (pour « À venir »). */
function spAVenir(n){const S=spInit(),ceil=spCeil(),out=[],seen=w=>{const s=S.b[w];return!!(s&&s[2])};
 const add=(list,why)=>{for(const m of list){if(out.length>=n)return;if(m.d<=ceil&&!seen(m.w))out.push({m,why})}};
 add(SON_MOTS[SONS[S.w.i].id],'son');for(let i=0;i<S.w.i;i++)add(SON_MOTS[SONS[i].id],'retard');add(SON_MOTS.base,'base');
 for(let i=S.w.i+1;i<SONS.length;i++)add(SON_MOTS[SONS[i].id],'plus tard');
 return out}
/** Les n derniers jours : [[jour, montrés, réussis du premier coup], …] du plus ancien au plus récent. */
function spActivite(n){const S=spInit(),t=dayIdx(),out=[];for(let d=t-n+1;d<=t;d++){const a=S.act[d]||[0,0];out.push([d,a[0],a[1]])}return out}
