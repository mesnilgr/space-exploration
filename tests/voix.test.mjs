// La voix du début. Sur une tablette, la voix reste muette tant qu'une première phrase n'a pas été lancée PENDANT un appui :
// le jeu doit donc la débloquer dès le premier appui, et redire la phrase qui n'a pas pu partir.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
const ui=readFileSync(new URL('../src/g3_ui.js',import.meta.url),'utf8');
const br=readFileSync(new URL('../src/g3b_bruits.js',import.meta.url),'utf8');
const voix=ui.slice(ui.indexOf('let voixOk='),ui.indexOf('/* ---------- Bulle, toast, gros texte ---------- */'));

// Une tablette simulée : ce qu'on demande hors d'un appui est perdu, sans un mot, tant que la voix n'a pas été débloquée.
function tablette(horloge){
 const T={geste:false,libre:false,dit:[],perdu:[],now:1000,file:[],niveaux:0,coupes:0,fenetre:false};
 function U(t){this.text=t;this.volume=1}
 const S={speaking:false,pending:false,
  cancel(){T.file=[];S.speaking=false;T.coupes++},
  speak(u){if(T.geste)T.libre=true;else if(!T.libre){if(u.text.trim())T.perdu.push(u.text);return}
   if(!u.text.trim())return;T.dit.push(u.text);S.speaking=true;T.file.push(u)}};
 T.finir=()=>{for(const u of T.file.splice(0)){u.onstart&&u.onstart({});u.onend&&u.onend({})}S.speaking=false};   // les phrases lancées se terminent
 // (horloge : les minuteries du jeu sont simulées, T.avance(ms) fait passer le temps d'un coup)
 const minuteries=[];T.avance=ms=>{const fin=T.now+ms;for(;;){minuteries.sort((x,y)=>x.at-y.at);const m=minuteries[0];if(!m||m.at>fin)break;minuteries.shift();T.now=m.at;m.f()}T.now=fin};
 const ctx={speechSynthesis:S,SpeechSynthesisUtterance:U,performance:{now:()=>T.now},document:{querySelector:()=>null},
  $:()=>({classList:{contains:()=>!T.fenetre}}),AGE:()=>8,frVoice:null,__boot:{},AC:null,master:null,Music:{niveau(){T.niveaux++}},
  setTimeout:horloge?(f,ms)=>{minuteries.push({at:T.now+(ms||0),f})}:setTimeout,clearTimeout,console,state:'play',cut:false};
 ctx.window=ctx;
 const J=vm.runInNewContext(br+'\n'+voix+'\n;({speak,dire,parler,voixGeste,voixParle,apresVoix,quandCalme,boot:__boot})',ctx);
 J.appui=()=>{T.geste=true;J.voixGeste();T.geste=false};
 return{T,J,ctx};
}
const attendre=ms=>new Promise(r=>setTimeout(r,ms));

test('une phrase demandée sans appui est perdue… et dite au premier appui ; ensuite la voix marche toute seule',()=>{
 const{T,J}=tablette();
 J.speak('On continue la mission !');
 assert.deepEqual(T.dit,[]);assert.deepEqual(T.perdu,['On continue la mission !']);
 T.now+=1000;J.appui();
 assert.deepEqual(T.dit,['On continue la mission !'],'la phrase du début doit être dite pendant le premier appui');
 T.finir();J.speak('Suis le rayon de lumière.');
 assert.deepEqual(T.dit,['On continue la mission !','Suis le rayon de lumière.']);
 T.finir();T.now+=1000;J.appui();J.appui();
 assert.equal(T.dit.length,2,'une phrase qui a été dite n’est jamais redite');
});

test('un appui avant toute phrase suffit à débloquer la voix',()=>{
 const{T,J}=tablette();
 assert.equal(J.boot.geste,J.voixGeste,'le jeu doit prendre le relais du script de départ');
 J.appui();assert.equal(T.libre,true);
 J.speak('Bienvenue !');assert.deepEqual(T.dit,['Bienvenue !']);assert.deepEqual(T.perdu,[]);
 // pendant qu'une phrase est dite, un appui ne la coupe pas et n'ajoute rien derrière elle
 const coupes=T.coupes;J.appui();J.appui();
 assert.equal(T.coupes,coupes);assert.equal(T.file.length,1);
});

test('une vieille phrase perdue n’est pas redite, sauf si elle est encore à l’écran',()=>{
 let{T,J}=tablette();
 J.speak('Vieille phrase.');T.now+=60000;J.appui();
 assert.deepEqual(T.dit,[]);assert.equal(T.libre,true);
 ({T,J}=tablette());
 J.speak('Écris le mot : chat.',false,()=>true);T.now+=60000;J.appui();
 assert.deepEqual(T.dit,['Écris le mot : chat.'],'la consigne d’une question encore ouverte doit être dite');
 // une question posée au début du toucher (« Quel âge as-tu ? ») : la fin du même toucher la dit
 ({T,J}=tablette());
 J.speak('Quel âge as-tu ?');T.now+=80;J.appui();
 assert.deepEqual(T.dit,['Quel âge as-tu ?']);
 // un toucher envoie plusieurs signaux ; si le premier ne compte pas comme un appui pour la tablette, le suivant réessaie
 ({T,J}=tablette());
 J.speak('Quel âge as-tu ?');T.now+=80;J.voixGeste();assert.deepEqual(T.dit,[]);J.appui();
 assert.deepEqual(T.dit,['Quel âge as-tu ?']);
 // … mais une phrase en train d'être dite n'est pas relancée par un appui
 T.finir();J.speak('Huit ans');T.now+=80;J.appui();J.appui();
 assert.deepEqual(T.dit,['Quel âge as-tu ?','Huit ans']);
});

test('avec un bruit au début (« Bip bip ! »), la voix perdue est redite, sans le bruit',async()=>{
 const{T,J}=tablette();
 J.parler('Bip bip ! Bienvenue sur Mars.');await attendre(120);
 assert.deepEqual(T.perdu,['Bienvenue sur Mars.']);
 T.now+=1000;J.appui();
 assert.deepEqual(T.dit,['Bienvenue sur Mars.']);
 // et une phrase avec un bruit au milieu, une fois la voix débloquée : les deux morceaux, dans l'ordre
 T.finir();J.parler('Oh non ! Pouet ! Il s’enfuit.');assert.deepEqual(T.dit.slice(1),['Oh non !']);
 T.finir();await attendre(120);assert.deepEqual(T.dit.slice(1),['Oh non !','Il s’enfuit.']);
 // la voix marche : un appui pendant le bruit du début ne fait pas partir la voix avant son tour, et la phrase n'est dite qu'une fois
 T.finir();const avant=T.dit.length;J.parler('Bip bip ! Encore une phrase.');J.appui();
 assert.equal(T.dit.length,avant,'la voix attend la fin du bruit');
 await attendre(120);assert.deepEqual(T.dit.slice(avant),['Encore une phrase.']);
});

test('la musique se fait petite pendant que la voix parle, et revient après',()=>{
 const{T,J}=tablette();J.appui();
 assert.equal(J.voixParle(),false);
 J.speak('Regarde, chevalier ! Mes trois satellites tout neufs !');
 assert.equal(J.voixParle(),true);assert.ok(T.niveaux>=1,'la musique doit être prévenue tout de suite');
 T.now+=1500;assert.equal(J.voixParle(),true,'toujours en train de parler');
 T.finir();assert.equal(J.voixParle(),true,'un petit délai avant de remonter la musique');
 T.now+=700;assert.equal(J.voixParle(),false);
 // si la tablette ne prévient pas de la fin de la phrase, la musique remonte quand même
 J.speak('Bip !');T.now+=5000;assert.equal(J.voixParle(),false);
 // et tout de suite quand on coupe la voix
 J.speak('Une très longue phrase que l’on coupe en fermant la fenêtre.');J.speak('');assert.equal(J.voixParle(),false);
 assert.match(ui,/const parle=voixParle\(\),test=[^\n]*\n[^\n]*\*\(parle\?musSous\(!!askCur\):1\)/,'le niveau de la musique doit suivre la voix');
 // 30 déc. 2026 : à 20 %, on n'entendait plus la musique (sur iPad, le système la baisse déjà lui-même sous la voix, et les deux baisses s'ajoutaient).
 // Elle reste donc présente, mais toujours sous la voix : la moitié aux trois quarts sous une phrase de Bip, 30 à 50 % sous la voix d'une question.
 const[sous,quest]=ui.match(/const MUS_SOUS_VOIX=([\d.]+),MUS_SOUS_QUESTION=([\d.]+)/).slice(1).map(Number);
 assert.ok(sous>=.5&&sous<=.75,'sous une phrase de Bip : ni presque rien, ni par-dessus la voix');assert.ok(quest>=.3&&quest<=.5&&quest<sous,'sous une question : un peu moins');
 // sur iPad et iPhone, le système baisse déjà la musique sous la voix : le jeu n'en rajoute pas sous une phrase, et peu sous une question
 const ios=ui.match(/MUS_SOUS_IOS=\[([\d.]+),([\d.]+)\]/).slice(1).map(Number);assert.ok(ios[0]>=.9&&ios[0]<=1&&ios[1]>=.5&&ios[1]<ios[0],'sur iPad : '+ios);
});

test('dès l’ouverture de la page, chaque appui lance une phrase vide, puis passe la main au jeu',()=>{
 const early=html.match(/<script>\n([\s\S]*?)<\/script>/)[1];
 const on={},dits=[],play={textContent:'',classList:{add(){}},addEventListener(){}};
 function U(t){this.text=t}
 const w={document:{getElementById:()=>play,addEventListener:(t,f,capture)=>{on[t]=f;assert.equal(capture,true)}},localStorage:{getItem:()=>null},JSON,
  SpeechSynthesisUtterance:U,speechSynthesis:{speaking:false,pending:false,speak:u=>dits.push(u.text),cancel:()=>dits.push('(retirée)')}};w.window=w;
 vm.runInNewContext(early,w);
 for(const ev of['touchend','click','keydown'])assert.equal(typeof on[ev],'function',`les appuis « ${ev} » doivent être écoutés`);
 on.touchend({});on.click({});
 assert.deepEqual(dits,['',''],'une phrase vide par appui : rien d’audible');
 w.speechSynthesis.speaking=true;on.click({});assert.equal(dits.length,2,'jamais pendant qu’une phrase est dite');w.speechSynthesis.speaking=false;
 w.speechSynthesis.pending=true;on.click({});assert.equal(dits.length,2,'ni pendant qu’une phrase attend son tour');w.speechSynthesis.pending=false;
 let relais=0;w.__boot.geste=()=>relais++;on.click({});
 assert.equal(relais,1);assert.equal(dits.length,2);
 // le jeu, lui, vide toujours la file avant de parler : une phrase vide ne peut pas rester devant une vraie phrase
 assert.match(ui,/function speak\(t,funny,tenir\)\{parleNo\+\+;if\(!window\.speechSynthesis\)return;try\{speechSynthesis\.cancel\(\)\}/);
 assert.match(html,/__boot\.geste=voixGeste/);
 // le son aussi : s'il n'a pas pu démarrer (le premier toucher ne compte pas toujours comme un appui), chaque appui le relance
 let relances=0;w.__boot.ac={state:'suspended',resume(){relances++;return Promise.resolve()}};on.touchend({});
 assert.equal(relances,1);w.__boot.ac.state='running';on.touchend({});assert.equal(relances,1,'un son qui marche n’est pas relancé');
 assert.match(ui,/if\(window\.__boot\)__boot\.ac=AC;/,'le jeu doit confier son canal de son au script de départ');
});

test('une voix plus lente que prévu n’est pas coupée, mais une tablette qui dit toujours « je parle » ne bloque rien',()=>{
 const{T,J}=tablette();J.appui();
 const phrase='Regarde, chevalier ! Mes trois satellites tout neufs ! Ils vont parler avec la Terre.';
 J.speak(phrase);const prevu=400+phrase.length*80;
 T.now+=prevu+500;assert.equal(J.voixParle(),true,'la tablette parle encore : on attend');
 T.now+=prevu;assert.equal(J.voixParle(),false,'… mais pas plus d’un tiers de temps en plus');
 // une tablette qui ne prévient pas de la fin d'une phrase : dès qu'elle ne parle plus, on n'attend plus
 const t2=tablette();t2.J.appui();t2.J.speak(phrase);t2.T.now+=prevu+500;assert.equal(t2.J.voixParle(),true);
 t2.ctx.speechSynthesis.speaking=false;assert.equal(t2.J.voixParle(),false);
});

test('les phrases s’enchaînent sans se couper : la suite attend la fin de la voix',()=>{
 const{T,J,ctx}=tablette(true);J.appui();
 // apresVoix : pas avant le délai minimum, pas tant que Bip parle, et au plus tard au délai maximum
 let suite=0;const phrase='Bienvenue sur la Lune ! Ici, tu sautes six fois plus haut que sur la Terre. Essaie !';
 J.speak(phrase);J.apresVoix(()=>suite++,1000,20000);
 T.avance(2000);assert.equal(suite,0,'Bip parle encore');
 T.finir();T.avance(1000);assert.equal(suite,1,'dès que la phrase est finie');
 suite=0;J.speak('Bip !');T.finir();J.apresVoix(()=>suite++,3000,20000);T.avance(2500);assert.equal(suite,0,'jamais avant le délai minimum');T.avance(800);assert.equal(suite,1);
 suite=0;J.speak(phrase);J.apresVoix(()=>suite++,500,3000);T.avance(2900);assert.equal(suite,0);T.avance(400);assert.equal(suite,1,'au plus tard au délai maximum');
 // quandCalme : on attend aussi qu'aucune fenêtre ne soit ouverte et qu'on joue pour de bon
 T.finir();T.avance(2000);suite=0;T.fenetre=true;
 J.quandCalme(()=>suite++);
 T.avance(3000);assert.equal(suite,0,'une fenêtre est ouverte');
 T.fenetre=false;ctx.cut=true;T.avance(1000);assert.equal(suite,0,'une scène est en cours');
 ctx.cut=false;ctx.state='film';T.avance(1000);assert.equal(suite,0,'un film passe');
 ctx.state='play';J.speak(phrase);T.avance(1000);assert.equal(suite,0,'Bip parle');
 T.finir();T.avance(1500);assert.equal(suite,1);T.avance(5000);assert.equal(suite,1,'une seule fois');
 // … et on abandonne si le calme ne vient jamais
 suite=0;T.fenetre=true;J.quandCalme(()=>suite++,5000);T.avance(6000);T.fenetre=false;T.avance(3000);assert.equal(suite,0);
});

test('le film du monstre, les nouveaux coups et les questions attendent la fin de la phrase',()=>{
 const lis=f=>readFileSync(new URL('../src/'+f,import.meta.url),'utf8');
 const mon=lis('m00_monstres.js'),coups=lis('g2b_moves.js'),clav=lis('g3k_clavier.js'),boucle=lis('g4_loop.js');
 assert.match(mon,/while\(film\.i<0\|\|film\.t>=sh\.d&&!\(voixParle\(\)&&film\.t<sh\.d\+6\)\)/,'chaque plan du film attend la fin de la phrase (6 s au plus)');
 assert.match(mon,/const free=[^;]*!voixParle\(\)&&m\.ready\(\)/,'le film ne commence pas pendant que Bip parle');
 assert.match(coups,/function updUnlockQueue\(\)\{\n if\([^\n]*voixParle\(\)\)return;[^\n]*\n if\(monFilmWait>0\)return;/,'« Nouveau coup ! » ne coupe pas Bip et laisse passer le film du monstre');
 assert.match(clav,/function askFinish[^]*?apresVoix\(/,'la carte d’une question reste jusqu’à la fin de la réponse de Bip');
 assert.match(ui,/parler\(t,[^;]*,\(\)=>!b\.classList\.contains\('hide'\)\)/,'une phrase encore à l’écran peut être redite');
 // au départ de la partie, tout ce qui prépare le monde est bien exécuté (un commentaire « // » en milieu de ligne avait avalé la suite)
 const depart=boucle.split('\n').find(l=>l.includes('monStart();'));assert.ok(depart);
 const code=depart.replace(/\/\*.*?\*\//g,'').split(/(?<!:)\/\//)[0];
 for(const f of['checkUnlocks(true)','applyPowers()','resetRobots()','placeCrystals()'])assert.ok(code.includes(f),`${f} doit rester appelé au départ`);
});
