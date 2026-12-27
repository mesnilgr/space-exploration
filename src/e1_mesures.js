/* ================= LA BOÎTE À MESURES =================
   Cinq instruments dessinés, chacun avec son échelle de la grande section au CM2 : l'horloge, le thermomètre, la règle, la balance, le pichet.
   Une question de mesure est une question de calcul ordinaire (pavé de chiffres, une seule réponse à taper), avec un dessin : M.svg.
   Après une première erreur, le dessin montre une aide (M.aide) : on aide au lieu de punir.
   Les réussites sont comptées à part (SAVE.mes) : rater une lecture d'heure ne fait pas baisser le niveau de calcul.
   Pour un monstre : mesOuvre('heure') offre l'instrument (true la première fois) ; askQ({kind:'m',M:mesQ('heure')}) pose une question.
   Une fois offert, l'instrument revient de temps en temps dans les questions de Bip (mesAuto). */
const MES=['heure','thermo','regle','balance','pichet'];
const MES_NOM={heure:['🕒','L’horloge'],thermo:['🌡️','Le thermomètre'],regle:['📏','La règle'],balance:['⚖️','La balance'],pichet:['🥛','Le pichet']};
// le nom de chaque marche de l'échelle (GS, CP, CE1, CE2, CM1, CM2), pour les parents et pour l'annonce d'un nouveau défi
const MES_NIV={
 heure:['Les heures','Les demi-heures','Les quarts d’heure','De 5 minutes en 5 minutes','À la minute près','L’après-midi et les durées'],
 thermo:['Jusqu’à 10 degrés','Jusqu’à 20 degrés','De 2 en 2 jusqu’à 40 degrés','En dessous de zéro','Les écarts de température','Les demi-degrés'],
 regle:['Jusqu’à 8 centimètres','Jusqu’à 15 centimètres','Sans partir de zéro','Les millimètres','Les centimètres à virgule','L’échelle d’une carte'],
 balance:['Compter les kilos','Masses de 1, 2 et 5 kilos','Jusqu’à 30 kilos','Le caillou et une masse','Les grammes et les moitiés','Kilos et grammes'],
 pichet:['Jusqu’à 5 litres','Jusqu’à 10 litres','Les traits sans nombre, et la moitié','Les centilitres et le quart','Les millilitres et les trois quarts','Les litres à virgule']};
const mesR=x=>Math.round(x*10)/10;
const mesMoins=v=>String(v).replace('-','−').replace('.',',');
const mesPl=(n,mot)=>`${fr(n)} ${mot}${n>=2?'s':''}`;

/* ---------- Les dessins ---------- */
// une horloge : h de 1 à 12, m de 0 à 59 ; o.min : les minutes écrites autour (true : de 5 en 5 ; 'q' : les quarts seulement) ;
// o.zone : l'aide pour lire l'heure (le nombre que la petite aiguille vient de passer est entouré, et son secteur est colorié) ;
// o.vise : l'aide pour lire les minutes (un pointillé prolonge la grande aiguille jusqu'aux minutes écrites autour)
function mesHorlogeSVG(h,m,o){o=o||{};const pt=(a,r)=>[mesR(120+r*Math.sin(a)),mesR(120-r*Math.cos(a))];
 let s='<svg class="mesv" viewBox="0 0 240 240" role="img" aria-label="Une horloge"><circle cx="120" cy="120" r="99" fill="#3b2f7a"/><circle cx="120" cy="120" r="91" fill="#fffaf0"/>';
 if(o.zone){const a0=(h%12)*Math.PI/6,[x0,y0]=pt(a0,80),[x1,y1]=pt(a0+Math.PI/6,80),[nx,ny]=pt(a0,65);if(m)s+=`<path d="M120 120 L${x0} ${y0} A80 80 0 0 1 ${x1} ${y1} Z" fill="#ff6f9f" opacity=".28"/>`;s+=`<circle cx="${nx}" cy="${ny}" r="16" fill="#ffd3e2" stroke="#e0457b" stroke-width="2.5"/>`}
 for(let i=0;i<60;i++){const a=i*Math.PI/30,[x1,y1]=pt(a,i%5?85:81),[x2,y2]=pt(a,89);s+=`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#3b2f7a" stroke-width="${i%5?1.3:3.2}" stroke-linecap="round"/>`}
 const[hx,hy]=pt(((h%12)+m/60)*Math.PI/6,40),[mx,my]=pt(m*Math.PI/30,84);
 s+=`<line x1="120" y1="120" x2="${mx}" y2="${my}" stroke="#1d7fd1" stroke-width="5" stroke-linecap="round"/><line x1="120" y1="120" x2="${hx}" y2="${hy}" stroke="#e0457b" stroke-width="8.5" stroke-linecap="round"/><circle cx="120" cy="120" r="6.5" fill="#3b2f7a"/>`;
 for(let i=1;i<=12;i++){const[x,y]=pt(i*Math.PI/6,64);s+=`<text x="${x}" y="${y}" dy=".35em" text-anchor="middle" font-size="23" font-weight="700" fill="#26214d" stroke="#fffaf0" stroke-width="4.5" paint-order="stroke" stroke-linejoin="round">${i}</text>`}
 if(o.vise){const a=m*Math.PI/30,[x0,y0]=pt(a,90),[x1,y1]=pt(a,103);s+=`<line x1="${x0}" y1="${y0}" x2="${x1}" y2="${y1}" stroke="#e0457b" stroke-width="3" stroke-dasharray="4 3" stroke-linecap="round"/>`}
 if(o.min)for(let i=0;i<12;i++){if(o.min==='q'&&i%3)continue;const[x,y]=pt(i*Math.PI/6,110);s+=`<text x="${x}" y="${y}" dy=".35em" text-anchor="middle" font-size="13" font-weight="700" fill="#1d7fd1">${i*5}</text>`}
 return s+'</svg>'}
// un thermomètre, ou deux côte à côte (T=[matin, après-midi]) ; o : {min,max,pas : un trait tous les…, lab : un nombre tous les…, aide}
function mesThermoSVG(T,o){const L=Array.isArray(T)?T:[T],deux=L.length>1,y=v=>mesR(198-(v-o.min)/(o.max-o.min)*164),nl=Math.round((o.max-o.min)/o.lab)+1;
 let s=`<svg class="mesv${deux?' large':''}" viewBox="0 0 ${deux?300:150} ${deux?270:250}" role="img" aria-label="${deux?'Deux thermomètres':'Un thermomètre'}">`;
 L.forEach((t,k)=>{const X=k*150+50;s+=`<g${deux?' transform="translate(0,22)"':''}>`;
  if(deux)s+=`<text x="${X+14}" y="2" text-anchor="middle" font-size="16" font-weight="700" fill="#3b2f7a">${k?'après-midi':'matin'}</text>`;
  s+=`<rect x="${X-13}" y="16" width="26" height="206" rx="13" fill="#fff" stroke="#3b2f7a" stroke-width="4"/><circle cx="${X}" cy="222" r="23" fill="#fff" stroke="#3b2f7a" stroke-width="4"/><rect x="${X-9}" y="194" width="18" height="18" fill="#fff"/>`;
  s+=`<circle cx="${X}" cy="222" r="16" fill="#e8413c"/><rect x="${X-6.5}" y="${y(t)}" width="13" height="${mesR(214-y(t))}" rx="2" fill="#e8413c"/>`;
  if(o.min<0)s+=`<line x1="${X-24}" y1="${y(0)}" x2="${X-15}" y2="${y(0)}" stroke="#1d7fd1" stroke-width="2" stroke-dasharray="4 3"/>`;
  for(let i=0;;i++){const v=mesR(o.min+i*o.pas);if(v>o.max+1e-9)break;const q=(v-o.min)/o.lab,gros=Math.abs(q-Math.round(q))<1e-6,q2=(v-o.min)/(o.lab/2),moyen=!gros&&Math.abs(q2-Math.round(q2))<1e-6;
   s+=`<line x1="${X+17}" y1="${y(v)}" x2="${X+(gros?32:moyen?27:23)}" y2="${y(v)}" stroke="#3b2f7a" stroke-width="${gros?3:1.5}" stroke-linecap="round"/>`;
   if(gros)s+=`<text x="${X+37}" y="${y(v)}" dy=".35em" font-size="${nl>8?13:16}" font-weight="700" fill="${v<0?'#1d7fd1':'#26214d'}">${mesMoins(v)}</text>`}
  if(o.aide)s+=`<line x1="${X-30}" y1="${y(t)}" x2="${X+34}" y2="${y(t)}" stroke="#ff6f9f" stroke-width="3" stroke-dasharray="6 4" stroke-linecap="round"/><path d="M${X-40} ${mesR(y(t)-6)} L${X-30} ${y(t)} L${X-40} ${mesR(y(t)+6)} Z" fill="#ff6f9f"/>`;
  s+='</g>'});
 return s+'</svg>'}
// un cristal posé sur une règle, de a à b centimètres ; o : {max, mm : traits des millimètres, aide : pointillés jusqu'à la règle, carte : légende d'échelle}
function mesRegleSVG(a,b,o){const pc=292/o.max,x=v=>mesR(22+v*pc),f=pc>=27?15:pc>=19?12.5:10.5;
 let s='<svg class="mesv large" viewBox="0 0 336 124" role="img" aria-label="Un cristal posé sur une règle">';
 s+=`<path d="M${x(a)} 46 L${mesR(x(a)+7)} 30 L${mesR(x(b)-7)} 30 L${x(b)} 46 L${mesR(x(b)-7)} 62 L${mesR(x(a)+7)} 62 Z" fill="#7fe3f7" stroke="#1d9fc0" stroke-width="2.5" stroke-linejoin="round"/><path d="M${mesR(x(a)+7)} 30 L${mesR(x(a)+12)} 46 L${mesR(x(a)+7)} 62 M${mesR(x(a)+12)} 46 H${mesR(x(b)-12)} M${mesR(x(b)-7)} 30 L${mesR(x(b)-12)} 46 L${mesR(x(b)-7)} 62" fill="none" stroke="#1d9fc0" stroke-width="1.3" opacity=".7"/>`;
 s+='<rect x="6" y="70" width="324" height="48" rx="7" fill="#ffe08a" stroke="#d9a520" stroke-width="2.5"/>';
 const n=o.mm?10:2;for(let i=0;i<=o.max*n;i++){const v=i/n,cm=i%n===0,demi=!cm&&i%(n/2)===0;s+=`<line x1="${x(v)}" y1="71" x2="${x(v)}" y2="${cm?88:demi?82:77}" stroke="#5a3a00" stroke-width="${cm?2:1.2}"/>`}
 for(let i=0;i<=o.max;i++)s+=`<text x="${x(i)}" y="103" text-anchor="middle" font-size="${f}" font-weight="700" fill="#5a3a00">${i}</text>`;
 if(o.aide)for(const v of[a,b])s+=`<line x1="${x(v)}" y1="47" x2="${x(v)}" y2="90" stroke="#e0457b" stroke-width="2.5" stroke-dasharray="5 4"/>`;
 if(o.carte)s+=`<text x="168" y="16" text-anchor="middle" font-size="15" font-weight="700" fill="#3b2f7a">${o.carte}</text>`;
 return s+'</svg>'}
// une balance en équilibre ; G et D : ce qui est posé sur chaque plateau, 'c' pour un caillou, [valeur, étiquette] pour une masse marquée ;
// aide : le calcul à faire, écrit au-dessus (« 5 + 2 + 1 = ? »)
function mesBalanceSVG(G,D,aide){
 let s='<svg class="mesv large" viewBox="0 0 320 196" role="img" aria-label="Une balance en équilibre"><path d="M160 50 L177 172 L143 172 Z" fill="#b9a7e6" stroke="#3b2f7a" stroke-width="3" stroke-linejoin="round"/><rect x="108" y="170" width="104" height="14" rx="7" fill="#3b2f7a"/>';
 const pose=(L,X)=>{let o='';const rangs=[];for(let i=0;i<L.length;i+=3)rangs.push(L.slice(i,i+3));
  rangs.forEach((R,r)=>{const W=R.map(it=>it==='c'?40:Math.max(24,8+String(it[1]).length*6.2)),tot=W.reduce((a,b)=>a+b,0)+3*(R.length-1);let xc=X-tot/2;const yb=132-r*27;
   R.forEach((it,i)=>{const w=W[i],c=mesR(xc+w/2);xc+=w+3;
    if(it==='c')o+=`<path d="M${c-19} ${yb} L${c-15} ${yb-15} L${c-4} ${yb-25} L${c+10} ${yb-22} L${c+19} ${yb-9} L${c+17} ${yb} Z" fill="#b5a595" stroke="#6b5d4f" stroke-width="2.5" stroke-linejoin="round"/><text x="${c}" y="${yb-10}" dy=".35em" text-anchor="middle" font-size="15" font-weight="700" fill="#fff">?</text>`;
    else o+=`<rect x="${c-4}" y="${yb-25}" width="8" height="6" rx="2" fill="#3b2f7a"/><path d="M${mesR(c-w/2)} ${yb} L${mesR(c-w/2+3)} ${yb-20} L${mesR(c+w/2-3)} ${yb-20} L${mesR(c+w/2)} ${yb} Z" fill="#5b4bb0" stroke="#3b2f7a" stroke-width="2" stroke-linejoin="round"/><text x="${c}" y="${yb-9.5}" dy=".35em" text-anchor="middle" font-size="11.5" font-weight="700" fill="#fff">${it[1]}</text>`})});
  return o};
 for(const[X,L]of[[72,G],[248,D]])s+=`<path d="M${X} 52 L${X-54} 132 M${X} 52 L${X+54} 132" stroke="#3b2f7a" stroke-width="2.2" fill="none"/>${pose(L,X)}<path d="M${X-60} 132 H${X+60} Q${X+52} 154 ${X} 154 Q${X-52} 154 ${X-60} 132 Z" fill="#ffc23d" stroke="#3b2f7a" stroke-width="3" stroke-linejoin="round"/>`;
 if(aide)s+=`<text x="160" y="24" text-anchor="middle" font-size="19" font-weight="700" fill="#e0457b">${aide}</text>`;
 return s+'<rect x="46" y="45" width="228" height="9" rx="4.5" fill="#3b2f7a"/><circle cx="160" cy="49.5" r="9" fill="#ffc23d" stroke="#3b2f7a" stroke-width="3"/></svg>'}
// un pichet gradué rempli jusqu'à v ; o : {max, pas, lab, u : unité écrite en haut, seul : un seul nombre (celui du haut), parts : traits de partage (2 ou 4), aide}
function mesPichetSVG(v,o){const y=x=>mesR(206-x/o.max*158),nl=Math.round(o.max/o.lab);
 let s='<svg class="mesv" viewBox="0 0 210 240" role="img" aria-label="Un pichet gradué"><path d="M152 74 Q198 74 198 120 Q198 166 152 166" fill="none" stroke="#3b2f7a" stroke-width="9" stroke-linecap="round"/>';
 s+=`<rect x="61" y="${y(v)}" width="88" height="${mesR(208-y(v))}" rx="5" fill="#63c7f2"/><path d="M48 26 L60 36 V198 Q60 210 72 210 H138 Q150 210 150 198 V36" fill="none" stroke="#3b2f7a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`;
 if(o.seul){s+=`<line x1="60" y1="${y(o.max)}" x2="84" y2="${y(o.max)}" stroke="#3b2f7a" stroke-width="3" stroke-linecap="round"/><text x="52" y="${y(o.max)}" dy=".35em" text-anchor="end" font-size="16" font-weight="700" fill="#26214d">${fr(o.max)}</text>`;
  if(o.aide)for(let i=1;i<o.parts;i++)s+=`<line x1="62" y1="${y(o.max*i/o.parts)}" x2="148" y2="${y(o.max*i/o.parts)}" stroke="#ff6f9f" stroke-width="2.5" stroke-dasharray="6 4"/>`}
 else{for(let i=1;;i++){const g=mesR(i*o.pas*100)/100;if(g>o.max+1e-9)break;const q=g/o.lab,gros=Math.abs(q-Math.round(q))<1e-6;s+=`<line x1="60" y1="${y(g)}" x2="${gros?80:71}" y2="${y(g)}" stroke="#3b2f7a" stroke-width="${gros?3:1.5}" stroke-linecap="round"/>`;
   if(gros)s+=`<text x="52" y="${y(g)}" dy=".35em" text-anchor="end" font-size="${nl>8?12.5:15}" font-weight="700" fill="#26214d">${fr(g)}</text>`}
  if(o.aide)s+=`<line x1="20" y1="${y(v)}" x2="148" y2="${y(v)}" stroke="#ff6f9f" stroke-width="2.5" stroke-dasharray="6 4"/>`}
 return s+`<text x="105" y="20" text-anchor="middle" font-size="15" font-weight="700" fill="#3b2f7a">${o.u}</text></svg>`}

/* ---------- Les questions : une échelle de 0 (GS) à 5 (CM2) par instrument ---------- */
const mesHM=(h,m)=>`${h} h${m?' '+String(m).padStart(2,'0'):''}`;
const mesHDit=(h,m)=>`${h} heure${h>1?'s':''}${m===30?' et demie':m===15?' et quart':m?' '+m:''}`;
// une somme en masses marquées, les plus grosses d'abord (au plus deux fois la même)
function mesMasses(T,vals){const out=[];for(const v of vals)for(let k=0;k<2&&T>=v;k++){out.push(v);T-=v}return T===0?out:null}
const MES_GEN={
 heure(lv){const h=rint(1,12),h1=h%12+1;let m=0;
  const Q=(txt,say,ans,full,o,opts,zone)=>({txt,say,ans,full,opts,svg:mesHorlogeSVG(h,m,o),aide:mesHorlogeSVG(h,m,zone?{...o,zone:true}:{min:true,vise:true})});
  const heure=()=>Q(`Il est ? h${m?' '+String(m).padStart(2,'0'):''}`,m?'Quelle heure est-il ? La petite aiguille, la rose, a dépassé un nombre : lequel ?':'Quelle heure est-il ? Regarde la petite aiguille, la rose.',h,`Il est ${mesHDit(h,m)}.`,lv===2?{min:'q'}:{},[h1,(h+10)%12+1,(h+1)%12+1],true);
  const minutes=o=>Q(`Il est ${h} h ?`,`Il est ${h} heure${h>1?'s':''} et combien de minutes ? Regarde la grande aiguille, la bleue.`,m,`Il est ${h} heure${h>1?'s':''} ${m}${m===15||m===30?' : c’est '+mesHDit(h,m):''}.`,o,[Math.round(m/5)||12,(m+5)%60,(m+55)%60,60-m].filter(v=>v!==m));
  if(lv<=0)return heure();
  if(lv===1){if(Math.random()<.65)m=30;return heure()}
  if(lv===2){m=pick([15,30,45]);return Math.random()<.5?minutes({min:true}):heure()}
  if(lv===3){m=rint(1,11)*5;return Math.random()<.7?minutes({}):heure()}
  if(lv===4){if(Math.random()<.5){m=rint(1,59);return minutes({})}
   m=rint(1,11)*5;return Q(`Dans ? min, il sera ${h1} h`,`Il est ${mesHDit(h,m)}. Dans combien de minutes sera-t-il ${mesHDit(h1,0)} ?`,60-m,`De ${mesHM(h,m)} à ${h1} h, il y a ${60-m} minutes.`,{},[m,65-m,55-m].filter(v=>v>0&&v!==60-m))}
  m=rint(0,11)*5;
  if(Math.random()<.5&&h<12)return Q(`L’après-midi : ? h${m?' '+String(m).padStart(2,'0'):''}`,'C’est l’après-midi. Quelle heure est-il, en comptant jusqu’à 24 ?',h+12,`L’après-midi, ${mesHDit(h,m)}, c’est ${mesHM(h+12,m)}.`,{},[h,h+11,h+13]);
  if(!m)m=rint(1,11)*5;const m2=rint(1,5)*5,d=60-m+m2;
  return Q(`Jusqu’à ${mesHM(h1,m2)} : ? min`,`Il est ${mesHDit(h,m)}. Combien de minutes jusqu’à ${mesHDit(h1,m2)} ?`,d,`De ${mesHM(h,m)} à ${mesHM(h1,m2)}, il y a ${d} minutes.`,{},[d-5,d+5,d+10])},
 thermo(lv){
  const Q=(t,o,txt,say,ans,full,extra)=>({txt,say,ans,full,svg:mesThermoSVG(t,o),aide:mesThermoSVG(t,{...o,aide:true}),...extra});
  const lis=(t,o)=>Q(t,o,`? degré${t>=2?'s':''}`,'Combien de degrés montre le thermomètre ? Regarde où s’arrête le rouge.',t,`Le thermomètre montre ${mesPl(t,'degré')}.`);
  if(lv<=0)return lis(rint(1,10),{min:0,max:10,pas:1,lab:1});
  if(lv===1)return lis(rint(1,20),{min:0,max:20,pas:1,lab:5});
  if(lv===2)return lis(rint(1,20)*2,{min:0,max:40,pas:2,lab:10});
  const o={min:-10,max:10,pas:1,lab:5};
  if(lv===3){if(Math.random()<.4)return lis(rint(1,10),o);const t=rint(1,9);
   return Q(-t,o,`? degré${t>=2?'s':''} sous zéro`,'Brr ! Le rouge s’arrête en dessous de zéro. Combien de degrés en dessous de zéro ?',t,`Il fait ${mesPl(t,'degré')} en dessous de zéro. On écrit : moins ${t}.`)}
  if(lv===4){const a=Math.random()<.7?-rint(1,8):rint(0,3),b=a+rint(3,Math.min(12,10-a));
   return Q([a,b],o,'Ça a monté de ? degrés','Regarde le matin, puis l’après-midi. De combien de degrés la température a-t-elle monté ?',b-a,a<0?`De moins ${-a} à ${b>=0?b:'moins '+(-b)}, la température monte de ${b-a} degrés.`:`De ${a} à ${b}, la température monte de ${b-a} degrés.`)}
  const bas=pick([0,35]),t=bas+.5+rint(0,bas?5:9);return Q(t,{min:bas,max:bas?41:10,pas:.5,lab:1},`? degré${t>=2?'s':''}`,'Combien de degrés montre le thermomètre ? Attention aux demi-degrés : écris avec une virgule.',t,`Le thermomètre montre ${mesPl(t,'degré')}.`,{dec:1,opts:[t+.5,t-.5,t+1,t-1].filter(v=>v>0)})},
 regle(lv){
  const Q=(a,b,o,txt,say,ans,full,extra)=>({txt,say,ans,full,svg:mesRegleSVG(a,b,o),aide:mesRegleSVG(a,b,{...o,aide:true}),...extra});
  const lis=(a,b,max)=>Q(a,b,{max},'? cm',a?'Combien de centimètres mesure le cristal ? Attention, il ne part pas de zéro !':'Combien de centimètres mesure le cristal ?',b-a,a?`De ${a} à ${b}, il y a ${mesPl(b-a,'centimètre')}.`:`Le cristal mesure ${mesPl(b,'centimètre')}.`);
  if(lv<=0)return lis(0,rint(1,8),10);
  if(lv===1)return lis(0,rint(3,15),15);
  if(lv===2){const a=rint(1,5);return lis(a,a+rint(2,9),15)}
  if(lv===3||lv===4){const c=rint(1,5),d=rint(1,9),b=c+d/10;// une règle courte, pour que les millimètres restent lisibles sur un petit écran
   return lv===3?Q(0,b,{max:6,mm:true},'? mm','Combien de millimètres mesure le cristal ? Un centimètre, c’est 10 millimètres.',c*10+d,`${c} centimètre${c>1?'s':''} et ${d} millimètre${d>1?'s':''}, ça fait ${c*10+d} millimètres.`)
    :Q(0,b,{max:6,mm:true},'? cm','Combien de centimètres mesure le cristal ? Écris avec une virgule.',b,`Le cristal mesure ${mesPl(b,'centimètre')}.`,{dec:1,opts:[mesR(b+.1),mesR(b-.1),mesR(d+c/10),mesR(b+1)].filter(v=>v!==b)})}
  const k=pick([10,50,100,200,1000]),n=rint(2,9);
  return Q(0,n,{max:10,carte:`Sur la carte : 1 cm = ${k} km`},'? km en vrai',`Sur la carte, un centimètre vaut ${k} kilomètres. Le trait mesure combien de kilomètres, en vrai ?`,n*k,`${n} centimètres sur la carte, c’est ${n} fois ${k} : ${n*k} kilomètres en vrai.`)},
 balance(lv){
  const kg=v=>[v,v+' kg'],g=v=>[v,v+' g'];
  // l'aide écrit le calcul : un « ? » par caillou à gauche, la somme des masses à droite
  const Q=(G,D,txt,say,ans,full)=>{const g=G.map(x=>x==='c'?'?':x[0]),d=D.map(x=>x[0]),T=d.reduce((a,b)=>a+b,0);
   return{txt,say,ans,full,svg:mesBalanceSVG(G,D),aide:mesBalanceSVG(G,D,g.length>1?`${g.join(' + ')} = ${T}`:`${d.join(' + ')} = ?`)}};
  const pese=(D,u,ans,dit)=>Q(['c'],D,`Le caillou pèse ? ${u}`,dit||'La balance est en équilibre. Combien pèse le caillou ?',ans,`${D.map(x=>x[0]).join(' plus ')}${D.length>1?', ça fait '+ans:''} : le caillou pèse ${ans} ${u==='kg'?'kilo'+(ans>1?'s':''):'grammes'}.`);
  if(lv<=0){const n=rint(1,5);return Q(['c'],Array.from({length:n},()=>kg(1)),'Le caillou pèse ? kg','La balance est en équilibre. Combien pèse le caillou ? Compte les masses de 1 kilo.',n,`Il y a ${n} masse${n>1?'s':''} de 1 kilo : le caillou pèse ${mesPl(n,'kilo')}.`)}
  if(lv===1){const D=pick([[5,2],[5,1],[2,1],[2,2],[5,2,1],[2,2,1],[5,2,2],[5,5],[2,1,1],[5,1,1]]);return pese(D.map(kg),'kg',D.reduce((a,b)=>a+b,0))}
  if(lv===2){let D=null,T;while(!D||D.length<2){T=rint(11,30);D=mesMasses(T,[10,5,2,1])}return pese(D.map(kg),'kg',T)}
  if(lv===3){let D=null,r,w,T;while(!D){r=rint(3,15);w=pick([1,2,5]);T=r+w;D=mesMasses(T,[10,5,2,1])}
   return Q(['c',kg(w)],D.map(kg),'Le caillou pèse ? kg',`À gauche, il y a le caillou et une masse de ${mesPl(w,'kilo')}. Combien pèse le caillou tout seul ?`,r,`${T} moins ${w}, ça fait ${r} : le caillou pèse ${mesPl(r,'kilo')}.`)}
  if(lv===4){if(Math.random()<.5){let D=null,T;while(!D||D.length<2){T=rint(3,19)*50;D=mesMasses(T,[500,200,100,50])}return pese(D.map(g),'g',T)}
   let D=null,r,T;while(!D){r=rint(2,14);T=2*r;D=mesMasses(T,[10,5,2,1])}
   return Q(['c','c'],D.map(kg),'Un caillou pèse ? kg','Les deux cailloux sont pareils. Combien pèse un seul caillou ?',r,`La moitié de ${T}, c’est ${r} : un caillou pèse ${mesPl(r,'kilo')}.`)}
  if(Math.random()<.5){let D=null,s;while(!D){s=rint(1,19)*50;D=mesMasses(s,[500,200,100,50])}
   return Q(['c'],[[1000,'1 kg'],...D.map(g)],'Le caillou pèse ? g','Combien de grammes pèse le caillou ? Un kilo, c’est 1000 grammes.',1000+s,`1 kilo et ${s} grammes, ça fait ${1000+s} grammes.`)}
  let D=null,r,w,T;while(!D){r=rint(2,9);w=pick([1,2,5]);T=3*r+w;D=mesMasses(T,[10,5,2,1])}
  return Q(['c','c','c',kg(w)],D.map(kg),'Un caillou pèse ? kg',`Les trois cailloux sont pareils, et il y a aussi une masse de ${mesPl(w,'kilo')}. Combien pèse un seul caillou ?`,r,`${T} moins ${w}, ça fait ${T-w}. ${T-w} partagé en 3, ça fait ${r} : un caillou pèse ${mesPl(r,'kilo')}.`)},
 pichet(lv){
  const Q=(v,o,txt,say,ans,full,extra)=>({txt,say,ans,full,svg:mesPichetSVG(v,o),aide:mesPichetSVG(v,{...o,aide:true}),...extra});
  const lis=(v,o,u,mot)=>Q(v,o,`? ${u||mot+(v>=2?'s':'')}`,`Combien de ${mot}s d’eau y a-t-il dans le pichet ?`,v,`Il y a ${mesPl(v,mot)} d’eau dans le pichet.`);
  const part=(max,num,nom,mot)=>Q(max*num/4,{max,u:mot+'s',seul:true,parts:num===2?2:4},`${num===2?'La moitié':num===1?'Le quart':'Les trois quarts'} de ${max} : ?`,`Plein, le pichet contient ${max} ${mot}s. Il est rempli ${nom}. Combien de ${mot}s d’eau y a-t-il ?`,max*num/4,
   num===2?`La moitié de ${max}, c’est ${max/2} : il y a ${mesPl(max/2,mot)} d’eau.`:num===1?`Le quart de ${max}, c’est ${max/4} : il y a ${mesPl(max/4,mot)} d’eau.`:`Le quart de ${max}, c’est ${max/4}. Trois quarts, c’est ${3*max/4} : il y a ${3*max/4} ${mot}s d’eau.`);
  if(lv<=0)return lis(rint(1,5),{max:5,pas:1,lab:1,u:'litres'},'','litre');
  if(lv===1)return lis(rint(1,10),{max:10,pas:1,lab:1,u:'litres'},'','litre');
  if(lv===2)return Math.random()<.5?lis(pick([1,2,3,4,6,7,8,9]),{max:10,pas:1,lab:5,u:'litres'},'','litre'):part(pick([2,4,6,8,10]),2,'à moitié','litre');
  if(lv===3)return Math.random()<.5?lis(rint(1,10)*10,{max:100,pas:10,lab:50,u:'centilitres'},'cl','centilitre'):part(pick([20,40,60,80,100]),1,'au quart','centilitre');
  if(lv===4)return Math.random()<.5?lis(rint(1,10)*100,{max:1000,pas:100,lab:500,u:'millilitres'},'mL','millilitre'):part(pick([20,40,60,80,100]),3,'aux trois quarts','centilitre');
  let v=rint(1,19)/10;if(Number.isInteger(v))v+=.5;
  return Q(v,{max:2,pas:.1,lab:.5,u:'litres'},'? litres','Combien de litres d’eau y a-t-il dans le pichet ? Écris avec une virgule.',v,`Il y a ${fr(v)} litre${v>=2?'s':''} d’eau : c’est ${Math.round(v*100)} centilitres.`,{dec:1,opts:[mesR(v+.1),mesR(v-.1),mesR(v+.5),mesR(v+.2)].filter(x=>x>0&&x!==v)})}};

/* ---------- La progression, à part du calcul ---------- */
const mesS=()=>{const S=SAVE.mes&&typeof SAVE.mes==='object'?SAVE.mes:(SAVE.mes={});S.i=S.i&&typeof S.i==='object'?S.i:{};return S};
const mesDepart=()=>Math.max(0,M_CEIL[AGE()]-1),mesTop=()=>Math.min(5,M_CEIL[AGE()]+1);
// la fiche d'un instrument : n (marche de l'échelle), s (réussites de suite), m (erreurs de suite), ok, err, o (jour où il a été offert)
function mesI(id){const S=mesS(),I=S.i[id]||(S.i[id]={n:mesDepart(),s:0,m:0,ok:0,err:0});I.n=Math.max(0,Math.min(I.n|0,mesTop()));return I}
const mesOuverts=()=>{const S=mesS();return MES.filter(id=>S.i[id]&&S.i[id].o)};
function mesOuvre(id){if(!MES.includes(id))return false;const I=mesI(id);if(I.o)return false;I.o=today();save();return true}
// quand les parents changent l'âge, chaque instrument repart de la marche de cet âge (comme le calcul) ; les compteurs restent
function mesAge(){const S=mesS();for(const id in S.i){S.i[id].n=mesDepart();S.i[id].s=0;S.i[id].m=0}}
const mesRecent=[];
// une question : mesQ('heure'), ou mesQ() pour un instrument déjà offert ; lv force une marche (pour un monstre qui présente l'instrument)
function mesQ(id,lv){if(!MES.includes(id)){const o=mesOuverts();id=pick(o.length?o:MES)}const n=Number.isInteger(lv)?Math.max(0,Math.min(5,lv)):mesI(id).n;let Q;
 for(let k=0;k<8;k++){Q=MES_GEN[id](n);if(!mesRecent.includes(id+Q.txt+Q.ans))break}
 mesRecent.push(id+Q.txt+Q.ans);if(mesRecent.length>6)mesRecent.shift();Q.mes=id;Q.lv=n;Q.cid='ext';return Q}
// de temps en temps, Bip sort un instrument déjà offert, le moins utilisé d'abord
function mesAuto(){const o=mesOuverts();if(!o.length||Math.random()>=.18)return null;const S=mesS(),vus=id=>S.i[id].ok+S.i[id].err;
 return mesQ(Math.random()<.6?o.slice().sort((a,b)=>vus(a)-vus(b))[0]:pick(o))}
// trois réussites de suite du premier coup : la marche suivante ; deux erreurs de suite : la marche d'avant. Jamais au-dessus du plafond de l'âge.
function mesResult(Q,first){const I=mesI(Q.mes),ici=Q.lv===I.n;
 if(first){I.ok++;I.m=0;if(ici&&++I.s>=3&&I.n<mesTop()){I.n++;I.s=0;setTimeout(()=>toast(`🎉 ${MES_NOM[Q.mes][0]} Nouveau défi : ${MES_NIV[Q.mes][I.n]}`),900)}}
 else{I.err++;I.s=0;if(ici&&++I.m>=2&&I.n>0){I.n--;I.m=0}}
 save()}

/* ---------- La boîte, pour s'entraîner ---------- */
function mesBoite(retour){const o=mesOuverts();retour=typeof retour==='function'?retour:()=>{if(state==='menu')showMenu()};$('bParents').classList.add('hide');
 const m=openModal(`<div class="card"><div class="ctop"><span class="tag">🧰 La boîte à mesures · ${o.length} sur ${MES.length}</span><button class="x" id="mbX">✕</button></div>
  <h2>Les instruments de Bip</h2>
  <div class="arche mesb">${MES.map(id=>o.includes(id)?`<button class="mesi" data-i="${id}"><em>${MES_NOM[id][0]}</em><b>${MES_NOM[id][1]}</b><br>${MES_NIV[id][mesI(id).n]}</button>`:`<div class="vide"><em>${MES_NOM[id][0]}</em>?</div>`).join('')}</div>
  <p class="instr">Touche un instrument pour t’entraîner : trois questions, sans chrono.</p></div>`,'mesures');
 m.querySelector('#mbX').onclick=()=>{SFX.tap();closeModal();retour()};
 m.querySelectorAll('.mesi').forEach(b=>b.onclick=()=>{SFX.tap();const id=b.dataset.i;let i=0;
  const suite=()=>{if(i>=3)return mesBoite(retour);askQ({kind:'m',M:mesQ(id),title:`${MES_NOM[id][0]} ${MES_NOM[id][1]}`,prog:[i,3],done:()=>{i++;setTimeout(suite,450)}})};closeModal();suite()});
}
jeuTest({MES,MES_GEN,mesQ,mesOuvre,mesOuverts,mesAuto,mesResult,mesI,mesS,mesBoite,mesAge});
