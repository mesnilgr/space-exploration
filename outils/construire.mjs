#!/usr/bin/env node
/* Construit le jeu à partir de src/ :
     index.html                      la page et le NOYAU (ce qui sert sur tous les mondes)
     lieux/<lieu>.<empreinte>.js     le PAQUET d'un lieu, chargé seulement quand le chevalier y est
   usage : node outils/construire.mjs src/a.js src/b.js …   (l'ordre des fichiers est l'ordre d'exécution, voir build.sh)

   Dans un fichier source, la ligne
       //==== LIEU saturne ====
   sépare deux parties : au-dessus, le noyau ; en dessous, le paquet du lieu nommé. Un fichier sans cette ligne est tout au noyau.
   Tous les fichiers sont écrits comme s'ils partageaient une seule portée (c'était le cas quand le jeu tenait en un fichier) :
   la construction s'occupe du reste.
     - Le noyau prête aux paquets un objet NOYAU avec tous les noms dont ils ont besoin.
     - Un nom stable (const ou function déjà prêts) est copié une fois au début du paquet.
     - Un nom « vivant » (let, fonction remplacée en cours de route, const déclarée plus bas que le point de chargement)
       est lu et écrit à travers NOYAU.nom : le paquet voit toujours la valeur du moment.
     - Le paquet du monde en cours s'exécute à l'endroit du dernier fichier qui contient une ligne LIEU :
       les parties « noyau » de tous les fichiers placés avant ce point sont déjà passées, la suite du noyau vient après.
   La construction s'arrête avec un message clair si :
     - le noyau utilise un nom qui n'existe que dans un lieu (il faut remonter sa déclaration au-dessus de la ligne LIEU) ;
     - un lieu utilise un nom d'un autre lieu ;
     - un nom n'existe nulle part (faute de frappe) ;
     - deux morceaux déclarent le même nom ;
     - un lieu modifie une constante du noyau. */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {parse,analyse,sansCommentaires,memeArbre} from './portee.mjs';

const THREE_URL='https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.min.js';
// Après ces fichiers, on rend la main au navigateur (le menu reste vivant pendant la construction du monde).
const REPOS=/g1_world|g2m_lune|m00_|m08_|g2t_/;
// Objets du navigateur que le jeu a le droit d'utiliser sans les déclarer.
const GLOBAUX=new Set(('Array ArrayBuffer AudioContext Blob Boolean CustomEvent Date Error Event File FileReader Float32Array Float64Array Image Infinity Int16Array Int32Array Int8Array Intl JSON Map Math NaN Number '+
 'Object Promise Proxy Reflect RegExp Set SpeechSynthesisUtterance String Symbol TextDecoder TextEncoder TypeError URL URLSearchParams Uint16Array Uint32Array Uint8Array Uint8ClampedArray WeakMap WeakSet '+
 '__boot addEventListener atob btoa cancelAnimationFrame clearInterval clearTimeout console decodeURIComponent devicePixelRatio document encodeURIComponent fetch globalThis history innerHeight innerWidth isFinite isNaN '+
 'localStorage location matchMedia navigator parseFloat parseInt performance queueMicrotask removeEventListener requestAnimationFrame screen sessionStorage setInterval setTimeout speechSynthesis structuredClone undefined window').split(/\s+/));
// rest() rend la main au navigateur entre deux morceaux : le menu s'affiche et les appuis passent pendant la construction
const EN_TETE_JS=`import * as THREE from '${THREE_URL}';\nconst rest=()=>new Promise(r=>{let ok=0;const f=()=>{if(!ok){ok=1;r()}};requestAnimationFrame(()=>setTimeout(f,0));setTimeout(f,120)});let menuStill=3;await rest();\n`;
// Noms déclarés par l'en-tête du module, ou écrits par la construction elle-même.
const EN_TETE_NOMS=[['THREE','const'],['rest','const'],['menuStill','let'],['LIEUX_PAQUETS','const']];
export const NS='NOYAU';
export const MARQUE=/^\/\/==== LIEU ([a-z0-9]+) ====.*$/gm;

/* Fonction pure : des textes en entrée, des textes en sortie (les essais s'en servent avec de petits fichiers inventés).
   fichiers : [{f:'src/x.js',src:'…'}] dans l'ordre d'exécution · entete : le début du module · enTeteNoms : ce qu'il déclare
   Renvoie {erreurs:[…]} ou {js, paquets:{lieu:{nom,texte}}, noms:{lieu:nom}, prete:[noms prêtés], vivants:[…]} */
export function construire({fichiers,entete=EN_TETE_JS,enTeteNoms=EN_TETE_NOMS,repos=REPOS,globaux=GLOBAUX}){
  const erreurs=[];const ligne=(src,pos)=>src.slice(0,pos).split('\n').length;

  // 1. découper chaque fichier en morceaux (noyau / lieu) et les analyser
  const morceaux=[];
  for(const {f,src} of fichiers){
    const re=new RegExp(MARQUE.source,'gm');let pos=0,lieu=null,m;
    if(new RegExp('\\b'+NS+'\\b').test(src))erreurs.push(`${f} : le nom ${NS} est réservé à la construction`);
    const pousse=fin=>{const code=src.slice(pos,fin);if(code.trim())morceaux.push({f,lieu,code,debut:pos,src})};
    while((m=re.exec(src))){pousse(m.index);lieu=m[1];pos=m.index+m[0].length}
    pousse(src.length);
  }
  for(const mo of morceaux){
    try{Object.assign(mo,analyse(parse(mo.code)))}
    catch(e){return {erreurs:[`${mo.f} : ${e.message}`]}}
  }
  const dernierLieu=morceaux.reduce((d,mo,i)=>mo.lieu?i:d,-1);

  // 2. qui déclare quoi
  const noyau=new Map(),lieux=new Map(),partout=new Map();
  for(const [n,g] of enTeteNoms)noyau.set(n,{genre:g,f:'(en-tête)',i:-1});
  morceaux.forEach((mo,i)=>{
    const table=mo.lieu?(lieux.get(mo.lieu)||lieux.set(mo.lieu,new Map()).get(mo.lieu)):noyau;
    for(const [n,genre] of mo.top){
      if(partout.has(n)||enTeteNoms.some(e=>e[0]===n))erreurs.push(`${mo.f} : « ${n} » est déjà déclaré dans ${partout.get(n)||'l’en-tête'}`);
      partout.set(n,mo.f+(mo.lieu?` (lieu ${mo.lieu})`:''));table.set(n,{genre,f:mo.f,i});
    }
  });
  const ouLieu=n=>{for(const [l,t] of lieux)if(t.has(n))return l;return null};

  // 3. vérifier les noms libres
  const ecritParLieu=new Set(),ecrits=new Set();
  for(const mo of morceaux){
    for(const n of mo.topWrites)ecrits.add(n);
    for(const [n,fr] of mo.free){
      const ou=`${mo.f}:${ligne(mo.src,mo.debut+fr.occ[0].start)}`;
      if(fr.w){ecrits.add(n);if(mo.lieu&&noyau.has(n))ecritParLieu.add(n)}
      if(noyau.has(n))continue;
      if(mo.lieu&&lieux.get(mo.lieu).has(n))continue;
      const l=ouLieu(n);
      if(l)erreurs.push(mo.lieu?`${ou} : le lieu « ${mo.lieu} » utilise « ${n} », qui n’existe que dans le lieu « ${l} »`
        :`${ou} : le noyau utilise « ${n} », qui n’existe que dans le lieu « ${l} » (${lieux.get(l).get(n).f}). Remonte sa déclaration au-dessus de la ligne //==== LIEU, ou garde cet usage dans le lieu.`);
      else if(!globaux.has(n))erreurs.push(`${ou} : « ${n} » n’est déclaré nulle part (faute de frappe ? Si c’est un objet du navigateur, ajoute-le à GLOBAUX dans outils/construire.mjs)`);
    }
  }
  const vivant=n=>{const d=noyau.get(n);return d.genre==='let'||d.genre==='var'||ecrits.has(n)||((d.genre==='const'||d.genre==='class')&&d.i>dernierLieu)};
  for(const n of ecritParLieu){const d=noyau.get(n);if(d.genre==='const'||d.genre==='class')erreurs.push(`un lieu modifie « ${n} », qui est une constante du noyau (${d.f})`)}
  if(erreurs.length)return {erreurs:[...new Set(erreurs)]};

  // 4. écrire les paquets
  const besoins=new Set(),paquets={};
  for(const [lieu] of lieux){
    const stables=new Set();let corps='';
    for(const mo of morceaux.filter(x=>x.lieu===lieu)){
      const rem=[];
      for(const [n,fr] of mo.free){
        if(!noyau.has(n))continue;besoins.add(n);
        if(!vivant(n)){stables.add(n);continue}
        for(const o of fr.occ)rem.push([o.start,o.end,(o.sh?n+':':'')+NS+'.'+n]);
      }
      rem.sort((a,b)=>b[0]-a[0]);let code=mo.code;
      for(const [a,b,t] of rem)code=code.slice(0,a)+t+code.slice(b);
      corps+=`\n/* ---------------- ${mo.f} ---------------- */\n${code.replace(/^\n+/,'')}`;
      if(!corps.endsWith('\n'))corps+='\n';
      if(repos.test(mo.f)){corps+='await rest();\n';stables.add('rest');besoins.add('rest')}
    }
    const brut=`export default async function(${NS}){\nconst {${[...stables].sort().join(',')}}=${NS};\n${corps}}\n`;
    // le texte livré est sans commentaires (plus léger) ; on vérifie que le programme est resté exactement le même
    let texte;
    try{const net=sansCommentaires(brut);if(!memeArbre(parse(brut),parse(net)))return {erreurs:[`paquet ${lieu} : retirer les commentaires a changé le programme`]};
      texte=`// Construit par outils/construire.mjs à partir de src/ (commentaires retirés) : ne pas modifier à la main. Lieu « ${lieu} ».\n`+net}
    catch(e){return {erreurs:[`paquet ${lieu} : le code construit est invalide (${e.message})`]}}
    paquets[lieu]={nom:`lieux/${lieu}.${crypto.createHash('sha256').update(texte).digest('hex').slice(0,8)}.js`,texte};
  }

  // 5. écrire le noyau, avec le point de chargement du lieu
  const prete=[...besoins].sort();
  const props=prete.map(n=>!vivant(n)?n:`get ${n}(){return ${n}}`+(ecritParLieu.has(n)?`,set ${n}(v){${n}=v}`:''));
  const charge=`// (écrit par la construction) ce que le noyau prête au paquet du lieu, puis le chargement du lieu de ce monde\nconst ${NS}={${props.join(',')}};\nawait chargerLieu(${NS});\n`;
  const noms=Object.fromEntries(Object.entries(paquets).map(([l,p])=>[l,p.nom]));
  let js=entete+`{\nconst LIEUX_PAQUETS=${JSON.stringify(noms)};// (écrit par la construction) le fichier de chaque lieu\n`;
  morceaux.forEach((mo,i)=>{
    if(!mo.lieu){js+=mo.code;if(!js.endsWith('\n'))js+='\n'}
    const finDeFichier=i===morceaux.length-1||morceaux[i+1].f!==mo.f;
    if(finDeFichier&&repos.test(mo.f))js+='await rest();\n';
    if(i===dernierLieu)js+=charge;
  });
  js+='}\n';
  // le noyau livré est sans commentaires, lui aussi, avec la même vérification
  try{const net=sansCommentaires(js);if(!memeArbre(parse(js),parse(net)))return {erreurs:['noyau : retirer les commentaires a changé le programme']};js=net}
  catch(e){return {erreurs:[`noyau : le code construit est invalide (${e.message})`]}}
  return {js,paquets,noms,prete,vivants:prete.filter(vivant)};
}

/* ---------- En ligne de commande : lit src/, écrit index.html et lieux/ ---------- */
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  const RACINE=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
  const liste=process.argv.slice(2).filter(a=>!a.startsWith('-'));
  if(!liste.length){console.error('usage : node outils/construire.mjs src/a.js src/b.js …');process.exit(2)}
  const lire=f=>fs.readFileSync(path.join(RACINE,f),'utf8');
  const r=construire({fichiers:liste.map(f=>({f,src:lire(f)}))});
  if(r.erreurs){console.error('CONSTRUCTION IMPOSSIBLE :\n- '+r.erreurs.join('\n- '));process.exit(1)}
  const dossier=path.join(RACINE,'lieux');fs.mkdirSync(dossier,{recursive:true});
  for(const f of fs.readdirSync(dossier))if(/^[a-z0-9]+\.[0-9a-f]{8}\.js$/.test(f))fs.unlinkSync(path.join(dossier,f));
  for(const p of Object.values(r.paquets))fs.writeFileSync(path.join(RACINE,p.nom),p.texte);
  const precharge=Object.keys(r.noms).length?`<script>/* (écrit par la construction) le paquet du monde en cours se télécharge pendant que la page se prépare */try{var w=(JSON.parse(localStorage.getItem('etoiles.save')||'{}')||{}).world,N=${JSON.stringify(r.noms)},p=typeof w==='string'&&Object.prototype.hasOwnProperty.call(N,w)?N[w]:w==='terre'?null:N.mars;if(p){var l=document.createElement('link');l.rel='modulepreload';l.href=p;document.head.appendChild(l)}}catch(e){}</script>\n`:'';
  const html=lire('src/head.html')+precharge+'<script type="module">\n'+r.js+'</script></body></html>\n';
  fs.writeFileSync(path.join(RACINE,'index.html'),html);
  const ko=n=>Math.round(n/1024)+' Ko';
  console.log(`construit : index.html ${ko(Buffer.byteLength(html))} · `+Object.entries(r.paquets).map(([l,p])=>`${l} ${ko(Buffer.byteLength(p.texte))}`).join(' · '));
}
