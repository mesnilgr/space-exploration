/* ================= SONS, VOIX, INTERFACE, ÉPREUVES ================= */
let AC=null,master=null,eng=null,humN=null,rumN=null;
function audioInit(){if(AC){if(AC.state==='suspended')AC.resume();return}try{AC=window.__boot&&__boot.ac||new (window.AudioContext||window.webkitAudioContext)();if(window.__boot)__boot.ac=AC;if(AC.state==='suspended')AC.resume();master=AC.createGain();master.gain.value=.5;master.connect(AC.destination);Music.start()}catch(e){}}
function tone(f,d=.12,type='sine',v=.25,slide=0,delay=0){if(!AC)return;const t=AC.currentTime+delay;const o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(slide)o.frequency.exponentialRampToValueAtTime(Math.max(30,f*slide),t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(master);o.start(t);o.stop(t+d+.02)}
function noise(d=.2,v=.2,f=1200,delay=0){if(!AC)return;const t=AC.currentTime+delay;const b=AC.createBuffer(1,AC.sampleRate*d,AC.sampleRate);const a=b.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=(Math.random()*2-1)*(1-i/a.length);const s=AC.createBufferSource();s.buffer=b;const fl=AC.createBiquadFilter();fl.type='bandpass';fl.frequency.value=f;const g=AC.createGain();g.gain.value=v;s.connect(fl);fl.connect(g);g.connect(master);s.start(t)}
function sweep(type,fs,ts,v,fb){if(!AC)return;const t=AC.currentTime,d=ts[ts.length-1];const o=AC.createOscillator(),g=AC.createGain(),f=AC.createBiquadFilter();o.type=type;f.type='bandpass';f.Q.value=3;
 o.frequency.setValueAtTime(fs[0],t);f.frequency.setValueAtTime(fb[0],t);ts.forEach((x,i)=>{o.frequency.exponentialRampToValueAtTime(fs[i+1],t+x);f.frequency.exponentialRampToValueAtTime(fb[i+1],t+x)});
 g.gain.setValueAtTime(.001,t);g.gain.exponentialRampToValueAtTime(v,t+Math.min(.1,d*.3));g.gain.exponentialRampToValueAtTime(.001,t+d+.03);o.connect(f);f.connect(g);g.connect(master);o.start(t);o.stop(t+d+.06)}
const SFX={
 swing:(p=1)=>{sweep('sawtooth',[140*p,340*p,105*p],[.12,.34],.2,[500,1900,420]);noise(.3,.06,1700)},
 spin:()=>{sweep('sawtooth',[120,300,150,320,110],[.12,.26,.4,.58],.2,[450,1700,600,1800,400]);noise(.55,.07,1500)},
 dive:()=>sweep('sawtooth',[90,420],[.35],.16,[300,2200]),
 whir:()=>{sweep('sawtooth',[180,260],[.1],.06,[700,1400])},
 slam:()=>{tone(70,.55,'sine',.5,.4);noise(.45,.35,280);noise(.25,.22,2600,.02);tone(140,.3,'square',.08,.5)},
 ignite:(v=1)=>{sweep('sawtooth',[45,190,120],[.25,.45],.16*v,[200,1400,500]);noise(.35,.08*v,2000)},
 hit:()=>{noise(.2,.32,3600);noise(.12,.18,900);tone(118,.16,'square',.08,.6);tone(2600,.07,'sawtooth',.04,.5)},
 power:()=>{[784,988,1175,1568,1976,2349].forEach((f,i)=>tone(f,.22,'triangle',.13,1,i*.06));noise(.5,.05,6000)},
 unlock:()=>{[523,784,659,1047,1319].forEach((f,i)=>tone(f,.3,'triangle',.17,1,i*.11));tone(262,.8,'sine',.15,1,.1)},
 hum:(on,int)=>{if(!AC)return;if(!humN){const o1=AC.createOscillator(),o2=AC.createOscillator(),lfo=AC.createOscillator(),lg=AC.createGain(),f=AC.createBiquadFilter(),g=AC.createGain();
   o1.type=o2.type='sawtooth';o1.frequency.value=86;o2.frequency.value=89.5;lfo.frequency.value=5.5;lg.gain.value=1.6;lfo.connect(lg);lg.connect(o1.frequency);
   f.type='lowpass';f.frequency.value=380;f.Q.value=2;o1.connect(f);o2.connect(f);f.connect(g);g.connect(master);g.gain.value=0;o1.start();o2.start();lfo.start();humN={o1,o2,f,g}}
  const t=AC.currentTime;humN.g.gain.setTargetAtTime(on?.028+int*.08:0,t,.06);humN.o1.frequency.setTargetAtTime(86+int*60,t,.04);humN.o2.frequency.setTargetAtTime(89.5+int*63,t,.04);humN.f.frequency.setTargetAtTime(380+int*1100,t,.04)},
 poof:()=>{[880,1175,1568,2093].forEach((f,i)=>tone(f,.12,'triangle',.12,1,i*.05))},spot:()=>tone(660,.12,'square',.08,1.4),
 boing:()=>tone(300,.3,'sine',.25,.4),jump:()=>tone(330,.2,'sine',.15,2),land:()=>noise(.12,.15,400),
 force:()=>{tone(140,.5,'sine',.3,3);noise(.4,.15,800)},star:()=>{tone(1320,.08,'triangle',.12);tone(1760,.12,'triangle',.12,1,.06)},
 ring:()=>{tone(988,.1,'triangle',.15);tone(1319,.16,'triangle',.15,1,.08)},turbo:()=>{tone(200,.5,'sawtooth',.12,4);noise(.4,.12,1500)},
 ok:()=>{[523,659,784,1047].forEach((f,i)=>tone(f,.16,'triangle',.18,1,i*.08))},no:()=>tone(240,.22,'sine',.15,.8),
 tap:()=>tone(700,.05,'sine',.1),crystal:()=>{[784,988,1175,1568,1976].forEach((f,i)=>tone(f,.25,'sine',.15,1,i*.09))},
 open:()=>{tone(180,.6,'sawtooth',.08,1.8);noise(.5,.1,600)},win:()=>{[523,659,784,659,784,1047].forEach((f,i)=>tone(f,.2,'triangle',.18,1,i*.12))},
 mount:()=>tone(400,.15,'sine',.12,1.5),go:()=>{tone(440,.15,'square',.1);tone(440,.15,'square',.1,1,.3);tone(880,.3,'square',.12,1,.6)},
 boss:()=>{[196,185,175,165].forEach((f,i)=>tone(f,.3,'sawtooth',.1,1,i*.25))},shield:()=>tone(520,.25,'sine',.15,1.6),crack:()=>{noise(.35,.3,3000);tone(1200,.3,'triangle',.12,.5)},
 step:()=>{},
 rumble:on=>{if(!AC)return;if(!rumN){const b=AC.createBuffer(1,AC.sampleRate*2,AC.sampleRate),a=b.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1;
   const src=AC.createBufferSource();src.buffer=b;src.loop=true;const f=AC.createBiquadFilter();f.type='lowpass';f.frequency.value=160;const g=AC.createGain();g.gain.value=0;src.connect(f);f.connect(g);g.connect(master);src.start();rumN={g}}
  rumN.g.gain.setTargetAtTime(on?.5:0,AC.currentTime,.3)},
 engine:v=>{if(!AC)return;if(!eng){const o=AC.createOscillator(),g=AC.createGain();o.type='sawtooth';o.frequency.value=60;const f=AC.createBiquadFilter();f.type='lowpass';f.frequency.value=500;o.connect(f);f.connect(g);g.connect(master);g.gain.value=0;o.start();eng={o,g}}
  eng.o.frequency.setTargetAtTime(55+v*120,AC.currentTime,.1);eng.g.gain.setTargetAtTime(me.car?.05+v*.05:0,AC.currentTime,.1)}
};
// Musique classique : de vrais enregistrements sous licence libre (rec, crédits dans musique/CREDITS.md).
// sub = le morceau que le jeu joue lui-même, note par note, si l'enregistrement ne se charge pas.
// Notation : NOTE:durée, la durée en unités (une croche pour la plupart, une double croche pour Bach) ; r = silence.
const TRACKS={
 printemps:{rec:'printemps1',p:'John Harrison et les Wichita State University Chamber Players',li:'CC BY-SA 3.0',t:'Le Printemps',c:'Antonio Vivaldi',w:'Les Quatre Saisons',bpm:220,wave:'triangle',
  mel:'E4:2 G#4:2 G#4:2 G#4:2 F#4:1 E4:1 B4:6 B4:1 A4:1 G#4:2 G#4:2 G#4:2 F#4:1 E4:1 B4:6 B4:1 A4:1 G#4:2 A4:1 B4:1 A4:2 G#4:2 F#4:4 D#4:2 B3:2 E4:2 G#4:2 G#4:2 G#4:2 F#4:1 E4:1 B4:6 B4:1 A4:1 G#4:2 A4:2 B4:2 G#4:2 E4:8',
  bass:'E2:8 E2:8 E2:8 E2:8 E2:8 B1:8 E2:8 B1:8 E2:8 E2:8 E2:8 E2:8'},
 matin:{t:'Au matin',c:'Edvard Grieg',w:'Peer Gynt',bpm:170,wave:'sine',
  mel:'B4:2 G#4:1 F#4:1 E4:1 F#4:1 G#4:2 B4:1 G#4:1 F#4:1 E4:1 F#4:1 G#4:1 F#4:1 G#4:1 B4:2 G#4:1 B4:1 C#5:1 G#4:1 C#5:1 B4:1 G#4:1 F#4:1 E4:6 r:2 D#5:2 B4:1 A#4:1 G#4:1 A#4:1 B4:2 D#5:1 B4:1 A#4:1 G#4:1 A#4:1 B4:1 A#4:1 B4:1 D#5:2 B4:1 D#5:1 E5:1 B4:1 E5:1 D#5:1 B4:1 A#4:1 G#4:6 r:2',
  bass:'E2:6 E2:6 E2:6 A1:6 E2:6 E2:6 G#2:6 G#2:6 G#2:6 C#2:6 G#2:6 G#2:4'},
 nuit:{rec:'nuit',p:'Advent Chamber Orchestra',li:'CC BY-SA 3.0',t:'Une petite musique de nuit',c:'Wolfgang Amadeus Mozart',w:'Sérénade n° 13',bpm:240,wave:'triangle',stac:.7,
  mel:'G4:2 r:1 D4:1 G4:2 r:1 D4:1 G4:1 D4:1 G4:1 B4:1 D5:4 C5:2 r:1 A4:1 C5:2 r:1 A4:1 C5:1 A4:1 F#4:1 A4:1 D4:4 G4:2 G4:1 B4:1 A4:1 G4:1 G4:1 F#4:1 F#4:2 A4:1 C5:1 F#4:1 A4:1 G4:2 G4:1 B4:1 A4:1 G4:1 G4:1 F#4:1 F#4:2 A4:1 C5:1 F#4:1 A4:1 G4:4 r:4',
  bass:'G2:8 G2:8 D2:8 D2:8 G2:4 D2:4 D2:4 G2:4 G2:4 D2:4 D2:4 G2:4'},
 bach:{t:'Prélude en do majeur',c:'Jean-Sébastien Bach',w:'Le Clavier bien tempéré',bpm:300,wave:'sine',stac:1.6,arp:[
  'C4 E4 G4 C5 E5','C4 D4 A4 D5 F5','B3 D4 G4 D5 F5','C4 E4 G4 C5 E5','C4 E4 A4 E5 A5','C4 D4 F#4 A4 D5','B3 D4 G4 D5 G5','B3 C4 E4 G4 C5',
  'A3 C4 E4 G4 C5','D3 A3 D4 F#4 C5','G3 B3 D4 G4 B4','G3 A#3 E4 G4 C#5','F3 A3 D4 A4 D5','F3 G#3 D4 F4 B4','E3 G3 C4 G4 C5','E3 F3 A3 C4 F4']},
 printemps3:{rec:'printemps3',p:'John Harrison et les Wichita State University Chamber Players',li:'CC BY-SA 3.0',t:'Le Printemps, danse des bergers',c:'Antonio Vivaldi',w:'Les Quatre Saisons',sub:'printemps'},
 automne:{rec:'automne1',p:'John Harrison et les Wichita State University Chamber Players',li:'CC BY-SA 3.0',t:'L’Automne',c:'Antonio Vivaldi',w:'Les Quatre Saisons',sub:'printemps'},
 largo:{rec:'hiver2',p:'John Harrison et les Wichita State University Chamber Players',li:'CC BY-SA 3.0',t:'L’Hiver, au coin du feu',c:'Antonio Vivaldi',w:'Les Quatre Saisons',sub:'bach'},
 brandebourg:{rec:'brandebourg',p:'Advent Chamber Orchestra',li:'CC BY-SA 3.0',t:'Concerto brandebourgeois n° 3',c:'Jean-Sébastien Bach',sub:'matin'},
 aria:{rec:'aria',p:'Kimiko Ishizaka, piano',li:'CC0',t:'Aria',c:'Jean-Sébastien Bach',w:'Variations Goldberg',sub:'bach'},
 poussins:{rec:'poussins',p:'Skidmore College Orchestra',li:'CC0',t:'Ballet des poussins dans leurs coques',c:'Modeste Moussorgski',w:'Tableaux d’une exposition',sub:'matin'},
 kiev:{rec:'kiev',p:'Skidmore College Orchestra',li:'CC0',t:'La Grande Porte de Kiev',c:'Modeste Moussorgski',w:'Tableaux d’une exposition',sub:'nuit'},
 baba:{rec:'baba',p:'Skidmore College Orchestra',li:'CC0',t:'La Cabane sur des pattes de poule',c:'Modeste Moussorgski',w:'Tableaux d’une exposition',sub:'roi',boss:1},
 orage:{rec:'orage',p:'John Harrison et les Wichita State University Chamber Players',li:'CC BY-SA 3.0',t:'L’Été, l’orage',c:'Antonio Vivaldi',w:'Les Quatre Saisons',sub:'roi',boss:1},
 hiver:{rec:'hiver1',p:'John Harrison et les Wichita State University Chamber Players',li:'CC BY-SA 3.0',t:'L’Hiver',c:'Antonio Vivaldi',w:'Les Quatre Saisons',sub:'roi',boss:1},
 roi:{t:'Dans l’antre du roi de la montagne',c:'Edvard Grieg',w:'Peer Gynt',bpm:280,wave:'square',stac:.55,vol:.045,boss:1,
  mel:'B3:1 C#4:1 D4:1 E4:1 F#4:1 D4:1 F#4:2 F4:1 C#4:1 F4:2 E4:1 C4:1 E4:2 B3:1 C#4:1 D4:1 E4:1 F#4:1 D4:1 F#4:1 B4:1 A4:1 F#4:1 D4:1 F#4:1 A4:4 F#4:1 G#4:1 A#4:1 B4:1 C#5:1 A#4:1 C#5:2 D5:1 A#4:1 D5:2 C#5:1 A#4:1 C#5:2 F#4:1 G#4:1 A#4:1 B4:1 C#5:1 A#4:1 C#5:1 F#5:1 E5:1 C#5:1 A#4:1 C#5:1 E5:4',
  bass:'B1:4 B1:4 B1:4 B1:4 B1:4 B1:4 B1:4 B1:4 F#1:4 F#1:4 F#1:4 F#1:4 F#1:4 F#1:4 F#1:4 F#1:4'}
};
const NOTE_I={C:0,D:2,E:4,F:5,G:7,A:9,B:11};
function noteF(n){const m=/^([A-G])(#|b)?(-?\d)$/.exec(n);if(!m)return 0;const midi=12*(+m[3]+1)+NOTE_I[m[1]]+(m[2]==='#'?1:m[2]==='b'?-1:0);return 440*Math.pow(2,(midi-69)/12)}
function parseScore(str){return str.trim().split(/\s+/).map(tok=>{const[n,d]=tok.split(':');return[n==='r'?0:noteF(n),+d||1]})}
for(const tr of Object.values(TRACKS)){
 if(tr.arp){tr.melP=[];for(const ch of tr.arp){const f=ch.split(' ').map(noteF);for(let r=0;r<2;r++)for(const i of[0,1,2,3,4,2,3,4])tr.melP.push([f[i],1])}}
 else if(tr.mel)tr.melP=parseScore(tr.mel);
 tr.bassP=tr.bass?parseScore(tr.bass):null;
}
// Niveaux de la musique (30 déc. 2026 : « je n'entends plus la musique »).
// Les enregistrements sont doux (−22 dB en moyenne). Avec les anciens réglages ils sortaient à −29 dB, et à −43 dB dès que Bip parlait.
// Or Bip parle souvent, et sur iPad et iPhone le système baisse DÉJÀ lui-même les autres sons pendant que la voix parle, et une seconde après
// (bugs.webkit.org, bogue 278598, signalé sur iOS 17) : les deux baisses s'ajoutaient, et la musique disparaissait.
// Aujourd'hui : un peu plus forte (−26 dB), à peine baissée sous une phrase de Bip (−31 dB, à peu près l'ancien niveau normal),
// davantage sous la voix d'une question (−36 dB : il faut bien entendre le son d'une lettre).
// Sur iPad et iPhone, où le système s'en charge déjà : rien de plus sous une phrase, un peu sous une question (au cas où il ne le ferait pas).
// Les parents choisissent : douce (l'ancien niveau), normale, forte. Aucun réglage ne sature : le plus fort laisse les crêtes à 0,71.
const MUS_REC=2.4,MUS_VOL=[.7,1,1.5];// le gain d'un enregistrement ; le volume choisi par les parents (SAVE.musVol : 0, 1, 2 ; rien = normale)
const MUS_SOUS_VOIX=.6,MUS_SOUS_QUESTION=.35,MUS_SOUS_IOS=[1,.6];// part de la musique gardée sous une phrase de Bip, et sous la voix d'une question
const SUR_IOS=typeof navigator!=='undefined'&&(/iP(ad|hone|od)/.test(navigator.userAgent||'')||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);// (un iPad se présente comme un Mac tactile)
const musSous=question=>SUR_IOS?MUS_SOUS_IOS[question?1:0]:question?MUS_SOUS_QUESTION:MUS_SOUS_VOIX;
const musVolI=()=>SAVE.musVol===0||SAVE.musVol===2?SAVE.musVol:1,musVol=()=>MUS_VOL[musVolI()];
// Le bouton « Musique » du menu de pause coupe la musique pour la partie en cours seulement : un enfant qui le touche ne la fait plus taire
// pour toujours. Seuls les parents la coupent durablement (espace parents : SAVE.music).
let musPause=false;const musOn=()=>!!SAVE.music&&!musPause;
const Music=(()=>{let timer=null,bus=null,cur=null,pass=null,passEnd=0,plays=0,mode='explore',speed=1,lastAnn='';
 const playlist=()=>mode==='boss'?['baba','orage','hiver']:state==='menu'?['printemps']:IS_SAT?(ICI&&ICI.musique||['kiev','largo','aria']):IS_MOON?['aria','largo','nuit']:IS_EARTH?['printemps','printemps3','automne','poussins']:['nuit','printemps','brandebourg','automne','poussins'];
 const joue=id=>TRACKS[id].melP&&!TRACKS[id].rec||!ko[id]||!TRACKS[id].sub?TRACKS[id]:TRACKS[TRACKS[id].sub];// ce qu'on entend vraiment
 function voice(dest,f,t,d,type,v){const o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.value=f;
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.015);g.gain.exponentialRampToValueAtTime(v*.55,t+Math.min(.2,d*.5));g.gain.exponentialRampToValueAtTime(.0001,t+d+.05);
  o.connect(g);g.connect(dest);o.start(t);o.stop(t+d+.08)}
 function schedulePass(){const tr=joue(cur);const t0=Math.max(AC.currentTime+.06,passEnd);const g=AC.createGain();g.connect(bus);const u=60/(tr.bpm*speed);let t=t0;
  for(const[f,d]of tr.melP){if(f)voice(g,f,t,d*u*(tr.stac||.9),tr.wave,tr.vol||.07);t+=d*u}
  if(tr.bassP){let tb=t0;while(tb<t-.01)for(const[f,d]of tr.bassP){if(tb>=t-.01)break;if(f)voice(g,f,tb,d*u*.9,'sine',.09);tb+=d*u}}
  if(pass){const old=pass;setTimeout(()=>{try{old.disconnect()}catch(e){}},Math.max(0,(t0-AC.currentTime)*1000+400))}
  pass=g;passEnd=t;plays++}
 // Vrai enregistrement d'orchestre (dossier musique/) : chargé seulement quand il va jouer.
 // S'il ne se charge pas (hors ligne, dossier musique/ absent du site…), le jeu joue lui-même le morceau, comme avant.
 // S'il tarde plus de 15 s (réseau lent), le jeu commence à jouer lui-même, et l'orchestre prend la suite dès qu'il arrive :
 // un fichier lent n'est donc plus perdu pour toute la partie. recOk, recKo : combien d'enregistrements sont arrivés ou ont manqué.
 // der : où en est le dernier enregistrement demandé (pour l'espace parents) : { id, etape: 'charge' | 'decode' | 'joue' | 'echec', err }.
 const ko={};let essai=0,recOk=0,recKo=0,der=null,testFin=0;
 function playRec(id){const tr=TRACKS[id],no=++essai;if(!tr.rec||ko[id])return false;passEnd=Infinity;let tard=false;const D=der={id,etape:'charge',err:''};
  const secours=()=>{ko[id]=1;passEnd=AC.currentTime+.1;schedulePass()};
  const lent=setTimeout(()=>{if(no!==essai)return;tard=true;secours()},15000);
  fetch('musique/'+tr.rec+'.mp3').then(r=>{if(!r.ok)throw'le fichier est absent du site';return r.arrayBuffer()},()=>{throw'pas de réseau'})
   .then(b=>{D.etape='decode';return new Promise((ok,no2)=>AC.decodeAudioData(b,ok,()=>no2('la tablette ne sait pas lire le fichier')))}).then(buf=>{clearTimeout(lent);recOk++;if(tard)delete ko[id];if(no!==essai)return;
   if(tard&&pass){const old=pass;old.gain.setTargetAtTime(0,AC.currentTime,.12);setTimeout(()=>{try{old.disconnect()}catch(e){}},900);pass=null}// l'orchestre arrive : les notes du jeu se taisent
   const s=AC.createBufferSource(),g=AC.createGain();s.buffer=buf;s.loop=!!tr.boss;g.gain.value=tr.recV||MUS_REC;s.connect(g);g.connect(bus);
   const t0=AC.currentTime+(tard?.4:.05);s.start(t0);pass=g;recSrc=s;passEnd=tr.boss?Infinity:t0+buf.duration+1;plays=9;D.etape='joue'})
   .catch(e=>{clearTimeout(lent);recKo++;D.etape='echec';D.err=typeof e==='string'?e:'erreur';const dejaSecours=tard&&ko[id];ko[id]=1;if(no===essai&&!dejaSecours)secours()});
  return true}
 let recSrc=null;
 // tout s'arrête (musique coupée par les parents) : plus rien ne joue ni ne se télécharge
 function tais(){essai++;if(recSrc){const s=recSrc;recSrc=null;try{s.stop(AC.currentTime+.5)}catch(e){}}if(pass){const old=pass;old.gain.setTargetAtTime(0,AC.currentTime,.1);setTimeout(()=>{try{old.disconnect()}catch(e){}},700);pass=null}cur=null;passEnd=0}
 function switchTo(id){if(recSrc){const s=recSrc;recSrc=null;try{s.stop(AC.currentTime+.9)}catch(e){}}if(pass){const old=pass;old.gain.setTargetAtTime(0,AC.currentTime,.12);setTimeout(()=>{try{old.disconnect()}catch(e){}},900);pass=null}
  cur=id;plays=0;speed=1;passEnd=AC.currentTime+.25;if(!playRec(id))schedulePass()}
 // Pendant que la voix parle, la musique se fait toute petite (un vrai orchestre couvrirait les explications de Bip).
 // (et pendant les jeux de rythme de Tambourix, pour bien entendre les tambours). Pendant l'essai des parents : plein volume, quoi qu'il arrive.
 function niveau(){if(!AC||!bus)return;const parle=voixParle(),test=AC.currentTime<testFin;
  const v=test?.5:(musOn()?(state==='menu'?.32:.5):0)*(parle?musSous(!!askCur):1)*(typeof tbHush==='function'&&tbHush()?.2:1);
  bus.gain.setTargetAtTime(v*musVol(),AC.currentTime,parle&&!test?.06:.3)}
 function tick(){if(!AC||!bus)return;niveau();if(voixDem&&!voixDem.vu&&window.speechSynthesis&&speechSynthesis.speaking)voixDem.vu=true;
  if(!musOn()&&!(AC.currentTime<testFin)){if(cur)tais();return}// musique coupée : rien ne joue, on ne télécharge rien
  const list=playlist();if(!list.includes(cur)){switchTo(list[Math.floor(Math.random()*list.length)]);return}
  // on annonce le morceau (compositeur et titre) dès qu'on est en jeu
  if(state==='play'&&musOn()&&cur!==lastAnn){lastAnn=cur;const tr=joue(cur);toast(`🎵 ${tr.c} : ${tr.t}`)}
  if(AC.currentTime>passEnd-.5){if(TRACKS[cur].boss)speed=Math.min(1.6,speed*1.1);
   if(plays>=2&&list.length>1)switchTo(list[(list.indexOf(cur)+1)%list.length]);else schedulePass()}}
 return{start(){if(timer||!AC)return;bus=AC.createGain();bus.gain.value=0;bus.connect(master);timer=setInterval(tick,200)},
  boss(b){mode=b?'boss':'explore'},now(){return cur?joue(cur):null},niveau,etat(){return{ok:recOk,ko:recKo}},
  // pour l'espace parents : ce qu'on entend (orchestre, notes du jeu, rien), où en est le dernier enregistrement, le niveau du moment
  diag(){return{ok:recOk,ko:recKo,cur,on:musOn(),entend:!cur?'rien':TRACKS[cur].rec&&!ko[cur]&&der&&der.id===cur&&der.etape==='joue'?'orchestre':TRACKS[cur].rec&&!ko[cur]?'attente':'notes',der:der?{...der}:null,gain:bus?bus.gain.value:0,test:!!AC&&AC.currentTime<testFin}},
  // « Tester la musique » (espace parents) : douze secondes à plein volume, même si la musique est coupée ou si Bip parle.
  // L'orchestre a de nouveau sa chance : un enregistrement qui avait manqué est redemandé.
  essayer(){if(!AC||!bus)return false;testFin=AC.currentTime+12;const rate=cur&&ko[cur];for(const k in ko)delete ko[k];if(rate)switchTo(cur);niveau();return true}}})();
// Ce que les parents lisent sous le réglage de la musique : ce qu'on entend en ce moment, et sinon pourquoi on n'entend rien.
function musEtat(){const d=Music.diag(),tr=Music.now();
 if(!AC)return'Le son n’a pas encore démarré : touchez « Tester la musique ».';
 if(AC.state!=='running')return'Le son de la tablette est en attente : touchez l’écran, puis « Tester la musique ».';
 if(!d.test&&!SAVE.music)return'Musique coupée.';
 if(!d.test&&musPause)return'Musique coupée depuis le menu de pause : elle revient à la prochaine partie.';
 const quoi=tr?`${tr.c} : ${tr.t}`:'';
 if(d.entend==='orchestre')return`On entend : ${quoi} (enregistrement d’orchestre).`;
 if(d.entend==='attente')return'L’enregistrement d’orchestre se charge…';
 if(d.entend==='notes')return d.der&&d.der.id===d.cur&&d.der.etape==='echec'?`L’orchestre ne se charge pas ici (${d.der.err}) : le jeu joue l’air lui-même, note par note.`
  :d.der&&d.der.id===d.cur?'L’orchestre tarde à arriver : en attendant, le jeu joue l’air lui-même.':`On entend : ${quoi} (un air joué par le jeu).`;
 return'La musique démarre…'}
// La ligne du menu de pause
const musLigne=()=>!SAVE.music?'🔇 Musique coupée dans l’espace parents.':musPause?'🔇 Musique coupée pour cette partie. Elle reviendra à la prochaine.'
 :Music.now()?`🎵 En ce moment : ${Music.now().t}, ${/^[AEIOUÉ]/.test(Music.now().c)?'d’':'de '}${Music.now().c}${Music.now().w?` (${Music.now().w})`:''}`:'';

// Voix
let frVoice=null;
function pickVoice(){if(!window.speechSynthesis)return;const vs=speechSynthesis.getVoices();frVoice=vs.find(v=>/fr[-_]FR/i.test(v.lang)&&/Amélie|Audrey|Thomas|Marie|Google/i.test(v.name))||vs.find(v=>/fr[-_]FR/i.test(v.lang))||vs.find(v=>/^fr/i.test(v.lang))||null}
if(window.speechSynthesis){pickVoice();speechSynthesis.onvoiceschanged=pickVoice}
/* Sur une tablette, la voix reste muette tant qu'une première phrase n'a pas été lancée PENDANT un appui
   (fin de toucher, clic, touche du clavier). Le petit script de départ (head.html) écoute les appuis dès
   l'ouverture de la page et appelle voixGeste, qui :
   - lance une phrase vide : la voix est alors débloquée pour toute la partie ;
   - si la phrase du moment n'a pas pu partir (accueil ou film lancés sans appui, ou question posée au début
     du toucher, juste avant), la dit tout de suite : une phrase bloquée ne « parle » pas et n'attend pas.
   voixDem = la dernière phrase demandée : { t, funny, q: quand, vu: elle a commencé, redit, tenir() : elle est encore utile }. */
let voixOk=false,voixDem=null,voixEssais=0,voixU=[],voixFin=0,voixPlus=0,voixChaine=0;
// La voix parle-t-elle ? (estimation : la tablette ne le dit pas toujours ; voixChaine = une phrase mêlée de bruits est en cours)
// voixFin = fin estimée de la phrase. Si la tablette dit qu'elle parle encore (voix plus lente que prévu), on attend un peu plus :
// voixPlus = un tiers du temps en plus, 4 s au maximum (une tablette qui dirait toujours « je parle » ne bloque donc rien).
// La musique s'en sert pour se faire petite, et les films, les accueils et les questions pour ne pas couper Bip.
const voixParle=()=>{const n=performance.now();return n<voixFin||voixChaine>0&&voixChaine===parleNo||n<voixFin+voixPlus&&!!window.speechSynthesis&&speechSynthesis.speaking===true};
// f quand la voix a fini sa phrase : au plus tôt après min ms, au plus tard après max ms
function apresVoix(f,min=1500,max=20000){const t0=performance.now();const go=()=>{const a=performance.now()-t0;if(a<max&&(a<min||voixParle())){setTimeout(go,200);return}f()};setTimeout(go,Math.min(min,200))}
// f dès qu'on joue pour de bon : pas de fenêtre ouverte, pas de film, et Bip a fini de parler (on abandonne après max ms)
function quandCalme(f,max=300000){const t0=performance.now();const go=()=>{if(performance.now()-t0>max)return;if(state!=='play'||cut||!$('modal').classList.contains('hide')||voixParle()){setTimeout(go,400);return}f()};setTimeout(go,400)}
function voixGeste(){const S=window.speechSynthesis;if(!S)return;
 const d=voixDem;if(d&&S.speaking)d.vu=true;
 // (jusqu'à trois essais : un toucher envoie plusieurs signaux, et seuls certains comptent comme un appui pour la tablette)
 // (… et rien à redire si la voix marche déjà et que la phrase commence par un bruit : sa voix arrive juste après)
 if(d&&!d.vu&&d.redit<3&&!S.speaking&&!S.pending&&!(voixOk&&voixChaine>0&&voixChaine===parleNo)){const age=performance.now()-d.q;
  if(age<1500+d.t.length*95||d.tenir&&d.tenir()){d.redit++;parleNo++;try{S.cancel()}catch(e){}dire(d.t,d.funny);return}}
 // rien à redire : une phrase vide suffit à débloquer la voix (jamais pendant qu'une vraie phrase est dite ou attend son tour ;
 // on ne la retire pas tout de suite : elle doit avoir « commencé ». speak() vide toujours la file avant de parler.)
 if(!voixOk&&voixEssais<24&&!S.speaking&&!S.pending){voixEssais++;try{const u=new SpeechSynthesisUtterance('');u.volume=0;S.speak(u)}catch(e){}}}
__boot.geste=voixGeste;
// speak coupe ce qui se disait avant ; dire() ajoute une phrase et prévient quand elle est finie
function speak(t,funny,tenir){parleNo++;if(!window.speechSynthesis)return;try{speechSynthesis.cancel()}catch(e){}
 voixFin=0;voixPlus=0;if(!t){voixDem=null;return}
 // la consigne d'une question reste utile tant que sa carte est ouverte
 const c=tenir?null:document.querySelector('#modal:not(.hide) .card.ask');
 voixDem={t,funny,q:performance.now(),vu:false,redit:0,tenir:tenir||(c?()=>c.isConnected&&!$('modal').classList.contains('hide'):null)};
 dire(t,funny)}
function dire(t,funny,fini){if(!window.speechSynthesis)return false;try{const u=new SpeechSynthesisUtterance(t.replace(/[«»]/g,''));u.lang='fr-FR';if(frVoice)u.voice=frVoice;u.rate=AGE()<=6?.88:.95;u.pitch=1.1;if(funny){u.pitch=1.45;u.rate*=1.04}// casque radio de Chut : voix rigolote, seulement pour les bavardages de Bip (jamais pour les questions ni les mots à écrire)
 const d=voixDem,n=performance.now();u.onstart=()=>{voixOk=true;if(d)d.vu=true};
 u.onend=()=>{voixOk=true;if(d)d.vu=true;if(voixU[voixU.length-1]===u){voixFin=Math.min(voixFin,performance.now()+600);voixPlus=0}fini&&fini()};u.onerror=()=>{fini&&fini()};
 voixU.push(u);if(voixU.length>6)voixU.shift();// (on garde les dernières phrases en main : sinon certaines tablettes oublient de prévenir quand elles sont finies)
 const dur=400+t.length*80;voixFin=Math.max(voixFin,n+dur);voixPlus=Math.min(4000,dur*.35);speechSynthesis.speak(u);Music.niveau();return true}catch(e){return false}}

// Ce que dit une touche du clavier (une nouvelle touche coupe la précédente ; ce n'est pas une « phrase », jamais redite).
// Par défaut, le SON de la lettre : « n » fait « neu », comme on l'apprend pour lire et pour écrire. L'espace parents peut
// choisir son NOM (« ène »), ou le silence (SAVE.clavier : 'nom', 'non' ; rien = le son).
// La voix de la tablette lit des mots, pas des sons : chaque son est donc écrit comme un vrai mot qui se dit pareil
// (« nœud » se dit « neu », « ceux » se dit « seu », « queue » se dit « keu »…), ou comme un mot très simple (« beu », « reu »).
// Quatre lettres gardent leur nom, faute d'un son à elles : h (muette), w, x et y.
const SON_LETTRE={a:'a',b:'beu',c:'queue',d:'deux',e:'euh',f:'feu',g:'gueux',h:'hache',i:'i',j:'jeu',k:'queue',l:'leu',m:'meuh',n:'nœud',o:'o',p:'peu',q:'queue',r:'reu',s:'ceux',t:'teu',u:'u',v:'veux',w:'double vé',x:'ixe',y:'i grec',z:'zeu'};
// Les noms, écrits eux aussi comme des mots que la voix dit bien : « aime » pour m (« emme » se lisait « amme »), « aine » pour n, « air » pour r.
const NOM_LETTRE={a:'a',b:'bé',c:'cé',d:'dé',e:'euh',f:'èf',g:'gé',h:'hache',i:'i',j:'ji',k:'ka',l:'elle',m:'aime',n:'aine',o:'o',p:'pé',q:'cu',r:'air',s:'esse',t:'té',u:'u',v:'vé',w:'double vé',x:'ixe',y:'i grec',z:'zède'};
// Les lettres à accent disent leur son, puis leur accent : c'est lui qu'il faut choisir (« et » se dit « é », « haie » se dit « è »).
const ACCENT_LETTRE={'à':'a, accent grave','â':'a, accent circonflexe','é':'et, accent aigu','è':'haie, accent grave','ê':'haie, accent circonflexe','ë':'e tréma','î':'i, accent circonflexe','ï':'i tréma','ô':'o, accent circonflexe','ù':'u, accent grave','û':'u, accent circonflexe','ç':'cé cédille','œ':'e, dans l’o'};
const clavierVoix=()=>SAVE.clavier==='nom'||SAVE.clavier==='non'?SAVE.clavier:'son';
const motLettre=(c,v)=>ACCENT_LETTRE[c]||(v==='nom'?NOM_LETTRE:SON_LETTRE)[c]||c;
function direLettre(c){const v=clavierVoix();if(v==='non')return;speak('');dire(motLettre(c,v))}

/* ---------- Bulle, toast, gros texte ---------- */
let bubT=null;
function say(t,boss){const b=$('bubble');$('bubT').textContent=t;b.classList.remove('hide');b.querySelector('.bip').style.borderColor=boss?'#7b4bb3':'#38d9f5';b.style.animation='none';b.offsetWidth;b.style.animation='';parler(t,!boss&&typeof cuFunnyVoice==='function'&&cuFunnyVoice(),()=>!b.classList.contains('hide'));clearTimeout(bubT);bubT=setTimeout(()=>b.classList.add('hide'),Math.max(3800,t.length*75))}
$('bubble').addEventListener('click',()=>$('bubble').classList.add('hide'));
let toastT=null;function toast(t){const e=$('toast');e.textContent=t;e.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>e.classList.remove('on'),1800)}
function bigText(t){const e=$('big');e.textContent=t;e.classList.remove('go');e.offsetWidth;e.classList.add('go')}
function fadeTo(mid,after){const f=$('fade');f.classList.add('on');setTimeout(()=>{mid&&mid();setTimeout(()=>{f.classList.remove('on');after&&after()},150)},480)}
function updHUD(){$('starsN').textContent=SAVE.stars;if(SAVE.stars>=150&&!hasMove('twin'))unlockMove('twin');$('hearts').textContent=hurtOn()?'❤️'.repeat(Math.max(0,me.hearts))+'🤍'.repeat(Math.max(0,maxHearts()-me.hearts)):'🛡️';
 [...$('crys').children].forEach((e,i)=>{e.classList.toggle('on',WS.crys[i]);e.textContent=['💎','💗','💛'][i]})}
$('objSay').addEventListener('click',()=>speak($('objT').textContent));

/* ---------- Modale générique ---------- */
let state='menu',cut=false,onModalClose=null;
function openModal(html,k){const m=$('modal');m.innerHTML=html;m.dataset.k=k||'';m.classList.remove('hide');if(state==='play')state='modal';return m}
function closeModal(){$('modal').classList.add('hide');$('modal').innerHTML='';$('modal').dataset.k='';if(state==='modal')state='play';speak('')}

/* ---------- Progression : orthographe (le choix des mots est dans edu_sons.js) ---------- */
// 0 : les lettres · 1 : les syllabes (ces deux étapes sont l'école des lettres, src/f0_lettres.js) · 2 : le mot entier, un son par semaine. spLv() est dans edu_sons.js.
function spNext(easy){
 if(ecoleOn())return null;// lettres et syllabes : l'école des lettres choisit elle-même sa question
 // Un mot raté dans un autre jeu de la famille revient de temps en temps, s'il est dans la banque et pas trop dur.
 if(!easy&&Math.random()<.12){const ceil=spCeil(),ex=extWords().filter(e=>{const m=MOTS.get(e.w);return m&&m.d<=ceil&&!spAttend(e.w)&&!spRecent.includes(e.w)&&wEtat(e.w)!=='acquis'});
  if(ex.length){const e=pick(ex.slice(0,8)),m=MOTS.get(e.w);spRecent.push(e.w);if(spRecent.length>6)spRecent.shift();
   const r=[m.w,m.e||'',null];r.lv=2;r.m=m;r.why='ext';r.from=e.from;r.flash=false;r.isNew=wEtat(m.w)==='nouveau';return r}}
 const p=spPick(easy),m=p.m;const r=[m.w,m.e||'',null];r.lv=2;r.m=m;r.flash=p.flash;r.why=p.why;r.isNew=p.isNew;r.known=p.known;return r}
function spResult(w,first,info){
 const k=w[0];if((w.lv??spLv())<2)return;// (les lettres et les syllabes se notent dans l'école des lettres : ecoleNote)
 const ev=spNote(k,first,!!(info&&info.flash));
 if(ev.med){const s=SON_BY[ev.med[0]],n=ev.med[1];SAVE.stars+=[0,5,10,20][n];setTimeout(()=>{toast(`${['','🥉','🥈','🥇'][n]} Médaille du son « ${s.t} » !`);SFX.win();updHUD()},1300)}
 else if(ev.plus)setTimeout(()=>toast('🎉 Tu écris de mieux en mieux : des mots un peu plus longs arrivent !'),900);
 else if(ev.moins)setTimeout(()=>toast('💡 On reprend des mots un peu plus simples.'),900);
 save();
}
const spellCount=()=>AGE()<=5?3:AGE()<=7?2:2;
function openSpell(count,title,instr,done,opt){
 let n=0,perfect=true;opt=opt||{};
 const one=()=>{const w=opt.pick?opt.pick():spNext();
  askQ({kind:'sp',w,easy:false,title,intro:instr,prog:[n,count],wait:1500,done:first=>{if(!first)perfect=false;n++;opt.each&&opt.each(w,n);
   if(n<count)one();else{done&&done();setTimeout(()=>grantPower(perfect?40:20),600)}}})};
 one();
}
function burstDom(){const c=$('modal').querySelector('.card');if(!c)return;c.animate([{transform:'scale(1)'},{transform:'scale(1.04)'},{transform:'scale(1)'}],{duration:350})}

/* ---------- Progression : calcul ---------- */
function mIdx(){
 if(SAVE.m.idx<0){const ceil=M_CEIL[AGE()];const lv=Math.max(0,ceil-1);SAVE.m.idx=M_CONCEPTS.findIndex(c=>c.lv>=lv)}
 return SAVE.m.idx;
}
const mRecent=[];let mRelearn=[];
function mNext(easy){
 const idx=mIdx();let c;
 if(easy&&idx>0&&Math.random()<.6){c=M_CONCEPTS[Math.max(0,idx-1-Math.floor(Math.random()*2))];let Q=c.gen();Q.cid=c.id;Q.opts=mOptions(Q);return Q}
 // Un calcul raté dans un autre jeu revient de temps en temps.
 if(!easy&&Math.random()<.3){const ex=extFacts().filter(e=>!mRecent.includes(e.txt));
  if(ex.length){const e=pick(ex.slice(0,8));const Q={txt:e.txt,say:e.say,ans:e.ans,cid:'ext',from:e.from,dec:!Number.isInteger(e.ans)};mRecent.push(Q.txt);if(mRecent.length>6)mRecent.shift();Q.opts=mOptions(Q);return Q}}
 if(mRelearn.length&&Math.random()<.5){const id=mRelearn.shift();c=M_CONCEPTS.find(x=>x.id===id)}
 else if(idx>0&&Math.random()<.3)c=M_CONCEPTS[Math.floor(Math.random()*idx)];
 else c=M_CONCEPTS[idx];
 if(!c)c=M_CONCEPTS[idx]||M_CONCEPTS[0];
 let Q;for(let k=0;k<8;k++){Q=c.gen();if(!mRecent.includes(Q.txt))break}
 mRecent.push(Q.txt);if(mRecent.length>6)mRecent.shift();Q.cid=c.id;Q.opts=mOptions(Q);return Q;
}
function mResult(Q,first){
 if(Q.mes)return mesResult(Q,first); // une mesure a sa propre échelle : elle ne fait ni monter ni baisser le niveau de calcul
 mRevNote(Q,first); // pour le Défi du Sablier : un calcul raté est gardé avec sa date
 const key=Q.txt;if(first)SAVE.m.ok[key]=(SAVE.m.ok[key]||0)+1;else{SAVE.m.err[key]=(SAVE.m.err[key]||0)+1;if(Q.cid!=='ext')mRelearn.push(Q.cid)}
 SAVE.m.last=(SAVE.m.last||[]).concat(first?1:0).slice(-5);
 if(SAVE.m.last.filter(x=>!x).length>=3&&SAVE.m.idx>0){SAVE.m.idx--;SAVE.m.last=[];setTimeout(()=>toast('💡 On reprend des calculs un peu plus faciles : '+M_CONCEPTS[SAVE.m.idx].name),900)}
 const idx=mIdx(),c=M_CONCEPTS[idx];
 if(Q.cid===c.id){SAVE.m.streak[c.id]=first?(SAVE.m.streak[c.id]||0)+1:0;
  const ceil=M_CEIL[AGE()];const need=c.lv<ceil?3:5;const top=M_CONCEPTS.findLastIndex(x=>x.lv<=Math.min(5,ceil+1));
  if(SAVE.m.streak[c.id]>=need&&idx<top){SAVE.m.idx++;setTimeout(()=>toast('🎉 Nouveau défi de calcul : '+M_CONCEPTS[SAVE.m.idx].name),900)}}
 save();
}
function openQuiz(title,done,inRace){
 askQ({kind:'m',easy:false,title:`${title} · Calcul`,done:first=>{done&&done();if(!inRace)setTimeout(()=>grantPower(first?35:20),500)}});
}

/* ---------- Programmer le droïde ---------- */
function pLv(){if(SAVE.p.lv<0)SAVE.p.lv=P_START[AGE()]??0;return SAVE.p.lv}
let droidCur=null;// pour les tests automatiques : réussir le puzzle en cours
function openDroid(done,tag){
 droidCur=()=>{droidCur=null;closeModal();done&&done()};
 const lv=pLv();const PZ=genPuzzle(lv);const L=P_LV[lv];let prog=[],fails=0,running=false;
 const cmds=PZ.rel?[['F','⬆','Avancer'],['L','↺','Gauche'],['R','↻','Droite']]:[['blank'],['up','⬆'],['blank'],['left','⬅'],['down','⬇'],['right','➡']];
 const icon={F:'⬆',L:'↺',R:'↻',up:'⬆',down:'⬇',left:'⬅',right:'➡'};
 const intro=PZ.rel?'Le droïde avance tout droit. Tourne-le à gauche ou à droite.':'Touche les flèches pour guider le droïde jusqu’à l’éclair.';
 const m=openModal(`<div class="card dcard" style="width:min(880px,100%)"><div class="ctop"><span class="tag">${tag||'Porte de la falaise'} · ${L.name}</span><div style="display:flex;gap:8px"><button class="say" id="dSay">🔊</button><button class="x" id="dX">✕</button></div></div>
  <h2>Programme le droïde</h2><p class="instr">${intro}</p>
  <div class="dwrap"><div class="grid" id="dg" style="grid-template-columns:repeat(${PZ.n},auto)"></div>
  <div class="dside"><div class="strip" id="ds"></div>${PZ.loops?`<div class="lim" id="dlim"></div>`:''}
   <div class="cmds">${cmds.map(c=>c[0]==='blank'?'<span class="cmd blank"></span>':`<button class="cmd${PZ.rel?' col':''}" data-c="${c[0]}">${c[1]}${c[2]?`<small>${c[2]}</small>`:''}</button>`).join('')}
   ${PZ.loops?`<button class="cmd rep" data-r="2">×2</button><button class="cmd rep" data-r="3">×3</button><span class="cmd blank"></span>`:''}</div>
   <div class="drow"><button class="clr" id="dc" aria-label="Effacer">🗑️</button><button class="go" id="dgo">▶ C'est parti !</button></div></div></div></div>`,'droid');
 const speakI=()=>speak(intro+(PZ.loops?` Tu as droit à ${PZ.maxBlocks} blocs. Utilise fois 2 ou fois 3 pour répéter le dernier bloc.`:''));speakI();
 m.querySelector('#dSay').onclick=speakI;m.querySelector('#dX').onclick=()=>{closeModal()};
 const grid=m.querySelector('#dg');const rocks=new Set(PZ.rocks.map(r=>r[0]+','+r[1]));
 function draw(st,hint){grid.innerHTML='';const path=new Set(PZ.path.map(p=>p[0]+','+p[1]));
  for(let y=0;y<PZ.n;y++)for(let x=0;x<PZ.n;x++){const c=document.createElement('div');c.className='cell'+(hint&&path.has(x+','+y)?' hint':'');const k=x+','+y;
   if(rocks.has(k))c.textContent='🪨';else if(x===PZ.end[0]&&y===PZ.end[1])c.textContent='⚡';
   if(x===st.x&&y===st.y){c.textContent='';const d=document.createElement('div');d.className='droid'+(st.bump?' bump':'');d.style.transform=`rotate(${st.f*90}deg)`;c.appendChild(d)}
   grid.appendChild(c)}}
 const st0={x:PZ.start[0],y:PZ.start[1],f:0};draw(st0,false);
 const strip=m.querySelector('#ds');
 const count=()=>prog.length;
 function drawStrip(active=-1){strip.innerHTML=prog.map((b,i)=>`<button class="blk${i===active?' run':''}" data-i="${i}">${icon[b.c]}${b.rep>1?`<b>×${b.rep}</b>`:''}</button>`).join('');
  if(PZ.loops){m.querySelector('#dlim').textContent=`Blocs : ${count()} / ${PZ.maxBlocks}`}
  m.querySelectorAll('.cmd[data-c]').forEach(b=>b.disabled=count()>=Math.min(PZ.maxBlocks,14))}
 drawStrip();
 strip.onclick=e=>{const b=e.target.closest('.blk');if(!b||running)return;SFX.tap();prog.splice(+b.dataset.i,1);drawStrip()};
 m.querySelector('.cmds').onclick=e=>{const b=e.target.closest('.cmd');if(!b||running||b.disabled)return;SFX.tap();
  if(b.dataset.r){if(prog.length){prog[prog.length-1].rep=+b.dataset.r;drawStrip()}return}
  prog.push({c:b.dataset.c,rep:1});drawStrip();
  if(!PZ.rel)speak({up:'haut',down:'bas',left:'gauche',right:'droite'}[b.dataset.c]);else speak({F:'avancer',L:'tourner à gauche',R:'tourner à droite'}[b.dataset.c])};
 m.querySelector('#dc').onclick=()=>{if(running)return;prog=[];drawStrip();draw(st0,fails>=2)};
 m.querySelector('#dgo').onclick=()=>{if(running||!prog.length)return;running=true;const res=runProgram(PZ,prog);let i=0;
  // index du bloc actif pour chaque pas
  const map=[];prog.forEach((b,bi)=>{for(let r=0;r<(b.rep||1);r++)map.push(bi)});
  const tick=()=>{if(i>=res.steps.length){running=false;
    if(res.win){SFX.ok();speak('Bravo ! Le droïde est arrivé !');SAVE.p.wins++;if(fails===0&&SAVE.p.wins>=2&&SAVE.p.lv<P_LV.length-1){SAVE.p.lv++;SAVE.p.wins=0;setTimeout(()=>toast('🎉 Nouveau niveau de programmation : '+P_LV[SAVE.p.lv].name),900)}save();SAVE.stars+=5;
     setTimeout(()=>{closeModal();done&&done();setTimeout(()=>grantPower(fails===0?40:25),600)},1300)}
    else{fails++;SFX.no();speak(res.bump?'Oups ! Le droïde s’est cogné. On réessaie !':'Presque ! Le droïde n’est pas sur l’éclair. Essaie encore !');
     setTimeout(()=>{draw(st0,fails>=2);drawStrip();if(fails===2)speak('Regarde : le chemin brille pour t’aider !')},1100)}
    return}
   const s=res.steps[i];draw(s,fails>=2);drawStrip(map[i]);s.bump?SFX.boing():SFX.tap();i++;setTimeout(tick,AGE()<=6?560:430)};
  tick()};
}

/* ---------- Faits ---------- */
function openFact(i){
 const F=WFACTS[i];const isNew=!WS.facts.includes(i);if(isNew){WS.facts.push(i);SAVE.stars+=3;save();updHUD();SFX.crystal()}
 const txt=F.s+(AGE()>=8?' '+F.m:'');
 const m=openModal(`<div class="card fact"><div class="ctop"><span class="tag">Balise ${WS.facts.length} / ${WFACTS.length}</span><button class="say" id="fSay">🔊</button></div>
  <div class="emo">${F.e}</div><h2>${F.t}</h2><p>${F.s}</p>${AGE()>=8?`<p class="more">${F.m}</p>`:''}
  <div class="btns"><button class="btn main" id="fOk">${isNew?'Super ! +3 ⭐':'OK'}</button></div></div>`,'fact');
 speak(txt);m.querySelector('#fSay').onclick=()=>speak(txt);m.querySelector('#fOk').onclick=()=>{SFX.tap();closeModal();setObjective()};
}
function albumHTML(){return`<div class="album">${WFACTS.map((F,i)=>WS.facts.includes(i)?`<div><em>${F.e}</em><b>${F.t}</b>${F.s}</div>`:`<div class="lock"><em>❔</em><b>Balise cachée</b>Trouve-la ${ICI?ICI.sur:WV('sur Mars','sur la Lune','sur la Terre','sur les anneaux')} !</div>`).join('')}</div>`}
function showAlbum(){const m=openModal(`<div class="card"><div class="ctop"><span class="tag">Mon album ${ICI?ICI.de:WV('de Mars','de la Lune','de la Terre','de Saturne')} · ${WS.facts.length}/${WFACTS.length}</span><button class="x" id="aX">✕</button></div><h2>Ce que j'ai appris</h2>${albumHTML()}${techAlbumHTML()}</div>`,'album');m.querySelector('#aX').onclick=()=>{SFX.tap();closeModal();if(state==='menu')showMenu()}}

/* ---------- Galaxie ---------- */
// les billes de « Ma galaxie » : les planètes d'origine, et une bille par lieu sur gabarit une fois sa date venue (sa fiche dit laquelle : gal)
// Chaque bille a son chapitre (zone) : « Le système solaire » pour les planètes, et celui que dit la fiche d'un lieu plus lointain.
const GAL_ZONE='Le système solaire';
function galaxieBilles(){
 const B=PLANETS.map(p=>({...p,zone:GAL_ZONE,go:{Mars:'mars',Lune:'lune',Terre:'terre',Saturne:'saturne'}[p.n]||null}));
 for(const L of lieuxListe()){if(today()<L.ouvre)continue;let b=B.find(x=>x.n===L.gal.n&&!x.go);
  if(!b){b={n:L.gal.n,c:L.gal.c||'#cfd3dc',s:L.gal.s||40,ring:L.gal.ring,zone:L.gal.zone||GAL_ZONE};const i=B.findIndex(x=>x.n===L.gal.avant);i<0?B.push(b):B.splice(i,0,b)}
  b.go=L.id;b.lieu=L}
 return B;
}
// les chapitres, dans l'ordre où ils se sont ouverts ; et celui qu'on montre : celui qu'on a touché, sinon celui où un monstre appelle, sinon celui où l'on est
const galaxieZones=B=>[...new Set(B.map(b=>b.zone))];
const galaxieChoix=(B,zone,appel,here)=>galaxieZones(B).includes(zone)?zone:(appel||B.find(b=>b.n===here)||B[0]).zone;
// dans le chapitre montré, la bille à mettre au milieu : celle qui appelle en premier, sinon une autre qui appelle, sinon « Tu es ici » (-1 : aucune)
const galaxieVise=(Bz,appel,appelle,here)=>{let i=Bz.indexOf(appel);if(i<0)i=Bz.findIndex(appelle);return i<0?Bz.findIndex(b=>b.n===here):i};
function showGalaxy(fromShip,zone){
 const here=ICI?ICI.gal.n:WV('Mars','Lune','Terre','Saturne');
 const st={Mars:{open:true,done:!!SAVE.boss},Lune:{open:!!SAVE.boss,done:!!SAVE.lune.boss},Terre:{open:!!SAVE.boss,done:!!SAVE.terre.boss},Saturne:{open:satOpen(),done:false}};
 const BILLES=galaxieBilles();
 // un lieu sur gabarit : ouvert à sa date une fois Mars libérée ; « fini » quand tous ses monstres sont amis
 for(const b of BILLES)if(b.lieu){const M=MONS.filter(m=>m.planet===b.go);st[b.n]={open:lieuOuvert(b.go),done:M.length>0&&M.every(m=>m.s.friend),att:monAttend(b.go)}}
 // une bille appelle quand un monstre y attend le chevalier
 const appelle=p=>p.n!==here&&!!st[p.n]&&st[p.n].open&&(p.lieu?!!st[p.n].att:p.n==='Saturne'&&satCall());
 // celle qui appelle en premier est celle que Bip annonce (lieuAppel) ; sinon Saturne, sinon la première venue
 const la=lieuAppel(),appel=(la&&BILLES.find(p=>p.go===la.L.id&&appelle(p)))||BILLES.find(appelle);
 const ZONES=galaxieZones(BILLES),Z=galaxieChoix(BILLES,zone,appel,here),Bz=BILLES.filter(p=>p.zone===Z),qui=Bz.includes(appel)?appel:Bz.find(appelle);
 // la phrase du haut : qui appelle dans ce chapitre, sinon le conseil habituel
 const dit=qui?`${qui.lieu?`${st[qui.n].att.e} ${st[qui.n].att.n} t’attend ${qui.lieu.sur} !`:'🦭 Une ombre glisse sur les anneaux de Saturne !'} ${fromShip?`Touche ${qui.lieu?qui.lieu.gal.le||qui.n:'Saturne'} pour y aller avec la Comète.`:'Monte dans la Comète pour y aller.'}`
  :fromShip&&SAVE.boss?(Z===GAL_ZONE?'Touche une planète pour y voyager avec la Comète.':'Touche un lieu pour y voyager avec la Comète.'):SAVE.lune.boss?'Mars et la Lune sont libérées ! Va aussi sur la Terre : plein de missions t’y attendent.':SAVE.boss?'Mars est libérée ! Monte dans la Comète pour aller sur la Lune ou rentrer sur la Terre.':'Libère Mars pour commencer ton voyage !';
 const lab=p=>{const w=st[p.n];if(!w)return'Bientôt';if(p.n===here)return'Tu es ici';if(!w.open)return p.n==='Saturne'?'🔒 Après Écho, sur la Lune':'🔒 Libère Mars';if(p.lieu)return w.att?`${w.att.e} ${w.att.n} t’attend !`:w.done?'Amis ✓':'À explorer';return w.done?'Libérée ✓':p.n==='Saturne'&&satCall()?'🦭 Glissouille t’attend !':'À explorer'};
 const can=p=>fromShip&&st[p.n]&&st[p.n].open&&p.n!==here;
 const m=openModal(`<div class="card" style="width:min(980px,100%)"><div class="ctop"><span class="tag">Ma galaxie</span><button class="x" id="gX">✕</button></div>
  <h2>${Z}</h2>${ZONES.length>1?`<div class="galz">${ZONES.map(z=>`<button class="${z===Z?'sel':''}${z!==Z&&BILLES.some(p=>p.zone===z&&appelle(p))?' app':''}" data-z="${z}">${z}</button>`).join('')}</div>`:''}
  <p class="instr">${dit}</p>
  <div class="galw"><button class="galf g hide" id="gG" aria-label="Voir plus à gauche">◀</button><div class="gal">${Bz.map(p=>{const w=st[p.n];return`<${can(p)?'button':'div'} class="pl${w?(w.done?' done':' play'):''}${p.ring?' ring':''}${can(p)?' va':''}${appelle(p)?' appel':''}${p.n===here?' ici':''}"${can(p)?` data-go="${p.go}"`:''}><i style="width:calc(${p.s*1.3}px*var(--gz,1));height:calc(${p.s*1.3}px*var(--gz,1));background:radial-gradient(circle at 35% 30%,#fff8,${p.c} 45%)"></i>${p.n}<small>${lab(p)}</small></${can(p)?'button':'div'}>`}).join('')}</div><button class="galf d hide" id="gD" aria-label="Voir plus à droite">▶</button></div>
  <div class="btns"><button class="btn main" id="gOk">${fromShip?'Rester '+(ICI?ICI.sur:WV('sur Mars','sur la Lune','sur la Terre','sur Saturne')):'OK'}</button></div></div>`,'gal');
 const c=()=>{SFX.tap();closeModal();if(state==='menu')showMenu()};m.querySelector('#gX').onclick=c;m.querySelector('#gOk').onclick=c;
 const G=m.querySelector('.gal'),fg=m.querySelector('#gG'),fd=m.querySelector('#gD');
 G.onclick=e=>{const b=e.target.closest('[data-go]');if(!b)return;SFX.ok();travel(b.dataset.go)};
 // la bande est plus large que l'écran dès qu'il y a beaucoup de lieux : elle s'ouvre sur la bille qui appelle (sinon sur « Tu es ici »),
 // et deux flèches disent qu'il y a une suite, pour ceux qui ne pensent pas à faire glisser
 // (positions de mise en page, et non à l'écran : la carte arrive en grossissant, ce qui fausserait la mesure)
 const vise=G.children[galaxieVise(Bz,appel,appelle,here)];
 if(vise)G.scrollLeft=galaxieGlisse(G.clientWidth,vise.offsetLeft,vise.offsetWidth);
 const fl=()=>{const max=G.scrollWidth-G.clientWidth;fg.classList.toggle('hide',G.scrollLeft<6);fd.classList.toggle('hide',G.scrollLeft>max-6)};fl();G.addEventListener('scroll',fl,{passive:true});
 const va=s=>()=>{SFX.tap();G.scrollBy({left:s*G.clientWidth*.6,behavior:'smooth'})};fg.onclick=va(-1);fd.onclick=va(1);
 for(const b of m.querySelectorAll('.galz button'))b.onclick=()=>{SFX.tap();showGalaxy(fromShip,b.dataset.z)};
}
// où placer la bande pour que la bille visée arrive au milieu : largeur visible, puis place et largeur de la bille dans la bande
const galaxieGlisse=(vue,gauche,largeur)=>Math.max(0,Math.round(gauche+largeur/2-vue/2));
function showVictory(){
 const m=openModal(`<div class="card" style="overflow:hidden"><div class="emo">🏆</div><h2>${WV('Mars est libérée !','La Lune est libérée !','La Terre est libérée !')}</h2>
  <p class="instr">${SAVE.name?SAVE.name+', tu':'Tu'} as retrouvé les 3 cristaux${WV('',' de lune',' de la Terre')} et fait fuir le Capitaine Grisaille${WV(' !',' : il file vers Saturne… Prochaine aventure bientôt !',' ! Il reste des missions : les bébés tortues et les arbres de la colline.')}</p>
  <p class="instr">⭐ ${SAVE.stars} étoiles · 📖 ${WS.facts.length}/${WFACTS.length} balises</p>
  <div class="btns"><button class="btn" id="vG">🪐 Ma galaxie</button><button class="btn main" id="vOk">${WV('Explorer Mars','Explorer la Lune','Explorer la Terre')}</button></div></div>`,'vic');
 speak(WV('Mars est libérée ! Bravo, chevalier des étoiles ! La Lune et la Terre t’attendent.','La Lune est libérée ! Bravo, chevalier des étoiles !','La Terre est libérée ! Bravo, chevalier des étoiles ! Les bébés tortues ont encore besoin de toi.'));
 m.querySelector('#vOk').onclick=()=>{SFX.tap();closeModal();setObjective();checkUnlocks(false,true)};m.querySelector('#vG').onclick=()=>{SFX.tap();closeModal();checkUnlocks(false,true);showGalaxy(true)};
}

/* ---------- Pause ---------- */
function pause(){if(state!=='play')return;const m=openModal(`<div class="card pz"><div class="emo">⏸</div><h2>Pause</h2>
 <div class="btns"><button class="btn main" id="pR">Reprendre</button><button class="btn" id="pS">🚀 Retour au vaisseau</button></div>
 <p class="instr" id="pMi"${musLigne()?'':' hidden'}>${musLigne()}</p>
 ${spLv()===2?`<p class="instr">🔤 Son de la semaine : <b>${esc(sonCur().t)}</b>, comme dans « ${esc(sonCur().ex)} » · ${sonStats(sonCur().id).acq} mots appris</p>`:`<p class="instr">🔤 École des lettres : <b>${ecoSues().length}</b> lettre${ecoSues().length>1?'s':''} sur 26</p>`}
 <div class="btns"><button class="btn" id="pJ">📜 Mission</button><button class="btn" id="pSons">${ecoleOn()?'🔤 Mes lettres':'🔤 Mes sons'}</button><button class="btn" id="pW2">👕 Garde-robe</button><button class="btn" id="pV">⚔️ Mes coups</button><button class="btn" id="pA">📖 Album</button><button class="btn" id="pB2">🐾 Bestiaire</button><button class="btn" id="pCiel">🌙 Ciel du soir</button><button class="btn" id="pSab">⏳ Défi du Sablier</button>${SAVE.music?`<button class="btn" id="pM">${musPause?'🔇 Musique : non':'🎵 Musique : oui'}</button>`:''}<button class="btn" id="pQ">🏠 Menu</button></div></div>`,'pause');
 m.querySelector('#pR').onclick=resume;m.querySelector('#pSons').onclick=()=>{closeModal();state='play';showSons()};m.querySelector('#pB2').onclick=()=>{closeModal();state='play';showBestiaire()};m.querySelector('#pCiel').onclick=()=>{closeModal();state='play';cielCarte()};m.querySelector('#pSab').onclick=()=>{closeModal();state='play';sablierOuvre()};m.querySelector('#pA').onclick=()=>{closeModal();state='play';showAlbum()};m.querySelector('#pV').onclick=()=>{closeModal();state='play';showMoves()};m.querySelector('#pJ').onclick=()=>{closeModal();state='play';showMission()};m.querySelector('#pW2').onclick=()=>{closeModal();state='play';showWardrobe()};
 m.querySelector('#pS').onclick=()=>{resume();if(!boss.on)rescue()};
 // (pour la partie en cours seulement : rien n'est enregistré, la musique revient à la prochaine partie)
 {const pM=m.querySelector('#pM');if(pM)pM.onclick=e=>{musPause=!musPause;e.target.textContent=musPause?'🔇 Musique : non':'🎵 Musique : oui';const li=m.querySelector('#pMi');li.textContent=musLigne();li.hidden=!li.textContent;Music.niveau()}}
 m.querySelector('#pQ').onclick=()=>{closeModal();showMenu()}}
function resume(){SFX.tap();closeModal()}
$('bMenu').addEventListener('click',()=>{audioInit();pause()});

/* ---------- Menu et réglages ---------- */
function showMenu(){
 state='menu';menuStill=3;$('menu').classList.remove('hide');$('bParents').classList.remove('hide');$('hud').classList.add('hide');$('acts').classList.add('hide');$('stickHint').classList.add('hide');$('bubble').classList.add('hide');$('quiz').classList.add('hide');
 const w=$('who');if(SAVE.age){w.classList.remove('hide');w.textContent=`${SAVE.name||'Chevalier'}${SAVE.rang==='chevalier'?' · 🎖️ Chevalier des Étoiles':''}${SAVE.rangLune?' · 🌙 Chevalier de la Lune':''} · ${SAVE.age} ans · ⭐ ${SAVE.stars}`}else w.classList.add('hide');
 $('play').textContent=WS.intro?'Continuer':'C’est parti !';
 document.querySelector('#menu .title p').textContent=ICI?ICI.mission:WV('Mission Mars : libère la planète rouge !','Mission Lune : rattrape le Capitaine Grisaille !','Mission Terre : protège notre maison !','Mission Saturne : glisse sur les anneaux !');
 document.title='Chevaliers des Étoiles : '+(ICI?'Mission '+ICI.titre:WV('Mission Mars','Mission Lune','Mission Terre','Mission Saturne'));
 cielBadge();sablierBadge();
}
// « C'est parti » réagit dès que le doigt touche le bouton (même pendant qu'il « respire »). Un deuxième appui dans les 800 ms est ignoré
// (le doigt donne « pointerdown » puis « click ») ; playGo part de très loin, sinon un appui dans la première seconde de la page serait refusé.
let playGo=-1e9;const playStart=e=>{if(e&&e.preventDefault)e.preventDefault();const n=performance.now();if(n-playGo<800||state!=='menu'||!__boot.ready)return;playGo=n;audioInit();SFX.tap();if(!SAVE.age)setup(true);else startGame()};
$('play').addEventListener('pointerdown',playStart);$('play').addEventListener('click',playStart);
$('mGal').addEventListener('click',()=>{audioInit();SFX.tap();$('menu').classList.add('hide');showGalaxy()});
$('mAlb').addEventListener('click',()=>{audioInit();SFX.tap();$('menu').classList.add('hide');showAlbum()});
$('mMov').addEventListener('click',()=>{audioInit();SFX.tap();$('menu').classList.add('hide');showMoves()});
$('mWar').addEventListener('click',()=>{audioInit();SFX.tap();$('menu').classList.add('hide');showWardrobe()});
$('bMission').addEventListener('click',()=>{audioInit();if(state==='play'){SFX.tap();showMission()}});
$('bMoves').addEventListener('click',()=>{audioInit();if(state==='play'){SFX.tap();showMoves()}});
$('mSet').addEventListener('click',()=>{audioInit();SFX.tap();setup(false)});
function setup(thenPlay){
 $('menu').classList.add('hide');const shAge=+readShared().age;let age=SAVE.age||(shAge>=5&&shAge<=11?shAge:0),col=SAVE.color||0;
 const m=openModal(`<div class="card"><div class="ctop"><span class="tag">Mon chevalier</span><button class="x" id="sX">✕</button></div>
  <h2>Quel âge as-tu ?</h2><div class="ages">${[5,6,7,8,9,10,11].map(a=>`<button class="seg${a===age?' sel':''}" data-a="${a}">${a}${a===11?'+':''}<small>ans</small></button>`).join('')}</div>
  <h2 style="margin-top:12px">Comment tu t'appelles ?</h2><input id="nameIn" maxlength="14" placeholder="Ton prénom" value="${(SAVE.name||'').replace(/"/g,'')}">
  <h2 style="margin-top:12px">Couleur de ton épée</h2><div class="sabers">${SABER_COLORS.map((s,i)=>`<button class="sab${i===col?' sel':''}" data-c="${i}" style="background:#${s.c.toString(16).padStart(6,'0')}" aria-label="${s.n}"></button>`).join('')}</div>
  <div class="btns"><button class="btn main" id="sOk">C'est moi !</button></div></div>`,'setup');
 speak('Quel âge as-tu ?');
 m.querySelector('.ages').onclick=e=>{const b=e.target.closest('.seg');if(!b)return;SFX.tap();age=+b.dataset.a;m.querySelectorAll('.ages .seg').forEach(x=>x.classList.toggle('sel',x===b));speak(age+' ans')};
 m.querySelector('.sabers').onclick=e=>{const b=e.target.closest('.sab');if(!b)return;SFX.tap();col=+b.dataset.c;m.querySelectorAll('.sab').forEach(x=>x.classList.toggle('sel',x===b));setSaberColor(col)};
 m.querySelector('#sX').onclick=()=>{closeModal();showMenu()};
 m.querySelector('#sOk').onclick=()=>{if(!age){m.querySelector('.ages').animate([{transform:'translateX(-10px)'},{transform:'translateX(10px)'},{transform:'none'}],{duration:300});speak('Touche ton âge !');return}
  SFX.ok();const changed=age!==SAVE.age;SAVE.age=age;if(changed){SAVE.sp.lv=-1;SAVE.sp.dc=0;SAVE.sp.top=[0,0];SAVE.m.idx=-1;SAVE.p.lv=-1;mesAge();fraAge()}SAVE.name=m.querySelector('#nameIn').value.trim().slice(0,14);SAVE.color=col;setSaberColor(col);save();closeModal();
  if(thenPlay)startGame();else showMenu()};
}

/* ---------- Espace parents ---------- */
const GATES=[[274,'deux cent soixante-quatorze'],[358,'trois cent cinquante-huit'],[491,'quatre cent quatre-vingt-onze'],[637,'six cent trente-sept'],[815,'huit cent quinze']];
$('bParents').addEventListener('click',()=>{audioInit();SFX.tap();openGate()});
function openGate(){
 const[n,w]=pick(GATES);const s=String(n);const opts=shuffle([n,+(s[0]+s[2]+s[1]),+(s[1]+s[0]+s[2]),n+100].filter((v,i,a)=>a.indexOf(v)===i));
 $('menu').classList.add('hide');$('bParents').classList.add('hide');
 const m=openModal(`<div class="pcard"><div class="gate"><h2>Espace parents</h2><p>Pour entrer, touchez ce nombre :</p><div class="w">${w}</div><div class="row">${opts.map(v=>`<button class="seg" data-g="${v}">${v}</button>`).join('')}</div><div class="btns"><button class="btn" id="gB">Retour</button></div></div></div>`,'gate');
 m.querySelector('.row').onclick=e=>{const b=e.target.closest('.seg');if(!b)return;if(+b.dataset.g===n)parents();else{closeModal();showMenu()}};
 m.querySelector('#gB').onclick=()=>{closeModal();showMenu()};
}
function parents(){
 const age=SAVE.age||6;const sl=(ecoleOn(),spLv()),mi=mIdx(),pl=pLv();
 const mWeak=Object.entries(SAVE.m.err).sort((a,b)=>b[1]-a[1]).map(([k])=>k).slice(0,12);
 const m=openModal(`<div class="pcard"><h2>Espace parents</h2>
  <div class="btns" style="justify-content:flex-start;margin:4px 0 10px"><button class="btn main" id="pRep">📊 Tableau détaillé : sons, mots montrés, phrases, export</button><button class="btn" id="pSauv">💾 Copie de secours</button></div>
  <p>Le jeu ajuste tout seul la difficulté : l'âge fixe le point de départ, puis chaque matière monte d'un niveau quand l'étape en cours est maîtrisée. Les réponses ne sont jamais bloquantes : après deux erreurs, la bonne réponse brille.</p>
  <h3>Âge</h3><div class="row" id="pAge">${[5,6,7,8,9,10,11].map(a=>`<button class="seg${a===age?' sel':''}" data-a="${a}">${a===11?'11 ans et +':a+' ans'}</button>`).join('')}</div>
  <p style="font-size:14px;color:#7a6a9e">Changer l'âge remet le point de départ des trois matières au niveau correspondant (les mots et calculs réussis restent mémorisés).</p>
  <h3>✏️ Orthographe : un son par semaine</h3><div class="row" id="pSp">${SPELL_LV.map((L,i)=>`<button class="seg${i===sl?' sel':''}" data-l="${i}">${L.name}<small> · ${L.lv}</small></button>`).join('')}</div>
  ${sl<2?ecoParents():''}
  ${sl===2?(()=>{const S=spInit(),c=sonCur(),st=sonStats(c.id),cap=spCap();return`<p>Son de la semaine : <b>${esc(c.t)}</b> (${esc(c.n)}), ${S.w.i+1}<sup>${S.w.i?'e':'er'}</sup> son sur ${SONS.length}, jour ${sonJour()} sur 7. Ses mots : <b>${st.acq}</b> acquis · ${st.cours} en cours · ${st.rev} à revoir · ${st.neufs} pas encore vus.</p>
  <div class="row" id="pSon"><button class="seg" data-d="-1">◀ Son précédent</button><button class="seg" data-d="1">Son suivant ▶</button><button class="seg${S.w.auto!==false?' sel':''}" data-a="1">${S.w.auto!==false?'✓ ':''}Change tout seul chaque semaine</button></div>
  <p>Mots nouveaux par jour :</p><div class="row" id="pCap">${[6,8,12,16,20].map(n=>`<button class="seg${n===cap?' sel':''}" data-c="${n}">${n}</button>`).join('')}</div>
  <p>Mots les plus difficiles montrés :</p><div class="row" id="pNiv">${[1,2,3,4,5].map(n=>`<button class="seg${n===spCeil()?' sel':''}" data-n="${n}">${D_NIV[n]}</button>`).join('')}</div>
  <p style="font-size:14px;color:#7a6a9e">Le son change après 7 jours si l'enfant a vu au moins 12 de ses mots, sinon après 14 jours. Les mots nouveaux sont ceux du son de la semaine, les plus simples d'abord. Un mot qui a une difficulté est d'abord montré, son colorié, puis caché : l'enfant l'écrit de mémoire (copie flash). Il revient ensuite sans modèle le jour même, le lendemain, puis 3, 7, 21 et 60 jours après. La difficulté part de l'âge et suit l'enfant : elle monte quand il réussit 85 % des mots les plus difficiles, redescend s'il en rate deux sur trois. La banque compte ${MOTS.size} mots, dont tous ceux des évaluations nationales de CP, CE1 et début de CE2.</p>`})():`<p style="font-size:14px;color:#7a6a9e">${sl===0?'Étape des lettres : une lettre à la fois, d’abord montrée, puis retrouvée par son son. Jamais plus de trois lettres nouvelles par jour à 5 ans. Les syllabes arrivent quand six lettres sont sues.':'Étape des syllabes : deux lettres connues qui chantent ensemble (sa, ti, mo), puis de petits mots (moto, lama). Les lettres continuent d’arriver. Les mots entiers viennent quand les 26 lettres sont passées et que les petits mots sont solides.'} Après une erreur, la bonne touche clignote : l’enfant réussit toujours.</p>`}
  <h3>🔢 Calcul : course du canyon et boss</h3><p>Étape en cours : <b>${M_CONCEPTS[mi].name}</b> (${M_LV[M_CONCEPTS[mi].lv]}). Plafond pour ${age} ans : ${M_LV[Math.min(5,M_CEIL[age]+1)]}.</p>
  <div class="row" id="pM">${M_LV.map((l,i)=>`<button class="seg${M_CONCEPTS[mi].lv===i?' sel':''}" data-m="${i}">${l}</button>`).join('')}</div>
  ${mWeak.length?`<p>Calculs ratés au premier essai :</p><div class="chips">${mWeak.map(w=>`<b>${w}</b>`).join('')}</div>`:''}
  ${mesOuverts().length?`<h3>📏 Mesures : la boîte de Bip</h3><p>${mesOuverts().map(id=>{const I=mesI(id);return`${MES_NOM[id][0]} ${MES_NOM[id][1]} : <b>${MES_NIV[id][I.n]}</b> (${M_LV[I.n]}) · ${I.ok} réussie${I.ok>1?'s':''} du premier coup sur ${I.ok+I.err}`}).join('<br>')}</p><p style="font-size:14px;color:#7a6a9e">Chaque instrument a son échelle, de la grande section au CM2, à part du calcul. Trois réussites de suite : la marche suivante. Deux erreurs de suite : la marche d'avant. Après une erreur, le dessin montre une aide.</p>`:''}
  ${fraOuverts().length?`<h3>📒 Français : le carnet de Bip</h3><p>${fraOuverts().map(id=>{const I=fraI(id);return`${FRA_NOM[id][0]} ${FRA_NOM[id][1]} : <b>${FRA_NIV[id][I.n]}</b> (${M_LV[I.n]}) · ${I.ok} réussie${I.ok>1?'s':''} du premier coup sur ${I.ok+I.err}`}).join('<br>')}</p><p style="font-size:14px;color:#7a6a9e">Chaque notion a son échelle, de la grande section au CM2, à part des mots de la semaine. Après une première erreur, Bip donne la règle ou l'astuce ; après la deuxième, le modèle à recopier.</p>`:''}
  ${fraS().ecrits.length?`<h3>✍️ Ce que ${esc(SAVE.name||'votre enfant')} a écrit</h3><p>${fraS().ecrits.slice(-8).reverse().map(e=>`${esc(String(e.j))} · ${e.q?esc(String(e.q))+' : ':''}<b>${esc(String(e.t))}</b>`).join('<br>')}</p><p style="font-size:14px;color:#7a6a9e">Des phrases écrites librement (un mot gentil, une question…) : elles restent sur cet appareil.</p>`:''}
  <h3>📻 Lecture : messages radio (sur la Lune)</h3><div class="lvls" id="pR">${RADIO_LV.map((L,i)=>{const got=L.items.filter(x=>SAVE.r&&SAVE.r.ok[x.txt]).length;return`<button class="lvl${i===rLv()?' cur':''}${i<rLv()?' done':''}" data-l="${i}"><span><b>${L.name}</b> · ${L.lv}</span><em>${got}/${L.items.length} messages réussis</em></button>`}).join('')}</div>
  <h3>🤖 Programmation : porte du droïde</h3><div class="row" id="pP">${P_LV.map((L,i)=>`<button class="seg${i===pl?' sel':''}" data-p="${i}" title="${L.desc}">${L.name}</button>`).join('')}</div><p style="font-size:14px;color:#7a6a9e">${P_LV[pl].desc}.</p>
  ${sharedParentsHTML()}
  <h3>Réglages</h3>
  <p>Survie sur Mars (réserve d'oxygène, jamais de défaite) :</p><div class="row" id="pSv">${[['off','Désactivée'],['douce','Douce (7 min)'],['normale','Normale (3 min 40)']].map(([k,l])=>`<button class="seg${svMode()===k?' sel':''}" data-s="${k}">${l}</button>`).join('')}</div>
  <p style="font-size:14px;color:#7a6a9e">Par défaut : douce jusqu'à 6 ans, normale ensuite. La réserve se remplit dans le dôme de la base ou près du vaisseau.</p>
  <label class="tog"><input type="checkbox" id="pHurt" ${hurtOn()?'checked':''}> Les robots font perdre des cœurs (sinon ils ne font que repousser). Par défaut : à partir de 7 ans.</label>
  <label class="tog"><input type="checkbox" id="pMus" ${SAVE.music?'checked':''}> Musique</label>
  <div class="row" id="pMV">${['Douce','Normale','Forte'].map((l,i)=>`<button class="seg${musVolI()===i?' sel':''}" data-v="${i}">${l}</button>`).join('')}<button class="seg" id="pMT">▶ Tester la musique</button></div>
  <p style="font-size:14px;color:#7a6a9e"><span id="pMS">${esc(musEtat())}</span><br>Le bouton « Musique » du menu de pause ne la coupe que pour la partie en cours. Aucun son du tout ? Montez le volume de la tablette, et vérifiez qu’elle n’est pas en mode silencieux (la cloche du centre de contrôle).</p>
  <p>Quand on touche une lettre du clavier, la voix dit :</p><div class="row" id="pKb">${[['son','le son de la lettre : « n » fait « neu »'],['nom','le nom de la lettre : « ène »'],['non','rien']].map(([k,l])=>`<button class="seg${clavierVoix()===k?' sel':''}" data-k="${k}">${l}</button>`).join('')}</div>
  <p>🌙 Ciel du soir : calculé pour <b>${esc(cielVille()[1])}</b>${cielS().v?'':' (ville devinée d’après l’heure de la tablette)'}. <button class="seg" id="pCielV">Changer de ville</button></p>
  <p style="font-size:14px;color:#7a6a9e">Le jeu n’utilise jamais la position de la tablette : on choisit seulement une grande ville dans une liste, et ce choix reste sur la tablette.</p>
  <details style="font-size:14px;color:#7a6a9e;margin:4px 0 8px"><summary>🎼 Crédits de la musique</summary>${Object.values(TRACKS).filter(x=>x.rec).map(x=>`<div>${x.c}, « ${x.t} »${x.w?' ('+x.w+')':''} · ${x.p} · ${x.li}</div>`).join('')}<div>Extraits raccourcis, via Free Music Archive. Les extraits CC BY-SA restent sous cette licence.</div></details>
  <h3>Progression</h3><p>⭐ ${SAVE.stars} étoiles.</p>
  <p>Mars : cristaux ${SAVE.crys.filter(Boolean).length}/3 · boss ${SAVE.boss?'vaincu':'pas encore'} · balises ${SAVE.facts.length}/${FACTS.length}</p>
  <p>Lune : ${SAVE.boss?`cristaux ${SAVE.lune.crys.filter(Boolean).length}/3 · boss ${SAVE.lune.boss?'vaincu':'pas encore'} · balises ${SAVE.lune.facts.length}/${FACTS_LUNE.length}`:'s’ouvre quand Mars est libérée'}</p>
  <p>Monstres devenus amis (Bestiaire) : ${monFriends().map(m=>m.e+' '+m.n).join(', ')||'aucun pour l’instant'}${monCur()&&monCur().s.film?` · en cours : ${monCur().n} (cristaux ${monCrys(monCur())}/3, session ${monSession(monCur())>=2?'2':'1'})`:''}</p>
  <p>Terre : ${SAVE.boss?`cristaux ${SAVE.terre.crys.filter(Boolean).length}/3 · boss ${SAVE.terre.boss?'vaincu':'pas encore'} · plage ${SAVE.terre.beach.length}/9 · fleurs ${SAVE.terre.garden.length}/5 · tortues ${SAVE.terre.turtles.filter(v=>v===2).length}/4 · arbres ${SAVE.terre.trees.length}/4 · balises ${SAVE.terre.facts.length}/${FACTS_TERRE.length}`:'s’ouvre quand Mars est libérée'}</p>
  <p>Saturne : ${satOpen()?`monstres amis ${monFriends('saturne').length} · balises ${SAVE.saturne.facts.length}/${FACTS_SAT.length}`:'s’ouvre quand Écho, le dernier monstre de la Lune, est devenu ami'}</p>
  ${lieuxListe().filter(L=>lieuOuvert(L.id)).map(L=>`<p>${L.titre} : monstres amis ${monFriends(L.id).length}/${MONS.filter(m=>m.planet===L.id).length} · balises ${((SAVE.lieux[L.id]||{}).facts||[]).length}/${L.nf}</p>`).join('')}
  <p>Monde actuel : <b>${ICI?ICI.nom:WV('Mars','la Lune','la Terre','les anneaux de Saturne')}</b>.${SAVE.boss?' '+[['mars','sur Mars'],['lune','sur la Lune'],['terre','sur la Terre'],...(satOpen()?[['saturne','sur Saturne']]:[]),...lieuxListe().filter(L=>lieuOuvert(L.id)).map(L=>[L.id,L.sur])].filter(w=>w[0]!==WORLD).map(w=>`<button class="seg pW" data-w="${w[0]}">Aller ${w[1]}</button>`).join(' '):''}</p>
  <div class="btns" style="justify-content:flex-start"><button class="btn" id="pMis">Rejouer la mission ${ICI?ICI.de:WV('de Mars','de la Lune','de la Terre','de Saturne')}</button><span class="phint">La mission et ses monstres recommencent, les uns à la suite des autres. Les étoiles, coups et déguisements gagnés sont gardés.</span><button class="btn" id="pRes">Recommencer tout le jeu</button><span class="phint">Les statistiques de mots et de calculs ne sont jamais effacées.</span><button class="btn main" id="pB">Fermer</button></div></div>`,'parents');
 m.querySelector('#pCielV').onclick=()=>cielChoixVille(parents);
 m.querySelector('#pAge').onclick=e=>{const b=e.target.closest('.seg');if(!b)return;SAVE.age=+b.dataset.a;SAVE.sp.lv=-1;SAVE.sp.dc=0;SAVE.m.idx=-1;SAVE.p.lv=-1;mesAge();fraAge();save();parents()};
 {const pe=m.querySelector('#pEco');if(pe)pe.onclick=e=>{const b=e.target.closest('.seg');if(!b)return;SFX.tap();ecoMarque(b.dataset.e,ecoBoite(b.dataset.e)<2);save();parents()}}// une lettre déjà connue (ou à réapprendre)
 m.querySelector('#pSp').onclick=e=>{const b=e.target.closest('.seg');if(!b)return;const S=spInit(),av=S.lv;S.lv=+b.dataset.l;S.last=[];if(S.lv===2&&av!==2)sonSet(S.w.i);save();parents()};// (la semaine du son commence quand on passe aux mots entiers)
 const pSon=m.querySelector('#pSon');if(pSon)pSon.onclick=e=>{const b=e.target.closest('.seg');if(!b)return;const S=spInit();if(b.dataset.d)sonSet(S.w.i+ +b.dataset.d);else S.w.auto=S.w.auto===false;save();parents()};
 const pCap=m.querySelector('#pCap');if(pCap)pCap.onclick=e=>{const b=e.target.closest('.seg');if(!b)return;spInit().cap=+b.dataset.c;save();parents()};
 // le parent choisit la difficulté maximale : le jeu repart de là (et attend deux semaines avant de remonter tout seul si on a baissé)
 const pNiv=m.querySelector('#pNiv');if(pNiv)pNiv.onclick=e=>{const b=e.target.closest('.seg');if(!b)return;const S=spInit(),av=spCeil(),n=+b.dataset.n;S.dc=n-(SP_BASE[AGE()]||3);S.top=[0,0];if(n<av)S.bas=dayIdx();save();parents()};
 m.querySelector('#pM').onclick=e=>{const b=e.target.closest('.seg');if(!b)return;SAVE.m.idx=M_CONCEPTS.findIndex(c=>c.lv>=+b.dataset.m);save();parents()};
 m.querySelector('#pP').onclick=e=>{const b=e.target.closest('.seg');if(!b)return;SAVE.p.lv=+b.dataset.p;SAVE.p.wins=0;save();parents()};
 m.querySelector('#pHurt').onchange=e=>{SAVE.hurt=e.target.checked;save()};
 m.querySelector('#pSv').onclick=e=>{const b=e.target.closest('.seg');if(!b)return;SV.on=b.dataset.s;save();parents()};
 // Musique : oui ou non (durable), son volume, et un essai de douze secondes ; la ligne d'état se met à jour toute seule tant que la carte est ouverte
 {const etat=()=>{const el=document.getElementById('pMS');if(el)el.textContent=musEtat();return!!el},iv=setInterval(()=>{if(!etat())clearInterval(iv)},500);
  m.querySelector('#pMus').onchange=e=>{SAVE.music=e.target.checked;save();Music.niveau();etat()};
  m.querySelector('#pMV').onclick=e=>{const b=e.target.closest('.seg');if(!b)return;
   if(b.id==='pMT'){audioInit();Music.essayer()}else{SAVE.musVol=+b.dataset.v;save();for(const x of m.querySelectorAll('#pMV [data-v]'))x.classList.toggle('sel',x===b);Music.niveau()}etat()}}
 m.querySelector('#pKb').onclick=e=>{const b=e.target.closest('.seg');if(!b)return;SAVE.clavier=b.dataset.k;save();parents();direLettre('n')};// (on entend tout de suite ce que ça donne)
 m.querySelector('#pRep').onclick=()=>{SFX.tap();showReport()};// la fenêtre est remplacée, le menu reste caché
 m.querySelector('#pSauv').onclick=()=>{SFX.tap();showSauvegarde()};
 m.querySelector('#pMis').onclick=()=>{if(ICI)Object.assign(SAVE.lieux[WORLD],{crys:[true,true,true],camp:true,boss:false});else if(IS_SAT)Object.assign(SAVE.saturne,{crys:[true,true,true],camp:true,boss:false});else if(IS_EARTH)Object.assign(SAVE.terre,{crys:[false,false,false],camp:false,beach:[],garden:[],boss:false,turtles:[],trees:[]});else if(IS_MOON)Object.assign(SAVE.lune,{crys:[false,false,false],camp:false,radio:0,plat:false,boss:false});else Object.assign(SAVE,{crys:[false,false,false],camp:false,door:false,race:false,boss:false,starsTaken:[]});monResetPlanet(WORLD);save();location.reload()};
 m.querySelector('#pR').onclick=e=>{const b=e.target.closest('.lvl');if(!b)return;rLv();SAVE.r.lv=+b.dataset.l;save();parents()};
 m.querySelectorAll('.pW').forEach(b=>b.onclick=()=>{SAVE.world=b.dataset.w;save();location.reload()});
 m.querySelector('#pRes').onclick=e=>{if(e.target.dataset.c){// on recommence le jeu, mais on garde l'enfant et ses statistiques
  const keep={name:SAVE.name,age:SAVE.age,color:SAVE.color};for(const k of STAT_KEYS)keep[k]=SAVE[k];if(SAVE.ciel&&SAVE.ciel.v)keep.ciel={v:SAVE.ciel.v,f:{}};/* la ville choisie par les parents reste */store.set('save',keep);location.reload()}else{e.target.dataset.c=1;e.target.textContent='Touchez encore pour confirmer'}};
 m.querySelector('#pB').onclick=()=>{closeModal();showMenu()};
}
/* ================= ESPACE PARENTS : SONS, MOTS MONTRÉS, SUIVI, PHRASES ET EXPORT =================
   Mots : tout ce que edu_sons.js retient (SAVE.sp), plus les mots de Spelling Empire (progrès partagé).
   Calculs : SAVE.m.ok / SAVE.m.err, plus les calculs de la Course des Dragons.
   Un mot est « acquis » quand il a été écrit de mémoire, sans modèle, deux jours différents (ou réussi d'emblée).
   Un calcul est « acquis » après 2 réussites du premier coup, avec au plus une erreur pour deux réussites. */
const P_ACQ=(ok,err)=>ok>=2&&err*2<=ok;
const ETAT_L={acquis:'acquis',cours:'en cours',revoir:'à revoir',nouveau:'pas encore vu'};
const ETAT_IC={acquis:'✅',cours:'🌱',revoir:'🔁',nouveau:'▫️','en cours':'🌱','à revoir':'🔁'};
const D_NIV=['','Très facile','Facile','Moyen','Défi','Grand défi'];
const reEsc=t=>t.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
const jourTxt=d=>new Date(d*864e5).toLocaleDateString('fr-FR',{weekday:'short',day:'numeric'});
// Tous les mots montrés ici, plus ceux de Spelling Empire.
function wordStats(){
 const S=spInit(),t=dayIdx(),map={};
 for(const[k,s]of Object.entries(S.b)){if(!s[2])continue;const m=MOTS.get(k);
  map[k]={w:k,ok:S.ok[k]||0,err:S.err[k]||0,n:s[2],box:s[0],due:s[1]-t,last:s[3],etat:wEtat(k),son:m?m.son:'',d:m?m.d:0,src:'Chevaliers'}}
 try{const se=(readShared().jeux||{})['spelling-empire'];for(const x of Object.values((se&&se.mots)||{})){if(!x||x.lang&&x.lang!=='fr'||!x.mot)continue;const k=String(x.mot).toLowerCase();
  if(map[k]){map[k].src='Chevaliers, Spelling Empire';continue}
  const ok=x.ok||0,er=x.rate||0,m=MOTS.get(k);map[k]={w:k,ok,err:er,n:0,box:0,due:null,last:null,etat:P_ACQ(ok,er)?'acquis':ok>er?'cours':'revoir',son:m?m.son:'',d:m?m.d:0,src:'Spelling Empire',ailleurs:true}}}catch(e){}
 const ord={acquis:0,cours:1,revoir:2};
 return Object.values(map).sort((a,b)=>ord[a.etat]-ord[b.etat]||a.w.localeCompare(b.w,'fr'))}
function calcStats(){
 const map={};const add=(k,ok,err,src)=>{const e=map[k]||(map[k]={k,ok:0,err:0,src:new Set()});e.ok+=ok;e.err+=err;e.src.add(src)};
 for(const[k,n]of Object.entries(SAVE.m.ok||{}))add(k,n,0,'Chevaliers');
 for(const[k,n]of Object.entries(SAVE.m.err||{}))add(k,0,n,'Chevaliers');
 try{const d=(readShared().jeux||{})['course-des-dragons'];for(const c of Object.values((d&&d.calculs)||{}))add(c.txt,c.ok||0,c.rate||0,'Course des Dragons')}catch(e){}
 return Object.values(map).map(e=>({...e,src:[...e.src].join(', '),etat:P_ACQ(e.ok,e.err)?'acquis':e.ok>e.err?'en cours':'à revoir'}))
  .sort((a,b)=>({acquis:0,'en cours':1,'à revoir':2}[a.etat]-{acquis:0,'en cours':1,'à revoir':2}[b.etat])||a.k.localeCompare(b.k,'fr',{numeric:true}));
}
// Le suivi des mots montrés : combien de mots différents, et de quelle difficulté, sur les n derniers jours.
function suiviMots(n){const S=spInit(),t=dayIdx(),o={mots:[],d:[0,0,0,0,0,0],hors:0};
 for(const[k,s]of Object.entries(S.b)){if(!s[2]||s[3]<=t-n)continue;o.mots.push(k);const m=MOTS.get(k);if(m)o.d[m.d]++;else o.hors++}
 return o}
const sonNom=id=>id==='base'?'mots de base':id?`son « ${SON_BY[id].t} »`:'hors banque';
function reportText(){
 const S=spInit(),W=wordStats(),C=calcStats(),d=new Date().toLocaleDateString('fr-FR',{day:'numeric',month:'long',year:'numeric'});
 const by=(L,e)=>L.filter(x=>x.etat===e);
 const lines=[`Chevaliers des Étoiles : bilan de ${SAVE.name||'mon enfant'}${SAVE.age?` (${SAVE.age} ans)`:''}`,`Le ${d}`,''];
 if(spLv()<2)lines.push(...ecoRapport());
 if(spLv()===2){const c=sonCur(),st=sonStats(c.id);
  lines.push(`SON DE LA SEMAINE : ${c.t} (${c.n}), ${S.w.i+1}${S.w.i?'e':'er'} son sur ${SONS.length}, jour ${sonJour()} sur 7`,`Ses mots : ${st.acq} acquis, ${st.cours} en cours, ${st.rev} à revoir, ${st.neufs} pas encore vus (sur ${st.tot}).`,'')}
 lines.push(`MOTS ACQUIS (${by(W,'acquis').length})`,by(W,'acquis').map(x=>x.w).join(', ')||'(pas encore)','');
 lines.push(`MOTS EN COURS (${by(W,'cours').length})`,by(W,'cours').map(x=>x.w).join(', ')||'(aucun)','');
 lines.push(`MOTS À REVOIR (${by(W,'revoir').length})`,by(W,'revoir').map(x=>x.w).join(', ')||'(aucun)','');
 if(spLv()===2){lines.push('PROCHAINS MOTS',spAVenir(30).map(x=>x.m.w).join(', ')||'(tous les mots ont été vus)','');
  lines.push('SON PAR SON (acquis / mots du son)');
  for(const id of['base',...SONS.map(x=>x.id)]){const st=sonStats(id);if(st.vus)lines.push(`- ${id==='base'?'mots de base':SON_BY[id].t} : ${st.acq} / ${st.tot}${st.rev?`, ${st.rev} à revoir`:''}${S.med[id]?' '+['','🥉','🥈','🥇'][S.med[id]]:''}`)}
  lines.push('');
  const sv=suiviMots(7);lines.push('SUIVI DES 7 DERNIERS JOURS',`${sv.mots.length} mots différents montrés : ${sv.d[1]+sv.d[2]} faciles, ${sv.d[3]} moyens, ${sv.d[4]+sv.d[5]} défis${sv.hors?`, ${sv.hors} hors banque`:''}.`);
  for(const[dd,n,ok]of spActivite(7))if(n)lines.push(`- ${jourTxt(dd)} : ${n} mots, ${ok} réussis du premier coup`);
  lines.push('')}
 const ph=by(W,'acquis').filter(x=>MOTS.get(x.w)).slice(0,80);
 if(ph.length){lines.push('PHRASES AVEC LES MOTS ACQUIS');for(const x of ph)lines.push(`- ${MOTS.get(x.w).ph}`);lines.push('')}
 lines.push(`CALCULS ACQUIS (${by(C,'acquis').length})`,by(C,'acquis').map(x=>x.k).join(' ; ')||'(pas encore)','');
 lines.push(`CALCULS EN COURS (${by(C,'en cours').length})`,by(C,'en cours').map(x=>x.k).join(' ; ')||'(aucun)','');
 lines.push(`CALCULS À REVOIR (${by(C,'à revoir').length})`,by(C,'à revoir').map(x=>x.k).join(' ; ')||'(aucun)','');
 lines.push('Mot acquis : écrit de mémoire, sans modèle, deux jours différents (ou réussi d’emblée).','Calcul acquis : réussi du premier coup au moins 2 fois, avec au plus une erreur pour deux réussites.');
 return lines.join('\n');
}
const sonBarre=st=>`<div class="pbar3" title="${st.acq} acquis, ${st.cours} en cours, ${st.rev} à revoir, ${st.neufs} pas encore vus"><i class="a" style="width:${st.acq/st.tot*100}%"></i><i class="c" style="width:${st.cours/st.tot*100}%"></i><i class="r" style="width:${st.rev/st.tot*100}%"></i></div>`;
function showReport(tab,arg){
 const S=spInit(),W=wordStats(),C=calcStats();tab=tab||(spLv()===2?'sons':'mots');const n=(L,e)=>L.filter(x=>x.etat===e).length;
 const dueTxt=x=>{const at=x.ailleurs?null:spAttend(x.w);return at?`avec le son « ${esc(at.t)} »`:x.due==null?'—':x.due<=0?'aujourd’hui':x.due===1?'demain':`dans ${x.due} jours`};
 let body='';
 if(tab==='sons'){
  const row=(id,num)=>{const st=sonStats(id),cur=id!=='base'&&SON_BY[id].i===S.w.i,fut=id!=='base'&&SON_BY[id].i>S.w.i&&!st.vus;
   return`<tr data-s="${id}" class="${cur?'cur':''}${fut?' fut':''}${arg===id?' open':''}"><td>${num}</td><td><b>${id==='base'?'Mots de base':esc(SON_BY[id].t)}</b><small> ${id==='base'?'petits mots et mots simples':esc(SON_BY[id].ex)}${cur?' · cette semaine':''}</small></td><td>${sonBarre(st)}</td><td>${st.acq}/${st.tot}${S.med[id]?' '+['','🥉','🥈','🥇'][S.med[id]]:''}</td></tr>`};
  const det=arg&&SON_MOTS[arg]?`<div class="sdet"><b>${arg==='base'?'Mots de base':esc(SON_BY[arg].n)}</b> · ${SON_MOTS[arg].length} mots, dans l’ordre où ils arrivent. <span class="e-acquis">acquis</span> <span class="e-cours">en cours</span> <span class="e-revoir">à revoir</span> <span class="e-nouveau">pas encore vu</span> · <u>souligné</u> : mot des évaluations nationales
   <div class="chips etat">${SON_MOTS[arg].map(m=>`<b class="e-${wEtat(m.w)}${m.fl.includes('e')?' ev':''}" title="${D_NIV[m.d]}">${esc(m.w)}</b>`).join('')}</div></div>`:'';
  body=`<p class="phint">Un son par semaine, dans cet ordre. Touchez un son pour voir tous ses mots.</p>${det}<table class="ptab sons"><tbody>${row('base','⭐')}${SONS.map((x,i)=>row(x.id,i+1)).join('')}</tbody></table>`}
 else if(tab==='mots'){
  const f=arg||'acquis',L=f==='venir'?[]:W.filter(x=>x.etat===f),V=f==='venir'?spAVenir(40):[];
  const chips=[['acquis',`✅ Acquis (${n(W,'acquis')})`],['cours',`🌱 En cours (${n(W,'cours')})`],['revoir',`🔁 À revoir (${n(W,'revoir')})`],['venir','➡️ À venir']].map(([k,l])=>`<button class="seg${k===f?' sel':''}" data-f="${k}">${l}</button>`).join('');
  const hint={acquis:'Mots appris : ils reviennent de temps en temps pour ne pas être oubliés.',cours:'Mots rencontrés mais pas encore acquis : ils reviennent le jour même ou le lendemain.',revoir:'La dernière réponse était fausse : le mot revient vite, sans modèle.',venir:'Les prochains mots nouveaux, dans l’ordre où ils arriveront.'}[f];
  body=`<div class="ptabs sub" id="rF">${chips}</div><p class="phint">${hint}</p>`+(f==='venir'
   ?`<table class="ptab"><thead><tr><th>Mot</th><th>Son</th><th>Difficulté</th><th>Pourquoi</th></tr></thead><tbody>${V.map(x=>`<tr><td><b>${esc(x.m.w)}</b> <button class="say pSayW" data-w="${esc(x.m.w)}" aria-label="Écouter">🔊</button></td><td>${x.m.son==='base'?'base':esc(SON_BY[x.m.son].t)}</td><td>${D_NIV[x.m.d]}</td><td><small>${{son:'son de la semaine',retard:'son déjà étudié',base:'mot de base','plus tard':'son à venir'}[x.why]}</small></td></tr>`).join('')||'<tr><td colspan="4">Tous les mots ont été vus.</td></tr>'}</tbody></table>`
   :`<table class="ptab"><thead><tr><th>Mot</th><th>Son</th><th>Vu</th><th>✓</th><th>✗</th><th>Revient</th><th>Jeu</th></tr></thead><tbody>${L.map(x=>`<tr class="et-${x.etat}"><td><b>${esc(x.w)}</b> <button class="say pSayW" data-w="${esc(x.w)}" aria-label="Écouter">🔊</button></td><td>${x.son?(x.son==='base'?'base':esc(SON_BY[x.son].t)):'—'}${x.d?` <small>· ${D_NIV[x.d].toLowerCase()}</small>`:''}</td><td>${x.n||'—'}</td><td>${x.ok}</td><td>${x.err}</td><td>${dueTxt(x)}</td><td><small>${esc(x.src)}</small></td></tr>`).join('')||'<tr><td colspan="7">Aucun mot ici pour l’instant.</td></tr>'}</tbody></table>`)}
 else if(tab==='suivi'){
  const A=spActivite(14),mx=Math.max(10,...A.map(a=>a[1])),t=dayIdx(),s7=suiviMots(7),s1=suiviMots(1),tot=Object.values(S.b).filter(s=>s[2]).length;
  const jour=dd=>{const ws=Object.entries(S.b).filter(([k,s])=>s[2]&&s[3]===dd).map(([k])=>k).sort((a,b)=>a.localeCompare(b,'fr'));
   return ws.length?`<p><b>${dd===t?'Aujourd’hui':dd===t-1?'Hier':jourTxt(dd)}</b> (${ws.length}) : ${ws.map(k=>`<span class="e-${wEtat(k)}">${esc(k)}</span>`).join(', ')}</p>`:''};
  body=`<p class="phint">Mots montrés chaque jour depuis 14 jours : en vert, réussis du premier coup ; en rose, les autres.</p>
   <div class="act">${A.map(([dd,nb,ok])=>`<div><em>${nb||''}</em><span style="height:${nb/mx*100}%"><i style="height:${nb?ok/nb*100:0}%"></i></span><small>${jourTxt(dd).replace('.','')}</small></div>`).join('')}</div>
   <p>Mots différents montrés : <b>${s1.mots.length}</b> aujourd’hui · <b>${s7.mots.length}</b> en 7 jours · <b>${tot}</b> depuis le début (la banque en compte ${MOTS.size}).</p>
   <p>Difficulté des mots montrés en 7 jours : <b>${s7.d[1]+s7.d[2]}</b> faciles · <b>${s7.d[3]}</b> moyens · <b>${s7.d[4]+s7.d[5]}</b> défis${s7.hors?` · ${s7.hors} mots de mission (hors banque)`:''}. Mots les plus difficiles montrés en ce moment : « ${D_NIV[spCeil()].toLowerCase()} » (${spCeil()} sur 5).</p>
   <div class="jours">${[0,1,2,3,4,5,6].map(i=>jour(t-i)).join('')||'<p>Aucun mot montré cette semaine.</p>'}</div>`}
 else if(tab==='calculs'){
  body=`<table class="ptab"><thead><tr><th>Calcul</th><th>✓ 1er coup</th><th>✗</th><th>État</th><th>Jeu</th></tr></thead><tbody>${C.map(x=>`<tr class="et-${x.etat==='acquis'?'acquis':x.etat==='à revoir'?'revoir':'cours'}"><td><b>${esc(x.k)}</b></td><td>${x.ok}</td><td>${x.err}</td><td>${ETAT_IC[x.etat]} ${x.etat}</td><td><small>${esc(x.src)}</small></td></tr>`).join('')||'<tr><td colspan="5">Pas encore de réponses.</td></tr>'}</tbody></table>`}
 else{
  const ph=W.filter(x=>x.etat==='acquis'&&MOTS.get(x.w));
  body=`<p class="phint">Une phrase simple pour chaque mot acquis, à lire ensemble ou à dicter.</p><ul class="phr">${ph.map(x=>{const p=MOTS.get(x.w).ph;return`<li><button class="say pSayP" data-p="${esc(p)}">🔊</button> ${esc(p).replace(new RegExp('('+reEsc(esc(x.w))+')','i'),'<b>$1</b>')}</li>`}).join('')||'<li>Quand un mot sera acquis, sa phrase apparaîtra ici.</li>'}</ul>`}
 const m=openModal(`<div class="card wide preport"><div class="ctop"><span class="tag">Tableau détaillé · ${esc(SAVE.name||'')}</span><button class="x" id="rX">✕</button></div>
  <div class="psum">${spLv()<2?ecoTuiles():`<div><b>${n(W,'acquis')}</b>mots acquis</div><div><b>${n(W,'cours')}</b>en cours</div><div><b>${n(W,'revoir')}</b>à revoir</div><div><b>${esc(sonCur().t)}</b>son de la semaine</div>`}</div>
  <div class="ptabs">${[['sons','🔤 Sons'],['mots','📝 Mots'],['suivi','📊 Suivi'],['phrases','💬 Phrases'],['calculs','➗ Calculs']].map(([k,l])=>`<button class="seg${k===tab?' sel':''}" data-t="${k}">${l}</button>`).join('')}</div>
  <div class="pbody">${body}</div>
  <div class="btns"><button class="btn" id="rCopy">📋 Copier la note</button><button class="btn" id="rDl">⬇️ Télécharger</button>${navigator.share?'<button class="btn" id="rShare">📤 Partager</button>':''}<button class="btn main" id="rBack">Retour</button></div>
  <p class="phint" id="rMsg">La note contient le son de la semaine, tous les mots acquis, en cours et à revoir, le suivi, les phrases et les calculs.</p></div>`,'report');
 m.querySelector('.ptabs').onclick=e=>{const b=e.target.closest('[data-t]');if(b){SFX.tap();showReport(b.dataset.t)}};
 const rF=m.querySelector('#rF');if(rF)rF.onclick=e=>{const b=e.target.closest('[data-f]');if(b){SFX.tap();showReport('mots',b.dataset.f)}};
 const ts=m.querySelector('.ptab.sons');if(ts)ts.onclick=e=>{const r=e.target.closest('tr[data-s]');if(r){SFX.tap();showReport('sons',arg===r.dataset.s?null:r.dataset.s)}};
 m.querySelectorAll('.pSayW').forEach(b=>b.onclick=()=>{const x=MOTS.get(b.dataset.w);speak(b.dataset.w+(x?'. '+x.ph:''))});m.querySelectorAll('.pSayP').forEach(b=>b.onclick=()=>speak(b.dataset.p));
 const msg=t=>{m.querySelector('#rMsg').textContent=t};
 m.querySelector('#rCopy').onclick=async()=>{const t=reportText();try{await navigator.clipboard.writeText(t);msg('✅ Note copiée : colle-la dans Notes, un mail ou un message.')}catch(e){
  const ta=document.createElement('textarea');ta.value=t;document.body.appendChild(ta);ta.select();try{document.execCommand('copy');msg('✅ Note copiée.')}catch(_){msg('Copie impossible ici : utilise « Télécharger ».')}ta.remove()}};
 m.querySelector('#rDl').onclick=async()=>{const ok=await telecharger(`Bilan ${SAVE.name||'chevalier'} ${new Date().toISOString().slice(0,10)}.txt`,reportText(),'text/plain;charset=utf-8');msg(ok?'✅ Note téléchargée.':'Téléchargement annulé.')};
 const sh=m.querySelector('#rShare');if(sh)sh.onclick=async()=>{try{await navigator.share({title:'Bilan Chevaliers des Étoiles',text:reportText()})}catch(e){}};
 m.querySelector('#rX').onclick=m.querySelector('#rBack').onclick=()=>{SFX.tap();parents()};
}
// dans la page claude.ai, on passe par le service de téléchargement de la page ; ailleurs (GitHub Pages), un lien classique
async function telecharger(fn,t,type){
 try{const dl=window.claude&&window.claude.use?await Promise.race([window.claude.use('downloads'),new Promise(r=>setTimeout(()=>r(null),1500))]):null;
  if(dl){await dl.save({filename:fn,data:t});return true}}catch(e){return false}
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([t],{type}));
 a.download=fn;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},4000);return true;
}
/* ---------- Copie de secours (voir g2e_fichier.js) ---------- */
function showSauvegarde(note){
 const le=store.get('copie',0),av=store.get('avant',null),jr=le?Math.floor((Date.now()-le)/864e5):-1;
 let peut=false;try{peut=!!(navigator.canShare&&navigator.canShare({files:[new File(['{}'],'x.json',{type:'application/json'})]}))}catch(e){}
 const m=openModal(`<div class="card wide psauv"><div class="ctop"><span class="tag">💾 Copie de secours</span><button class="x" id="sX" aria-label="Fermer">✕</button></div>
  <p>Les progrès sont enregistrés seulement dans ce navigateur. Garde une copie dans un fichier : si la tablette est perdue, changée ou nettoyée, tu pourras tout retrouver.</p>
  <h3>Sauvegarder</h3><p>${le?`Dernière copie : ${jr===0?'aujourd’hui':jr===1?'hier':`il y a ${jr} jours`}.`:'Aucune copie pour l’instant.'} Une fois par semaine suffit.</p>
  <div class="btns" style="justify-content:flex-start"><button class="btn main" id="sDl">⬇️ Créer le fichier</button>${peut?'<button class="btn" id="sSh">📤 L’envoyer ailleurs</button>':''}</div>
  <h3>Restaurer</h3><p>Choisis une copie. Tu verras ce qu’elle contient avant de confirmer.</p>
  <div class="btns" style="justify-content:flex-start"><button class="btn" id="sIn">📂 Choisir un fichier</button>${av&&av.save?`<button class="btn" id="sAv">↩️ Annuler la dernière restauration</button>`:''}</div><input type="file" id="sF" accept=".json,application/json,text/plain" style="display:none">
  <div id="sPrev"></div><p class="phint" id="sMsg" role="status">${note||'Le fichier contient le prénom et les résultats de l’enfant. Il n’est envoyé nulle part : garde-le chez toi.'}</p></div>`,'report');
 const $m=s=>m.querySelector(s),msg=t=>{$m('#sMsg').textContent=t};const fait=()=>{store.set('copie',Date.now())};
 $m('#sX').onclick=()=>{SFX.tap();parents()};
 $m('#sDl').onclick=async()=>{SFX.tap();if(await telecharger(fichierNom(),fichierTexte(),'application/json')){fait();msg('✅ Fichier créé. Tu le trouveras dans tes téléchargements.')}else msg('Téléchargement annulé.')};
 if(peut)$m('#sSh').onclick=async()=>{SFX.tap();try{await navigator.share({files:[new File([fichierTexte()],fichierNom(),{type:'application/json'})]});fait();msg('✅ Copie envoyée.')}catch(e){msg('Envoi annulé.')}};
 $m('#sIn').onclick=()=>{SFX.tap();$m('#sF').click()};
 const confirme=(b,txt,f)=>{b.onclick=()=>{if(b.dataset.c){f()}else{b.dataset.c=1;b.textContent=txt}}};
 if($m('#sAv'))confirme($m('#sAv'),'Touchez encore pour confirmer',()=>{if(fichierAnnuler())location.reload();else msg('Impossible de revenir en arrière.')});
 $m('#sF').onchange=async e=>{
  const f=e.target.files&&e.target.files[0];e.target.value='';if(!f)return;$m('#sPrev').innerHTML='';
  if(f.size>FICHIER_MAX){msg('Ce fichier est trop gros pour être une copie de secours.');return}
  let t='';try{t=await f.text()}catch(_){msg('Impossible de lire ce fichier.');return}
  const R=fichierLire(t);if(R.err){msg(R.err);return}
  const F=R.F,P=fichierPlan(F,SAVE,store.get('stats',null)),A=fichierResume(F.save),B=fichierResume(SAVE),meme=memeEnfant(F.save.name,SAVE.name),moins=A.amis<B.amis||A.amis===B.amis&&A.etoiles<B.etoiles;
  const l=(t,r)=>`<tr><td><b>${t}</b></td><td>${esc(r.nom)||'—'}</td><td>${r.amis}</td><td>${r.etoiles}</td><td>${r.mots}</td></tr>`,d=new Date(F.le);
  $m('#sPrev').innerHTML=`<table class="ptab"><thead><tr><th></th><th>Prénom</th><th>Monstres amis</th><th>Étoiles</th><th>Mots vus</th></tr></thead><tbody>${l('Copie'+(isNaN(d)?'':' du '+d.toLocaleDateString('fr-FR')),A)}${l('Cette tablette',B)}</tbody></table>
   ${moins?'<p>⚠️ La copie est moins avancée que cette tablette : l’aventure reviendra en arrière.</p>':''}<p>${meme?'Aucun mot ni calcul appris ne sera perdu : ceux de la copie et ceux de la tablette sont réunis.':'⚠️ Ce n’est pas le même prénom : la partie de cette tablette sera remplacée.'} Tu pourras annuler.</p>
   <div class="btns" style="justify-content:flex-start"><button class="btn main" id="sOk">Restaurer cette copie</button></div>`;
  msg('');$m('#sOk').scrollIntoView&&$m('#sOk').scrollIntoView({block:'nearest'});
  $m('#sOk').onclick=()=>{SFX.tap();if(fichierEcrire(P,F.partage))location.reload();else msg('Plus assez de place sur cette tablette : rien n’a été changé.')}};
}
/* ---------- « Mes sons » : la page de l'enfant ---------- */
function showSons(){
 if(ecoleOn())return showLettres();// les plus jeunes : leur alphabet (src/f0_lettres.js)
 const S=spInit(),cur=sonCur();
 const m=openModal(`<div class="card wide"><div class="ctop"><span class="tag">🔤 Mes sons</span><button class="x" id="sX">✕</button></div>
  <h2>Cette semaine : « ${esc(cur.t)} », comme dans « ${esc(cur.ex)} »</h2>
  <div class="sgrid">${SONS.map((x,i)=>{const st=sonStats(x.id),lock=i>S.w.i&&!st.acq;
   return`<div class="scard${i===S.w.i?' cur':''}${lock?' lock':''}"><b>${lock?'🔒':esc(x.t)}</b><small>${lock?'bientôt':esc(x.ex)}</small><em>${lock?'':`${['','🥉','🥈','🥇'][S.med[x.id]||0]} ${st.acq} mot${st.acq>1?'s':''}`}</em></div>`}).join('')}</div>
  <p class="instr">Un nouveau son chaque semaine. Écris ses mots de mémoire pour gagner les médailles : 🥉 10 mots, 🥈 25 mots, 🥇 presque tous.</p>
  <div class="btns"><button class="btn main" id="sOk">OK</button></div></div>`,'sons');
 speak(`Cette semaine : ${cur.say}.`);
 m.querySelector('#sX').onclick=m.querySelector('#sOk').onclick=()=>{SFX.tap();closeModal()};
}
