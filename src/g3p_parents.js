/* ================= ESPACE PARENTS : TABLEAU DÉTAILLÉ, PHRASES ET EXPORT =================
   Mots : SAVE.sp.ok / SAVE.sp.err (réussi du premier coup / raté), plus les mots de Spelling Empire (progrès partagé).
   Calculs : SAVE.m.ok / SAVE.m.err, plus les calculs de la Course des Dragons.
   Un mot est « acquis » quand il a été réussi du premier coup au moins 2 fois, avec au plus une erreur pour deux réussites. */
const PHRASES={
 abeille:'L’abeille butine les fleurs du jardin.',aimant:'L’aimant attire les trombones.',ami:'Mon ami joue avec moi dans la cour.',araignée:'L’araignée tisse sa toile.',
 artichaut:'On mange les feuilles de l’artichaut une par une.',astronaute:'L’astronaute flotte dans la station spatiale.',atmosphère:'L’atmosphère de la Terre nous protège du Soleil.',
 aubergine:'L’aubergine est un légume violet.',avion:'L’avion vole au-dessus des nuages.',ballon:'Je lance le ballon à mon ami.',banane:'Le singe mange une banane.',
 bateau:'Le bateau glisse sur la mer.',betterave:'La betterave est toute rouge.',bol:'Je bois mon chocolat dans un bol.',cadeau:'J’ouvre mon cadeau avec joie.',
 canapé:'Le chat dort sur le canapé.',carotte:'Le lapin croque une carotte.',cerise:'La cerise est rouge et sucrée.',chaise:'Je m’assois sur la chaise.',
 chameau:'Le chameau traverse le désert.',champignon:'Un champignon pousse sous l’arbre.',chat:'Le chat fait ronron.',chocolat:'J’aime le chocolat chaud.',
 chou:'La chèvre mange un chou.',citron:'Le citron est jaune et acide.',citrouille:'La citrouille est grosse et orange.',comète:'La comète a une longue queue brillante.',
 concombre:'Le concombre est frais et croquant.',courgette:'La courgette pousse dans le potager.',cratère:'Le cratère est un grand trou sur la Lune.',crocodile:'Le crocodile nage dans la rivière.',
 dauphin:'Le dauphin saute hors de l’eau.',dé:'Je lance le dé et je fais un six.',dent:'Ma dent de lait est tombée.',domino:'Je pose un domino sur la table.',
 écureuil:'L’écureuil cache des noisettes.',éléphant:'L’éléphant a une longue trompe.',épinard:'Je mange des épinards avec du riz.',escargot:'L’escargot avance tout doucement.',
 étoile:'Une étoile brille dans le ciel.',explorateur:'L’explorateur découvre une grotte.',feuille:'La feuille tombe de l’arbre.',fleur:'Je cueille une fleur pour maman.',
 forêt:'Les arbres de la forêt sont très hauts.',fourchette:'Je mange avec une fourchette.',fraise:'La fraise est rouge et sucrée.',fusée:'La fusée décolle vers la Lune.',
 galaxie:'Notre galaxie s’appelle la Voie lactée.',garçon:'Le garçon court dans le parc.',girafe:'La girafe a un très long cou.',glaçon:'Le glaçon fond dans mon verre.',
 gravité:'La gravité me fait retomber quand je saute.',grenouille:'La grenouille saute dans la mare.',haricot:'Le haricot vert pousse dans le jardin.',hérisson:'Le hérisson a des piquants.',
 horizon:'Le soleil se couche à l’horizon.',île:'Le bateau arrive sur une île.',kiwi:'Le kiwi est vert à l’intérieur.',laboratoire:'La savante travaille dans son laboratoire.',
 lait:'Le chat boit du lait.',lama:'Le lama vit dans les montagnes.',lapin:'Le lapin saute dans le pré.',lion:'Le lion est le roi des animaux.',loup:'Le loup hurle à la lune.',
 lune:'La lune brille la nuit.',maison:'Ma maison a un toit rouge.',météorite:'La météorite est tombée du ciel.',montagne:'Je grimpe en haut de la montagne.',
 moto:'La moto roule très vite.',mouton:'Le mouton a une laine toute douce.',mur:'Je peins le mur en bleu.',navet:'Le navet est un légume blanc.',neige:'La neige tombe en hiver.',
 nez:'Le clown a un nez rouge.',olive:'L’olive est verte ou noire.',orange:'Je presse une orange pour faire du jus.',orbite:'La Lune tourne en orbite autour de la Terre.',
 ordinateur:'Papa écrit sur l’ordinateur.',oreille:'J’entends la musique avec mon oreille.',oxygène:'Nous respirons l’oxygène de l’air.',papillon:'Le papillon vole de fleur en fleur.',
 parapluie:'J’ouvre mon parapluie quand il pleut.',patate:'La patate cuit dans la marmite.',piano:'Je joue une chanson au piano.',pile:'La pile fait marcher ma lampe.',
 pingouin:'Le pingouin glisse sur la glace.',pirate:'Le pirate cherche un trésor.',planète:'Mars est une planète rouge.',poireau:'Le poireau est long et vert.',
 poisson:'Le poisson nage dans l’eau.',poivron:'Le poivron peut être rouge, jaune ou vert.',pomme:'Je croque une pomme rouge.',pont:'Le train passe sur le pont.',
 potiron:'Le potiron sert à faire de la soupe.',poule:'La poule pond un œuf.',poussière:'La poussière vole dans la lumière.',radis:'Le radis est rose et piquant.',
 renard:'Le renard se cache dans le terrier.',robe:'Ma sœur met sa robe bleue.',robot:'Le robot range ma chambre.',roi:'Le roi porte une couronne.',sac:'Je range mes livres dans mon sac.',
 salade:'Le lapin mange une salade.',sapin:'Nous décorons le sapin de Noël.',satellite:'Le satellite tourne autour de la Terre.',scaphandre:'L’astronaute enfile son scaphandre.',
 soleil:'Le soleil nous réchauffe.',souris:'La souris mange du fromage.',téléphone:'Le téléphone sonne.',télescope:'Je regarde les étoiles avec un télescope.',
 température:'La température baisse en hiver.',tomate:'La tomate est rouge et ronde.',tortue:'La tortue marche lentement.',trompette:'Il joue de la trompette.',
 tulipe:'La tulipe pousse au printemps.',univers:'L’univers est immense.',vélo:'Je fais du vélo dans la rue.',volcan:'Le volcan crache de la lave.'
};
const P_ACQ=(ok,err)=>ok>=2&&err*2<=ok;
function wordStats(){
 const map={};const add=(w,ok,err,src)=>{const k=w.toLowerCase();const e=map[k]||(map[k]={w:k,ok:0,err:0,src:new Set()});e.ok+=ok;e.err+=err;e.src.add(src)};
 for(const[w,n]of Object.entries(SAVE.sp.ok||{}))add(w,n,0,'Chevaliers');
 for(const[w,n]of Object.entries(SAVE.sp.err||{}))add(w,0,n,'Chevaliers');
 try{const se=(readShared().jeux||{})['spelling-empire'];for(const m of Object.values((se&&se.mots)||{}))if(!m.lang||m.lang==='fr')add(m.mot,m.ok||0,m.rate||0,'Spelling Empire')}catch(e){}
 return Object.values(map).map(e=>({...e,src:[...e.src].join(', '),etat:P_ACQ(e.ok,e.err)?'acquis':e.ok>e.err?'en cours':'à revoir'}))
  .sort((a,b)=>({acquis:0,'en cours':1,'à revoir':2}[a.etat]-{acquis:0,'en cours':1,'à revoir':2}[b.etat])||a.w.localeCompare(b.w,'fr'));
}
function calcStats(){
 const map={};const add=(k,ok,err,src)=>{const e=map[k]||(map[k]={k,ok:0,err:0,src:new Set()});e.ok+=ok;e.err+=err;e.src.add(src)};
 for(const[k,n]of Object.entries(SAVE.m.ok||{}))add(k,n,0,'Chevaliers');
 for(const[k,n]of Object.entries(SAVE.m.err||{}))add(k,0,n,'Chevaliers');
 try{const d=(readShared().jeux||{})['course-des-dragons'];for(const c of Object.values((d&&d.calculs)||{}))add(c.txt,c.ok||0,c.rate||0,'Course des Dragons')}catch(e){}
 return Object.values(map).map(e=>({...e,src:[...e.src].join(', '),etat:P_ACQ(e.ok,e.err)?'acquis':e.ok>e.err?'en cours':'à revoir'}))
  .sort((a,b)=>({acquis:0,'en cours':1,'à revoir':2}[a.etat]-{acquis:0,'en cours':1,'à revoir':2}[b.etat])||a.k.localeCompare(b.k,'fr',{numeric:true}));
}
const ETAT_IC={acquis:'✅','en cours':'🌱','à revoir':'🔁'};
function reportText(){
 const W=wordStats(),C=calcStats(),d=new Date().toLocaleDateString('fr-FR',{day:'numeric',month:'long',year:'numeric'});
 const by=(L,e)=>L.filter(x=>x.etat===e);
 const lines=[`Chevaliers des Étoiles : bilan de ${SAVE.name||'mon enfant'}${SAVE.age?` (${SAVE.age} ans)`:''}`,`Le ${d}`,''];
 lines.push(`MOTS ACQUIS (${by(W,'acquis').length})`,by(W,'acquis').map(x=>x.w).join(', ')||'(pas encore)','');
 lines.push(`MOTS EN COURS (${by(W,'en cours').length})`,by(W,'en cours').map(x=>x.w).join(', ')||'(aucun)','');
 lines.push(`MOTS À REVOIR (${by(W,'à revoir').length})`,by(W,'à revoir').map(x=>x.w).join(', ')||'(aucun)','');
 const ph=by(W,'acquis').filter(x=>PHRASES[x.w]);
 if(ph.length){lines.push('PHRASES AVEC LES MOTS ACQUIS');for(const x of ph)lines.push(`- ${PHRASES[x.w]}`);lines.push('')}
 lines.push(`CALCULS ACQUIS (${by(C,'acquis').length})`,by(C,'acquis').map(x=>x.k).join(' ; ')||'(pas encore)','');
 lines.push(`CALCULS À REVOIR (${by(C,'à revoir').length})`,by(C,'à revoir').map(x=>x.k).join(' ; ')||'(aucun)','');
 lines.push('Acquis : réussi du premier coup au moins 2 fois, avec au plus une erreur pour deux réussites.');
 return lines.join('\n');
}
function showReport(tab){
 tab=tab||'mots';const W=wordStats(),C=calcStats();const n=(L,e)=>L.filter(x=>x.etat===e).length;
 const lvRows=SPELL_LV.map(L=>{const ws=[...new Set(L.words.map(w=>w[0]))];const a=ws.filter(w=>{const s=W.find(x=>x.w===w);return s&&s.etat==='acquis'}).length;
  return`<tr><td>${L.name}<small> · ${L.lv}</small></td><td><div class="pbar"><i style="width:${Math.round(a/ws.length*100)}%"></i></div></td><td>${a}/${ws.length}</td></tr>`}).join('');
 const rows=(L,key)=>L.map(x=>`<tr class="et-${x.etat.replace(/[^a-z]/g,'')}"><td><b>${esc(x[key])}</b>${key==='w'?` <button class="say pSayW" data-w="${esc(x.w)}" aria-label="Écouter">🔊</button>`:''}</td><td>${x.ok}</td><td>${x.err}</td><td>${ETAT_IC[x.etat]} ${x.etat}</td><td><small>${esc(x.src)}</small></td></tr>`).join('')||'<tr><td colspan="5">Pas encore de réponses.</td></tr>';
 const ph=W.filter(x=>x.etat==='acquis'&&PHRASES[x.w]);
 const body=tab==='mots'?`<table class="ptab"><thead><tr><th>Mot</th><th>✓ 1er coup</th><th>✗</th><th>État</th><th>Jeu</th></tr></thead><tbody>${rows(W,'w')}</tbody></table>`
  :tab==='calculs'?`<table class="ptab"><thead><tr><th>Calcul</th><th>✓ 1er coup</th><th>✗</th><th>État</th><th>Jeu</th></tr></thead><tbody>${rows(C,'k')}</tbody></table>`
  :tab==='niveaux'?`<table class="ptab lv"><tbody>${lvRows}</tbody></table>`
  :`<p class="phint">Une phrase simple pour chaque mot acquis, à lire ensemble ou à dicter.</p><ul class="phr">${ph.map(x=>`<li><button class="say pSayP" data-p="${esc(PHRASES[x.w])}">🔊</button> ${esc(PHRASES[x.w]).replace(new RegExp(`(${x.w})`,'i'),'<b>$1</b>')}</li>`).join('')||'<li>Quand un mot sera acquis, sa phrase apparaîtra ici.</li>'}</ul>`;
 const m=openModal(`<div class="card wide preport"><div class="ctop"><span class="tag">Tableau détaillé · ${esc(SAVE.name||'')}</span><button class="x" id="rX">✕</button></div>
  <div class="psum"><div><b>${n(W,'acquis')}</b>mots acquis</div><div><b>${n(W,'en cours')}</b>en cours</div><div><b>${n(W,'à revoir')}</b>à revoir</div><div><b>${n(C,'acquis')}</b>calculs acquis</div></div>
  <div class="ptabs">${[['mots','📝 Mots'],['phrases','💬 Phrases'],['niveaux','📈 Niveaux'],['calculs','➗ Calculs']].map(([k,l])=>`<button class="seg${k===tab?' sel':''}" data-t="${k}">${l}</button>`).join('')}</div>
  <div class="pbody">${body}</div>
  <div class="btns"><button class="btn" id="rCopy">📋 Copier la note</button><button class="btn" id="rDl">⬇️ Télécharger</button>${navigator.share?'<button class="btn" id="rShare">📤 Partager</button>':''}<button class="btn main" id="rBack">Retour</button></div>
  <p class="phint" id="rMsg">La note contient tous les mots acquis, en cours et à revoir, les phrases d’exemple et les calculs.</p></div>`,'report');
 m.querySelector('.ptabs').onclick=e=>{const b=e.target.closest('[data-t]');if(b){SFX.tap();showReport(b.dataset.t)}};
 m.querySelectorAll('.pSayW').forEach(b=>b.onclick=()=>speak(b.dataset.w));m.querySelectorAll('.pSayP').forEach(b=>b.onclick=()=>speak(b.dataset.p));
 const msg=t=>{m.querySelector('#rMsg').textContent=t};
 m.querySelector('#rCopy').onclick=async()=>{const t=reportText();try{await navigator.clipboard.writeText(t);msg('✅ Note copiée : colle-la dans Notes, un mail ou un message.')}catch(e){
  const ta=document.createElement('textarea');ta.value=t;document.body.appendChild(ta);ta.select();try{document.execCommand('copy');msg('✅ Note copiée.')}catch(_){msg('Copie impossible ici : utilise « Télécharger ».')}ta.remove()}};
 m.querySelector('#rDl').onclick=()=>{const t=reportText();const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([t],{type:'text/plain;charset=utf-8'}));
  a.download=`Bilan ${SAVE.name||'chevalier'} ${new Date().toISOString().slice(0,10)}.txt`;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500);msg('✅ Note téléchargée.')};
 const sh=m.querySelector('#rShare');if(sh)sh.onclick=async()=>{try{await navigator.share({title:'Bilan Chevaliers des Étoiles',text:reportText()})}catch(e){}};
 m.querySelector('#rX').onclick=m.querySelector('#rBack').onclick=()=>{SFX.tap();parents()};
}
