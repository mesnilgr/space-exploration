/* ================= CONTENU PÉDAGOGIQUE (adapté à l'âge) ================= */
const rint=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick=a=>a[Math.floor(Math.random()*a.length)];
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};

/* ---------- Orthographe ---------- */
// mode 'first' : trouver la première lettre ; 'syl' : syllabes ; 'letters' : lettres
const SPELL_LV=[
 {name:'Lettres',lv:'Grande section',mode:'first',words:[
  ['lune','🌙'],['moto','🏍️'],['robot','🤖'],['soleil','☀️'],['fusée','🚀'],['vélo','🚲'],['nez','👃'],['pomme','🍎'],
  ['tomate','🍅'],['ballon','🎈'],['lapin','🐰'],['avion','✈️'],['olive','🫒'],['mouton','🐑'],['renard','🦊'],['souris','🐭'],['île','🏝️'],['dé','🎲']]},
 {name:'Syllabes',lv:'Grande section · CP',mode:'syl',words:[
  ['lama','🦙','la|ma'],['moto','🏍️','mo|to'],['vélo','🚲','vé|lo'],['robot','🤖','ro|bot'],['kiwi','🥝','ki|wi'],['tomate','🍅','to|ma|te'],
  ['piano','🎹','pi|a|no'],['pirate','🏴‍☠️','pi|ra|te'],['lune','🌙','lu|ne'],['salade','🥗','sa|la|de'],['tulipe','🌷','tu|li|pe'],['domino','🀄','do|mi|no'],['radis','🌱','ra|dis'],['canapé','🛋️','ca|na|pé']]},
 {name:'Premiers mots',lv:'CP',mode:'letters',words:[
  ['lune','🌙'],['lama','🦙'],['kiwi','🥝'],['moto','🏍️'],['sac','🎒'],['bol','🥣'],['robe','👗'],['pile','🔋'],['tulipe','🌷'],['salade','🥗'],['tomate','🍅'],['vélo','🚲'],['ami','🧑‍🤝‍🧑'],['mur','🧱']]},
 {name:'Les sons',lv:'CP · CE1',mode:'letters',words:[
  ['loup','🐺'],['mouton','🐑'],['ballon','🎈'],['maison','🏠'],['lion','🦁'],['poisson','🐟'],['chat','🐱'],['roi','👑'],['étoile','⭐'],['lapin','🐰'],
  ['sapin','🎄'],['bateau','⛵'],['cadeau','🎁'],['chameau','🐫'],['pont','🌉'],['dent','🦷'],['banane','🍌'],['orange','🍊'],['poule','🐔'],['fusée','🚀']]},
 {name:'Sons complexes',lv:'CE1',mode:'letters',words:[
  ['montagne','⛰️'],['grenouille','🐸'],['feuille','🍃'],['fleur','🌸'],['neige','❄️'],['abeille','🐝'],['soleil','☀️'],['oreille','👂'],['citron','🍋'],['cerise','🍒'],
  ['girafe','🦒'],['planète','🪐'],['fraise','🍓'],['chaise','🪑'],['lait','🥛'],['parapluie','☂️'],['trompette','🎺'],['fourchette','🍴'],['téléphone','📱'],['araignée','🕷️']]},
 {name:'Accents et pièges',lv:'CE2',mode:'letters',words:[
  ['forêt','🌲'],['garçon','👦'],['dauphin','🐬'],['éléphant','🐘'],['escargot','🐌'],['tortue','🐢'],['crocodile','🐊'],['papillon','🦋'],['champignon','🍄'],['ordinateur','💻'],
  ['astronaute','🧑‍🚀'],['télescope','🔭'],['aimant','🧲'],['comète','☄️'],['galaxie','🌌'],['glaçon','🧊'],['hérisson','🦔'],['écureuil','🐿️'],['chocolat','🍫'],['pingouin','🐧']]},
 {name:'Mots de l’espace',lv:'CM1 · CM2',mode:'letters',words:[
  ['atmosphère','🌍','La couche d’air autour d’une planète.'],['gravité','🍎','La force qui te fait retomber quand tu sautes.'],['satellite','🛰️','Un objet qui tourne autour d’une planète.'],
  ['volcan','🌋','Une montagne qui peut cracher de la lave.'],['cratère','🕳️','Le trou laissé par une météorite.'],['horizon','🌅','La ligne où le ciel semble toucher le sol.'],
  ['poussière','💨','De toutes petites miettes de sable.'],['oxygène','🫁','Le gaz que nous respirons.'],['univers','🌌','Tout ce qui existe : étoiles, planètes, galaxies.'],
  ['explorateur','🧭','Une personne qui part découvrir des endroits inconnus.'],['température','🌡️','Elle dit s’il fait chaud ou froid.'],['scaphandre','🧑‍🚀','La combinaison des astronautes.'],
  ['orbite','🔄','Le chemin d’un objet qui tourne autour d’un autre.'],['météorite','☄️','Un caillou de l’espace tombé au sol.'],['laboratoire','🧪','Une salle où l’on fait des expériences.']]}
];
const SPELL_START={5:0,6:1,7:2,8:3,9:4,10:5,11:5};
const CONFUSE={a:'oe',e:'éèa',é:'eè',è:'éeê',ê:'èe',i:'ey',o:'au',u:'ov',b:'dp',d:'bp',p:'bq',q:'pg',m:'n',n:'mu',s:'zc',z:'s',c:'sk',ç:'cs',g:'jq',j:'g',f:'v',v:'f',t:'d',l:'i',r:'l',h:'',k:'c',y:'i',w:'v',x:'s',â:'a',î:'i',ô:'o',û:'u',ë:'e',ï:'i'};
const ALPHA='abcdefghijlmnoprstuv';

function spellUnits(lvObj,w){
 if(lvObj.mode==='syl')return w[2].split('|');
 return [...w[0]];
}
function spellTiles(lvIdx,lvObj,w){
 const units=spellUnits(lvObj,w);
 if(lvObj.mode==='first'){
  const first=w[0][0];const others=new Set();
  const pool=shuffle(lvObj.words.map(x=>x[0][0]).concat([...ALPHA]));
  for(const c of pool){if(c!==first&&!'éèêîâ'.includes(c))others.add(c);if(others.size>=2)break}
  return shuffle([first,...others]);
 }
 if(lvObj.mode==='syl'){
  const all=lvObj.words.flatMap(x=>x[2].split('|')).filter(s=>!units.includes(s));
  return shuffle([...units,...shuffle([...new Set(all)]).slice(0,2)]);
 }
 const nd=[0,0,2,3,4,5,6][lvIdx];const extra=[];
 const conf=shuffle(units.flatMap(c=>[...(CONFUSE[c]||'')]));
 for(const c of conf){if(extra.length>=Math.ceil(nd*.6))break;if(!extra.includes(c))extra.push(c)}
 while(extra.length<nd){const c=pick([...ALPHA]);if(!extra.includes(c)&&!units.includes(c))extra.push(c)}
 return shuffle([...units,...extra]);
}

/* ---------- Calcul (GS → CM2) ---------- */
const M_LV=['GS','CP','CE1','CE2','CM1','CM2'];
const M_CEIL={5:0,6:1,7:2,8:3,9:4,10:5,11:5};
const fr=n=>String(n).replace('.',',');
function q(txt,say,ans,extra={}){return{txt,say,ans,...extra}}
function tab(n){return()=>{const b=rint(2,10);return Math.random()<.5?q(`${n} × ${b}`,`${n} fois ${b} ?`,n*b):q(`${b} × ${n}`,`${b} fois ${n} ?`,n*b)}}
const M_CONCEPTS=[
 {id:'cnt5',lv:0,name:'Compter jusqu’à 5',gen:()=>{const n=rint(1,5);return q('Combien ?','Combien de points ?',n,{dots:[n]})}},
 {id:'cnt10',lv:0,name:'Compter jusqu’à 10',gen:()=>{const n=rint(4,10);return q('Combien ?','Combien de points ?',n,{dots:[n]})}},
 {id:'p1',lv:0,name:'Un de plus',gen:()=>{const n=rint(1,8);return q(`${n} + 1`,`${n} plus 1 ?`,n+1,{dots:[n,1]})}},
 {id:'add5',lv:0,name:'Additions jusqu’à 5',gen:()=>{const a=rint(1,4),b=rint(1,5-a);return q(`${a} + ${b}`,`${a} plus ${b} ?`,a+b,{dots:[a,b]})}},
 {id:'add10',lv:1,name:'Additions jusqu’à 10',gen:()=>{const a=rint(2,8),b=rint(1,10-a);return q(`${a} + ${b}`,`${a} plus ${b} ?`,a+b)}},
 {id:'sub10',lv:1,name:'Soustractions jusqu’à 10',gen:()=>{const a=rint(3,10),b=rint(1,a-1);return q(`${a} − ${b}`,`${a} moins ${b} ?`,a-b)}},
 {id:'c10',lv:1,name:'Compléments à 10',gen:()=>{const a=rint(1,9);return q(`${a} + ? = 10`,`${a} plus combien font 10 ?`,10-a)}},
 {id:'dbl',lv:1,name:'Les doubles',gen:()=>{const a=rint(2,10);return q(`${a} + ${a}`,`${a} plus ${a} ?`,2*a)}},
 {id:'add20',lv:1,name:'Additions jusqu’à 20',gen:()=>{const a=rint(6,9),b=rint(3,9);return q(`${a} + ${b}`,`${a} plus ${b} ?`,a+b)}},
 {id:'add2',lv:2,name:'Additions à 2 chiffres',gen:()=>{const a=rint(1,6)*10+rint(0,4),b=rint(1,3)*10+rint(0,5);return q(`${a} + ${b}`,`${a} plus ${b} ?`,a+b)}},
 {id:'sub2',lv:2,name:'Soustractions sans retenue',gen:()=>{const a=rint(4,9)*10+rint(5,9),b=rint(1,3)*10+rint(0,4);return q(`${a} − ${b}`,`${a} moins ${b} ?`,a-b)}},
 {id:'x2',lv:2,name:'Table de 2',gen:tab(2)},{id:'x5',lv:2,name:'Table de 5',gen:tab(5)},{id:'x10',lv:2,name:'Table de 10',gen:tab(10)},
 {id:'addc',lv:3,name:'Additions avec retenue',gen:()=>{const a=rint(2,6)*10+rint(5,9),b=rint(1,3)*10+rint(5,9);return q(`${a} + ${b}`,`${a} plus ${b} ?`,a+b)}},
 {id:'subb',lv:3,name:'Soustractions avec retenue',gen:()=>{const a=rint(5,9)*10+rint(0,4),b=rint(1,4)*10+rint(5,9);return q(`${a} − ${b}`,`${a} moins ${b} ?`,a-b)}},
 {id:'x3',lv:3,name:'Table de 3',gen:tab(3)},{id:'x4',lv:3,name:'Table de 4',gen:tab(4)},
 {id:'x6',lv:4,name:'Table de 6',gen:tab(6)},{id:'x7',lv:4,name:'Table de 7',gen:tab(7)},{id:'x8',lv:4,name:'Table de 8',gen:tab(8)},{id:'x9',lv:4,name:'Table de 9',gen:tab(9)},
 {id:'div',lv:4,name:'Divisions (tables 2 à 5)',gen:()=>{const b=rint(2,5),a=rint(2,10);return q(`${a*b} ÷ ${b}`,`${a*b} divisé par ${b} ?`,a)}},
 {id:'xmix',lv:5,name:'Toutes les tables',gen:()=>{const a=rint(3,9),b=rint(3,9);return q(`${a} × ${b}`,`${a} fois ${b} ?`,a*b)}},
 {id:'x100',lv:5,name:'× et ÷ par 10 et 100',gen:()=>{const r=rint(0,2),n=rint(3,48);return r===0?q(`${n} × 10`,`${n} fois 10 ?`,n*10):r===1?q(`${n} × 100`,`${n} fois 100 ?`,n*100):q(`${n*10} ÷ 10`,`${n*10} divisé par 10 ?`,n)}},
 {id:'divm',lv:5,name:'Divisions (tables 6 à 9)',gen:()=>{const b=rint(6,9),a=rint(2,9);return q(`${a*b} ÷ ${b}`,`${a*b} divisé par ${b} ?`,a)}},
 {id:'dec',lv:5,name:'Nombres à virgule',gen:()=>{const a=rint(1,8)+.5,b=rint(1,6)+.5;return q(`${fr(a)} + ${fr(b)}`,`${fr(a)} plus ${fr(b)} ?`,a+b,{dec:1})}}
];
function mOptions(Q){
 const a=Q.ans,set=new Set([a]);const step=Q.dec?.5:1;
 const cands=a>=20?[a+10,a-10,a+1,a-1,a+2,a-2,a+5]:[a+1,a-1,a+2,a-2,a+3,a-3];
 for(const c of shuffle(cands)){if(set.size>=4)break;if(c>=0)set.add(Math.round(c/step)*step)}
 let k=4;while(set.size<4)set.add(a+k++);
 return shuffle([...set]);
}

/* ---------- Programmer le droïde ---------- */
const P_LV=[
 {name:'Flèches',desc:'2 à 3 pas, flèches de direction',n:4,len:[2,3],rocks:0,rel:false,maxTurns:1},
 {name:'Chemin',desc:'4 à 6 pas, flèches et rochers',n:5,len:[4,6],rocks:4,rel:false,maxTurns:3},
 {name:'Tourner',desc:'Avancer, tourner à gauche ou à droite',n:5,len:[3,5],rocks:3,rel:true,maxTurns:2},
 {name:'Boucles',desc:'Avancer, tourner et répéter (×2, ×3)',n:6,len:[6,9],rocks:5,rel:true,maxTurns:3,loops:true}
];
const P_START={5:0,6:0,7:1,8:2,9:3,10:3,11:3};
const DIRS=[[1,0],[0,1],[-1,0],[0,-1]]; // 0 droite,1 bas,2 gauche,3 haut
function genPuzzle(lv){
 const L=P_LV[lv];
 for(let tries=0;tries<400;tries++){
  const n=L.n,len=rint(L.len[0],L.len[1]);
  let x=rint(0,1),y=rint(0,n-1);const path=[[x,y]];let d=0,turns=0,ok=true;const seen=new Set([x+','+y]);
  for(let i=0;i<len;i++){
   const opts=[d,d,d,(d+1)%4,(d+3)%4].filter((nd,k)=>{const nx=x+DIRS[nd][0],ny=y+DIRS[nd][1];return nx>=0&&ny>=0&&nx<n&&ny<n&&!seen.has(nx+','+ny)});
   if(!opts.length){ok=false;break}
   let nd=pick(opts);if(i===0&&nd===2)nd=0;
   if(nd!==d&&i>0)turns++;
   if(i===0&&nd!==0&&L.rel)turns++;
   d=nd;x+=DIRS[d][0];y+=DIRS[d][1];
   if(x<0||y<0||x>=n||y>=n||seen.has(x+','+y)){ok=false;break}
   seen.add(x+','+y);path.push([x,y]);
  }
  if(!ok||turns>L.maxTurns||(L.loops&&turns<1))continue;
  const rocks=[];const cells=shuffle([...Array(n*n).keys()].map(i=>[i%n,Math.floor(i/n)]).filter(([a,b])=>!seen.has(a+','+b)));
  rocks.push(...cells.slice(0,L.rocks));
  // nombre minimal de blocs (relatif, avec répétitions)
  let minB=0,face=0,run=0;
  for(let i=1;i<path.length;i++){
   const dx=path[i][0]-path[i-1][0],dy=path[i][1]-path[i-1][1];const nd=DIRS.findIndex(v=>v[0]===dx&&v[1]===dy);
   if(L.rel){if(nd!==face){if(run){minB++;run=0}minB++;face=nd}run++}
   else{if(nd!==face||i===1){if(run)minB++;run=0;face=nd}run++}
  }
  if(run)minB++;
  return{lv,n,start:path[0],end:path[path.length-1],path,rocks,rel:L.rel,loops:!!L.loops,maxBlocks:L.loops?minB+1:99};
 }
 return{lv:0,n:4,start:[0,1],end:[2,1],path:[[0,1],[1,1],[2,1]],rocks:[],rel:false,loops:false,maxBlocks:99};
}
function runProgram(P,prog){
 // retourne la liste des états {x,y,f,bump}
 let x=P.start[0],y=P.start[1],f=0;const steps=[];const rock=new Set(P.rocks.map(r=>r[0]+','+r[1]));
 const flat=[];for(const b of prog)for(let i=0;i<(b.rep||1);i++)flat.push(b.c);
 for(const c of flat){
  if(c==='L'){f=(f+3)%4;steps.push({x,y,f});continue}
  if(c==='R'){f=(f+1)%4;steps.push({x,y,f});continue}
  const d=c==='F'?f:{right:0,down:1,left:2,up:3}[c];f=d;
  const nx=x+DIRS[d][0],ny=y+DIRS[d][1];
  if(nx<0||ny<0||nx>=P.n||ny>=P.n||rock.has(nx+','+ny)){steps.push({x,y,f,bump:true});return{steps,win:false,bump:true}}
  x=nx;y=ny;steps.push({x,y,f});
 }
 return{steps,win:x===P.end[0]&&y===P.end[1],bump:false};
}

/* ---------- Faits sur Mars ---------- */
const FACTS=[
 {t:'La planète rouge',e:'🔴',s:'Mars est rouge parce que son sol est plein de rouille, comme un vieux clou.',m:'Cette poussière rouillée contient du fer. Le vent la soulève et la promène partout.'},
 {t:'Des sauts de géant',e:'🦘',s:'Sur Mars, tu sautes presque trois fois plus haut que sur la Terre !',m:'La gravité de Mars est plus faible : elle te tire vers le sol environ trois fois moins fort.'},
 {t:'Deux petites lunes',e:'🌑',s:'Mars a deux petites lunes : Phobos et Deimos. Regarde le ciel, tu peux les voir !',m:'Elles ne sont pas rondes : elles ressemblent à de grosses pommes de terre.'},
 {t:'Le plus grand volcan',e:'🌋',s:'Le grand volcan Olympus Mons est sur Mars. C’est le plus grand volcan connu !',m:'Il est plus de deux fois plus haut que l’Everest, la plus haute montagne de la Terre.'},
 {t:'Un ciel couleur caramel',e:'🌅',s:'Sur Mars, le ciel est couleur caramel le jour, et le coucher de soleil est bleu.',m:'Ce sont les poussières dans l’air qui changent la couleur de la lumière.'},
 {t:'Brrr, qu’il fait froid !',e:'🥶',s:'Il fait très, très froid sur Mars : souvent moins 60 degrés.',m:'Mars est plus loin du Soleil que la Terre, et son air très fin garde mal la chaleur.'},
 {t:'Une journée un peu plus longue',e:'⏰',s:'Une journée sur Mars dure un peu plus longtemps que sur la Terre.',m:'Elle dure 24 heures et 37 minutes. On l’appelle un « sol ».'},
 {t:'Des robots explorateurs',e:'🛰️',s:'De vrais robots roulent sur Mars pour l’étudier, comme le rover Perseverance.',m:'Ils prennent des photos, analysent les roches et cherchent des traces d’eau ancienne.'}
];

const PLANETS=[
 {n:'Mercure',c:'#b9a99a',s:30},{n:'Vénus',c:'#e8c27a',s:40},{n:'Terre',c:'#4f9be0',s:42,home:1},{n:'Lune',c:'#d9d9d9',s:24},
 {n:'Mars',c:'#d2622f',s:36,play:1},{n:'Jupiter',c:'#d8a77a',s:70},{n:'Saturne',c:'#e6cf8e',s:60,ring:1},{n:'Uranus',c:'#9fe0e6',s:48},{n:'Neptune',c:'#4b6fe0',s:46}
];

/* ---------- Faits sur Saturne et ses anneaux (jour 14) ---------- */
const FACTS_SAT=[
 {t:'Des milliards de glaçons',e:'🧊',s:'Les anneaux de Saturne sont faits de milliards de morceaux de glace et de roche.',m:'Certains sont petits comme un grain de poussière, d’autres gros comme une maison.'},
 {t:'Larges mais tout fins',e:'💿',s:'Les grands anneaux de Saturne mesurent plus de 250 000 kilomètres d’un bord à l’autre.',m:'Mais ils sont très fins : souvent une dizaine de mètres d’épaisseur seulement.'},
 {t:'Une planète géante',e:'🪐',s:'Saturne est la deuxième plus grosse planète du système solaire, après Jupiter.',m:'On pourrait mettre plus de 700 Terres à l’intérieur !'},
 {t:'Pas de sol pour se poser',e:'☁️',s:'Saturne est une planète géante faite surtout de gaz : il n’y a pas de sol où se poser.',m:'C’est pour cela que, dans le jeu, la Comète se pose sur un gros bloc de glace des anneaux.'},
 {t:'Une journée très courte',e:'⏱️',s:'Saturne tourne très vite sur elle-même : une journée y dure environ 10 heures et demie.',m:'Sur la Terre, une journée dure 24 heures.'},
 {t:'Une année très longue',e:'📅',s:'Saturne met environ 29 ans et demi pour faire le tour du Soleil.',m:'Un enfant de 7 ans n’aurait même pas encore un an de Saturne !'},
 {t:'Plein de lunes',e:'🌙',s:'Saturne a plus de 270 lunes connues.',m:'La plus grande, Titan, est même plus grande que la planète Mercure.'},
 {t:'La sonde Cassini',e:'🛰️',s:'La sonde Cassini a tourné autour de Saturne pendant 13 ans, de 2004 à 2017.',m:'Elle a pris des milliers de photos des anneaux et des lunes de Saturne.'}
];

/* ---------- Faits sur la Terre ---------- */
const FACTS_TERRE=[
 {t:'La planète bleue',e:'🌊',s:'Les océans couvrent environ 71 % de la surface de la Terre.',m:'C’est pour cela que, vue de l’espace, notre planète paraît toute bleue.'},
 {t:'La seule planète vivante connue',e:'🌱',s:'La Terre est la seule planète où l’on connaît la vie.',m:'Elle a de l’eau liquide, de l’air à respirer et une température douce : ni trop chaud, ni trop froid.'},
 {t:'Le jour et la nuit',e:'🌍',s:'La Terre tourne sur elle-même en environ 24 heures : c’est ce qui fait le jour et la nuit.',m:'Et elle fait le tour du Soleil en un an, environ 365 jours.'},
 {t:'L’air qu’on respire',e:'💨',s:'L’air est fait surtout d’azote, à environ 78 %, et d’oxygène, à environ 21 %.',m:'C’est l’oxygène que nos poumons utilisent. Les plantes en fabriquent avec la lumière du Soleil.'},
 {t:'Le toit du monde',e:'🏔️',s:'Le plus haut sommet de la Terre est l’Everest : il mesure 8 849 mètres.',m:'Mais Olympus Mons, le volcan de Mars, est presque trois fois plus haut !'},
 {t:'La Station spatiale',e:'🛰️',s:'Des astronautes vivent dans la Station spatiale internationale, à environ 400 kilomètres au-dessus de nous.',m:'Elle fait le tour de la Terre en à peu près une heure et demie.'},
 {t:'Plus lourd que sur Mars',e:'🏋️',s:'Sur la Terre, la gravité est environ 2,6 fois plus forte que sur Mars.',m:'C’est pour cela que tu sautes moins haut ici que sur Mars, et bien moins haut que sur la Lune.'},
 {t:'La Lune, notre voisine',e:'🌙',s:'La Lune est à environ 384 000 kilomètres de la Terre.',m:'Les astronautes d’Apollo mettaient environ trois jours pour y aller.'}
];

/* ---------- Faits sur la Lune ---------- */
const FACTS_LUNE=[
 {t:'Le silence de la Lune',e:'🤫',s:'Sur la Lune, il n’y a presque pas d’air. Sans air, les sons ne voyagent pas : dehors, tout est silencieux.',m:'C’est pour cela que les astronautes se parlent par radio, même quand ils sont l’un à côté de l’autre.'},
 {t:'Des sauts de kangourou',e:'🦘',s:'Sur la Lune, la gravité est six fois plus faible que sur la Terre : tu sautes six fois plus haut !',m:'Un astronaute qui pèse 60 kilos sur la Terre ne pèse là-bas qu’environ 10 kilos.'},
 {t:'Les premiers pas',e:'👣',s:'En juillet 1969, deux astronautes ont marché sur la Lune pour la première fois : Neil Armstrong et Buzz Aldrin.',m:'C’était la mission Apollo 11. Au total, douze personnes ont marché sur la Lune.'},
 {t:'Des empreintes pour toujours',e:'🥾',s:'Sur la Lune, il n’y a pas de vent. Les traces de pas des astronautes sont toujours là !',m:'Regarde derrière toi : tes empreintes restent dans la poussière, elles aussi.'},
 {t:'Une lumière empruntée',e:'🔦',s:'La Lune ne fabrique pas sa lumière : elle renvoie la lumière du Soleil, comme un miroir un peu gris.',m:'Son sol est en fait assez sombre, à peu près comme du vieux goudron.'},
 {t:'Les phases de la Lune',e:'🌗',s:'Vue de la Terre, la Lune semble changer de forme : croissant, demi-lune, pleine lune…',m:'Elle fait tout le cycle en un peu plus de 29 jours, selon la partie éclairée par le Soleil que nous voyons.'},
 {t:'Toujours la même face',e:'🙂',s:'Depuis la Terre, on voit toujours la même face de la Lune.',m:'La Lune met le même temps pour tourner sur elle-même que pour faire le tour de la Terre.'},
 {t:'Loin, très loin',e:'📏',s:'La Lune est à environ 384 000 kilomètres de la Terre.',m:'La lumière met un peu plus d’une seconde pour faire le trajet. Les fusées Apollo mettaient environ trois jours.'}
];

/* ---------- Messages radio : lire et comprendre ----------
   Chaque message : txt (à lire), opts (images ou courtes phrases), a (index de la bonne réponse). */
const RADIO_LV=[
 {name:'Mots',lv:'Grande section · CP',items:[
  {txt:'lune',opts:['🌙','☀️','⭐','🚀'],a:0},{txt:'robot',opts:['🐱','🤖','🚗','🏠'],a:1},{txt:'fusée',opts:['🚲','🚂','🚀','⛵'],a:2},
  {txt:'étoile',opts:['🌸','🍎','💧','⭐'],a:3},{txt:'soleil',opts:['☀️','🌙','☁️','❄️'],a:0},{txt:'chat',opts:['🐶','🐱','🐭','🐰'],a:1},
  {txt:'pomme',opts:['🍌','🍇','🍎','🥕'],a:2},{txt:'vélo',opts:['🚗','🛴','✈️','🚲'],a:3},{txt:'ballon',opts:['🎈','🎁','📦','🧸'],a:0},
  {txt:'maison',opts:['🌳','🏠','🏰','⛺'],a:1},{txt:'poisson',opts:['🐦','🐢','🐟','🐸'],a:2},{txt:'fleur',opts:['🍃','🌵','🍄','🌸'],a:3}]},
 {name:'Petites phrases',lv:'CP',items:[
  {txt:'Le chat dort.',opts:['🐱💤','🐱🍽️','🐶💤','🐱⚽'],a:0},{txt:'Une fusée vole dans le ciel.',opts:['🚀🌊','🚀☁️','🚗☁️','🚀🏠'],a:1},
  {txt:'Le poisson nage dans l’eau.',opts:['🐟🌳','🐦🌊','🐟🌊','🐟🔥'],a:2},{txt:'La pomme est verte.',opts:['🍎','🍌','🍊','🍏'],a:3},
  {txt:'Il pleut sur la maison.',opts:['🌧️🏠','☀️🏠','🌧️🌳','❄️🏠'],a:0},{txt:'Le chien mange un os.',opts:['🐱🦴','🐶🦴','🐶⚽','🐭🧀'],a:1},
  {txt:'Deux étoiles brillent.',opts:['⭐','⭐⭐⭐','⭐⭐','🌙🌙'],a:2},{txt:'Le bébé boit son biberon.',opts:['👶🧸','🧓🍼','🐱🥛','👶🍼'],a:3},
  {txt:'Le lapin mange une carotte.',opts:['🐰🥕','🐰🍎','🐻🥕','🐰🌸'],a:0},{txt:'La lune est dans le ciel noir.',opts:['☀️🌌','🌙🌌','🌙🌊','⭐🏠'],a:1},
  {txt:'Le garçon joue au ballon.',opts:['👧⚽','👦📚','👦⚽','👦🛏️'],a:2},{txt:'Il neige sur le sapin.',opts:['☀️🎄','🌧️🌳','❄️🏠','❄️🎄'],a:3}]},
 {name:'Consignes',lv:'CE1',items:[
  {txt:'Mets trois étoiles dans la boîte.',opts:['📦⭐⭐⭐','📦⭐⭐','📦🌙🌙🌙','⭐⭐⭐'],a:0},{txt:'Dessine un soleil à côté de la maison.',opts:['🏠🌙','🏠☀️','🌳☀️','🏠🌧️'],a:1},
  {txt:'Prends le rond rouge, pas le bleu.',opts:['🔵','🟢','🔴','🟡'],a:2},{txt:'Donne une carotte au lapin.',opts:['🥕➡️🐶','🍎➡️🐰','🐰➡️🥕','🥕➡️🐰'],a:3},
  {txt:'Arrose la fleur avec de l’eau.',opts:['💧🌸','🔥🌸','💧🌵','☀️🌸'],a:0},{txt:'Allume la lampe quand il fait nuit.',opts:['☀️💡','🌙💡','🌙🕯️❌','☀️🕶️'],a:1},
  {txt:'Monte dans la fusée, puis décolle.',opts:['🚀⬇️','🚗⬆️','🚀⬆️','🚀🏠'],a:2},{txt:'Ferme la porte à clé en partant.',opts:['🚪🔓','🪟🔒','🚪🚶','🚪🔒'],a:3},
  {txt:'Mets ton casque avant de sortir sur la Lune.',opts:['🧑‍🚀','🧑','👒','🧢'],a:0},{txt:'Range les crayons dans la trousse.',opts:['✏️📚','✏️👝','🍴👝','✏️🗑️'],a:1}]},
 {name:'Pièges et devinettes',lv:'CE2',items:[
  {txt:'Trouve le seul animal qui ne vit pas dans l’eau.',opts:['🐟','🐙','🐄','🐬'],a:2},{txt:'D’abord tu manges, ensuite tu dors. Que fais-tu en premier ?',opts:['🍽️','🛏️','🚿','📺'],a:0},
  {txt:'La fusée part après la voiture et avant le vélo. Qui part en deuxième ?',opts:['🚗','🚲','🚌','🚀'],a:3},{txt:'Je suis ronde, je brille la nuit et je ne suis pas une étoile. Qui suis-je ?',opts:['⭐','🌕','☀️','💡'],a:1},
  {txt:'J’ai des plumes et je ne chante pas : je hulule la nuit. Qui suis-je ?',opts:['🐦','🦋','✈️','🦉'],a:3},{txt:'Il y a trois pommes. Tu en manges une. Combien en reste-t-il ?',opts:['🍎','🍎🍎','🍎🍎🍎','🍎🍎🍎🍎'],a:1},
  {txt:'Prends seulement ce qui est froid.',opts:['🔥','☕','🧊','☀️'],a:2},{txt:'Quel objet ne sert pas à écrire ?',opts:['🥄','✏️','🖊️','🖍️'],a:0},
  {txt:'Tous les fruits sauf un sont jaunes. Lequel n’est pas jaune ?',opts:['🍌','🍋','🍐','🍇'],a:3},{txt:'Le robot est plus petit que la fusée mais plus grand que la souris. Qui est le plus petit ?',opts:['🤖','🐭','🚀','🏠'],a:1}]},
 {name:'Petits textes',lv:'CM1 · CM2',text:true,items:[
  {txt:'Sur la Lune, il n’y a pas d’air. Le son ne peut donc pas voyager. Que se passe-t-il si un astronaute crie dehors ?',opts:['Personne ne l’entend','L’écho dure longtemps','Le son va très vite','Le sol se met à trembler'],a:0},
  {txt:'Léa a mis son scaphandre, a vérifié son oxygène, puis a ouvert le sas. Qu’a-t-elle fait en dernier ?',opts:['Mettre son scaphandre','Ouvrir le sas','Vérifier l’oxygène','Fermer le sas'],a:1},
  {txt:'La Terre met un jour pour tourner sur elle-même et un an pour faire le tour du Soleil. Combien de temps dure un tour du Soleil ?',opts:['Un jour','Un mois','Un an','Une heure'],a:2},
  {txt:'Tom pensait que la Lune brillait toute seule. En fait, elle renvoie la lumière du Soleil. Qu’a appris Tom ?',opts:['La Lune fabrique sa lumière','Le Soleil tourne autour de la Lune','La Lune brille seulement le jour','La Lune renvoie la lumière du Soleil'],a:3},
  {txt:'Le robot Pixel avance de 3 cases, tourne à droite, puis avance de 2 cases. Combien de cases a-t-il parcourues ?',opts:['5 cases','3 cases','2 cases','6 cases'],a:0},
  {txt:'Malgré la nuit, Sam voyait très bien le sentier, car la pleine lune l’éclairait. Pourquoi Sam voyait-il le sentier ?',opts:['Il avait une lampe','La pleine lune l’éclairait','Il faisait jour','Le sentier brillait'],a:1},
  {txt:'Les empreintes laissées sur la Lune en 1969 sont toujours là, car aucun vent ne les efface. Pourquoi restent-elles ?',opts:['Elles sont gelées','Quelqu’un les protège','Il n’y a pas de vent','Le sol est en béton'],a:2},
  {txt:'Nina range ses jouets avant de goûter, mais après avoir fini ses devoirs. Que fait-elle en premier ?',opts:['Ranger ses jouets','Goûter','Jouer dehors','Ses devoirs'],a:3}]}
];
const RADIO_START={5:0,6:1,7:2,8:2,9:3,10:4,11:4};
