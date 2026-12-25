/* ================= UN SON PAR SEMAINE : LE MOTEUR =================
   Ce fichier choisit le prochain mot à écrire et retient ce que l'enfant sait. Aucun affichage ici.

   Chaque semaine a son son (SONS, dans edu_mots.js). Une question d'orthographe est :
     - un mot NOUVEAU du son de la semaine (les plus simples et les plus fréquents d'abord) ;
     - ou une RÉVISION d'un mot déjà vu, au bon moment : le jour même, le lendemain, puis 3, 7, 21 et 60 jours après ;
     - ou un mot nouveau « de base » (petits mots, mots sans son difficile) pour les questions rapides.
   On explore : un mot déjà vu ne revient que lorsqu'il est dû, et les mots jamais vus passent devant.
   Jamais trop dur : la difficulté maximale dépend de l'âge, monte quand l'enfant réussit (90 % sur 16 mots)
   et redescend s'il peine (55 %).
   Copie flash : la première fois, un mot qui ne s'écrit pas « comme il se prononce » est montré quelques
   secondes, son colorié, puis caché ; l'enfant l'écrit de mémoire. Il revient ensuite sans modèle.

   Ce que le jeu retient (dans SAVE.sp, recopié dans 'etoiles.stats', jamais effacé) :
     ok[mot], err[mot]  réussites du premier coup sans modèle, et erreurs (comme avant)
     b[mot] = [boîte 0-6, jour où il est dû, nombre de fois montré, dernier jour, 1 si la dernière réponse était fausse]
     w = { i: numéro du son de la semaine, d0: jour où il a commencé, auto: avancer tout seul, ann: déjà annoncé }
     act[jour] = [mots montrés, réussis du premier coup]   (le suivi des 90 derniers jours)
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
 for(const k of new Set([...Object.keys(S.ok),...Object.keys(S.err)])){
  if(S.b[k])continue;const ok=S.ok[k]||0,er=S.err[k]||0;
  S.b[k]=ok>=2&&er*2<=ok?[3,t,ok+er,t-1,0]:ok>er?[2,t,ok+er,t-1,0]:[1,t,ok+er,t-1,er>ok?1:0]}
 S.last=[];S.v=3;return S}
// Le son de la semaine. Il avance tout seul 7 jours après avoir commencé (jamais de deux sons d'un coup).
function sonTick(){const S=spInit(),t=dayIdx();
 if(S.w.i>=SONS.length)S.w.i=SONS.length-1;if(S.w.i<0)S.w.i=0;
 if(S.w.auto!==false&&t-S.w.d0>=7&&S.w.i<SONS.length-1){S.w.i++;S.w.d0=t;S.w.ann=0;return true}
 return false}
function sonCur(){sonTick();return SONS[SAVE.sp.w.i]}
function sonSet(i){const S=spInit();S.w.i=Math.max(0,Math.min(SONS.length-1,i));S.w.d0=dayIdx();S.w.ann=0}
const sonJour=()=>Math.min(7,dayIdx()-spInit().w.d0+1); // 1er, 2e… jour de la semaine en cours
function spCeil(){const S=spInit();return Math.max(1,Math.min(5,(SP_BASE[AGE()]||3)+(S.dc||0)))}
const spCap=()=>spInit().cap||SP_NEW[AGE()]||12;
const wSt=w=>spInit().b[w]||null;
// état d'un mot : 'nouveau' (jamais montré), 'cours', 'acquis', 'revoir' (dernière réponse fausse)
function wEtat(w){const s=wSt(w);if(!s||!s[2])return'nouveau';return s[4]?'revoir':s[0]>=3?'acquis':'cours'}
// Mots déjà sus dans un autre jeu de la famille (Spelling Empire…) : on ne les montre pas d'abord, on vérifie.
let seCache=null,seAt=0;
function seSet(){const n=Date.now();if(seCache&&n-seAt<15000)return seCache;seAt=n;seCache=new Set();
 try{for(const[id,g]of otherGames())for(const s of Object.values(g.mots||{}))if(s&&s.mot&&(s.ok||0)>=2&&(s.rate||0)*2<=(s.ok||0))seCache.add(String(s.mot).toLowerCase())}catch(e){}
 return seCache}
const pickTop=(a,k)=>a[Math.floor(Math.random()*Math.min(k,a.length))];
/** Le prochain mot de la banque. easy : question rapide (décollage, glisseur…) → mots courts et simples. */
function spPick(easy){
 const S=spInit();sonTick();
 const t=dayIdx(),ceil=spCeil(),cur=SONS[S.w.i],cap=spCap();
 const seen=w=>{const s=S.b[w];return!!(s&&s[2])};
 const fresh=m=>m.d<=ceil&&!seen(m.w)&&!spRecent.includes(m.w);
 const nd=S.nd&&S.nd[0]===t?S.nd[1]:0,canNew=nd<cap;
 const due=[];for(const k in S.b){const s=S.b[k];if(!s[2]||s[1]>t||spRecent.includes(k))continue;const m=MOTS.get(k);if(m&&m.d<=ceil)due.push(m)}
 due.sort((a,b)=>S.b[a.w][1]-S.b[b.w][1]||S.b[a.w][0]-S.b[b.w][0]);
 const week=SON_MOTS[cur.id]||[],newW=week.filter(fresh);
 const back=[];for(let i=0;i<S.w.i&&back.length<8;i++)for(const m of SON_MOTS[SONS[i].id])if(fresh(m)){back.push(m);if(back.length>=8)break}
 const baseN=SON_MOTS.base.filter(fresh).slice(0,10);
 let m=null,why='';const r=Math.random();
 if(easy){
  const maxL=AGE()<=7?6:8,short=x=>x.w.length<=maxL&&x.d<=Math.min(2,ceil);
  const d2=due.filter(short),b2=baseN.filter(short),n2=newW.filter(x=>short(x)&&x.d===1);
  if(d2.length&&(r<.5||!canNew)){m=pickTop(d2,4);why='rev'}
  else if(canNew&&b2.length&&(r<.85||!n2.length)){m=pickTop(b2,5);why='base'}
  else if(canNew&&n2.length){m=pickTop(n2,3);why='son'}
  else if(d2.length){m=pickTop(d2,4);why='rev'}
 }
 if(!m){
  const anyNew=newW.length||back.length||baseN.length;
  if(due.length&&(r<.45||!canNew||!anyNew)){m=pickTop(due,3);why='rev'}
  else if(canNew&&newW.length&&(r<.9||!back.length)){m=pickTop(newW,3);why='son'}
  else if(canNew&&back.length){m=pickTop(back,3);why='retard'}
  else if(canNew&&baseN.length){m=pickTop(baseN,4);why='base'}
  else if(due.length){m=pickTop(due,3);why='rev'}
 }
 if(!m){// rien de nouveau aujourd'hui et rien de dû : on consolide les mots les moins sûrs, les plus anciens d'abord
  const known=[];for(const k in S.b){const s=S.b[k];if(!s[2]||spRecent.includes(k))continue;const x=MOTS.get(k);if(x&&x.d<=ceil&&(!easy||x.w.length<=8))known.push(x)}
  known.sort((a,b)=>S.b[a.w][0]-S.b[b.w][0]||S.b[a.w][3]-S.b[b.w][3]);
  if(known.length){m=pickTop(known,6);why='rev'}}
 if(!m){m=pickTop(SON_MOTS.base.filter(x=>!spRecent.includes(x.w)),20);why='base'}
 spRecent.push(m.w);if(spRecent.length>6)spRecent.shift();
 const isNew=!seen(m.w),known=seSet().has(m.w);
 // copie flash : seulement pour un mot nouveau qui ne s'écrit pas « comme il se prononce »
 const flash=isNew&&!known&&(m.d>=2||m.fl.includes('p'));
 return{m,why,flash,isNew,known}}
/** Note une réponse. first : réussi du premier coup. flash : le mot venait d'être montré. Rend les événements à fêter. */
function spNote(word,first,flash){
 const S=spInit(),t=dayIdx(),m=MOTS.get(word),ev={};
 const s=S.b[word]||(S.b[word]=[0,t,0,t,0]);const wasNew=!s[2],box0=s[0];
 s[2]++;s[3]=t;
 const a=S.act[t]||(S.act[t]=[0,0]);a[0]++;if(first)a[1]++;
 if(wasNew)S.nd=S.nd&&S.nd[0]===t?[t,S.nd[1]+1]:[t,1];
 if(first&&flash){s[0]=Math.max(s[0],1);s[1]=t;s[4]=0}// recopié de mémoire juste après l'avoir vu : il reviendra sans modèle
 else if(first){S.ok[word]=(S.ok[word]||0)+1;s[0]=wasNew?(seSet().has(word)?4:3):Math.min(6,s[0]+1);s[4]=0;s[1]=t+SP_INT[s[0]]}
 else{S.err[word]=(S.err[word]||0)+1;s[0]=s[0]>=3?s[0]-2:1;s[4]=1;s[1]=t}
 if(m&&!flash){// la difficulté suit l'enfant
  S.last=(S.last||[]).concat(first?1:0).slice(-20);
  if(S.last.length>=16){const r=S.last.reduce((x,y)=>x+y,0)/S.last.length,c=spCeil();
   if(r>=.9&&c<5&&(S.dc||0)<2){S.dc=(S.dc||0)+1;S.last=[];ev.plus=spCeil()}
   else if(r<=.55&&c>1&&(S.dc||0)>-2){S.dc=(S.dc||0)-1;S.last=[];ev.moins=spCeil()}}}
 if(m&&m.son!=='base'&&box0<3&&s[0]>=3){// un mot de plus est acquis : médaille du son ?
  const st=sonStats(m.son),lvl=st.acq>=Math.max(SP_MED[2]+1,Math.ceil(st.tot*.6))?3:st.acq>=SP_MED[2]?2:st.acq>=SP_MED[1]?1:0;
  if(lvl>(S.med[m.son]||0)){S.med[m.son]=lvl;ev.med=[m.son,lvl]}}
 const ks=Object.keys(S.act);if(ks.length>100)for(const k of ks)if(+k<t-90)delete S.act[k];
 return ev}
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
