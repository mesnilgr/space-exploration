// Chaque enregistrement cité existe, est crédité, et a un morceau de secours joué par le jeu.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
const s=readFileSync(new URL('../src/g3_ui.js',import.meta.url),'utf8'),cr=readFileSync(new URL('../musique/CREDITS.md',import.meta.url),'utf8');
const T=new Function(s.slice(s.indexOf('const TRACKS={'),s.indexOf('const NOTE_I'))+'return TRACKS')();
test('musique : fichiers, crédits et secours',()=>{
 for(const[id,t]of Object.entries(T)){
  if(t.rec){assert.ok(existsSync(new URL(`../musique/${t.rec}.mp3`,import.meta.url)),t.rec);assert.ok(cr.includes(`\`${t.rec}.mp3\``),t.rec);assert.ok(t.p&&t.li,id)}
  assert.ok(t.mel||t.arp||T[t.sub]&&(T[t.sub].mel||T[t.sub].arp),id+' sans secours')}
 const pl=s.match(/const playlist=.*/)[0];for(const[,id]of pl.matchAll(/'([a-z0-9]+)'/g))if(!['boss','menu'].includes(id))assert.ok(T[id],id);
});

// ---- Le moteur de musique, joué dans un faux navigateur : fichier présent, absent, ou très lent ----
import vm from 'node:vm';
function monde(reseau,navigateur){
 // une horloge à la main : minuteries et promesses avancent seulement quand l'essai le dit
 let now=0;const T=[];const lance=[],notes=[];
 const gain=()=>({gain:{value:1,setValueAtTime(){},exponentialRampToValueAtTime(){},setTargetAtTime(v){this.value=v}},connect(){},disconnect(){}});
 const AC={get currentTime(){return now},createGain:gain,
  createOscillator:()=>({frequency:{value:0},connect(){},start(){notes.push(now)},stop(){}}),
  createBufferSource:()=>{const s={buffer:null,loop:false,connect(){},start(t){lance.push({quand:t,duree:s.buffer.duration,src:s});},stop(){s.stoppe=true}};return s},
  decodeAudioData:(b,ok)=>ok({duration:b.duree}),state:'running'};
 const ctx={AC,master:{},SAVE:{music:true},state:'play',IS_SAT:false,IS_MOON:false,IS_EARTH:false,ICI:null,voixDem:null,voixParle:()=>!!ctx.parle,askCur:null,toast(){},tbHush:()=>false,Math:Object.assign(Object.create(Math),{random:()=>.5}),Object,Promise,Infinity,// (le hasard est fixé : sur Mars, le 3e morceau de la liste, qui a un morceau de secours)
  setTimeout:(f,ms)=>{T.push({f,t:now+ms/1000,on:true});return T.length},clearTimeout:i=>{if(T[i-1])T[i-1].on=false},setInterval:f=>{ctx.tick=f;return 1},
  fetch:u=>reseau(u,()=>now),window:{speechSynthesis:null},speechSynthesis:null};
 if(navigateur)ctx.navigator=navigateur;
 const src=s.slice(s.indexOf('const TRACKS={'),s.indexOf('// Voix\n'));
 // (le bouton de pause et les réglages vivent dans le même morceau de code : on les sort avec le lecteur)
 const X=vm.runInNewContext(src+';({Music,musEtat,musLigne,pause:v=>{musPause=v},K:{MUS_REC,MUS_VOL,MUS_SOUS_VOIX,MUS_SOUS_QUESTION,MUS_SOUS_IOS,SUR_IOS}})',ctx),Music=X.Music;
 // avance le temps par pas de 0,2 s, comme le jeu : minuteries échues, puis le tic de la musique, puis les promesses
 const passe=async sec=>{const fin=now+sec;while(now<fin-1e-9){now=Math.round((now+.2)*10)/10;for(const m of T)if(m.on&&m.t<=now){m.on=false;m.f()}ctx.tick&&ctx.tick();for(let i=0;i<6;i++)await Promise.resolve()}};
 return {Music,X,ctx,AC,lance,notes,passe,get now(){return now}};
}
const fichier=duree=>({ok:true,arrayBuffer:async()=>({duree})});

test('musique : un enregistrement présent joue tout de suite, et le jeu ne joue pas ses propres notes par-dessus',async()=>{
 const demandes=[];const w=monde(u=>{demandes.push(u);return Promise.resolve(fichier(100))});
 w.Music.start();await w.passe(3);
 assert.equal(demandes.length,1);assert.match(demandes[0],/^musique\/[a-z0-9]+\.mp3$/);
 assert.equal(w.lance.length,1,'l’orchestre est lancé');assert.equal(w.notes.length,0,'aucune note du jeu');
 assert.deepEqual({...w.Music.etat()},{ok:1,ko:0});assert.ok(w.Music.now().rec);
 await w.passe(60);assert.equal(w.lance.length,1,'il ne repart pas avant sa fin');
});

test('musique : un enregistrement absent (dossier musique/ manquant sur le site) laisse la place aux airs joués par le jeu',async()=>{
 const w=monde(()=>Promise.resolve({ok:false}));
 w.Music.start();await w.passe(3);
 assert.equal(w.lance.length,0);assert.ok(w.notes.length>10,'le jeu joue lui-même');
 assert.equal(w.Music.etat().ko,1);assert.equal(w.Music.etat().ok,0);
 const air=w.Music.now();assert.ok(air.mel||air.arp,'un air que le jeu sait jouer');
});

test('musique : un enregistrement très lent n’est plus perdu : le jeu joue d’abord lui-même, puis l’orchestre prend la suite',async()=>{
 // le fichier arrive au bout de 22 secondes
 let livre=null;const w=monde(()=>new Promise(ok=>{livre=()=>ok(fichier(90))}));
 w.Music.start();await w.passe(14);
 assert.equal(w.notes.length,0,'pendant 15 s, on attend l’orchestre');
 await w.passe(4);const n=w.notes.length;assert.ok(n>10,'passé 15 s, le jeu joue lui-même');assert.equal(w.lance.length,0);
 const joue=w.Music.now();assert.ok(joue.mel||joue.arp,'l’air de secours est jouable (pas un morceau sans notes)');
 livre();await w.passe(2);
 assert.equal(w.lance.length,1,'l’orchestre arrive et démarre');assert.deepEqual({...w.Music.etat()},{ok:1,ko:0},'un fichier lent n’est pas un fichier manquant');
 assert.ok(w.Music.now().rec,'on écoute de nouveau l’enregistrement');assert.ok(w.Music.now().sub,'(un morceau qui a un secours : le cas où l’oubli se verrait)');
 const apres=w.notes.length;await w.passe(30);assert.equal(w.notes.length,apres,'le jeu ne rejoue plus ses notes par-dessus l’orchestre');
});

test('musique : sur un lieu ou un monde, la liste ne contient que des morceaux connus, et la musique coupée ne télécharge rien',async()=>{
 let n=0;const w=monde(()=>{n++;return Promise.resolve(fichier(50))});w.ctx.SAVE.music=false;
 w.Music.start();await w.passe(5);assert.equal(n,0,'musique coupée : aucun téléchargement');assert.equal(w.Music.now(),null);
 w.ctx.SAVE.music=true;await w.passe(2);assert.equal(n,1);
});

// ---- 30 déc. 2026 : « je n'entends plus la musique ». Les niveaux, le bouton de pause, l'essai des parents. ----
const g3=s,g4=readFileSync(new URL('../src/g4_loop.js',import.meta.url),'utf8'),g2=readFileSync(new URL('../src/g2_play.js',import.meta.url),'utf8');
const pres=(a,b,m)=>assert.ok(Math.abs(a-b)<1e-9,`${m} : ${a} au lieu de ${b}`);

test('musique : elle reste audible sous la voix, plus forte qu’avant, et ne sature jamais',async()=>{
 const w=monde(()=>Promise.resolve(fichier(100))),{K}=w.X,niv=()=>{w.Music.niveau();return w.Music.diag().gain};
 w.Music.start();await w.passe(2);assert.equal(w.Music.diag().entend,'orchestre');
 pres(niv(),.5,'en jeu, sans voix');
 w.ctx.parle=true;pres(niv(),.5*K.MUS_SOUS_VOIX,'sous une phrase de Bip');
 w.ctx.askCur={kind:'sp'};pres(niv(),.5*K.MUS_SOUS_QUESTION,'sous la voix d’une question');
 w.ctx.parle=false;pres(niv(),.5,'pendant une question, quand la voix se tait');w.ctx.askCur=null;
 w.ctx.state='menu';pres(niv(),.32,'au menu');w.ctx.state='play';
 w.ctx.SAVE.musVol=2;pres(niv(),.5*K.MUS_VOL[2],'forte');w.ctx.SAVE.musVol=0;pres(niv(),.5*K.MUS_VOL[0],'douce');w.ctx.SAVE.musVol=7;pres(niv(),.5,'un réglage inconnu vaut « normale »');delete w.ctx.SAVE.musVol;
 // les garde-fous : c'est la double baisse (la nôtre, puis celle de la tablette) qui faisait disparaître la musique
 assert.ok(K.MUS_SOUS_VOIX>=.5,'sous une phrase de Bip, la musique garde au moins la moitié de son niveau');
 assert.ok(K.MUS_SOUS_QUESTION>=.3&&K.MUS_SOUS_QUESTION<K.MUS_SOUS_VOIX,'sous une question, un peu moins, mais jamais presque rien');
 assert.ok(K.MUS_REC>=2.2,'plus forte qu’en décembre (1,7)');assert.ok(K.MUS_VOL[0]<1&&K.MUS_VOL[1]===1&&K.MUS_VOL[2]>1);
 pres(K.MUS_REC*K.MUS_VOL[0],1.68,'« douce » = l’ancien niveau');
 // la chaîne entière (enregistrement, musique, sortie) : les crêtes des fichiers montent à 0,8 ; même « forte », on reste sous 1
 assert.ok(K.MUS_REC*.5*K.MUS_VOL[2]*.5*.82<.8,'« forte » ne sature pas');
 assert.match(g3,/master\.gain\.value=\.5;/,'(la sortie est toujours à 0,5 : sinon, refaire ce calcul)');
 assert.equal(K.SUR_IOS,false);
});

test('musique : sur iPad et iPhone, où le système baisse déjà la musique sous la voix, le jeu n’en rajoute presque pas',async()=>{
 const IPAD='Mozilla/5.0 (iPad; CPU OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1',MAC='Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Safari/605.1.15';
 const cas=[['iPad ancien',{userAgent:IPAD,platform:'iPad',maxTouchPoints:5},true],['iPad récent (il se présente comme un Mac tactile)',{userAgent:MAC,platform:'MacIntel',maxTouchPoints:5},true],
  ['iPhone',{userAgent:IPAD.replace('iPad','iPhone'),platform:'iPhone',maxTouchPoints:5},true],['vrai Mac',{userAgent:MAC,platform:'MacIntel',maxTouchPoints:0},false],
  ['tablette Android',{userAgent:'Mozilla/5.0 (Linux; Android 14; Tablet) AppleWebKit/537.36 Chrome/131 Safari/537.36',platform:'Linux armv81',maxTouchPoints:5},false],['navigateur sans nom',{},false]];
 for(const[nom,nav,ios]of cas){
  const w=monde(()=>Promise.resolve(fichier(100)),nav),{K}=w.X,niv=()=>{w.Music.niveau();return w.Music.diag().gain};assert.equal(K.SUR_IOS,ios,nom);
  w.Music.start();await w.passe(2);pres(niv(),.5,nom+', sans voix');
  w.ctx.parle=true;pres(niv(),.5*(ios?K.MUS_SOUS_IOS[0]:K.MUS_SOUS_VOIX),nom+', sous une phrase de Bip');
  w.ctx.askCur={};pres(niv(),.5*(ios?K.MUS_SOUS_IOS[1]:K.MUS_SOUS_QUESTION),nom+', sous la voix d’une question')}
 const K=monde(()=>Promise.resolve(fichier(1))).X.K;assert.ok(K.MUS_SOUS_IOS[0]>=.9&&K.MUS_SOUS_IOS[1]>=.5&&K.MUS_SOUS_IOS[1]<K.MUS_SOUS_IOS[0]);
});

test('musique : le bouton du menu de pause la coupe pour la partie en cours seulement, les parents la coupent pour de bon',async()=>{
 const w=monde(()=>Promise.resolve(fichier(100)));w.Music.start();await w.passe(2);assert.equal(w.lance.length,1);
 w.X.pause(true);await w.passe(1);
 assert.equal(w.Music.diag().gain,0);assert.equal(w.Music.now(),null,'plus rien ne joue');assert.ok(w.lance[0].src.stoppe,'l’enregistrement est arrêté');
 assert.equal(w.ctx.SAVE.music,true,'rien n’est changé dans la sauvegarde');
 assert.match(w.X.musLigne(),/pour cette partie/);assert.match(w.X.musEtat(),/menu de pause/);
 w.X.pause(false);await w.passe(2);assert.equal(w.lance.length,2,'elle repart');assert.equal(w.Music.diag().gain,.5);assert.match(w.X.musLigne(),/En ce moment/);
 w.ctx.SAVE.music=false;await w.passe(1);assert.equal(w.Music.now(),null);assert.match(w.X.musLigne(),/espace parents/);assert.equal(w.X.musEtat(),'Musique coupée.');
 // le câblage : le bouton de pause n'écrit plus rien, une nouvelle partie remet la musique, une ancienne coupure est levée une seule fois
 const bouton=g3.split('\n').find(l=>l.includes("m.querySelector('#pM');if(pM)pM.onclick"));
 assert.ok(bouton&&bouton.includes('musPause=!musPause'));assert.ok(!/SAVE\.music\s*=|save\(\)/.test(bouton),'le bouton de pause ne touche pas à la sauvegarde');
 assert.match(g3,/\$\{SAVE\.music\?`<button class="btn" id="pM">/,'coupée par les parents : pas de bouton pour l’enfant');
 assert.match(g4,/function startGame\(\)\{\n musPause=false;/);
 // … et quand on rouvre le jeu après plus de dix minutes ailleurs (une tablette garde la page en mémoire, sans repasser par le menu)
 {const ligne=g4.split('\n').find(l=>l.includes("addEventListener('visibilitychange'"));assert.ok(ligne);
  let h=null,t=1e6;const c={musPause:true,document:{hidden:false,addEventListener(n,f){assert.equal(n,'visibilitychange');h=f}},Date:{now:()=>t}};vm.runInNewContext(ligne,c);
  const absence=min=>{c.document.hidden=true;h();t+=min*6e4;c.document.hidden=false;h()};
  absence(3);assert.equal(c.musPause,true,'trois minutes ailleurs : la musique reste coupée');
  absence(11);assert.equal(c.musPause,false,'onze minutes ailleurs : elle revient');
  c.musPause=true;t+=3.6e6;h();assert.equal(c.musPause,true,'(sans être parti, rien ne change)')}
 const mig=g2.split('\n').find(l=>l.startsWith('if(SAVE.musV!==1)'));assert.ok(mig);
 const joue=S=>{new Function('SAVE',mig)(S);return S};
 assert.deepEqual(joue({music:false}),{music:true,musV:1},'une coupure d’avant (peut-être un doigt d’enfant) est levée');
 assert.deepEqual(joue({music:false,musV:1}),{music:false,musV:1},'ensuite, le choix des parents est respecté');
 assert.ok(g2.indexOf(mig)>g2.indexOf("store.get('save'"),'(juste après la lecture de la sauvegarde)');
});

test('musique : « Tester la musique » joue douze secondes à plein volume, même coupée, même si Bip parle',async()=>{
 const demandes=[];const w=monde(u=>{demandes.push(u);return Promise.resolve(fichier(100))});w.ctx.SAVE.music=false;
 w.Music.start();await w.passe(2);assert.equal(demandes.length,0);assert.equal(w.X.musEtat(),'Musique coupée.');
 w.ctx.parle=true;w.ctx.askCur={};assert.equal(w.Music.essayer(),true);await w.passe(2);
 assert.equal(w.lance.length,1,'l’orchestre joue');assert.equal(w.Music.diag().gain,.5,'à plein volume');assert.match(w.X.musEtat(),/^On entend : .+ \(enregistrement d’orchestre\)\.$/);
 await w.passe(11);assert.equal(w.Music.now(),null,'puis la musique se tait de nouveau');assert.ok(w.lance[0].src.stoppe);assert.equal(w.Music.diag().gain,0);
 // sans le son démarré, l'essai ne fait rien (le bouton démarre le son avant)
 const v=monde(()=>Promise.resolve(fichier(100)));assert.equal(v.Music.essayer(),false);
 assert.match(g3,/if\(b\.id==='pMT'\)\{audioInit\(\);Music\.essayer\(\)\}/);
});

test('musique : l’espace parents dit ce qu’on entend, et sinon pourquoi',async()=>{
 // 1. l'enregistrement se charge, puis joue
 let livre=null;let w=monde(()=>new Promise(ok=>{livre=()=>ok(fichier(90))}));w.Music.start();await w.passe(1);
 assert.equal(w.Music.diag().entend,'attente');assert.match(w.X.musEtat(),/se charge/);
 livre();await w.passe(1);assert.equal(w.Music.diag().entend,'orchestre');assert.match(w.X.musEtat(),/enregistrement d’orchestre/);
 // 2. le fichier manque sur le site, le réseau manque, la tablette ne sait pas le lire : le jeu joue ses notes, et dit pourquoi
 for(const[reseau,decode,mot]of[[()=>Promise.resolve({ok:false}),null,'absent du site'],[()=>Promise.reject(new Error('x')),null,'pas de réseau'],[()=>Promise.resolve(fichier(90)),(b,ok,no)=>no(new Error('x')),'ne sait pas lire']]){
  w=monde(reseau);if(decode)w.AC.decodeAudioData=decode;w.Music.start();await w.passe(2);
  assert.equal(w.Music.diag().entend,'notes',mot);assert.ok(w.notes.length>0,mot);assert.ok(w.X.musEtat().includes(mot),w.X.musEtat());assert.match(w.X.musEtat(),/le jeu joue l’air lui-même/)}
 // … et « Tester la musique » redemande l'enregistrement qui avait manqué
 let n=0;w=monde(()=>{n++;return Promise.resolve(n===1?{ok:false}:fichier(80))});w.Music.start();await w.passe(2);assert.equal(w.Music.diag().entend,'notes');
 w.Music.essayer();await w.passe(2);assert.equal(n,2);assert.equal(w.Music.diag().entend,'orchestre','l’orchestre a eu une deuxième chance');
 // 3. un enregistrement très lent
 w=monde(()=>new Promise(()=>{}));w.Music.start();await w.passe(17);assert.match(w.X.musEtat(),/tarde à arriver/);
 // 4. le son de la tablette n'a pas démarré, ou attend un appui
 w=monde(()=>Promise.resolve(fichier(90)));w.Music.start();await w.passe(1);w.AC.state='suspended';assert.match(w.X.musEtat(),/touchez l’écran/);
 w.ctx.AC=null;assert.match(w.X.musEtat(),/pas encore démarré/);
 // le câblage dans l'espace parents : volume, essai, ligne d'état remise à jour toute seule
 for(const m of[/id="pMV"/,/id="pMT">▶ Tester la musique/,/id="pMS">\$\{esc\(musEtat\(\)\)\}/,/SAVE\.musVol=\+b\.dataset\.v;save\(\)/,/setInterval\(\(\)=>\{if\(!etat\(\)\)clearInterval\(iv\)\},500\)/])assert.match(g3,m);
});
