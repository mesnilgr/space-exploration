/* ================= COPIE DE SECOURS PAR FICHIER (espace parents) =================
   Un petit fichier contient tous les progrès de l'enfant : le parent le garde où il veut et peut le restaurer, même sur une
   autre tablette. Il est créé par l'appareil et n'est envoyé nulle part.
   { jeu, v, le, save, stats, partage } : save = 'etoiles.save', stats = 'etoiles.stats', partage = progrès des autres jeux.
   Règle : restaurer ne fait jamais perdre une statistique. Pour le même enfant, les deux comptes sont réunis (le plus grand des
   deux pour chaque mot et chaque calcul). Pour un autre prénom, on remplace, sans mélanger. Dans tous les cas, l'état d'avant est
   gardé dans 'etoiles.avant' et un bouton permet d'y revenir. */
const FICHIER_MAX=5e6;
const copie=o=>o==null?o:JSON.parse(JSON.stringify(o));
const estObj=o=>!!o&&typeof o==='object'&&!Array.isArray(o);
function fichierTexte(){save();return JSON.stringify({jeu:SELF_ID,v:1,le:new Date().toISOString(),save:SAVE,stats:store.get('stats',null),partage:readShared()})}
const fichierNom=()=>`Chevaliers ${String(SAVE.name||'').replace(/[^\p{L}\p{N} _-]/gu,'').trim()} ${today()}.json`.replace(/ +/g,' ');
// lit un fichier choisi par le parent ; renvoie {ok, F} ou {err} en français
function fichierLire(t){
 if(typeof t!=='string'||t.length>FICHIER_MAX)return{err:'Ce fichier est trop gros pour être une copie de secours.'};
 let F;try{F=JSON.parse(t)}catch(e){return{err:'Ce fichier n’est pas une copie de secours du jeu.'}}
 if(!estObj(F)||F.jeu!==SELF_ID||!estObj(F.save))return{err:'Ce fichier n’est pas une copie de secours de Chevaliers des Étoiles.'};
 if(!(F.v<=1))return{err:'Cette copie vient d’une version plus récente du jeu. Recharge la page, puis réessaie.'};
 // rien qui ressemble à du code de page dans le fichier
 if(/<[a-z!\/]|"__proto__"/i.test(t.replace(/\\u003c/gi,'<')))return{err:'Ce fichier a été modifié : il ne peut pas être restauré.'};
 const s=F.save;for(const k of['sp','m'])if(s[k]!=null&&!estObj(s[k]))return{err:'Ce fichier est abîmé.'};
 if(s.stars!=null&&typeof s.stars!=='number'||s.age!=null&&typeof s.age!=='number'||s.name!=null&&typeof s.name!=='string')return{err:'Ce fichier est abîmé.'};
 return{ok:true,F};
}
// réunit deux jeux de statistiques sans rien perdre
function fichierReunir(a,b){
 const[g,p]=statWeight(a)>=statWeight(b)?[a,b]:[b,a],o={};for(const k of STAT_KEYS){const v=g&&g[k]!=null?g[k]:p&&p[k];if(v!=null)o[k]=copie(v)}
 for(const k of['sp','m','r'])for(const f of['ok','err']){const q=p&&p[k]&&p[k][f];if(!q)continue;o[k]=o[k]||{};const d=o[k][f]=o[k][f]||{};for(const[w,n]of Object.entries(q))d[w]=Math.max(+d[w]||0,+n||0)}
 // les boîtes de révision : pour chaque mot, on garde celle qui l'a montré le plus souvent
 const q=p&&p.sp&&p.sp.b;if(q){const d=o.sp.b=o.sp.b||{};for(const[w,s]of Object.entries(q))if(Array.isArray(s)&&(!Array.isArray(d[w])||(+s[2]||0)>(+d[w][2]||0)))d[w]=copie(s)}
 return o;
}
const memeEnfant=(a,b)=>{const n=x=>String(x||'').trim().toLowerCase();return!n(a)||!n(b)||n(a)===n(b)};
// ce qui sera écrit : la progression du fichier, et les statistiques des deux côtés
function fichierPlan(F,ici,iciStats){
 const lourd=(s,k)=>k&&statWeight(k)>statWeight(s)?k:s,F1=lourd(F.save,F.stats),S=copie(F.save);
 const st=memeEnfant(F.save.name,ici.name)?fichierReunir(F1,lourd(ici,iciStats)):fichierReunir(F1,{});
 for(const k of STAT_KEYS)if(st[k]!=null)S[k]=st[k];
 return{save:S,stats:Object.assign({t:Date.now()},copie(st))};
}
function fichierResume(s){const nb=Object.keys(Object.assign({},s.sp&&s.sp.ok,s.sp&&s.sp.err)).length,am=Object.values(s.mon||{}).filter(m=>m&&m.friend).length;
 return{nom:s.name||'',etoiles:s.stars||0,amis:am,mots:nb}}
function fichierEcrire(P,partage){
 SAVE_GEL=true;store.set('avant',{le:Date.now(),save:SAVE,stats:store.get('stats',null)});store.set('stats',P.stats);store.set('save',P.save);
 if(JSON.stringify(store.get('save',null))!==JSON.stringify(P.save)){// plus de place : on remet tout comme avant
  const a=store.get('avant',null);if(a){store.set('save',a.save);store.set('stats',a.stats)}SAVE_GEL=false;return false}
 // les autres jeux : on ajoute seulement ceux que cette tablette ne connaît pas
 try{const all=readShared();all.jeux=all.jeux||{};let n=0;for(const[id,g]of Object.entries((partage&&partage.jeux)||{}))if(id!==SELF_ID&&estObj(g)&&!all.jeux[id]){all.jeux[id]=g;n++}if(n){all.v=1;localStorage.setItem(SHARED_KEY,JSON.stringify(all))}}catch(e){}
 return true;
}
// revenir à l'état d'avant la restauration (et pouvoir encore changer d'avis)
function fichierAnnuler(){const a=store.get('avant',null);if(!a||!a.save)return false;save();return fichierEcrire({save:a.save,stats:a.stats||{t:Date.now()}},null)}
