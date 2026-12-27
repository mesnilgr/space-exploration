/* ================= ÉPREUVES SUR GABARIT =================
   Des épreuves prêtes à l'emploi pour un monstre : moins de code par jour, donc moins de bugs. Le monstre garde son modèle, son gag et son combat.
   1. gabEpreuve : des « bornes » lumineuses qui portent une étiquette (un nombre, un mot, une image). Le chevalier touche une borne en la
      frappant avec son épée, ou en marchant dessus (marche:true). Trois façons de jouer :
        'ordre'   : les toucher de la plus petite à la plus grande (sens:-1 : de la plus grande à la plus petite) ;
        'choisir' : toucher seulement celles qui suivent la règle (bon:true), et laisser les autres ;
        'compter' : les toucher toutes, puis répondre à une question au pavé.
      Jamais de punition : une erreur fait trembler la borne ; après deux erreurs, une bonne borne se met à briller.
      Chaque manche finit par une question (celle de la manche, sinon une question de Bip). Pendant qu'on cherche les bornes, la question
      éclair de Bip continue de tourner : jamais 70 secondes sans question, même si l'enfant traîne.
   2. gabPupitre : un pupitre où l'on vient répondre à quelques questions (lire un thermomètre, une horloge…).
   3. gabEtiquette : une étiquette qui regarde toujours la caméra.
   Dans le fichier du monstre :
     const E=gabEpreuve({…});  X.upd=(dt,t)=>{…E.upd(dt,t)…};  X.strike=R=>E.frappe(R);  X.target=()=>E.cible()||…;  X.map=(c,tx,tz)=>E.carte(c,tx,tz)
     X.busy=()=>E.occupe()||P.occupe()   (occupé seulement quand la question de l'épreuve arrive : le reste du temps, Bip garde sa question éclair)
   et E.ouvre() quand l'épreuve commence (X.start, ou quand le cristal d'avant est trouvé). */

/* ---------- La règle du jeu, sans image (essais : tests/gabarits.test.mjs) ---------- */
// bornes : [{v:nombre}] pour 'ordre', [{bon:true|false}] pour 'choisir' ; rend l'état d'une manche
function gabRegle(mode,bornes,sens){
 const R={mode,n:bornes.length,faites:new Set(),erreurs:0,aide:false};
 const reste=()=>bornes.map((b,k)=>k).filter(k=>!R.faites.has(k)&&(mode!=='choisir'||bornes[k].bon));
 // les bornes qu'on a le droit de toucher maintenant
 R.bonnes=()=>{const r=reste();if(mode!=='ordre'||!r.length)return r;const m=(sens===-1?Math.max:Math.min)(...r.map(k=>bornes[k].v));return r.filter(k=>bornes[k].v===m)};
 R.finie=()=>reste().length===0;
 // 'bonne', 'erreur' ou 'deja' ; deux erreurs de suite allument l'aide, une bonne réponse l'éteint
 R.touche=k=>{if(R.faites.has(k))return'deja';if(R.bonnes().includes(k)){R.faites.add(k);R.erreurs=0;R.aide=false;return'bonne'}R.erreurs++;if(R.erreurs>=2)R.aide=true;return'erreur'};
 return R;
}

/* ---------- Une étiquette : du texte sur un petit panneau, toujours face à la caméra ---------- */
function gabEtiquette(txt,o){o=o||{};
 const c=document.createElement('canvas');c.width=256;c.height=128;const x=c.getContext('2d');
 x.fillStyle=o.fond||'#fffaf0';x.strokeStyle=o.bord||'#3b2f7a';x.lineWidth=10;x.beginPath();x.roundRect?x.roundRect(8,8,240,112,28):x.rect(8,8,240,112);x.fill();x.stroke();
 const s=String(txt);x.fillStyle=o.encre||'#26214d';x.textAlign='center';x.textBaseline='middle';x.font=`700 ${s.length<=2?92:s.length<=4?72:s.length<=7?50:36}px Fredoka,Andika,sans-serif`;x.fillText(s,128,68);
 const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c),fog:false,depthWrite:false,transparent:true}));sp.scale.set(2.6*(o.taille||1),1.3*(o.taille||1),1);sp.userData.jette=()=>{sp.material.map.dispose();sp.material.dispose()};
 return sp;
}

/* ---------- L'épreuve à bornes ----------
   o : {mode, centre:[x,z], rayon:8, n:3 (nombre de manches), manche:i=>({bornes:[{lab,v|bon}…], consigne:'…', question:{…askQ}}),
        fait:()=>manches déjà réussies, note:i=>{…} (le monstre garde l'avancée), fin:()=>{…} (le monstre donne son cristal),
        nom:'Épreuve 1 · les taches', icone:'🔆', couleur:0x38d9f5, marche:false, sens:1} */
let GAB_FORMES=null;
const gabFormes=()=>GAB_FORMES||(GAB_FORMES={pied:new THREE.CylinderGeometry(.22,.3,1.5,10),boule:new THREE.SphereGeometry(.5,16,12),halo:new THREE.SphereGeometry(.95,14,10)});
function gabEpreuve(o){
 const E={o,actif:false,i:-1,R:null,B:[],M:null,attente:false,dit:false},coul=o.couleur||0x38d9f5,rayon=o.rayon||8;
 const jette=()=>{for(const b of E.B){scene.remove(b.g);b.lab.userData.jette();b.boule.material.dispose();b.halo.material.dispose()}E.B=[]};
 const pose=()=>{jette();const M=o.manche(E.i);E.M=M;E.R=gabRegle(o.mode,M.bornes,o.sens);const n=M.bornes.length,a0=Math.random()*6.28;
  M.bornes.forEach((d,k)=>{const a=a0+k/n*Math.PI*2,x=d.pos?d.pos[0]:o.centre[0]+Math.sin(a)*rayon,z=d.pos?d.pos[1]:o.centre[1]+Math.cos(a)*rayon,g=new THREE.Group();g.position.set(x,H(x,z),z);scene.add(g);
   const F=gabFormes();mesh(F.pied,lam(0x3b2f7a),0,.75,0,g);const boule=new THREE.Mesh(F.boule,glowM(coul));boule.position.y=1.85;g.add(boule);
   const halo=new THREE.Mesh(F.halo,glowM(coul,.22));halo.position.y=1.85;g.add(halo);
   const lab=gabEtiquette(d.lab);lab.position.y=3.25;g.add(lab);E.B.push({g,boule,halo,lab,x,z,k,d,t:0,tremble:0,dessus:Math.hypot(me.p.x-x,me.p.z-z)<1.5})})};// (une borne qui apparaît sous les pieds ne compte pas : il faut y revenir)
 const consigne=()=>{if(E.M.consigne)say(E.M.consigne);setObjective()};
 const finManche=()=>{E.attente=true;const i=E.i;
  // la question de la manche (obligatoire pour 'compter'), sinon une question de Bip
  setTimeout(()=>askQ({...(E.M.question||{}),title:(E.M.question&&E.M.question.title)||`${o.icone||'⭐'} ${o.nom||'Épreuve'}`,prog:[i,o.n],done:first=>{SAVE.stars+=first?3:1;updHUD();o.note&&o.note(i);save();E.attente=false;
   if(i+1>=o.n){E.ferme();o.fin&&o.fin()}else{E.i=i+1;pose();setTimeout(consigne,500)}}}),700)};
 E.ouvre=()=>{if(E.actif)return;const f=o.fait?o.fait():0;if(f>=o.n)return;E.actif=true;E.i=f;pose();if(!E.dit){E.dit=true;setTimeout(consigne,600)}};
 E.ferme=()=>{E.actif=false;jette();setObjective()};
 // « occupé » pour la question éclair de Bip : seulement entre la dernière borne et la question de la manche
 E.occupe=()=>E.attente;
 // toucher la borne k (épée ou pas dessus)
 E.touche=k=>{if(!E.actif||E.attente||!E.B[k])return null;const b=E.B[k],r=E.R.touche(k);if(r==='deja')return r;const p=b.g.position.clone();p.y+=2;
  if(r==='bonne'){SFX.ok();burst(p,0x52f06b,26,6);floatText(o.mode==='compter'?String(E.R.faites.size):'✓',p,'#52f06b');b.boule.material.dispose();b.boule.material=glowM(0x52f06b);b.halo.visible=false;b.fait=true;o.bonne&&o.bonne(b.d,E.R.faites.size);
   if(E.R.finie())finManche();else setObjective()}
  else{SFX.no();b.tremble=.5;floatText(o.mode==='ordre'?(o.sens===-1?'Plus grand d’abord !':'Plus petit d’abord !'):'Pas celle-là !',p,'#ff6f9f');o.erreur&&o.erreur(b.d)}
  return r};
 // un coup d'épée : la borne la plus proche devant le chevalier
 E.frappe=R=>{if(!E.actif||E.attente||me.monHit)return false;const f=new THREE.Vector3(Math.sin(me.yaw),0,Math.cos(me.yaw));let best=null,bd=1e9;
  for(const b of E.B){if(b.fait)continue;const d=new THREE.Vector3(b.x-me.p.x,0,b.z-me.p.z),L=d.length();if(L>R+1.2)continue;if(L>1.6&&d.normalize().dot(f)<-.1)continue;if(L<bd){bd=L;best=b}}
  if(!best)return false;me.monHit=true;E.touche(best.k);return true};
 E.upd=(dt,t)=>{if(!E.actif)return;const bonnes=E.R.aide?E.R.bonnes():[],cx=camera.position.x,cz=camera.position.z;
  for(const b of E.B){b.lab.position.y=3.25+Math.sin(t*2+b.k)*.08;
   // une borne collée à la caméra ne doit pas cacher le jeu : de près, son étiquette et son halo s'effacent
   const vu=Math.min(1,Math.max(0,(Math.hypot(b.x-cx,b.z-cz)-4)/4));b.lab.material.opacity=vu;b.halo.material.opacity=.22*vu;
   if(b.tremble>0){b.tremble-=dt;b.g.rotation.z=Math.sin(t*40)*.12*Math.max(0,b.tremble)*2}else b.g.rotation.z=0;
   const aide=bonnes.includes(b.k);b.halo.scale.setScalar(aide?1.3+.5*Math.sin(t*7):1);b.boule.scale.setScalar(aide?1.15+.25*Math.sin(t*7):1);
   if(o.marche&&!b.fait&&!E.attente){const pres=Math.hypot(me.p.x-b.x,me.p.z-b.z)<1.5;if(pres&&!b.dessus)E.touche(b.k);b.dessus=pres}}};
 // le rayon : la bonne borne la plus proche quand l'aide est allumée, sinon le milieu de l'épreuve
 E.cible=()=>{if(!E.actif||E.attente)return null;const txt=`${o.nom||'Épreuve'} : ${E.M.court||E.M.consigne||''} (${E.i+1}/${o.n})`;
  if(E.R.aide){const k=E.R.bonnes().sort((a,b)=>Math.hypot(E.B[a].x-me.p.x,E.B[a].z-me.p.z)-Math.hypot(E.B[b].x-me.p.x,E.B[b].z-me.p.z))[0];if(k!==undefined)return[E.B[k].x,E.B[k].z,txt]}
  return[o.centre[0],o.centre[1],txt]};
 E.carte=(c,tx,tz)=>{if(!E.actif)return;c.font='18px sans-serif';for(const b of E.B)if(!b.fait)c.fillText(o.icone||'🔹',tx(b.x),tz(b.z))};
 return E;
}

/* ---------- Le pupitre : quelques questions à un endroit précis ----------
   o : {pos:[x,z], icone:'🌡️', label:'Lire', n:3, question:i=>({kind:'m',M:mesQ('thermo')}), fait:()=>déjà répondu, note:i=>{…}, fin:()=>{…}, quand:()=>true}
   Le chevalier s'approche et touche « Interagir ». Rend {g (le groupe 3D, pour y poser un décor), occupe(), cible(txt), carte(c,tx,tz)}. */
function gabPupitre(o){
 const g=new THREE.Group(),[x,z]=o.pos;g.position.set(x,H(x,z),z);scene.add(g);
 mesh(new THREE.CylinderGeometry(.5,.7,1.1,12),lam(0x3b2f7a),0,.55,0,g);const ecran=mesh(new THREE.BoxGeometry(1.3,.9,.12),glowM(o.couleur||0x38d9f5),0,1.6,0,g);ecran.rotation.x=-.35;
 const lab=gabEtiquette(o.icone||'❓',{taille:.8});lab.position.y=3;g.add(lab);addCol(x,z,.8);
 const P={g,attente:false},fait=()=>o.fait?o.fait():0,ouvert=()=>fait()<o.n&&(!o.quand||o.quand());
 P.occupe=()=>P.attente;
 ITEMS.push({pos:()=>g.position,r:3.4,icon:o.icone||'❓',label:o.label||'Répondre',cond:()=>!me.car&&!P.attente&&ouvert(),act:()=>{const i=fait();P.attente=true;
  askQ({...o.question(i),prog:[i,o.n],done:first=>{P.attente=false;SAVE.stars+=first?3:1;updHUD();o.note&&o.note(i);save();setObjective();if(i+1>=o.n){lab.visible=false;o.fin&&o.fin()}}})}});
 P.cible=txt=>ouvert()?[x,z,`${txt} (${fait()}/${o.n})`]:null;
 P.carte=(c,tx,tz)=>{if(ouvert()){c.font='20px sans-serif';c.fillText(o.icone||'❓',tx(x),tz(z))}};
 return P;
}
jeuTest({gabRegle,gabEtiquette,gabEpreuve,gabPupitre});
