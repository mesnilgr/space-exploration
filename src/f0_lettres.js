/* ================= L'ÉCOLE DES LETTRES (les plus jeunes : étapes « Lettres » et « Syllabes ») =================
   Pour un enfant qui ne sait pas encore lire : d'abord les LETTRES, puis les SYLLABES, et seulement après les MOTS.
   Tant que l'étape d'orthographe (spLv, edu_sons.js) est 0 ou 1, TOUTES les questions de mots du jeu passent par ici (askQ, g3k_clavier.js) :
   questions de Bip, épreuves, repaires, Défi du Sablier, et même les questions du carnet de français. Un monstre n'a rien à faire de spécial.

   Étape 0, les lettres. Une lettre à la fois, les plus courantes du français d'abord (ECO_ORDRE ; le « a » passe devant le « e » : son son est plus net).
   Chaque lettre a un mot de référence (« m comme moto ») et se travaille en trois marches :
     1. « Voici la lettre M. Elle fait meuh. Comme dans moto. » La lettre est montrée (M m) : il suffit de la retrouver sur le clavier.
     2. « Trouve la lettre qui fait meuh, comme dans moto. » La lettre n'est plus montrée.
     3. « Écoute bien : mouton. Au début, on entend meuh. » Puis, plus tard, sans l'aide : « Par quelle lettre commence le mot : mouton ? »
   Une lettre nouvelle n'arrive que si l'enfant n'en a pas déjà deux en cours, et jamais plus de trois par jour à 5 ans : on avance à son rythme.
   Les lettres reviennent comme les mots : le jour même, le lendemain, puis 3, 7, 21 et 60 jours après. « Sue » = retrouvée par son son un autre jour.
   Le clavier : chaque touche montre la majuscule et la minuscule. À 5 ans, il se limite aux lettres du mot (les autres touches ne sont que des places vides) ;
   à 6 ans et plus, il s'allume lettre par lettre : les lettres pas encore rencontrées sont éteintes.
   Après UNE erreur, pas de deuxième essai à l'aveugle : la lettre est montrée, sa touche clignote, et l'enfant réussit toujours.

   Étape 1, les syllabes (dès que 6 lettres sont sues). Deux lettres connues qui chantent ensemble : « sa », comme au début de salade.
   Les premières syllabes sont montrées, puis dictées. Les lettres continuent d'arriver, entre deux syllabes.
   Quand 12 syllabes sont réussies, les petits mots arrivent, syllabe par syllabe (mo|to), d'abord ceux sans « e » muet à la fin.
   Passage aux mots entiers (un son par semaine) : les 26 lettres retrouvées par leur son, 22 sues, 25 syllabes et 12 petits mots réussis,
   7 petits mots sur 10 écrits du premier coup, et 8 bonnes réponses sur les 10 dernières. Écrire une syllabe ou un mot fait aussi réviser ses lettres.
   À 6 ans et plus, une lettre est d'abord demandée par son son : si l'enfant la trouve, elle est comptée comme sue, on ne la lui apprend pas.
   Les parents peuvent cocher les lettres déjà connues (espace parents) : le jeu les vérifie au lieu de les apprendre.

   Ce que le jeu retient (dans SAVE.sp : gardé avec les statistiques, jamais effacé) :
     lt[lettre] = [boîte 0-6, jour où elle est due, fois demandée, n° de la dernière question, 1 si ratée la dernière fois, réussites, erreurs]
                  boîte 0 : à montrer · 1 : montrée, à retrouver par son son · 2 : retrouvée aujourd'hui · 3 et plus : sue
     sl[syllabe] = [réussites, erreurs, n° de la dernière question, 1 si ratée la dernière fois] ; sy[mot] = [réussites, erreurs]
     ec = { q: nombre de questions posées, nl: [jour, lettres nouvelles ce jour-là], ns: [jour, syllabes nouvelles ce jour-là], v: version }
   Les listes : « mot image position ». La position de la lettre dans le mot vaut 0 quand elle n'est pas écrite ; le « e » de renard est en position 1.
   Le premier mot de chaque lettre est son mot de référence. */
const ECO_ORDRE='aeistnrulodcpmvbfghjqxzykw';
const ECO_MOTS={
 a:'avion ✈️,arbre 🌳,ananas 🍍,abeille 🐝,ami 🤝',
 e:'renard 🦊 1,melon 🍈 1,requin 🦈 1,cheval 🐴 2,petit 🤏 1',
 i:'iguane 🦎,île 🏝️,image 🖼️,idée 💡,igloo 🧊',
 s:'soleil ☀️,serpent 🐍,salade 🥗,souris 🐭,sapin 🌲,sac 🎒',
 t:'tortue 🐢,tomate 🍅,tigre 🐯,train 🚆,tambour 🥁,tracteur 🚜',
 n:'nuage ☁️,nez 👃,nuit 🌃,navire 🚢,nid 🐣,noisette 🌰',
 r:'robot 🤖,renard 🦊,requin 🦈,rose 🌹,roi 🤴,radio 📻',
 u:'lune 🌙 1,usine 🏭,univers 🌌,jupe 👗 1,tulipe 🌷 1',
 l:'lapin 🐰,lion 🦁,livre 📕,lit 🛏️,loup 🐺,lampe 💡',
 o:'orange 🍊,olive 🫒,os 🦴,otarie 🦭,océan 🌊,ogre 👹',
 d:'dragon 🐉,dé 🎲,dent 🦷,dinosaure 🦕,dauphin 🐬,domino 🀄',
 c:'canard 🦆,carotte 🥕,camion 🚚,cadeau 🎁,cochon 🐷,clé 🔑,crabe 🦀',
 p:'pomme 🍎,papillon 🦋,poisson 🐟,poule 🐔,pizza 🍕,pirate 🏴‍☠️,panda 🐼',
 m:'moto 🏍️,mouton 🐑,maison 🏠,main ✋,montagne ⛰️,melon 🍈',
 v:'vélo 🚲,vache 🐄,voiture 🚗,volcan 🌋,valise 🧳',
 b:'banane 🍌,ballon 🎈,bateau ⛵,bébé 👶,bus 🚌,baleine 🐋',
 f:'fusée 🚀,fleur 🌸,fraise 🍓,fromage 🧀,fourmi 🐜,feu 🔥',
 g:'gâteau 🎂,gorille 🦍,guitare 🎸,glace 🍦,grenouille 🐸,gant 🧤',
 h:'hibou 🦉,hérisson 🦔,hélicoptère 🚁,hippopotame 🦛',
 j:'jupe 👗,jardin 🏡,jus 🧃,jambe 🦵,jouet 🧸,judo 🥋',
 q:'quatre 4️⃣,quille 🎳,question ❓',
 x:'taxi 🚕 2,boxe 🥊 2,saxophone 🎷 2',
 z:'zèbre 🦓,zéro 0️⃣,zoo 🦁,zigzag ⚡',
 y:'yoyo 🪀,yaourt 🥛,yeux 👀',
 k:'koala 🐨,kiwi 🥝,kangourou 🦘,karaté 🥋,kayak 🛶',
 w:'wagon 🚃,kiwi 🥝 2'};
// Les syllabes : une consonne et une voyelle qui se prononcent comme elles s'écrivent (jamais ce, ci, ge, gi : le c et le g y changent de son).
// Chaque mot commence par sa syllabe, et sa première syllabe s'arrête bien là : sa|lade, ti|gre (pas « lion » ni « piano », où le i glisse).
const ECO_SYL={
 sa:'salade 🥗,sapin 🌲,samedi 📅',se:'semaine 📅,secret 🤫',si:'sirène 🧜,sirop 🍯',so:'soleil ☀️,sofa 🛋️',su:'sucre 🍬,sucette 🍭',
 ta:'tableau 🖼️,talon 👠,tabouret 🪑',te:'tenue 👕',ti:'tigre 🐯,tipi ⛺,tiroir 🗄️',to:'tomate 🍅,toboggan 🛝',tu:'tulipe 🌷,tutu 🩰,tuba 🎺',
 na:'navire 🚢,nature 🌿,nageur 🏊',ne:'neveu 👦',ni:'niche 🐶,niveau 📏',no:'note 🎵,novembre 🍂',nu:'numéro 🔢',
 ra:'radio 📻,radis 🌱,raquette 🏸',re:'renard 🦊,requin 🦈,regard 👀',ri:'rivière 🏞️,rideau 🪟,rire 😄',ro:'robot 🤖,robe 👗,rose 🌹',ru:'ruban 🎀,ruche 🐝',
 la:'lapin 🐰,lama 🦙,lavabo 🚰',le:'leçon 📚',li:'livre 📕,limace 🐌,licorne 🦄',lo:'locomotive 🚂,loto 🎱',lu:'lune 🌙,lunettes 👓,lutin 🧝',
 da:'dame 👩,date 📅',de:'demain 🌅,devinette ❓',di:'dinosaure 🦕,dimanche 📅',do:'domino 🀄,dodo 😴',du:'duvet 🪶',
 ca:'canard 🦆,cabane 🛖,café ☕,carotte 🥕,camion 🚚',co:'cochon 🐷,colibri 🐦,copain 🧒',
 pa:'papa 👨,papillon 🦋,patate 🥔,parapluie ☂️',pe:'petit 🤏,peluche 🧸,pelouse 🌱',pi:'pirate 🏴‍☠️,pile 🔋,pilote 🧑‍✈️',po:'poney 🐴,police 🚓,potiron 🎃',pu:'puma 🐆,purée 🥔',
 ma:'maman 👩,mamie 👵,marin ⚓,matin 🌅',me:'melon 🍈,menu 📋,mesure 📏',mi:'midi 🕛,minute ⏱️,miroir 🪞',mo:'moto 🏍️,moteur ⚙️',mu:'musique 🎵,museau 🐽',
 va:'vache 🐄,valise 🧳,vase 🏺',ve:'vedette ⭐',vi:'visage 🙂,vipère 🐍,vitesse 💨',vo:'volant 🏎️',
 ba:'banane 🍌,bateau ⛵,balai 🧹,baleine 🐋',bi:'biberon 🍼,bijou 💍,bison 🦬',bo:'bocal 🫙,bobine 🧵',bu:'bureau 🖥️',
 fa:'famille 👪,farine 🌾,fatigue 😴',fe:'fenêtre 🪟',fi:'filet 🥅,figure 🙂',fo:'forêt 🌲',fu:'fusée 🚀,fumée 💨',
 ga:'garage 🚗,galette 🥞,gare 🚉',go:'gorille 🦍',
 ja:'jaguar 🐆',je:'jeton 🪙',jo:'joli 😊,joker 🃏',ju:'jupe 👗,judo 🥋,jumelles 🔭',
 ka:'karaté 🥋',ki:'kilo ⚖️,kimono 🥋,kiwi 🥝',ko:'koala 🐨',
 // avec « é » : elles arrivent quand 15 syllabes simples sont réussies
 bé:'bébé 👶',dé:'dé 🎲,défilé 🎉',lé:'légume 🥕',mé:'métro 🚇,médaille 🏅,météo ⛅',né:'nénuphar 🪷',pé:'pédalo 🚤',ré:'réveil ⏰,récré 🛝',té:'télé 📺,téléphone 📱',vé:'vélo 🚲',zé:'zéro 0️⃣,zébu 🐂'};
const ecoLis=s=>s.split(',').map(x=>{const[mot,emo,p]=x.trim().split(' ');return{mot,emo,p:+p||0}});
const ECO_L=Object.fromEntries(Object.entries(ECO_MOTS).map(([l,s])=>[l,ecoLis(s)]));
const ECO_S=Object.fromEntries(Object.entries(ECO_SYL).map(([l,s])=>[l,ecoLis(s)]));
const ecoNu=c=>c.normalize('NFD').replace(/[\u0300-\u036f]/g,'');// la lettre sans son accent (île → i)
const ECO_PAR_NOM='aeiouhxyw';// demandées par leur nom : les voyelles (le nom est le son), et h, x, y, w qui n'ont pas un son simple
const ECO_NOM_SON='ckq';      // trois lettres pour un même son : on dit le nom ET le son
// « Par quelle lettre commence… » : seulement quand le début du mot fait entendre la lettre, sans hésitation possible (pas le c quand k ou q sont déjà là)
const ecoT3=(S,l)=>!'ehxywkq'.includes(l)&&!(l==='c'&&(S.lt.k||S.lt.q));

/* ---------- Ce que l'enfant sait ---------- */
function ecoS(){const S=spInit();if(!S.lt)S.lt={};if(!S.sl)S.sl={};if(!S.sy)S.sy={};if(!S.ec)S.ec={q:0,nl:[0,0],ns:[0,0],v:0};
 if(!S.ec.v){S.ec.v=1;// les « premières lettres » réussies avant l'école des lettres ne sont pas perdues : ces lettres seront vérifiées, pas réapprises
  const t=dayIdx(),A={};for(const[k,x]of Object.entries(S.pl||{})){const l=ecoNu((k[0]||'').toLowerCase());if(!ECO_ORDRE.includes(l)||!x)continue;const a=A[l]||(A[l]=[0,0]);a[0]+=x[0]||0;a[1]+=x[1]||0}
  for(const[l,a]of Object.entries(A))if(!S.lt[l]&&a[0]>=2&&a[0]>=2*a[1])S.lt[l]=[2,t,a[0]+a[1],0,0,a[0],a[1]];
  // un enfant de 5 ans qui était aux « syllabes » d'avant (des mots entiers à écrire) reprend par les lettres : il retrouvera les syllabes dès que six lettres seront sues
  if(S.lv===1&&AGE()<=5)S.lv=0}
 return S}
const ecoleOn=()=>{if(spLv()>=2)return false;ecoS();return spLv()<2};// (ecoS : la reprise d'une ancienne sauvegarde se fait dès la première question)
const ecoBoite=l=>{const x=ecoS().lt[l];return x?x[0]:-1};
const ecoConnues=()=>[...ECO_ORDRE].filter(l=>ecoBoite(l)>=2);// retrouvées par leur son au moins une fois
const ecoSues=()=>[...ECO_ORDRE].filter(l=>ecoBoite(l)>=3);   // retrouvées un autre jour
const ecoSylOk=S=>Object.values(S.sl).filter(x=>x[0]>0).length,ecoMotsOk=S=>Object.values(S.sy).filter(x=>x[0]>0).length;
// les petits mots sont solides quand au moins 7 sur 10 sont écrits du premier coup, depuis le début
const ecoMotsSurs=S=>{let ok=0,err=0;for(const x of Object.values(S.sy)){ok+=x[0]||0;err+=x[1]||0}return ok*3>=err*7};
const ecoCapL=()=>AGE()<=5?3:5,ecoCapS=()=>AGE()<=5?6:10,ecoMaxCours=()=>AGE()<=5?2:3,ecoMaxFragiles=()=>AGE()<=5?4:8;
const ecoRapide=()=>AGE()>=6;// à 6 ans et plus : une lettre jamais vue est d'abord demandée par son son
function ecoJour(S,k){const t=dayIdx();if(!S.ec[k]||S.ec[k][0]!==t)S.ec[k]=[t,0];return S.ec[k]}
// Les touches allumées.
// À 5 ans (règle du propriétaire, 30 déc. 2026 : « limite le clavier aux lettres du mot ») : seulement les lettres du mot montré avec son image,
// celles de la réponse et celles du reste du mot. Un accent qui n'est pas à écrire ne se voit pas sur le clavier (vélo, pour la lettre v : v, e, l, o).
// À 6 ans et plus : les lettres déjà rencontrées et celles de la réponse ; au tout début, les suivantes complètent pour qu'il y ait un vrai choix.
const ecoJuste=()=>AGE()<=5;
function ecoLit(S,rep,mot){
 if(ecoJuste()&&mot){const lit=new Set([...rep].filter(c=>ECO_ORDRE.includes(c)));
  for(const c of mot.toLowerCase())if(!rep.includes(c))for(const b of ecoNu(c==='œ'?'oe':c))if(ECO_ORDRE.includes(b))lit.add(b);
  return[...lit]}
 const lit=new Set([...ECO_ORDRE].filter(c=>S.lt[c]));for(const c of rep)if(ECO_ORDRE.includes(c))lit.add(c);
 for(const c of ECO_ORDRE){if(lit.size>=4)break;lit.add(c)}return[...lit]}

/* ---------- Choisir la prochaine question ---------- */
// La prochaine lettre. Par défaut : seulement s'il y a quelque chose à apprendre ou à revoir (sinon null).
// o.seul : seulement une lettre en cours · o.neufAvant : la lettre nouvelle passe avant les révisions · o.toujours : il en faut une, quitte à s'entraîner.
function ecoLettre(S,o){o=o||{};
 const t=dayIdx(),q=S.ec.q,L=[...ECO_ORDRE],vu=L.filter(l=>S.lt[l]),peu=vu.length<3;
 const der=l=>S.lt[l][3]||0,frais=l=>peu||q-der(l)>=2,anc=(a,b)=>der(a)-der(b);// pas la même lettre deux fois de suite, sauf tout au début
 // une lettre en cours d'apprentissage, ou ratée la dernière fois : toujours d'abord
 const c1=vu.filter(l=>(S.lt[l][0]<=1||S.lt[l][4])&&frais(l)).sort(anc);if(c1.length)return c1[0];
 if(o.seul)return null;
 // une lettre connue, à revoir aujourd'hui
 const due=vu.filter(l=>S.lt[l][0]>=2&&S.lt[l][1]<=t&&frais(l)).sort((a,b)=>S.lt[a][1]-S.lt[b][1]||anc(a,b));
 // une lettre nouvelle, la plus courante d'abord : si l'enfant n'en a pas déjà plusieurs en cours ou pas encore revues, et pas trop le même jour
 const suiv=L.find(l=>!S.lt[l]);
 const neuve=suiv&&vu.filter(l=>S.lt[l][0]<=1).length<ecoMaxCours()&&vu.filter(l=>S.lt[l][0]===2).length<ecoMaxFragiles()&&ecoJour(S,'nl')[1]<ecoCapL()?suiv:null;
 // étape des lettres : on commence la journée par revoir ce qu'on sait. Étape des syllabes : les syllabes font déjà réviser les lettres, la nouvelle passe devant.
 const l=o.neufAvant?neuve||due[0]:due[0]||neuve;if(l||!o.toujours)return l||null;
 // rien de neuf pour aujourd'hui : on s'entraîne avec les lettres déjà rencontrées, les moins récentes d'abord
 const c4=vu.filter(frais).sort(anc);if(c4.length)return pick(c4.slice(0,Math.min(3,c4.length)));
 return vu.sort(anc)[0]||suiv||L[0]}
// La question d'une lettre : 1 montrée · 2 par son son · 3 première lettre d'un mot (avec l'aide du son tant que la lettre est fraîche).
function ecoQLettre(S,l){const x=S.lt[l],vues=x?x[2]:0,b=x?x[0]:0,K=ECO_L[l],T=K.filter(k=>!k.p);
 const type=b<=0?(!vues&&ecoRapide()?2:1):b>=2&&!x[4]&&vues%2===1&&T.length&&ecoT3(S,l)?3:2;
 const k=type===3?T[(vues>>1)%T.length]:b<=1?K[0]:K[vues%K.length];// tant qu'on apprend la lettre : toujours son mot de référence
 return ecoFaitLettre(S,l,type,k,b<4)}
function ecoFaitLettre(S,l,type,k,indice){const p=k.p||0;
 return{eco:'L',type,l,mot:k.mot,emo:k.emo,p,rep:l,vrai:k.mot[p],avant:k.mot.slice(0,p),apres:k.mot.slice(p+1),montre:type===1,indice:!!indice,neuf:!S.lt[l],lit:ecoLit(S,l,k.mot)}}
// Un mot du décor (un légume de la serre…) : son début fait-il entendre sa première lettre ? Sinon, l'école pose sa propre question.
function ecoReguliere(S,w){
 if(!/^[a-zàâéèêëîïôùûçœ]{2,}$/.test(w))return false;const a=ecoNu(w[0]),b=w[1];
 if(!ECO_ORDRE.includes(a)||!ecoT3(S,a))return false;
 if('aiou'.includes(a))return!/^[aâ][iuyo]|^o[uiey]|^u[iy]/.test(w)&&!/^.[nm]([^aeiouyéèêàâîôûhnm]|$)/.test(w);// ai, au, ou, oi… an, on, in, un : un autre son
 if(a==='c'||a==='g')return'aâouôlr'.includes(b);// ce, ci, ch, ge, gi, gn : un autre son
 if(a==='p'||a==='s'||a==='t')return b!=='h';   // ph, sh, th
 return true}
// La première syllabe d'un mot du décor, si c'est une syllabe de la table, faite de lettres connues, et qu'elle s'arrête bien là (ca|rotte, ta|bleau ; pas pom|me ni poi|reau).
function ecoPremiereSyl(w,K,avecE){
 if(!/^[a-zàâéèêëîïôùûçœ]{4,}$/.test(w))return null;const s=w.slice(0,2),c=w[2],d=w[3];
 if(!ECO_S[s]||!K.has(s[0])||(s[1]==='é'?!avecE:!K.has(s[1])))return null;
 if(!/[bcdfgjklmnprstvzç]/.test(c))return null;
 if(/[aeiouyéèêàâîôû]/.test(d))return s;
 return c!==d&&/^(bl|br|cl|cr|dr|fl|fr|gl|gr|pl|pr|tr|vr|ch|ph|gn|th)$/.test(c+d)?s:null}
// Les syllabes que l'enfant peut écrire : faites de lettres connues ; celles avec « é » après 15 syllabes réussies.
const ecoAvecE=(S,K)=>K.has('e')&&ecoSylOk(S)>=15;
function ecoSylPossibles(S){const K=new Set(ecoConnues()),avecE=ecoAvecE(S,K);
 return Object.keys(ECO_S).filter(s=>K.has(s[0])&&(s[1]==='é'?avecE:K.has(s[1])))}
function ecoQSyl(S,P){const q=S.ec.q,vu=P.filter(s=>S.sl[s]),neuves=P.filter(s=>!S.sl[s]);
 // d'abord la consonne qui a le moins servi (celle qu'on vient d'apprendre), et les syllabes en « a » : sa, ta, na… puis si, ti, ni…
 const servi={};for(const k in S.sl)servi[k[0]]=(servi[k[0]]||0)+1;
 const frais=s=>q-(S.sl[s][2]||0)>=3,rang=s=>(servi[s[0]]||0)*1000+'aioueé'.indexOf(s[1])*100+ECO_ORDRE.indexOf(s[0]);
 const rates=vu.filter(s=>S.sl[s][3]&&frais(s));
 let s;
 if(rates.length&&Math.random()<.6)s=rates[0];
 else if(neuves.length&&ecoJour(S,'ns')[1]<ecoCapS()&&(vu.length<4||Math.random()<.6))s=pick(neuves.sort((a,b)=>rang(a)-rang(b)).slice(0,3));
 else{const anc=vu.filter(frais).sort((a,b)=>(S.sl[a][2]||0)-(S.sl[b][2]||0));s=anc.length?pick(anc.slice(0,5)):rates[0]||vu[0]||neuves[0]||P[0]}
 const x=S.sl[s];
 return ecoFaitSyl(S,s,pick(ECO_S[s]),x?!!x[3]:Object.keys(S.sl).length<3)}
function ecoFaitSyl(S,s,k,montre){
 return{eco:'S',syl:s,mot:k.mot,emo:k.emo,rep:s,avant:'',apres:k.mot.slice(s.length),montre:!!montre,neuf:!S.sl[s],lit:ecoLit(S,s,k.mot)}}
// Les petits mots : des syllabes simples, sans piège ; d'abord les mots tout simples (moto), puis ceux avec « é » (vélo), puis ceux qui finissent par un « e » muet (lune).
let ECO_PETITS=null;
function ecoPetits(){if(ECO_PETITS)return ECO_PETITS;const simple=/^[bdfjklmnprstvzcg]?[aeioué]$/;
 ECO_PETITS=[...MOTS.values()].filter(m=>m.d===1&&m.e&&m.syl&&m.w.length>=3&&m.w.length<=7&&/^[a-zé]+$/.test(m.w)).map(m=>({m,syl:m.syl.split('.'),muet:/e$/.test(m.w)?1:0,acc:/é/.test(m.w)?1:0}))
  .filter(x=>x.syl.length>=2&&x.syl.length<=3&&x.syl.join('')===x.m.w&&x.syl.every((s,i)=>simple.test(s)&&!/^[cg][eié]|^cu$/.test(s)&&!(i&&s[0]==='s')));// (un « s » entre deux voyelles fait « z »)
 ECO_PETITS.sort((a,b)=>a.muet-b.muet||a.acc-b.acc||a.syl.length-b.syl.length||a.m.w.length-b.m.w.length||(a.m.w<b.m.w?-1:1));return ECO_PETITS}
function ecoMotsPossibles(S){const K=new Set(ecoConnues()),avecE=ecoAvecE(S,K);
 return ecoPetits().filter(x=>[...x.m.w].every(c=>c==='é'?avecE:K.has(c)))}
function ecoQMot(S,P){const neufs=P.filter(x=>!S.sy[x.m.w]),rates=P.filter(x=>S.sy[x.m.w]&&S.sy[x.m.w][1]>S.sy[x.m.w][0]);
 const x=rates.length&&Math.random()<.35?pick(rates):neufs.length?pick(neufs.slice(0,3)):pick(P);
 return{eco:'M',mot:x.m.w,emo:x.m.e,rep:x.m.w,syls:x.syl,groupes:x.syl.map(s=>s.length),avant:'',apres:'',montre:false,neuf:!S.sy[x.m.w],lit:ecoLit(S,x.m.w,x.m.w)}}
/** La prochaine question de l'école des lettres. o.w : un mot du décor proposé par l'épreuve (un tableau sans niveau) ; on s'en sert si l'enfant le peut. */
function ecoleQ(o){const S=ecoS(),lv=spLv();S.ec.q++;
 const w=o&&o.w,hw=w&&w.lv==null&&typeof w[0]==='string'?{mot:w[0].toLowerCase().replace(/’/g,"'"),emo:w[1]||'✏️',p:0}:null;
 if(lv===0){const l=ecoLettre(S);if(l)return ecoQLettre(S,l);
  const h=hw&&ecoReguliere(S,hw.mot)?ecoNu(hw.mot[0]):'';// rien d'urgent : le mot du décor sert d'entraînement, si sa première lettre est connue
  if(h&&ecoBoite(h)>=2)return ecoFaitLettre(S,h,3,hw,ecoBoite(h)<4);
  return ecoQLettre(S,ecoLettre(S,{toujours:true}))}
 const P=ecoSylPossibles(S);
 if(P.length<4)return ecoQLettre(S,ecoLettre(S,{toujours:true}));// pas encore assez de lettres pour faire des syllabes
 const PM=ecoMotsPossibles(S),mots=ecoSylOk(S)>=12&&PM.length>=4,quoi=(mots?'MSLM':'SSL')[S.ec.q%(mots?4:3)];
 const l=ecoLettre(S,quoi==='L'?{neufAvant:true}:{seul:true});if(l)return ecoQLettre(S,l);
 if(hw){const K=new Set(ecoConnues()),s=ecoPremiereSyl(hw.mot,K,ecoAvecE(S,K));if(s)return ecoFaitSyl(S,s,hw,S.sl[s]?!!S.sl[s][3]:Object.keys(S.sl).length<3)}
 return quoi==='M'?ecoQMot(S,PM):ecoQSyl(S,P)}
/** La réponse de l'enfant. first : juste du premier coup, sans aide. Rend { sue: lettre } quand une lettre vient d'être sue, { etape: 1 ou 2 } quand l'enfant change d'étape. */
function ecoleNote(Q,first){const S=ecoS(),t=dayIdx(),q=S.ec.q,ev={};
 const a=S.act[t]||(S.act[t]=[0,0]);a[0]++;if(first)a[1]++;S.last=(S.last||[]).concat(first?1:0).slice(-10);
 if(Q.eco==='L'){const neuve=!S.lt[Q.l],x=S.lt[Q.l]||(S.lt[Q.l]=[0,t,0,0,0,0,0]),vues=x[2],avant=x[0];x[2]++;x[3]=q;
  if(first){x[5]++;x[4]=0;
   if(Q.type===1){if(x[0]<1)x[0]=1}                                           // montrée et retrouvée : on la redemande par son son
   else if(!vues){x[0]=3;x[1]=t+SP_INT[3]}                                     // trouvée par son son dès la première fois : elle était déjà sue
   else if(x[1]<=t){x[0]=Math.min(6,Math.max(1,x[0])+1);x[1]=t+SP_INT[x[0]]}}  // une marche de plus, une seule par jour
  else{x[6]++;x[4]=1;if(Q.type!==3||x[0]<2){x[0]=x[0]>=2?1:0;x[1]=t}}          // (rater « par quelle lettre commence… » ne fait pas oublier la lettre : elle revient par son son)
  if(neuve&&!(first&&Q.type===2))ecoJour(S,'nl')[1]++;
  if(avant<3&&x[0]>=3)ev.sue=Q.l}
 else if(Q.eco==='S'){const neuve=!S.sl[Q.syl],x=S.sl[Q.syl]||(S.sl[Q.syl]=[0,0,0,0]);if(neuve)ecoJour(S,'ns')[1]++;x[first?0:1]++;x[2]=q;x[3]=first?0:1}
 else{const x=S.sy[Q.mot]||(S.sy[Q.mot]=[0,0]);x[first?0:1]++}
 // écrire une syllabe ou un mot sans aide, c'est aussi retrouver ses lettres : celles qui étaient à revoir aujourd'hui montent d'une marche
 if(Q.eco!=='L'&&first)for(const c of new Set(Q.rep)){const x=S.lt[c];if(x&&x[0]>=2&&!x[4]&&x[1]<=t){const avant=x[0];x[0]=Math.min(6,x[0]+1);x[1]=t+SP_INT[x[0]];if(avant<3&&!ev.sue)ev.sue=c}}
 const bien=S.last.length>=10&&S.last.filter(Boolean).length>=8,lv=spLv();
 if(lv===0&&bien&&ecoSues().length>=6){S.lv=1;S.last=[];ev.etape=1}
 else if(lv===1&&bien&&ecoConnues().length>=26&&ecoSues().length>=22&&ecoSylOk(S)>=25&&ecoMotsOk(S)>=12&&ecoMotsSurs(S)){S.lv=2;S.last=[];sonSet(S.w.i);ev.etape=2}
 return ev}
/** Ce que Bip dit et ce que la carte écrit, pour une question. */
function ecoTexte(Q){
 if(Q.eco==='L'){const l=Q.l,nom=NOM_LETTRE[l],son=SON_LETTRE[l],parNom=ECO_PAR_NOM.includes(l),M=Q.mot[0].toUpperCase()+Q.mot.slice(1);
  const fait=l==='h'?' Elle ne fait pas de bruit.':parNom?'':` Elle fait ${son}.`;
  return{ligne:Q.type===1?'🌟 Regarde bien cette lettre':Q.type===2?'👂 Écoute, et trouve la lettre':'✏️ La première lettre du mot',
   dit:Q.type===1?`Voici la lettre ${nom}.${fait} Comme dans ${Q.mot}. Touche-la sur le clavier.`
    :Q.type===2?(parNom?`Trouve la lettre ${nom}, comme dans ${Q.mot}.`:ECO_NOM_SON.includes(l)?`Trouve la lettre ${nom}. Elle fait ${son}, comme dans ${Q.mot}.`:`Trouve la lettre qui fait ${son}, comme dans ${Q.mot}.`)
    :!Q.indice?`Par quelle lettre commence le mot : ${Q.mot} ?`
    :parNom?`Écoute bien : ${Q.mot}. Au début, on entend ${nom}. Trouve la lettre ${nom}.`:`Écoute bien : ${Q.mot}. Au début, on entend ${son}. Trouve la lettre qui fait ${son}.`,
   bravo:Q.type===3?`${M} commence par la lettre ${nom}${Q.vrai!==l?', avec un petit accent':''}.`:parNom?`C’est la lettre ${nom}.`:`La lettre ${nom} fait ${son}.`,
   aide:`C’est la lettre ${nom}.${fait} Touche-la : elle clignote.`,aideTxt:`C’est la lettre ${l.toUpperCase()} ! Touche-la : elle clignote.`,modele:`${l.toUpperCase()} ${l}`}}
 const sons=s=>[...s].map(c=>c==='é'?'é':SON_LETTRE[c]).join(', ');
 if(Q.eco==='S'){const ou=Q.mot===Q.syl?'':` Comme au début de ${Q.mot}.`;
  return{ligne:Q.montre?'🧩 Deux lettres qui chantent ensemble':'🧩 Écris la syllabe',
   dit:Q.montre?`Regarde : ${sons(Q.syl)}, ça fait ${Q.syl}.${ou} Écris : ${Q.syl}.`:`Écris la syllabe : ${Q.syl}.${ou}`,
   bravo:Q.mot===Q.syl?`${Q.syl}.`:`${Q.syl}, comme au début de ${Q.mot}.`,aide:`Écoute : ${sons(Q.syl)}. ${Q.syl}. Touche les lettres qui clignotent.`,aideTxt:'Regarde le modèle, et touche les lettres qui clignotent.',modele:Q.syl}}
 return{ligne:'📝 Un petit mot, syllabe par syllabe',dit:`Écris le mot : ${Q.mot}.`,bravo:`${Q.mot}.`,
  aide:`Écoute les syllabes : ${Q.syls.join(', ')}. Touche les lettres qui clignotent.`,aideTxt:'Regarde le modèle, et touche les lettres qui clignotent.',modele:Q.syls.join(' ')}}

/* ---------- Pour les parents ---------- */
/** Où en est l'enfant : état de chaque lettre (-1 pas vue, 0-1 en cours, 2 connue, 3 et plus sue), syllabes et petits mots réussis. */
function ecoBilan(){const S=ecoS(),etat={};for(const l of ECO_ORDRE)etat[l]=S.lt[l]?S.lt[l][0]:-1;
 return{etat,sues:ecoSues(),connues:ecoConnues(),cours:[...ECO_ORDRE].filter(l=>S.lt[l]&&S.lt[l][0]<=1),
  syls:Object.keys(S.sl).filter(k=>S.sl[k][0]>0),mots:Object.keys(S.sy).filter(k=>S.sy[k][0]>0)}}
/** Les parents cochent une lettre que l'enfant connaît déjà (elle sera vérifiée, pas apprise) ou la décochent (elle sera réapprise). Les compteurs restent. */
function ecoMarque(l,connue){const S=ecoS(),t=dayIdx(),x=S.lt[l];if(!ECO_ORDRE.includes(l))return;
 if(connue)S.lt[l]=[2,t,x?x[2]:0,0,0,x?x[5]:0,x?x[6]:0];else if(x){x[0]=0;x[1]=t;x[4]=0}}
function ecoParents(){const B=ecoBilan();
 return`<p>📚 <b>L’école des lettres.</b> Avant les mots entiers : les lettres, des plus courantes aux plus rares, puis les syllabes, puis de petits mots. Lettres sues : <b>${B.sues.length}</b> sur 26${B.cours.length?` · en cours : <b>${B.cours.map(l=>l.toUpperCase()).join(', ')}</b>`:''} · syllabes réussies : <b>${B.syls.length}</b> · petits mots : <b>${B.mots.length}</b>.</p>
  <div class="row eco" id="pEco">${[...ECO_ORDRE].map(l=>{const b=B.etat[l];return`<button class="seg let${b>=3?' sue':b>=2?' con':b>=0?' enc':''}" data-e="${l}">${l.toUpperCase()}<small>${l}</small></button>`}).join('')}</div>
  <p style="font-size:14px;color:#7a6a9e">Dans l’ordre où elles arrivent. Vert : lettre sue (retrouvée un autre jour). Vert clair : trouvée aujourd’hui, ou cochée par vous. Jaune : en cours. Gris : pas encore vue.<br>Votre enfant connaît déjà une lettre ? Touchez-la : le jeu la vérifiera au lieu de l’apprendre. Touchez une lettre verte pour qu’il la réapprenne.</p>`}
// les quatre chiffres en haut du tableau détaillé, tant que l'enfant est à l'école des lettres
function ecoTuiles(){const B=ecoBilan();return`<div><b>${B.sues.length}</b>lettres sues</div><div><b>${B.cours.length}</b>lettres en cours</div><div><b>${B.syls.length}</b>syllabes</div><div><b>${B.mots.length}</b>petits mots</div>`}
function ecoRapport(){const B=ecoBilan(),maj=a=>a.map(l=>l.toUpperCase()).join(' ');
 return['L’ÉCOLE DES LETTRES (avant les mots entiers)',`Étape : ${spLv()?'les syllabes et les petits mots':'les lettres'}`,`Lettres sues (${B.sues.length} sur 26) : ${maj(B.sues)||'(pas encore)'}`,
  `Lettres en cours : ${maj(B.cours)||'(aucune)'}`,`Syllabes réussies (${B.syls.length}) : ${B.syls.join(', ')||'(pas encore)'}`,`Petits mots réussis (${B.mots.length}) : ${B.mots.join(', ')||'(pas encore)'}`,'']}

/* ---------- Pour l'enfant : son alphabet, qui s'allume lettre après lettre (bouton « Mes lettres » de la pause) ---------- */
const ecoDitLettre=l=>{const k=ECO_L[l][0];return ecoTexte({eco:'L',type:1,l,mot:k.mot,p:k.p,vrai:k.mot[k.p]}).dit.replace(' Touche-la sur le clavier.','')};
function showLettres(){const B=ecoBilan(),n=B.sues.length;
 const m=openModal(`<div class="card wide"><div class="ctop"><span class="tag">🔤 Mes lettres</span><button class="x" id="sX">✕</button></div>
  <h2>${n?`Tu connais ${n} lettre${n>1?'s':''} sur 26 !`:'Les lettres arrivent une par une'}</h2>
  <div class="sgrid abc">${[...'abcdefghijklmnopqrstuvwxyz'].map(l=>{const b=B.etat[l],k=ECO_L[l][0];
   return`<button class="scard let${b>=3?' sue':b>=0?' cur':' lock'}" data-l="${l}"><b>${l.toUpperCase()} ${l}</b><small>${b>=0?k.emo+' '+esc(k.mot):'bientôt'}</small><em>${b>=3?'⭐':b>=2?'✓':''}</em></button>`}).join('')}</div>
  <p class="instr">Touche une lettre pour l’écouter. Une étoile : tu la connais !</p>
  <div class="btns"><button class="btn main" id="sOk">OK</button></div></div>`,'sons');
 speak(n?`Tu connais ${n} lettre${n>1?'s':''} ! Touche une lettre pour l’écouter.`:'Touche une lettre pour l’écouter.');
 m.querySelector('.sgrid').onclick=e=>{const b=e.target.closest('.scard');if(!b)return;SFX.tap();speak(ecoDitLettre(b.dataset.l))};
 m.querySelector('#sX').onclick=m.querySelector('#sOk').onclick=()=>{SFX.tap();closeModal()};
}

/* ---------- La carte ---------- */
function askEcole(o){
 const Q=ecoleQ(o),T=ecoTexte(Q),rep=Q.rep,n=rep.length,long=n>3,cells=[...rep].map(ch=>({ch,v:''})),lit=new Set(Q.lit);
 const acc=[...new Set([...rep].filter(c=>!/[a-z]/.test(c)))];
 const boxes=()=>{let g=0,gi=0;return cells.map((c,i)=>{let sep='';if(Q.groupes){if(gi>=Q.groupes[g]){g++;gi=0;sep='<i class="sylsep"></i>'}gi++}return sep+`<div class="abox" data-i="${i}"></div>`}).join('')};
 const touche=c=>`<button class="key${lit.has(c)?'':' eteinte'}" data-k="${c}"><b>${c.toUpperCase()}</b><i>${c}</i></button>`;
 // (la consigne de l'épreuve parle d'un mot à écrire : on ne la montre pas, Bip dit ce qu'il faut faire)
 const m=askShell({...o,intro:''},`<p class="sonl">${T.ligne}</p><div class="emo">${Q.emo||'🔤'}</div>
  <div class="acopy eco${Q.montre?'':' hide'}" id="aCopy">${esc(T.modele)}</div>
  <div class="aboxes" id="aB">${Q.avant?`<span class="arest av">${esc(Q.avant)}</span>`:''}${boxes()}${Q.apres?`<span class="arest">${esc(Q.apres)}</span>`:''}</div>
  <div class="kb eco${ecoJuste()?' mot':''} wait" id="aKb">${KB_ROWS.slice(0,3).map((r,ri)=>`<div class="krow">${[...r].map(touche).join('')}${ri===2&&n>1?'<button class="key del" data-k="⌫">⌫</button>':''}${ri===2&&long?'<button class="key ok inl" data-k="✓" disabled>✓</button>':''}</div>`).join('')}
   ${acc.length?`<div class="krow">${acc.map(c=>`<button class="key" data-k="${c}">${c}</button>`).join('')}</div>`:''}
   ${long?'<div class="krow okrow"><button class="key ok wide" data-k="✓" disabled>✓ Vérifier</button></div>':''}</div>`);
 const card=m.querySelector('.card.ask');const $a=s=>card.querySelector(s)||document.createElement('div');
 const S={tries:0,aide:false,shown:false,busy:false,done:false};
 askCur={kind:'sp',ans:rep,eco:Q,get shown(){return S.shown}};
 const draw=()=>{const nx=cells.findIndex(c=>!c.v);
  card.querySelectorAll('.abox').forEach(b=>{const i=+b.dataset.i,c=cells[i];b.textContent=c.v;b.classList.toggle('on',!!c.v);b.classList.toggle('next',i===nx)});
  card.querySelectorAll('.key.ok').forEach(b=>b.disabled=nx>=0);
  // après une erreur, la touche attendue clignote : l'enfant n'a plus qu'à la suivre
  card.querySelectorAll('.key.vise').forEach(b=>b.classList.remove('vise'));
  const sel=S.done?'':nx<0?'.key.ok':S.aide?`.key[data-k="${cells[nx].ch}"]`:'';// (mot fini : c'est « Vérifier » qui appelle)
  if(sel)card.querySelectorAll(sel).forEach(b=>{b.classList.add('vise');b.classList.remove('eteinte')})};
 const show=()=>{if(S.shown||!card.isConnected)return;S.shown=true;$a('#aKb').classList.remove('wait');draw()};
 // le clavier s'allume quand Bip a fini de dire la consigne (au plus tard après 3,6 secondes)
 speak(T.dit);apresVoix(show,1400,3600);$a('#aSay').onclick=()=>{SFX.tap();speak(S.aide?T.aide:T.dit)};
 const check=()=>{if(cells.some(c=>!c.v)||S.busy||S.done)return;
  if(cells.map(c=>c.v).join('')===rep){S.done=true;card.querySelectorAll('.abox').forEach(b=>b.classList.add('good'));
   if(Q.eco==='L'&&Q.vrai!==rep){const b0=card.querySelector('.abox');if(b0)b0.textContent=Q.vrai}// on montre la vraie lettre du mot (î)
   card.querySelectorAll('.key').forEach(b=>{b.disabled=true;b.classList.remove('vise')});SFX.ok();burstDom();
   const okFirst=S.tries===0,ev=ecoleNote(Q,okFirst);if(ev.sue)SAVE.stars+=3;save();if(ev.sue)updHUD();$a('#aMsg').textContent=okFirst?'Bravo !':'Bien joué !';
   speak((okFirst?pick(['Bravo ! ','Parfait ! ','Super ! ']):'Bien joué ! ')+T.bravo);
   if(ev.etape)setTimeout(()=>{toast(ev.etape===1?'🎉 Bravo ! Tu connais déjà plein de lettres : voici les syllabes !':'🎉 Bravo ! Tu sais écrire des syllabes et des petits mots : voici les mots entiers !');SFX.win()},1100);
   else if(ev.sue)setTimeout(()=>toast(`⭐ Tu connais la lettre ${ev.sue.toUpperCase()} ! +3 ⭐`),900);
   askFinish(m,o,okFirst,{k:'eco',eco:Q},kh);return}
  // une seule erreur compte : ensuite le modèle est montré et les touches clignotent, l'enfant réussit toujours
  SFX.no();S.busy=true;S.tries++;
  card.querySelectorAll('.abox').forEach(b=>{const c=cells[+b.dataset.i];b.classList.add(c.v===c.ch?'good':'bad')});
  S.aide=true;card.classList.add('copy');$a('#aMsg').textContent=T.aideTxt;const cp=$a('#aCopy');cp.textContent=T.modele;cp.classList.remove('hide');speak(T.aide);
  setTimeout(()=>{if(!card.isConnected)return;cells.forEach(c=>c.v='');card.querySelectorAll('.abox').forEach(b=>b.classList.remove('good','bad'));S.busy=false;draw()},1300)};
 const key=k=>{if(S.done||S.busy||!S.shown)return;
  if(k==='✓'){check();return}
  if(k==='⌫'){if(S.aide)return;for(let i=cells.length-1;i>=0;i--)if(cells[i].v){cells[i].v='';break}SFX.tap();draw();return}
  const i=cells.findIndex(c=>!c.v);if(i<0||!lit.has(k)&&!acc.includes(k))return;
  if(S.aide&&k!==cells[i].ch){SFX.boing();return}// avec l'aide, seule la touche qui clignote répond : plus d'erreur possible
  cells[i].v=k;SFX.tap();direLettre(k);draw();
  // une lettre ou une syllabe : pas besoin de « Vérifier » ; on laisse la voix dire le son de la touche
  if(cells.every(c=>c.v)&&(!long||S.aide)){S.busy=true;apresVoix(()=>{S.busy=false;if(card.isConnected)check()},n===1?450:300,1000)}};
 $a('#aKb').addEventListener('pointerdown',e=>{const b=e.target.closest('.key');if(!b||b.disabled||b.classList.contains('eteinte'))return;e.preventDefault();key(b.dataset.k)});
 const kh=e=>{if(!card.isConnected||$('modal').dataset.k!=='flash'){removeEventListener('keydown',kh);return}
  if(e.key==='Backspace'){e.preventDefault();key('⌫')}else if(e.key==='Enter')key('✓');else if(e.key.length===1&&/[a-zàâéèêëîïôùûçœ]/i.test(e.key))key(e.key.toLowerCase())};
 addEventListener('keydown',kh);
}
jeuTest({ECO_ORDRE,ECO_L,ECO_S,ecoleOn,ecoleQ,ecoleNote,ecoTexte,ecoS,ecoBilan,ecoMarque,ecoPetits,askEcole,showLettres,ecoDitLettre,dayIdx});
