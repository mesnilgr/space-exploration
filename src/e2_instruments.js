/* ================= LA BOÎTE À MESURES, SUITE : QUATRE INSTRUMENTS =================
   le compteur (la place des chiffres : dizaines, centaines, ×10, ×100, ×1 000, les nombres à virgule), le diagramme (des barres et des tableaux),
   le calendrier (la semaine, le mois, les mois de l'année, puis les années, les siècles et les millions d'années sur une frise) et le partage
   (partager entre amis, moitié, quart, tiers, lire une fraction, la fraction d'un nombre, les dixièmes).
   Même contrat que les cinq premiers instruments (src/e1_mesures.js) : MES_GEN.<id>(marche) rend {txt, say, ans, full, svg, aide, opts?, dec?},
   une marche par niveau de la grande section (0) au CM2 (5). La réponse se tape au pavé ; le dessin aide après une première erreur.
   Les noms sont neutres exprès : dans l'histoire, « la Lunette » (jour 117) et « la frise du temps » (jour 137) sont des cadeaux de créatures,
   qui se servent des questions du compteur et du calendrier.
   Les dates de la frise viennent de pages ouvertes le 28 décembre 2026 (README, « La boîte à mesures »). */
MES.push('compteur','diagramme','calendrier','partage');
Object.assign(MES_NOM,{compteur:['🧮','Le compteur'],diagramme:['📊','Le diagramme'],calendrier:['📅','Le calendrier'],partage:['🍰','Le partage']});
Object.assign(MES_NIV,{
 compteur:['La boîte de dix','Dizaines et unités','Les centaines','Multiplier par 10 et par 100','Diviser par 10, multiplier par 1 000','Les nombres à virgule et les zéros'],
 diagramme:['Compter les cases','Lire une barre, lire une case','Comparer deux barres','De 5 en 5, et le total','Entre deux traits, et la case qui manque','Les grands nombres, et « combien de fois plus »'],
 calendrier:['Les jours de la semaine','Le calendrier du mois','Les mois de l’année','Lire une année sur la frise','Les siècles','Les millions d’années'],
 partage:['Partager entre amis','La moitié','Le quart et le tiers','Lire une fraction','La fraction d’un nombre','Les dixièmes et la virgule']});
// des réponses à proposer après deux erreurs : des nombres positifs, tous différents, jamais la bonne réponse
const mesOpts=(ans,L)=>[...new Set(L.map(mesR))].filter(v=>v>0&&v!==ans&&Number.isFinite(v)&&(Number.isInteger(v)||!Number.isInteger(ans)));

/* ---------- Le compteur : les dessins ---------- */
// la boîte de dix : n jetons posés ; aide : 'pleins' ou 'vides', les cases à compter sont numérotées
function mesDixSVG(n,aide){
 let s='<svg class="mesv large" viewBox="0 0 300 132" role="img" aria-label="Une boîte de dix cases"><rect x="12" y="10" width="276" height="112" rx="12" fill="#3b2f7a"/>';
 for(let i=0;i<10;i++){const cx=42+(i%5)*54,cy=39+Math.floor(i/5)*54,plein=i<n;
  s+=`<rect x="${cx-25}" y="${cy-25}" width="50" height="50" rx="8" fill="${plein?'#fffaf0':'#e9e2ff'}"/>`;
  if(plein)s+=`<circle cx="${cx}" cy="${cy}" r="18" fill="#ffc23d" stroke="#d9a520" stroke-width="3"/>`;
  if(aide==='pleins'&&plein)s+=`<text x="${cx}" y="${cy}" dy=".35em" text-anchor="middle" font-size="19" font-weight="700" fill="#5a3a00">${i+1}</text>`;
  if(aide==='vides'&&!plein)s+=`<text x="${cx}" y="${cy}" dy=".35em" text-anchor="middle" font-size="19" font-weight="700" fill="#e0457b">${i-n+1}</text>`}
 return s+'</svg>'}
// des cubes : c plaques de cent, d barres de dix, u cubes seuls ; aide : le compte de chaque groupe, écrit dessous
function mesCubesSVG(c,d,u,aide){const k=c?8:9,H=10*k,cols=Math.ceil(u/5),W=c*(H+6)+d*(k+4)+(u?cols*(k+3)+6:0),VW=Math.max(W+40,c?270:200);let x=mesR((VW-W)/2);
 const lignes=(x0,nx)=>{let p='';for(let i=1;i<nx;i++)p+=`M${mesR(x0+i*k)} 8V${8+H}`;for(let j=1;j<10;j++)p+=`M${x0} ${8+j*k}H${mesR(x0+nx*k)}`;return p};
 let s=`<svg class="mesv large" viewBox="0 0 ${VW} ${H+40}" role="img" aria-label="Des cubes : des plaques de cent, des barres de dix et des cubes seuls">`;
 for(let i=0;i<c;i++){s+=`<rect x="${x}" y="8" width="${H}" height="${H}" rx="3" fill="#8fd3ff" stroke="#1d7fd1" stroke-width="2"/><path d="${lignes(x,10)}" fill="none" stroke="#1d7fd1" stroke-width="1" opacity=".55"/>`;x=mesR(x+H+6)}
 for(let i=0;i<d;i++){s+=`<rect x="${x}" y="8" width="${k}" height="${H}" rx="2" fill="#ffd166" stroke="#d9a520" stroke-width="2"/><path d="${lignes(x,1)}" fill="none" stroke="#d9a520" stroke-width="1"/>`;x=mesR(x+k+4)}
 x=mesR(x+6);for(let i=0;i<u;i++)s+=`<rect x="${mesR(x+Math.floor(i/5)*(k+3))}" y="${8+H-k-(i%5)*(k+3)}" width="${k}" height="${k}" rx="2" fill="#ff9ab8" stroke="#e0457b" stroke-width="2"/>`;
 if(aide){const P=[];if(c)P.push(mesPl(c,'centaine'));if(d)P.push(mesPl(d,'dizaine'));if(u)P.push(mesPl(u,'unité'));
  s+=`<text x="${VW/2}" y="${H+29}" text-anchor="middle" font-size="15" font-weight="700" fill="#e0457b">${P.length>2?P[0]+', '+P[1]+' et '+P[2]:P.join(' et ')}</text>`}
 return s+'</svg>'}
// le tableau des nombres : les chiffres de a glissent de k colonnes (k > 0 : vers la gauche, on multiplie ; k < 0 : vers la droite, on divise).
// o.badge : ce qui est écrit entre les deux lignes (sinon « × 10 ») ; o.aide : les chiffres arrivés à leur place, et en pointillés les cases où il faut un zéro
function mesGlisseSVG(a,k,o){o=o||{};const r=mesR(a*Math.pow(10,k)),N=Number.isInteger(a)&&Number.isInteger(r)?4:5,W=60,X0=(336-N*W)/2;
 const NOMS=['milliers','centaines','dizaines','unités','dixièmes'],cx=i=>X0+i*W+W/2;
 const D=v=>{const t=Math.round(v*10);return[0,1,2,3,4].map(i=>Math.floor(t/Math.pow(10,4-i))%10)};
 // les chiffres qu'on écrit : à partir du premier qui n'est pas zéro, le zéro des unités d'un nombre plus petit que 1, et le dixième s'il y en a un
 const vus=d=>{let p=d.findIndex(x=>x>0);if(p<0||p>3)p=3;return d.map((x,i)=>i<=3?i>=p:x>0)};
 const dA=D(a),vA=vus(dA),dR=D(r),vR=vus(dR),f=Math.pow(10,Math.abs(k));
 let s='<svg class="mesv large" viewBox="0 0 336 148" role="img" aria-label="Le tableau des nombres : milliers, centaines, dizaines, unités">';
 for(let i=0;i<N;i++){const x=X0+i*W;
  s+=`<rect x="${x}" y="6" width="${W}" height="24" fill="${i===3?'#ffd3e2':i===4?'#d6f3ff':'#e9e2ff'}" stroke="#3b2f7a" stroke-width="2"/><text x="${cx(i)}" y="18" dy=".35em" text-anchor="middle" font-size="11.5" font-weight="700" fill="#26214d">${NOMS[i]}</text>`;
  s+=`<rect x="${x}" y="30" width="${W}" height="44" fill="#fffaf0" stroke="#3b2f7a" stroke-width="2"/><rect x="${x}" y="100" width="${W}" height="42" fill="#fff" stroke="#3b2f7a" stroke-width="2"/>`;
  if(vA[i])s+=`<text x="${cx(i)}" y="52" dy=".35em" text-anchor="middle" font-size="30" font-weight="700" fill="#26214d">${dA[i]}</text>`}
 if(vA[4])s+=`<text x="${X0+4*W}" y="66" text-anchor="middle" font-size="40" font-weight="700" fill="#e0457b">,</text>`;
  if(o.aide){for(let j=0;j<N;j++){if(!vR[j])continue;const src=j+k,x=X0+j*W;
   if(src>=0&&src<=4&&vA[src])s+=`<line x1="${cx(src)}" y1="72" x2="${cx(j)}" y2="102" stroke="#ff6f9f" stroke-width="2.5" stroke-dasharray="5 4" stroke-linecap="round"/><text x="${cx(j)}" y="121" dy=".35em" text-anchor="middle" font-size="30" font-weight="700" fill="#e0457b">${dR[j]}</text>`;
   else s+=`<rect x="${x+9}" y="106" width="${W-18}" height="30" rx="6" fill="#ffd3e2" stroke="#e0457b" stroke-width="2.5" stroke-dasharray="6 4"/>`}
  if(vR[4])s+=`<text x="${X0+4*W}" y="134" text-anchor="middle" font-size="40" font-weight="700" fill="#e0457b">,</text>`}
 return s+`<text x="168" y="87" dy=".35em" text-anchor="middle" font-size="16" font-weight="700" fill="#3b2f7a" stroke="#fff" stroke-width="5" paint-order="stroke" stroke-linejoin="round">🧮 ${o.badge||`${k>0?'×':'÷'} ${f===1000?'1 000':f}`}</text></svg>`}
// un grand nombre : un 1 suivi de z zéros, par paquets de trois ; aide : les zéros numérotés
function mesZerosSVG(z,aide){const pos=[];let x=0;for(let i=0;i<=z;i++){if(i&&(z-i+1)%3===0)x+=10;pos.push(x);x+=26}const x0=mesR((336-x)/2);
 let s='<svg class="mesv large" viewBox="0 0 336 96" role="img" aria-label="Un grand nombre : un 1 suivi de zéros">';
 pos.forEach((p,i)=>{const X=mesR(x0+p);
  s+=`<rect x="${X}" y="14" width="24" height="44" rx="6" fill="${i?'#fffaf0':'#ffe08a'}" stroke="#3b2f7a" stroke-width="2"/><text x="${X+12}" y="36" dy=".35em" text-anchor="middle" font-size="28" font-weight="700" fill="#26214d">${i?0:1}</text>`;
  if(aide&&i)s+=`<text x="${X+12}" y="78" text-anchor="middle" font-size="14" font-weight="700" fill="#e0457b">${i}</text>`});
 return s+'</svg>'}

/* ---------- Le diagramme : les dessins ---------- */
// des séries à compter. Une catégorie : [emoji (ou '' : un cristal dessiné), un seul, plusieurs, couleur, mot court écrit à l'écran]
const MES_SERIES=[
 {tout:'de cristaux',cat:[['','cristal rouge','cristaux rouges','#e8413c','Rouges'],['','cristal bleu','cristaux bleus','#2f8fe0','Bleus'],['','cristal vert','cristaux verts','#3fae5a','Verts'],['','cristal jaune','cristaux jaunes','#f2b90c','Jaunes']]},
 {tout:'d’animaux',cat:[['🐱','chat','chats','#f08a3c','Chats'],['🐶','chien','chiens','#a9744f','Chiens'],['🐰','lapin','lapins','#9a8fbf','Lapins'],['🐔','poule','poules','#e0457b','Poules']]},
 {tout:'de fruits',cat:[['🍎','pomme','pommes','#e8413c','Pommes'],['🍌','banane','bananes','#f2b90c','Bananes'],['🍓','fraise','fraises','#e0457b','Fraises'],['🍐','poire','poires','#7fbf3f','Poires']]}];
const MES_AMIS=['Bip','Pip','Aube'];
const mesNb=(v,c)=>`${v} ${v>1?c[2]:c[1]}`;
const mesIcone=(c,x,y,t)=>c[0]?`<text x="${x}" y="${y}" dy=".35em" text-anchor="middle" font-size="${t}">${c[0]}</text>`:`<path d="M${x} ${mesR(y-t/2)} L${mesR(x+t*.42)} ${y} L${x} ${mesR(y+t/2)} L${mesR(x-t*.42)} ${y} Z" fill="${c[3]}" stroke="#3b2f7a" stroke-width="1.5" stroke-linejoin="round"/>`;
// des barres : V = [[valeur, catégorie]…] ; o : {max, pas : un trait tous les…, lab : un nombre tous les…, cases : des cases à compter, sansNombres, aide : [numéros des barres à lire]}
function mesBarresSVG(V,o){const n=V.length,Y0=184,HP=150,y=v=>mesR(Y0-v/o.max*HP),bw=n>3?36:44,gap=(196-n*bw)/(n+1),aide=o.aide||[];
 let s='<svg class="mesv" viewBox="0 0 260 226" role="img" aria-label="Un diagramme en barres">';
 for(let i=0;i*o.pas<=o.max;i++){const v=i*o.pas,gros=v%o.lab===0;
  s+=`<line x1="52" y1="${y(v)}" x2="252" y2="${y(v)}" stroke="${gros?'#b9a7e6':'#e4dcf7'}" stroke-width="${gros?1.6:1}"/>`;
  if(gros&&!o.sansNombres)s+=`<text x="46" y="${y(v)}" dy=".35em" text-anchor="end" font-size="${o.max>=100?11.5:13}" font-weight="700" fill="#26214d">${v}</text>`}
 V.forEach(([v,c],i)=>{const x=mesR(54+gap+i*(bw+gap)),xc=mesR(x+bw/2),h1=HP/o.max;
  if(o.cases)for(let j=0;j<v;j++){s+=`<rect x="${x}" y="${mesR(y(j+1)+1)}" width="${bw}" height="${mesR(h1-2)}" rx="4" fill="${c[3]}"/>`;
   if(aide.includes(i))s+=`<text x="${xc}" y="${mesR(y(j+1)+h1/2)}" dy=".35em" text-anchor="middle" font-size="${Math.min(15,mesR(h1-3))}" font-weight="700" fill="#fff">${j+1}</text>`}
  else{s+=`<rect x="${x}" y="${y(v)}" width="${bw}" height="${mesR(Y0-y(v))}" rx="3" fill="${c[3]}"/>`;
   if(aide.includes(i))s+=`<line x1="40" y1="${y(v)}" x2="${mesR(x+bw)}" y2="${y(v)}" stroke="#e0457b" stroke-width="2.5" stroke-dasharray="6 4"/>`}
  s+=mesIcone(c,xc,203,20)});
 return s+`<path d="M52 26 V${Y0} H254" fill="none" stroke="#3b2f7a" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`}
// un tableau : L = les noms des lignes ; C = les catégories des colonnes ; T[i][j] = un nombre, ou null pour la case « ? » ;
// o.tot : les totaux des lignes (une colonne « Total » de plus) ; o.vise : les cases entourées [[i,j]…] ; o.calcul : le calcul écrit dessous
function mesTableSVG(L,C,T,o){o=o||{};const nc=C.length+(o.tot?1:0),cw=mesR(236/nc),H=44+L.length*36+30,X=j=>mesR(92+j*cw),Y=i=>44+i*36;
 let s=`<svg class="mesv large" viewBox="0 0 336 ${H}" role="img" aria-label="Un tableau à double entrée">`;
 const boite=(x,y,w,f)=>`<rect x="${x}" y="${y}" width="${w}" height="36" fill="${f}" stroke="#3b2f7a" stroke-width="2"/>`;
 C.forEach((c,j)=>{s+=boite(X(j),8,cw,'#e9e2ff')+mesIcone(c,mesR(X(j)+cw/2),26,19)});
 if(o.tot)s+=boite(X(C.length),8,cw,'#d6f3ff')+`<text x="${mesR(X(C.length)+cw/2)}" y="26" dy=".35em" text-anchor="middle" font-size="13" font-weight="700" fill="#26214d">Total</text>`;
 L.forEach((nom,i)=>{s+=boite(8,Y(i),84,'#fff3d6')+`<text x="50" y="${Y(i)+18}" dy=".35em" text-anchor="middle" font-size="15" font-weight="700" fill="#5a3a00">${nom}</text>`;
  T[i].forEach((v,j)=>{s+=boite(X(j),Y(i),cw,v===null?'#ffd3e2':'#fffaf0')+`<text x="${mesR(X(j)+cw/2)}" y="${Y(i)+18}" dy=".35em" text-anchor="middle" font-size="19" font-weight="700" fill="${v===null?'#e0457b':'#26214d'}">${v===null?'?':v}</text>`});
  if(o.tot)s+=boite(X(C.length),Y(i),cw,'#eefaff')+`<text x="${mesR(X(C.length)+cw/2)}" y="${Y(i)+18}" dy=".35em" text-anchor="middle" font-size="19" font-weight="700" fill="#1d7fd1">${o.tot[i]}</text>`});
 for(const[i,j]of o.vise||[])s+=`<rect x="${mesR(X(j)+2.5)}" y="${Y(i)+2.5}" width="${mesR(cw-5)}" height="31" rx="5" fill="none" stroke="#e0457b" stroke-width="3.5"/>`;
 if(o.calcul)s+=`<text x="168" y="${H-9}" text-anchor="middle" font-size="18" font-weight="700" fill="#e0457b">${o.calcul}</text>`;
 return s+'</svg>'}

/* ---------- Le calendrier : les dessins ---------- */
const MES_JOURS=['lundi','mardi','mercredi','jeudi','vendredi','samedi','dimanche'];
const MES_MOIS=['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'];
const MES_MOIS_COURT=['janv.','févr.','mars','avril','mai','juin','juil.','août','sept.','oct.','nov.','déc.'];
const mesDe=mot=>(/^[aeiouéèo]/.test(mot)?'d’':'de ')+mot;
const mesMaj=t=>t.charAt(0).toUpperCase()+t.slice(1);
// la semaine : a = aujourd'hui (0 : lundi), b = le jour de la fête ; aide : les sauts numérotés
function mesSemaineSVG(a,b,aide){
 let s='<svg class="mesv large" viewBox="0 0 336 118" role="img" aria-label="Les sept jours de la semaine">';
 for(let i=0;i<7;i++){const x=7+i*46,f=i===a?'#ffe08a':i===b?'#ffd3e2':'#fffaf0',t=i===a?'#d9a520':i===b?'#e0457b':'#b9a7e6';
  s+=`<rect x="${x}" y="36" width="42" height="42" rx="9" fill="${f}" stroke="${t}" stroke-width="${i===a||i===b?3.5:2}"/><text x="${x+21}" y="57" dy=".35em" text-anchor="middle" font-size="13" font-weight="700" fill="#26214d">${MES_JOURS[i].slice(0,3)}.</text>`;
  if(i===a||i===b)s+=`<text x="${x+21}" y="26" text-anchor="middle" font-size="22">${i===a?'🤖':'🎉'}</text>`;
  if(aide&&i>a&&i<=b)s+=`<path d="M${x-25} 82 Q${x-2} 100 ${x+21} 82" fill="none" stroke="#e0457b" stroke-width="2.5" stroke-linecap="round"/><text x="${x-2}" y="112" text-anchor="middle" font-size="14" font-weight="700" fill="#e0457b">${i-a}</text>`}
 return s+'</svg>'}
// l'année du calendrier : celle du jour où l'on joue, pour que ce soit le même que celui de la maison
const mesAn=()=>{const a=+String(today()).slice(0,4);return a>=2020&&a<=2100?a:2027};
// le calendrier d'un mois (m : 0 pour janvier) de l'année an ; j : le jour d'aujourd'hui, colorié ; cible : le jour à trouver, entouré de pointillés (aide)
function mesCalendrierSVG(an,m,j,cible){const d0=(new Date(an,m,1).getDay()+6)%7,nb=new Date(an,m+1,0).getDate(),rangs=Math.ceil((d0+nb)/7);
 let s=`<svg class="mesv" viewBox="0 0 300 ${58+rangs*30}" role="img" aria-label="Le calendrier du mois"><rect x="8" y="4" width="284" height="${50+rangs*30}" rx="12" fill="#fffaf0" stroke="#3b2f7a" stroke-width="3"/>`;
 s+=`<text x="150" y="23" text-anchor="middle" font-size="16" font-weight="700" fill="#3b2f7a">${MES_MOIS[m]} ${an}</text>`;
 'LMMJVSD'.split('').forEach((c,i)=>{s+=`<text x="${30+i*40}" y="44" text-anchor="middle" font-size="13" font-weight="700" fill="${i>4?'#e0457b':'#5d5285'}">${c}</text>`});
 for(let n=1;n<=nb;n++){const p=d0+n-1,x=30+(p%7)*40,y=65+Math.floor(p/7)*30;
  if(n===j)s+=`<rect x="${x-17}" y="${y-13}" width="34" height="26" rx="8" fill="#ffc23d" stroke="#d9a520" stroke-width="2"/>`;
  if(n===cible)s+=`<rect x="${x-17}" y="${y-13}" width="34" height="26" rx="8" fill="#ffd3e2" stroke="#e0457b" stroke-width="2.5" stroke-dasharray="5 3"/>`;
  s+=`<text x="${x}" y="${y}" dy=".35em" text-anchor="middle" font-size="15" font-weight="700" fill="#26214d">${n}</text>`}
 return s+'</svg>'}
// les douze mois sur deux rangées ; a : le mois colorié, b : le mois de la fête (ou -1) ; sous : ce qui est écrit en petit sous chaque nom (aide), une fonction du numéro du mois
function mesAnneeSVG(a,b,sous){
 let s='<svg class="mesv large" viewBox="0 0 336 124" role="img" aria-label="Les douze mois de l’année">';
 for(let i=0;i<12;i++){const x=6+(i%6)*54,y=i<6?10:66,f=i===a?'#ffe08a':i===b?'#ffd3e2':'#fffaf0',t=i===a?'#d9a520':i===b?'#e0457b':'#b9a7e6',p=sous?sous(i):'';
  s+=`<rect x="${x}" y="${y}" width="52" height="48" rx="9" fill="${f}" stroke="${t}" stroke-width="${i===a||i===b?3.5:2}"/><text x="${x+26}" y="${y+(sous?19:25)}" dy=".35em" text-anchor="middle" font-size="13.5" font-weight="700" fill="#26214d">${MES_MOIS_COURT[i]}</text>`;
  if(p!=='')s+=`<text x="${x+26}" y="${y+37}" dy=".35em" text-anchor="middle" font-size="14" font-weight="700" fill="#e0457b">${p}</text>`}
 return s+'</svg>'}
// une frise : de t0 (à gauche) à t1 (à droite) ; pas : un petit trait tous les… ; lab : un nombre tous les… ; P = [[t, emoji]…] les repères ;
// o.titre : écrit au-dessus ; o.fin : le mot écrit à la place du dernier nombre ; o.compte : (aide) les petits traits à compter jusqu'au premier repère, en rose ;
// o.dates : (aide) l'année écrite sous chaque repère ; o.bande : [de, à, texte] (aide) un morceau de frise colorié
function mesFriseSVG(t0,t1,pas,lab,P,o){o=o||{};const sens=t1>t0?1:-1,x=t=>mesR(20+(t-t0)/(t1-t0)*296),nt=Math.round(Math.abs(t1-t0)/pas);
 let s='<svg class="mesv large" viewBox="0 0 336 132" role="img" aria-label="Une frise du temps">';
 if(o.titre)s+=`<text x="168" y="13" text-anchor="middle" font-size="12" font-weight="700" fill="#5d5285">${o.titre}</text>`;
 if(o.bande)s+=`<rect x="${Math.min(x(o.bande[0]),x(o.bande[1]))}" y="64" width="${mesR(Math.abs(x(o.bande[1])-x(o.bande[0])))}" height="32" rx="5" fill="#ffd3e2"/><text x="${mesR((x(o.bande[0])+x(o.bande[1]))/2)}" y="126" text-anchor="middle" font-size="13" font-weight="700" fill="#e0457b">${o.bande[2]}</text>`;
 s+='<line x1="12" y1="80" x2="324" y2="80" stroke="#3b2f7a" stroke-width="4" stroke-linecap="round"/>';
 for(let i=0;i<=nt;i++){const t=t0+sens*i*pas,gros=t%lab===0,moyen=!gros&&t%(lab/2)===0,rose=o.compte!==undefined&&P[0]&&(t-o.compte)*sens>0&&(t-P[0][0])*sens<=0;
  s+=`<line x1="${x(t)}" y1="${gros?65:moyen?70:75}" x2="${x(t)}" y2="${gros?95:moyen?90:85}" stroke="${rose?'#e0457b':'#3b2f7a'}" stroke-width="${rose?2.6:gros?3:moyen?2:1.3}" stroke-linecap="round"/>`;
  if(gros)s+=`<text x="${x(t)}" y="110" text-anchor="middle" font-size="12.5" font-weight="700" fill="#26214d">${o.fin&&i===nt?o.fin:t}</text>`}
 P.forEach(([t,e],i)=>{s+=`<line x1="${x(t)}" y1="48" x2="${x(t)}" y2="80" stroke="#1d7fd1" stroke-width="2.5" stroke-linecap="round"/><circle cx="${x(t)}" cy="80" r="4.5" fill="#1d7fd1"/><text x="${x(t)}" y="40" text-anchor="middle" font-size="22">${e}</text>`;
  if(o.compte!==undefined&&!i)s+=`<line x1="${x(t)}" y1="82" x2="${x(t)}" y2="122" stroke="#e0457b" stroke-width="2.5" stroke-dasharray="5 4" stroke-linecap="round"/>`;
  if(o.dates)s+=`<text x="${x(t)}" y="126" text-anchor="middle" font-size="13" font-weight="700" fill="#e0457b">${t}</text>`});
 return s+'</svg>'}
// l'histoire de l'espace : [année, emoji, ce qui se passe]. Pages ouvertes le 28 décembre 2026 (voir README).
const MES_ESPACE=[
 [1610,'🪐','Galilée voit les lunes de Jupiter'],[1781,'🔭','On découvre Uranus'],[1846,'🔵','On découvre Neptune'],[1930,'❄️','On découvre Pluton'],
 [1957,'🛰️','Spoutnik, le premier satellite, part'],[1961,'🌍','Gagarine fait le tour de la Terre'],[1969,'🌙','On marche sur la Lune'],[1977,'📡','Les sondes Voyager partent'],
 [1981,'🚀','La première navette décolle'],[1990,'🔭','Le télescope Hubble part'],[1997,'🚙','Un petit robot roule sur Mars'],[2000,'🏠','On habite la Station spatiale'],
 [2012,'🤖','Curiosity se pose sur Mars'],[2014,'☄️','Philae se pose sur une comète'],[2015,'💙','New Horizons survole Pluton'],[2019,'⚫','On voit la première image d’un trou noir'],[2021,'🚁','Un hélicoptère vole sur Mars']];
// la Terre d'autrefois : [il y a … millions d'années, emoji, nom]
const MES_JADIS=[[375,'🐟','Le Tiktaalik'],[335,'🌍','La Pangée'],[300,'🦟','La libellule géante'],[150,'🦕','Le stégosaure'],[66,'☄️','L’astéroïde']];

/* ---------- Le partage : les dessins ---------- */
// n biscuits à partager entre k assiettes ; aide : les biscuits sont déjà posés dans les assiettes
function mesBiscuitsSVG(n,k,aide){const par=n/k,biscuit=(x,y,r)=>`<circle cx="${mesR(x)}" cy="${y}" r="${r}" fill="#d9a05b" stroke="#8a5a2b" stroke-width="2.5"/><circle cx="${mesR(x-r*.3)}" cy="${mesR(y-r*.2)}" r="${mesR(r*.17)}" fill="#5a3a00"/><circle cx="${mesR(x+r*.35)}" cy="${mesR(y+r*.25)}" r="${mesR(r*.17)}" fill="#5a3a00"/>`;
 let s='<svg class="mesv large" viewBox="0 0 336 168" role="img" aria-label="Des biscuits à partager dans des assiettes">';
 if(!aide)for(let i=0;i<n;i++){const r1=Math.min(n,5),rang=i<r1?0:1,nb=rang?n-r1:r1,j=rang?i-r1:i;s+=biscuit(168+(j-(nb-1)/2)*38,(n>5?22:40)+rang*36,15)}
 for(let a=0;a<k;a++){const X=336*(a+.5)/k;
  s+=`<ellipse cx="${mesR(X)}" cy="132" rx="${k>2?52:70}" ry="22" fill="#fff" stroke="#3b2f7a" stroke-width="3"/><ellipse cx="${mesR(X)}" cy="130" rx="${k>2?38:54}" ry="13" fill="#f1ecff"/>`;
  if(aide)for(let i=0;i<par;i++)s+=biscuit(X+(i-(par-1)/2)*(k>2?27:26),118,12)}
 return s+'</svg>'}
// une tablette de r rangées et c colonnes ; part : (aide) la première rangée est coloriée, et un pointillé la sépare du reste
function mesTabletteSVG(r,c,part){const S=Math.min(30,Math.floor(300/c)),VW=Math.max(c*S+40,170),x0=mesR((VW-c*S)/2),H=r*S+20;
 let s=`<svg class="mesv large" viewBox="0 0 ${VW} ${H}" role="img" aria-label="Une tablette de chocolat à partager"><rect x="${mesR(x0-5)}" y="5" width="${c*S+10}" height="${r*S+10}" rx="9" fill="#5a3a00"/>`;
 for(let i=0;i<r;i++)for(let j=0;j<c;j++)s+=`<rect x="${mesR(x0+j*S+2)}" y="${10+i*S+2}" width="${S-4}" height="${S-4}" rx="5" fill="${part&&i===0?'#ff9ab8':'#a9744f'}"/>`;
 if(part)s+=`<line x1="${mesR(x0-9)}" y1="${10+S}" x2="${mesR(x0+c*S+9)}" y2="${10+S}" stroke="#e0457b" stroke-width="3" stroke-dasharray="7 4" stroke-linecap="round"/>`;
 return s+'</svg>'}
// un gâteau rond coupé en n parts égales, k coloriées ; num : (aide) 'k' numérote les parts coloriées, 'n' numérote toutes les parts
function mesDisqueSVG(n,k,num){const pt=(a,r)=>[mesR(120+r*Math.sin(a)),mesR(120-r*Math.cos(a))];
 let s='<svg class="mesv" viewBox="0 0 240 240" role="img" aria-label="Un gâteau coupé en parts égales">';
 for(let i=0;i<n;i++){const a0=i*2*Math.PI/n,a1=(i+1)*2*Math.PI/n,[x0,y0]=pt(a0,104),[x1,y1]=pt(a1,104),[tx,ty]=pt((a0+a1)/2,66);
  s+=`<path d="M120 120 L${x0} ${y0} A104 104 0 0 1 ${x1} ${y1} Z" fill="${i<k?'#ff9ab8':'#fffaf0'}" stroke="#3b2f7a" stroke-width="3" stroke-linejoin="round"/>`;
  if(num==='n'||num==='k'&&i<k)s+=`<text x="${tx}" y="${ty}" dy=".35em" text-anchor="middle" font-size="${n>6?19:23}" font-weight="700" fill="${i<k?'#fff':'#e0457b'}">${i+1}</text>`}
 return s+'</svg>'}
// une bande de n cases égales, k coloriées, qui vaut « total » en tout ; une : (aide) ce que vaut une case, écrit dans chacune
function mesBandeSVG(n,k,total,une){const w=300/n;
 let s=`<svg class="mesv large" viewBox="0 0 336 118" role="img" aria-label="Une bande partagée en parts égales"><path d="M18 30 V22 H318 V30" fill="none" stroke="#3b2f7a" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><text x="168" y="15" text-anchor="middle" font-size="16" font-weight="700" fill="#3b2f7a">${total} en tout</text>`;
 for(let i=0;i<n;i++){s+=`<rect x="${mesR(18+i*w)}" y="38" width="${mesR(w)}" height="40" fill="${i<k?'#ff9ab8':'#fffaf0'}" stroke="#3b2f7a" stroke-width="2.5"/>`;
  if(une)s+=`<text x="${mesR(18+(i+.5)*w)}" y="58" dy=".35em" text-anchor="middle" font-size="${n>8?14:17}" font-weight="700" fill="${i<k?'#fff':'#9a8fbf'}">${une}</text>`}
 return s+`<path d="M18 86 V94 H${mesR(18+k*w)} V86" fill="none" stroke="#e0457b" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><text x="${mesR(18+k*w/2)}" y="112" text-anchor="middle" font-size="17" font-weight="700" fill="#e0457b">?</text></svg>`}
// une droite graduée de 0 à 2, un trait tous les dixièmes ; v : là où pointe la flèche ; aide : les dixièmes à compter depuis le nombre entier, en rose
function mesDroiteSVG(v,aide){const x=t=>mesR(18+t*150),e=Math.floor(v+1e-9);
 let s='<svg class="mesv large" viewBox="0 0 336 112" role="img" aria-label="Une droite graduée en dixièmes"><line x1="10" y1="62" x2="326" y2="62" stroke="#3b2f7a" stroke-width="4" stroke-linecap="round"/>';
 for(let i=0;i<=20;i++){const t=i/10,gros=i%10===0,moyen=i%5===0,rose=aide&&t>e+1e-9&&t<=v+1e-9;
  s+=`<line x1="${x(t)}" y1="${gros?46:moyen?51:55}" x2="${x(t)}" y2="${gros?78:moyen?73:69}" stroke="${rose?'#e0457b':'#3b2f7a'}" stroke-width="${rose?3:gros?3.2:1.5}" stroke-linecap="round"/>`;
  if(gros)s+=`<text x="${x(t)}" y="98" text-anchor="middle" font-size="18" font-weight="700" fill="#26214d">${i/10}</text>`}
 return s+`<path d="M${x(v)} 44 L${mesR(x(v)-9)} 22 L${mesR(x(v)+9)} 22 Z" fill="#ffc23d" stroke="#d9a520" stroke-width="2.5" stroke-linejoin="round"/></svg>`}
const mesFrac=(n,k)=>({2:'demi',3:'tiers',4:'quart',5:'cinquième',6:'sixième',8:'huitième',10:'dixième'})[n]+(k>1&&n!==3?'s':'');

/* ---------- Les questions ---------- */
Object.assign(MES_GEN,{
 compteur(lv){
  const glisse=(a,k)=>{const r=mesR(a*Math.pow(10,k)),f=Math.pow(10,Math.abs(k)),n=Math.abs(k),col=n===1?'d’une colonne':n===2?'de deux colonnes':'de trois colonnes';
   return{txt:`${fr(a)} ${k>0?'×':'÷'} ${f===1000?'1 000':f} = ?`,say:`${fr(a)} ${k>0?'fois':'divisé par'} ${f} ? Les chiffres glissent vers la ${k>0?'gauche':'droite'}.`,ans:r,
    full:`${fr(a)} ${k>0?'fois':'divisé par'} ${f}, ça fait ${fr(r)} : chaque chiffre glisse ${col} vers la ${k>0?'gauche':'droite'}.`,
    svg:mesGlisseSVG(a,k),aide:mesGlisseSVG(a,k,{aide:true}),opts:mesOpts(r,[r*10,r/10,a,r+f,k>0?a*f/10:a/f*10]),...(Number.isInteger(r)?{}:{dec:1})}};
  if(lv<=0){if(Math.random()<.5){const n=rint(3,10);return{txt:'? jetons',say:'Combien de jetons y a-t-il dans la boîte de dix ?',ans:n,full:`Il y a ${n} jetons${n===10?' : la boîte de dix est pleine':''}.`,svg:mesDixSVG(n),aide:mesDixSVG(n,'pleins')}}
   const n=rint(1,9),v=10-n;return{txt:'Cases vides : ?',say:'La boîte a 10 cases. Combien de cases sont encore vides ?',ans:v,full:`${mesPl(n,'jeton')} et ${v} case${v>1?'s':''} vide${v>1?'s':''}, ça fait 10.`,svg:mesDixSVG(n),aide:mesDixSVG(n,'vides')}}
  if(lv===1){const d=rint(1,5),u=rint(0,9),n=10*d+u;
   if(Math.random()<.65)return{txt:'? cubes',say:'Une barre, c’est 10 cubes. Combien de cubes y a-t-il en tout ?',ans:n,full:`${mesPl(d,'barre')} de dix${u?' et '+mesPl(u,'cube'):''}, ça fait ${n}.`,svg:mesCubesSVG(0,d,u),aide:mesCubesSVG(0,d,u,true),opts:mesOpts(n,[10*u+d,n+10,n-10,d+u])};
   return{txt:`Dans ${n} : ? dizaines`,say:`Il y a ${n} cubes. Combien de dizaines, les barres de dix, vois-tu ?`,ans:d,full:`Dans ${n}, il y a ${mesPl(d,'dizaine')}${u?' et '+mesPl(u,'unité'):''}.`,svg:mesCubesSVG(0,d,u),aide:mesCubesSVG(0,d,u,true),opts:mesOpts(d,[u,d+1,d-1,n])}}
  if(lv===2){if(Math.random()<.6){const c=rint(1,2),d=rint(0,9),u=rint(0,9),n=100*c+10*d+u;
    return{txt:'? cubes',say:'Une plaque, c’est 100 cubes, et une barre, c’est 10. Combien de cubes en tout ?',ans:n,full:`${mesPl(c,'centaine')}, ${mesPl(d,'dizaine')} et ${mesPl(u,'unité')} : ${n}.`,svg:mesCubesSVG(c,d,u),aide:mesCubesSVG(c,d,u,true),opts:mesOpts(n,[100*c+10*u+d,n+10,n-10,n+100,c+d+u])}}
   const d=rint(2,9);return{txt:`${d} × 10 = ?`,say:`${d} barres de dix : ${d} fois 10 ?`,ans:10*d,full:`${d} fois 10, ça fait ${10*d} : ${d} dizaines.`,svg:mesCubesSVG(0,d,0),aide:mesCubesSVG(0,d,0,true),opts:mesOpts(10*d,[d,10+d,10*d+10,10*d-10])}}
  if(lv===3){const r=Math.random();return r<.5?glisse(rint(2,99),1):r<.8?glisse(rint(2,40),2):glisse(rint(101,500),1)}
  if(lv===4){const r=Math.random();if(r<.25)return glisse(rint(2,9),3);if(r<.6)return glisse(rint(3,300)*10,-1);if(r<.8)return glisse(rint(2,60)*100,-2);
   const[k1,k2]=pick([[1,1],[1,2],[2,1]]),a=rint(2,9),f=Math.pow(10,k1+k2),p=k=>k===1?'10':'100';
   return{txt:`× ${p(k1)} puis × ${p(k2)} : × ?`,say:`Bip multiplie par ${p(k1)}, puis encore par ${p(k2)}. En tout, il a multiplié par combien ?`,ans:f,full:`Fois ${p(k1)}, puis fois ${p(k2)} : en tout, fois ${f}. ${a} devient ${a*f}.`,
    svg:mesGlisseSVG(a,k1+k2,{badge:`× ${p(k1)}, puis × ${p(k2)}`}),aide:mesGlisseSVG(a,k1+k2,{badge:`× ${p(k1)}, puis × ${p(k2)}`,aide:true}),opts:mesOpts(f,[10,20,100,110,200,1000])}}
  const r=Math.random();
  if(r<.3)return glisse(rint(1,9)+rint(1,9)/10,1);
  if(r<.45)return glisse(rint(1,9)+rint(1,9)/10,2);
  if(r<.7){let n=rint(11,999);if(n%10===0)n+=rint(1,9);return glisse(n,-1)}
  if(r<.85)return glisse(rint(1,9)/10,pick([1,2]));
  const[z,nom]=pick([[3,'mille'],[4,'dix mille'],[5,'cent mille'],[6,'un million'],[7,'dix millions'],[8,'cent millions'],[9,'un milliard']]);
  return{txt:`${mesMaj(nom)} : ? zéros`,say:`Combien de zéros faut-il pour écrire ${nom} en chiffres ?`,ans:z,full:`${mesMaj(nom)} s’écrit avec un 1 et ${z} zéros.`,svg:mesZerosSVG(z),aide:mesZerosSVG(z,true),opts:mesOpts(z,[z-1,z+1,z+2,z-2])}},
 diagramme(lv){
  const S=pick(MES_SERIES),tirer=(n,f)=>{for(;;){const V=shuffle(S.cat).slice(0,n).map(c=>[f(),c]);if(new Set(V.map(v=>v[0])).size===n)return V}};
  // une barre à lire, deux barres à comparer ou à ajouter, toutes les barres à ajouter
  const barres=(V,o,quoi,paire)=>{const B=(txt,say,ans,full,aide,opts)=>({txt,say,ans,full,opts,svg:mesBarresSVG(V,o),aide:mesBarresSVG(V,{...o,aide})});
   const[i,j]=paire||shuffle(V.map((_,x)=>x)),[a,b]=V[i][0]>V[j][0]?[i,j]:[j,i],va=V[a][0],vb=V[b][0],A=V[a][1],Bc=V[b][1];
   if(quoi==='lire'){const[v,c]=V[i];return B(`${c[4]} : ?`,`Regarde le diagramme. Combien de ${c[2]} ?`,v,`Il y a ${mesNb(v,c)}.`,[i],mesOpts(v,[v+o.pas,v-o.pas,...V.map(x=>x[0])]))}
   if(quoi==='ecart')return B(`${A[4]} − ${Bc[4].toLowerCase()} = ?`,`Combien de ${A[2]} de plus que de ${Bc[2]} ?`,va-vb,`${va} moins ${vb}, ça fait ${va-vb} : il y a ${mesNb(va-vb,A)} de plus.`,[a,b],mesOpts(va-vb,[va+vb,va,vb,va-vb+o.pas]));
   if(quoi==='somme')return B(`${A[4]} + ${Bc[4].toLowerCase()} = ?`,`Combien de ${A[2]} et de ${Bc[2]} en tout ?`,va+vb,`${va} plus ${vb}, ça fait ${va+vb}.`,[a,b],mesOpts(va+vb,[va-vb,va,va+vb+o.pas,va+vb-o.pas]));
   if(quoi==='fois')return B(`${A[4]} : ? fois les ${Bc[4].toLowerCase()}`,`Combien de fois plus de ${A[2]} que de ${Bc[2]} ?`,va/vb,`${vb} fois ${va/vb}, ça fait ${va} : il y a ${va/vb} fois plus de ${A[2]}.`,[a,b],mesOpts(va/vb,[va-vb,va/vb+1,va/vb-1,vb]));
   const T=V.reduce((s,v)=>s+v[0],0);return B('En tout : ?',`Combien ${S.tout} en tout ? Ajoute toutes les barres.`,T,`${V.map(v=>v[0]).join(' plus ')}, ça fait ${T}.`,V.map((_,x)=>x),mesOpts(T,[T+o.pas,T-o.pas,T+10,T-10]))};
  // un tableau : une case à lire, une ligne ou une colonne à ajouter, une case à retrouver grâce au total
  const table=(nl,ncol,f,quoi)=>{const C=shuffle(S.cat).slice(0,ncol),L=MES_AMIS.slice(0,nl),T=L.map(()=>C.map(()=>f())),i=rint(0,nl-1),j=rint(0,ncol-1),c=C[j],
    Q=(txt,say,ans,full,o1,o2,opts)=>({txt,say,ans,full,opts,svg:mesTableSVG(L,C,T,o1),aide:mesTableSVG(L,C,T,{...o1,...o2})});
   if(quoi==='case')return Q(`${L[i]}, ${c[4].toLowerCase()} : ?`,`Regarde le tableau. Combien de ${c[2]} pour ${L[i]} ?`,T[i][j],`${L[i]} a ${mesNb(T[i][j],c)}.`,{},{vise:[[i,j]]},mesOpts(T[i][j],T.flat()));
   if(quoi==='ligne'){const t=T[i].reduce((a,b)=>a+b,0);return Q(`Total de ${L[i]} : ?`,`Combien ${S.tout} en tout pour ${L[i]} ? Ajoute toute sa ligne.`,t,`${T[i].join(' plus ')}, ça fait ${t}.`,{},{vise:C.map((_,x)=>[i,x]),calcul:T[i].join(' + ')+' = ?'},mesOpts(t,[t+1,t-1,t+2,t+10]))}
   if(quoi==='colonne'){const col=T.map(l=>l[j]),t=col.reduce((a,b)=>a+b,0);return Q(`Total des ${c[4].toLowerCase()} : ?`,`Combien de ${c[2]} en tout ? Ajoute toute la colonne.`,t,`${col.join(' plus ')}, ça fait ${t}.`,{},{vise:L.map((_,x)=>[x,j]),calcul:col.join(' + ')+' = ?'},mesOpts(t,[t+1,t-1,t+10,t-10]))}
   const tot=T.map(l=>l.reduce((a,b)=>a+b,0)),v=T[i][j],autres=T[i].filter((_,x)=>x!==j);T[i][j]=null;
   return Q('La case qui manque : ?',`Quel nombre manque dans la ligne de ${L[i]} ? Sers-toi du total.`,v,`${tot[i]} moins ${autres.join(' moins ')}, ça fait ${v}.`,{tot},{vise:[...C.map((_,x)=>[i,x]),[i,ncol]],calcul:`${tot[i]} − ${autres.join(' − ')} = ?`},mesOpts(v,[v+1,v-1,v+10,tot[i],autres[0]]))};
  if(lv<=0)return barres(tirer(3,()=>rint(1,5)),{max:5,pas:1,lab:1,cases:true,sansNombres:true},'lire');
  if(lv===1)return Math.random()<.6?barres(tirer(4,()=>rint(1,10)),{max:10,pas:1,lab:1,cases:true},'lire'):table(2,3,()=>rint(1,9),'case');
  if(lv===2){const r=Math.random();return r<.35?barres(tirer(3,()=>rint(1,10)*2),{max:20,pas:2,lab:4},'ecart'):r<.7?barres(tirer(3,()=>rint(1,10)*2),{max:20,pas:2,lab:4},'somme'):table(3,3,()=>rint(1,6),'ligne')}
  if(lv===3){const r=Math.random(),d=Math.random()<.5?5:10,o={max:10*d,pas:d,lab:2*d};
   return r<.25?barres(tirer(4,()=>rint(1,10)*d),o,'lire'):r<.5?barres(tirer(3,()=>rint(1,10)*d),o,'ecart'):r<.75?barres(tirer(3,()=>rint(1,10)*d),o,'tout'):table(3,3,()=>rint(2,20),'colonne')}
  if(lv===4){const r=Math.random(),o={max:100,pas:10,lab:20};
   return r<.3?barres(tirer(4,()=>rint(1,20)*5),o,'lire'):r<.5?barres(tirer(3,()=>rint(1,20)*5),o,'ecart'):r<.7?barres(tirer(3,()=>rint(1,20)*5),o,'tout'):table(3,3,()=>rint(3,40),'manque')}
  const r=Math.random(),o={max:500,pas:50,lab:100};
  if(r<.25)return barres(tirer(4,()=>rint(1,20)*25),o,'lire');
  if(r<.45)return barres(tirer(3,()=>rint(1,20)*25),o,'ecart');
  if(r<.7){const b=rint(1,4)*25,k=rint(2,Math.min(5,Math.floor(500/b))),c2=shuffle(S.cat);let v3;do v3=rint(1,20)*25;while(v3===b||v3===k*b);const V=shuffle([[k*b,c2[0]],[b,c2[1]],[v3,c2[2]]]);return barres(V,o,'fois',[V.findIndex(x=>x[1]===c2[0]),V.findIndex(x=>x[1]===c2[1])])}
  return table(3,3,()=>rint(4,60)*5,'manque')},
 calendrier(lv){
  if(lv<=0){const a=rint(0,5),b=rint(a+1,6),k=b-a;
   return{txt:`${mesMaj(MES_JOURS[b])} : dans ? jours`,say:`Aujourd’hui, c’est ${MES_JOURS[a]}. La fête est ${MES_JOURS[b]}. C’est dans combien de jours ?`,ans:k,full:`De ${MES_JOURS[a]} à ${MES_JOURS[b]}, il y a ${mesPl(k,'jour')}.`,svg:mesSemaineSVG(a,b),aide:mesSemaineSVG(a,b,true),opts:mesOpts(k,[k+1,k-1,b+1,7-k])}}
  if(lv===1){const an=mesAn(),m=rint(0,11),nb=new Date(an,m+1,0).getDate(),M=MES_MOIS[m],J=n=>n===1?'1er':n,r=Math.random(),
    Q=(j,txt,say,ans,full)=>({txt,say,ans,full,svg:mesCalendrierSVG(an,m,j),aide:mesCalendrierSVG(an,m,j,ans),opts:mesOpts(ans,[j,ans+1,ans-1,j+10,ans+7])});
   if(r<.4){const j=rint(1,nb-7),jour=MES_JOURS[(new Date(an,m,j).getDay()+6)%7];
    return Q(j,`Le ${jour} d’après : le ?`,`Le ${J(j)} ${M} est un ${jour}. Quel est le numéro du ${jour} d’après ?`,j+7,`${j} plus 7, ça fait ${j+7} : le ${jour} d’après, c’est le ${j+7} ${M}.`)}
   if(r<.7){const j=rint(1,nb-1);return Q(j,'Demain : le ?',`Aujourd’hui, on est le ${J(j)} ${M}. Demain, on sera le combien ?`,j+1,`Après le ${J(j)}, il y a le ${j+1} : demain, on sera le ${j+1} ${M}.`)}
   const j=rint(2,nb);return Q(j,'Hier : le ?',`Aujourd’hui, on est le ${j} ${M}. Hier, on était le combien ?`,j-1,`Avant le ${j}, il y a le ${J(j-1)} : hier, on était le ${J(j-1)} ${M}.`)}
  if(lv===2){const r=Math.random(),m=rint(0,11),M=MES_MOIS[m];
   if(r<.45){const a=rint(0,10),b=rint(a+1,11),k=b-a;
    return{txt:`De ${MES_MOIS_COURT[a]} à ${MES_MOIS_COURT[b]} : ? mois`,say:`On est en ${MES_MOIS[a]}. La fête est en ${MES_MOIS[b]}. C’est dans combien de mois ?`,ans:k,full:`De ${MES_MOIS[a]} à ${MES_MOIS[b]}, il y a ${k} mois.`,svg:mesAnneeSVG(a,b),aide:mesAnneeSVG(a,b,i=>i>a&&i<=b?i-a:''),opts:mesOpts(k,[k+1,k-1,b+1,12-k])}}
   if(r<.75)return{txt:`${mesMaj(M)} : le mois n° ?`,say:`${mesMaj(M)} est le mois numéro combien de l’année ?`,ans:m+1,full:`${mesMaj(M)} est le mois numéro ${m+1} de l’année.`,svg:mesAnneeSVG(m,-1),aide:mesAnneeSVG(m,-1,i=>i+1),opts:mesOpts(m+1,[m,m+2,12-m,m+3])};
   const nb=new Date(2027,m+1,0).getDate();
   return{txt:`${mesMaj(M)} : ? jours`,say:`Combien de jours y a-t-il dans le mois ${mesDe(M)} ?`,ans:nb,full:`Le mois ${mesDe(M)} a ${nb} jours${m===1?', et 29 une année sur quatre':''}.`,svg:mesAnneeSVG(m,-1),aide:mesAnneeSVG(m,-1,i=>new Date(2027,i+1,0).getDate()),opts:mesOpts(nb,[28,29,30,31])}}
  if(lv===3){const[t0,t1]=Math.random()<.4?[1950,1990]:[1980,2025],E=MES_ESPACE.filter(e=>e[0]>t0&&e[0]<t1),A=pick(E);
   if(Math.random()<.6)return{txt:`${A[1]} En quelle année ?`,say:`${A[2]} : en quelle année ? Lis la frise.`,ans:A[0],full:`${A[2]} en ${A[0]}.`,svg:mesFriseSVG(t0,t1,1,10,[A]),aide:mesFriseSVG(t0,t1,1,10,[A],{compte:Math.floor(A[0]/10)*10}),opts:mesOpts(A[0],[A[0]+1,A[0]-1,A[0]+10,A[0]-10])};
   const B=pick(E.filter(e=>Math.abs(e[0]-A[0])>=6)),[P,Q]=A[0]<B[0]?[A,B]:[B,A],d=Q[0]-P[0];
   return{txt:`${P[1]} → ${Q[1]} : ? ans`,say:`${P[2]} en ${P[0]}. ${Q[2]} en ${Q[0]}. Combien d’années entre les deux ?`,ans:d,full:`De ${P[0]} à ${Q[0]}, il y a ${d} ans.`,svg:mesFriseSVG(t0,t1,1,10,[P,Q]),aide:mesFriseSVG(t0,t1,1,10,[P,Q],{dates:true}),opts:mesOpts(d,[d+1,d-1,d+10,d-10])}}
  if(lv===4){const E=MES_ESPACE.filter(e=>e[0]%100),A=pick(E);
   if(Math.random()<.5){const s=Math.floor(A[0]/100)+1;
    return{txt:`${A[0]} : le ?e siècle`,say:`${A[2]} en ${A[0]}. C’est pendant quel siècle ? Écris son numéro.`,ans:s,full:`${A[0]}, c’est le ${s}e siècle : il va de ${s*100-99} à ${s*100}.`,svg:mesFriseSVG(1600,2100,10,100,[A]),aide:mesFriseSVG(1600,2100,10,100,[A],{bande:[s*100-100,s*100,`de ${s*100-99} à ${s*100}`]}),opts:mesOpts(s,[s-1,s+1,s-2,Math.floor(A[0]/100)])}}
   const B=pick(E.filter(e=>Math.abs(e[0]-A[0])>=60)),[P,Q]=A[0]<B[0]?[A,B]:[B,A],d=Q[0]-P[0];
   return{txt:`De ${P[0]} à ${Q[0]} : ? ans`,say:`${P[2]} en ${P[0]}. ${Q[2]} en ${Q[0]}. Combien d’années entre les deux ?`,ans:d,full:`${Q[0]} moins ${P[0]}, ça fait ${d} ans.`,svg:mesFriseSVG(1600,2100,10,100,[P,Q]),aide:mesFriseSVG(1600,2100,10,100,[P,Q],{dates:true}),opts:mesOpts(d,[d+10,d-10,d+100,d-1])}}
  if(Math.random()<.6){const[A,B]=shuffle(MES_JADIS),[P,Q]=A[0]>B[0]?[A,B]:[B,A],d=P[0]-Q[0];
   return{txt:`De ${P[0]} à ${Q[0]} : ? millions`,say:`${P[2]} : il y a ${P[0]} millions d’années. ${Q[2]} : ${Q[0]} millions. Combien de millions d’années entre les deux ?`,ans:d,full:`${P[0]} moins ${Q[0]}, ça fait ${d} millions d’années.`,
    svg:mesFriseSVG(400,0,10,100,[P,Q],{titre:'il y a … millions d’années',fin:'nous'}),aide:mesFriseSVG(400,0,10,100,[P,Q],{titre:'il y a … millions d’années',fin:'nous',dates:true}),opts:mesOpts(d,[d+10,d-10,P[0]+Q[0],d+100])}}
  const g=rint(2,10)/2,v=g*1000,o={titre:'il y a … millions d’années',fin:'nous'};
  return{txt:`${fr(g)} milliard${g>=2?'s':''} = ? millions`,say:`Un milliard, c’est 1000 millions. ${fr(g)} milliard${g>=2?'s':''}, ça fait combien de millions ?`,ans:v,full:`${fr(g)} milliard${g>=2?'s':''}, c’est ${v} millions${g===4.5?' : il y a 4500 millions d’années, la Lune naissait':''}.`,
   svg:mesFriseSVG(5000,0,500,1000,[[v,'⭐']],o),aide:mesFriseSVG(5000,0,500,1000,[[v,'⭐']],{...o,compte:Math.ceil(v/1000)*1000}),opts:mesOpts(v,[g*100,g*10000,v+500,v-500,g*10])}},
 partage(lv){
  if(lv<=0){const[k,par]=Math.random()<.6?[2,rint(1,5)]:[3,rint(1,3)],n=k*par;
   return{txt:`${n} biscuits, ${k} amis : ?`,say:`Bip partage ${n} biscuits entre ${k} amis. Tout le monde en a autant. Combien de biscuits pour chacun ?`,ans:par,full:`${n} biscuits partagés entre ${k} amis : ${mesPl(par,'biscuit')} chacun.`,svg:mesBiscuitsSVG(n,k),aide:mesBiscuitsSVG(n,k,true),opts:mesOpts(par,[par+1,par-1,k,n])}}
  if(lv===1){const h=rint(1,10),n=2*h;
   return{txt:`La moitié de ${n} : ?`,say:`La tablette a ${n} carrés. Combien de carrés dans la moitié de la tablette ?`,ans:h,full:`La moitié de ${n}, c’est ${h} : ${h} plus ${h}, ça fait ${n}.`,svg:mesTabletteSVG(2,h),aide:mesTabletteSVG(2,h,true),opts:mesOpts(h,[h+1,h-1,n,2])}}
  if(lv===2){const q=Math.random()<.55,r=q?4:3,c=rint(1,10),n=r*c;
   return{txt:`Le ${q?'quart':'tiers'} de ${n} : ?`,say:`On partage la tablette de ${n} carrés en ${r} parts égales. Combien de carrés dans ${q?'un quart':'un tiers'} ?`,ans:c,full:`Le ${q?'quart':'tiers'} de ${n}, c’est ${c} : ${n} partagé en ${r}.`,svg:mesTabletteSVG(r,c),aide:mesTabletteSVG(r,c,true),opts:mesOpts(c,[c+1,c-1,r,n/2,n])}}
  if(lv===3){const n=pick([2,3,4,5,6,8,10]),k=rint(1,n-1),nom=`${k} ${mesFrac(n,k)}`;
   if(Math.random()<.6)return{txt:`Part coloriée : ?/${n}`,say:`Le gâteau est coupé en ${n} parts égales. Combien de parts sont coloriées ?`,ans:k,full:`${mesPl(k,'part')} sur ${n} : la fraction coloriée, c’est ${nom}.`,svg:mesDisqueSVG(n,k),aide:mesDisqueSVG(n,k,'k'),opts:mesOpts(k,[n-k,k+1,k-1,n])};
   return{txt:`Part coloriée : ${k}/?`,say:`${k>1?k+' parts sont coloriées':'Une part est coloriée'}. En combien de parts égales le gâteau est-il coupé ?`,ans:n,full:`Le gâteau est coupé en ${n} parts égales : la fraction coloriée, c’est ${nom}.`,svg:mesDisqueSVG(n,k),aide:mesDisqueSVG(n,k,'n'),opts:mesOpts(n,[n-k,k,n+1,n-1])}}
  if(lv===4){const[k,n]=pick([[2,3],[3,4],[2,5],[3,5],[4,5],[3,10],[7,10],[5,6],[3,8],[5,8]]),u=rint(2,9),T=n*u,a=k*u;
   return{txt:`${k}/${n} de ${T} = ?`,say:`Combien font ${k} ${mesFrac(n,k)} de ${T} ? Partage ${T} en ${n} parts égales, puis prends-en ${k}.`,ans:a,full:`${T} partagé en ${n}, ça fait ${u}. ${k} fois ${u}, ça fait ${a}.`,svg:mesBandeSVG(n,k,T),aide:mesBandeSVG(n,k,T,u),opts:mesOpts(a,[u,T-a,a+u,T/2,k*n])}}
  const r=Math.random(),D=(txt,say,v,full)=>({txt,say,ans:v,full,dec:1,svg:mesDroiteSVG(v),aide:mesDroiteSVG(v,true),opts:mesOpts(v,[v+.1,v-.1,v*10,v+1,v+.5])});
  if(r<.4){let t=rint(1,19);if(t===10)t=13;const v=t/10,e=Math.floor(v),d=t-10*e;
   return D('La flèche montre ?','Quel nombre la flèche montre-t-elle ? Compte les dixièmes après le nombre entier.',v,`La flèche montre ${fr(v)} : ${e} et ${mesPl(d,'dixième')}.`)}
  if(r<.75){let t=rint(1,19);if(t===10)t=17;const v=t/10;
   return D(`${t}/10 = ?`,`Comment écrit-on ${t} dixième${t>1?'s':''} avec une virgule ?`,v,`${t} dixième${t>1?'s':''}, ça s’écrit ${fr(v)}.`)}
  const[k,n]=pick([[1,2],[3,2],[1,5],[2,5],[3,5],[4,5],[6,5],[7,5],[8,5],[9,5]]),v=k/n;
  return D(`${k}/${n} = ?`,`Combien vaut ${k} ${mesFrac(n,k)} ? Écris le nombre avec une virgule.`,v,`${k} ${mesFrac(n,k)}, c’est ${fr(v)}.`)}
});
