/* ================= PROGRÈS PARTAGÉS ENTRE LES JEUX =================
   Les jeux publiés sur mesnilgr.github.io partagent la mémoire du navigateur. Chacun écrit sa partie de
   localStorage['mesnil.progres'] et lit celle des autres ; rien ne quitte l'appareil.
   { v:1, age, maj, jeux:{ '<id>':{ nom, maj, mots:{ 'fr:vélo':{ mot, lang, ok, rate } }, calculs:{ '7×8':{ txt, say, ans, ok, rate } } } } } */
const SHARED_KEY='mesnil.progres',SELF_ID='chevaliers-des-etoiles';
function readShared(){try{return JSON.parse(localStorage.getItem(SHARED_KEY)||'{}')||{}}catch(e){return{}}}
let pubAt=0;
function publishShared(force){
 const now=Date.now();if(!force&&now-pubAt<1500)return;pubAt=now;
 try{
  const all=readShared(),mots={},calculs={};
  for(const k of new Set([...Object.keys(SAVE.sp.ok||{}),...Object.keys(SAVE.sp.err||{})]))mots['fr:'+k]={mot:k,lang:'fr',ok:SAVE.sp.ok[k]||0,rate:SAVE.sp.err[k]||0};
  for(const k of new Set([...Object.keys(SAVE.m.ok||{}),...Object.keys(SAVE.m.err||{})]))calculs[k]={ok:SAVE.m.ok[k]||0,rate:SAVE.m.err[k]||0};
  all.v=1;all.jeux=all.jeux||{};if(SAVE.age)all.age=SAVE.age;
  all.jeux[SELF_ID]={nom:'Chevaliers des Étoiles',maj:now,mots,calculs};all.maj=now;
  localStorage.setItem(SHARED_KEY,JSON.stringify(all));
 }catch(e){}
}
function otherGames(){return Object.entries(readShared().jeux||{}).filter(([id,g])=>id!==SELF_ID&&g&&typeof g==='object')}
// Un mot ou un calcul « à revoir » : raté au moins une fois ailleurs, et pas encore réussi deux fois ici.
const struggling=s=>(s.rate||0)>0&&(s.rate||0)*2>=(s.ok||0);
const WORD_OK=/^[a-zàâäçéèêëîïôöùûüÿœæ]+$/;
function extWords(){
 const seen=new Map();
 for(const[id,g]of otherGames())for(const[k,s]of Object.entries(g.mots||{})){
  if(!s||typeof s!=='object')continue;
  const lang=String(s.lang||k.slice(0,2)),w=String(s.mot||k.replace(/^[a-z]{2}:/,'')).toLowerCase();
  if(lang!=='fr'||!WORD_OK.test(w)||w.length<3||w.length>12||!struggling(s)||(SAVE.sp.ok[w]||0)>=2)continue;
  const prev=seen.get(w);if(!prev||s.rate>prev.bad)seen.set(w,{w,from:g.nom||id,bad:s.rate})}
 return[...seen.values()].sort((a,b)=>b.bad-a.bad).slice(0,40);
}
function extFacts(){
 const seen=new Map();
 for(const[id,g]of otherGames())for(const[k,s]of Object.entries(g.calculs||{})){
  if(!s||typeof s!=='object'||typeof s.txt!=='string'||typeof s.ans!=='number'||!isFinite(s.ans))continue;
  const txt=s.txt.slice(0,40);if(!struggling(s)||(SAVE.m.ok[txt]||0)>=2)continue;
  const prev=seen.get(txt);if(!prev||s.rate>prev.bad)seen.set(txt,{txt,say:String(s.say||txt).slice(0,80),ans:s.ans,from:g.nom||id,bad:s.rate})}
 return[...seen.values()].sort((a,b)=>b.bad-a.bad).slice(0,40);
}
const esc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function sharedParentsHTML(){
 const games=otherGames();
 if(!games.length)return`<h3>🎮 Avec les autres jeux</h3><p>Aucun autre jeu trouvé dans ce navigateur. Les progrès se partagent entre les jeux publiés sur mesnilgr.github.io (Spelling Empires, Course des Dragons), quand l'enfant y joue sur le même appareil et le même navigateur. Rien ne quitte l'appareil.</p>`;
 const ws=extWords(),fs=extFacts();
 return`<h3>🎮 Avec les autres jeux</h3><p>Les mots et calculs ratés dans ces jeux reviennent ici en priorité : dans le cadenas magique, le bouclier du boss et la course du canyon. Rien ne quitte l'appareil.</p>
  ${games.map(([id,g])=>`<p>• <b>${esc(g.nom||id)}</b> : ${Object.keys(g.mots||{}).length} mots, ${Object.keys(g.calculs||{}).length} calculs${g.maj?` (mis à jour le ${new Date(g.maj).toLocaleDateString('fr-FR')})`:''}</p>`).join('')}
  ${ws.length?`<p>Mots à revoir venant des autres jeux :</p><div class="chips">${ws.slice(0,14).map(e=>`<b>${esc(e.w)}</b>`).join('')}</div>`:''}
  ${fs.length?`<p>Calculs à revoir venant des autres jeux :</p><div class="chips">${fs.slice(0,14).map(e=>`<b>${esc(e.txt.replace(/ = \?$/,''))}</b>`).join('')}</div>`:''}`;
}
