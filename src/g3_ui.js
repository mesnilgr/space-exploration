/* ================= SONS, VOIX, INTERFACE, ÉPREUVES ================= */
let AC=null,master=null,eng=null,humN=null,rumN=null;
function audioInit(){if(AC){if(AC.state==='suspended')AC.resume();return}try{AC=window.__boot&&__boot.ac||new (window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();master=AC.createGain();master.gain.value=.5;master.connect(AC.destination);Music.start()}catch(e){}}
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
const Music=(()=>{let timer=null,bus=null,cur=null,pass=null,passEnd=0,plays=0,mode='explore',speed=1,lastAnn='';
 const playlist=()=>mode==='boss'?['baba','orage','hiver']:state==='menu'?['printemps']:IS_SAT?['kiev','largo','aria']:IS_MOON?['aria','largo','nuit']:IS_EARTH?['printemps','printemps3','automne','poussins']:['nuit','printemps','brandebourg','automne','poussins'];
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
 // S'il ne se charge pas (hors ligne…), le jeu joue lui-même le morceau, comme avant.
 const ko={};let essai=0;
 function playRec(id){const tr=TRACKS[id],no=++essai;if(!tr.rec||ko[id])return false;passEnd=Infinity;
  const rate=()=>{if(no!==essai)return;essai++;ko[id]=1;passEnd=AC.currentTime+.1;schedulePass()};
  const lent=setTimeout(rate,15000);
  fetch('musique/'+tr.rec+'.mp3').then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>new Promise((ok,no2)=>AC.decodeAudioData(b,ok,no2))).then(buf=>{clearTimeout(lent);if(no!==essai)return;
   const s=AC.createBufferSource(),g=AC.createGain();s.buffer=buf;s.loop=!!tr.boss;g.gain.value=tr.recV||1.7;s.connect(g);g.connect(bus);
   const t0=AC.currentTime+.05;s.start(t0);pass=g;recSrc=s;passEnd=tr.boss?Infinity:t0+buf.duration+1;plays=9}).catch(()=>{clearTimeout(lent);rate()});
  return true}
 let recSrc=null;
 function switchTo(id){if(recSrc){const s=recSrc;recSrc=null;try{s.stop(AC.currentTime+.9)}catch(e){}}if(pass){const old=pass;old.gain.setTargetAtTime(0,AC.currentTime,.12);setTimeout(()=>{try{old.disconnect()}catch(e){}},900);pass=null}
  cur=id;plays=0;speed=1;passEnd=AC.currentTime+.25;if(!playRec(id))schedulePass()}
 function tick(){if(!AC||!bus)return;bus.gain.setTargetAtTime(SAVE.music?(state==='menu'?.32:.5):0,AC.currentTime,.25);
  if(!SAVE.music&&!cur)return;// musique coupée : on ne télécharge rien
  const list=playlist();if(!list.includes(cur)){switchTo(list[Math.floor(Math.random()*list.length)]);return}
  // on annonce le morceau (compositeur et titre) dès qu'on est en jeu
  if(state==='play'&&SAVE.music&&cur!==lastAnn){lastAnn=cur;const tr=joue(cur);toast(`🎵 ${tr.c} : ${tr.t}`)}
  if(AC.currentTime>passEnd-.5){if(TRACKS[cur].boss)speed=Math.min(1.6,speed*1.1);
   if(plays>=2&&list.length>1)switchTo(list[(list.indexOf(cur)+1)%list.length]);else schedulePass()}}
 return{start(){if(timer||!AC)return;bus=AC.createGain();bus.gain.value=0;bus.connect(master);timer=setInterval(tick,200)},
  boss(b){mode=b?'boss':'explore'},now(){return cur?joue(cur):null}}})();

// Voix
let frVoice=null;
function pickVoice(){if(!window.speechSynthesis)return;const vs=speechSynthesis.getVoices();frVoice=vs.find(v=>/fr[-_]FR/i.test(v.lang)&&/Amélie|Audrey|Thomas|Marie|Google/i.test(v.name))||vs.find(v=>/fr[-_]FR/i.test(v.lang))||vs.find(v=>/^fr/i.test(v.lang))||null}
if(window.speechSynthesis){pickVoice();speechSynthesis.onvoiceschanged=pickVoice}
// speak coupe ce qui se disait avant ; dire() ajoute une phrase et prévient quand elle est finie
function speak(t,funny){parleNo++;if(!window.speechSynthesis)return;try{speechSynthesis.cancel()}catch(e){}if(t)dire(t,funny)}
function dire(t,funny,fini){if(!window.speechSynthesis)return false;try{const u=new SpeechSynthesisUtterance(t.replace(/[«»]/g,''));u.lang='fr-FR';if(frVoice)u.voice=frVoice;u.rate=AGE()<=6?.88:.95;u.pitch=1.1;if(funny){u.pitch=1.45;u.rate*=1.04}// casque radio de Chut : voix rigolote, seulement pour les bavardages de Bip (jamais pour les questions ni les mots à écrire)
 if(fini)u.onend=u.onerror=fini;speechSynthesis.speak(u);return true}catch(e){return false}}

/* ---------- Bulle, toast, gros texte ---------- */
let bubT=null;
function say(t,boss){const b=$('bubble');$('bubT').textContent=t;b.classList.remove('hide');b.querySelector('.bip').style.borderColor=boss?'#7b4bb3':'#38d9f5';b.style.animation='none';b.offsetWidth;b.style.animation='';parler(t,!boss&&typeof cuFunnyVoice==='function'&&cuFunnyVoice());clearTimeout(bubT);bubT=setTimeout(()=>b.classList.add('hide'),Math.max(3800,t.length*75))}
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

/* ---------- Progression : orthographe ---------- */
function spLv(){
 // décembre 2026 : les mots étaient trop durs au clavier, les anciennes parties redescendent une fois d'un niveau
 if(SAVE.sp.v!==2){SAVE.sp.v=2;if(SAVE.sp.lv>0)SAVE.sp.lv--;SAVE.sp.last=[]}
 if(SAVE.sp.lv<0)SAVE.sp.lv=SPELL_START[AGE()]??1;
 return SAVE.sp.lv}
const spRecent=[];
function spNext(easy){
 // easy : questions rapides (éclair, glisseur, décollage…) : un niveau plus bas et des mots courts
 const lv=easy?Math.max(0,spLv()-1):spLv();const L=SPELL_LV[lv];const maxL=AGE()<=7?6:8;
 const ws0=L.words,ws=easy?(ws0.filter(w=>w[0].length<=maxL).length>=4?ws0.filter(w=>w[0].length<=maxL):ws0):ws0;
 const tag=w=>{const r=[...w];r.lv=lv;return r};
 // Un mot raté dans un autre jeu revient de temps en temps (seulement quand on écrit lettre par lettre).
 if(L.mode==='letters'&&Math.random()<.35){const ex=extWords().filter(e=>!spRecent.includes(e.w)&&/^[a-zéèêàâùûîôç' -]+$/i.test(e.w));// seulement des mots qu'on peut taper sur le clavier du jeu (pas de œ, ë, ï…)
  if(ex.length&&!easy){const e=pick(ex.slice(0,8));spRecent.push(e.w);if(spRecent.length>5)spRecent.shift();return tag([e.w,'📝',`Un mot à revoir de ${e.from}`,null,e.from])}}
 const cand=ws.filter(w=>!spRecent.includes(w[0]));
 const weak=cand.filter(w=>(SAVE.sp.err[w[0]]||0)>(SAVE.sp.ok[w[0]]||0));
 const fresh=cand.filter(w=>!SAVE.sp.ok[w[0]]);
 const w=(weak.length&&Math.random()<.4)?pick(weak):fresh.length?pick(fresh):pick(cand.length?cand:ws);
 spRecent.push(w[0]);if(spRecent.length>5)spRecent.shift();return tag(w);
}
function spResult(w,first){
 const k=w[0];if(first)SAVE.sp.ok[k]=(SAVE.sp.ok[k]||0)+1;else SAVE.sp.err[k]=(SAVE.sp.err[k]||0)+1;
 // trop d'erreurs d'affilée : on reprend des mots plus faciles
 SAVE.sp.last=(SAVE.sp.last||[]).concat(first?1:0).slice(-5);
 if(SAVE.sp.last.filter(x=>!x).length>=3&&SAVE.sp.lv>0){SAVE.sp.lv--;SAVE.sp.last=[];setTimeout(()=>toast('💡 On reprend des mots un peu plus faciles : '+SPELL_LV[SAVE.sp.lv].name),900)}
 const L=SPELL_LV[spLv()];const got=L.words.filter(x=>SAVE.sp.ok[x[0]]).length;
 if(got>=Math.ceil(L.words.length*.8)&&SAVE.sp.lv<SPELL_LV.length-1){SAVE.sp.lv++;setTimeout(()=>toast('🎉 Nouveau niveau de mots : '+SPELL_LV[SAVE.sp.lv].name),900)}
 save();
}
const spellCount=()=>AGE()<=5?3:AGE()<=7?2:2;
function openSpell(count,title,instr,done,opt){
 let n=0,perfect=true;opt=opt||{};
 const one=()=>{const w=opt.pick?opt.pick():spNext();const L=SPELL_LV[spLv()];
  askQ({kind:'sp',w,easy:false,title:`${title} · ${L.name}`,intro:instr,prog:[n,count],wait:1500,done:first=>{if(!first)perfect=false;n++;opt.each&&opt.each(w,n);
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
function albumHTML(){return`<div class="album">${WFACTS.map((F,i)=>WS.facts.includes(i)?`<div><em>${F.e}</em><b>${F.t}</b>${F.s}</div>`:`<div class="lock"><em>❔</em><b>Balise cachée</b>Trouve-la ${WV('sur Mars','sur la Lune','sur la Terre','sur les anneaux')} !</div>`).join('')}</div>`}
function showAlbum(){const m=openModal(`<div class="card"><div class="ctop"><span class="tag">Mon album ${WV('de Mars','de la Lune','de la Terre','de Saturne')} · ${WS.facts.length}/${WFACTS.length}</span><button class="x" id="aX">✕</button></div><h2>Ce que j'ai appris</h2>${albumHTML()}${techAlbumHTML()}</div>`,'album');m.querySelector('#aX').onclick=()=>{SFX.tap();closeModal();if(state==='menu')showMenu()}}

/* ---------- Galaxie ---------- */
function showGalaxy(fromShip){
 const here=WV('Mars','Lune','Terre','Saturne');
 const st={Mars:{open:true,done:!!SAVE.boss},Lune:{open:!!SAVE.boss,done:!!SAVE.lune.boss},Terre:{open:!!SAVE.boss,done:!!SAVE.terre.boss},Saturne:{open:satOpen(),done:false}};
 const lab=p=>{const w=st[p.n];if(!w)return'Bientôt';if(p.n===here)return'Tu es ici';if(!w.open)return p.n==='Saturne'?'🔒 Après Écho, sur la Lune':'🔒 Libère Mars';return w.done?'Libérée ✓':p.n==='Saturne'&&satCall()?'🦭 Glissouille t’attend !':'À explorer'};
 const can=p=>fromShip&&st[p.n]&&st[p.n].open&&p.n!==here;
 const m=openModal(`<div class="card" style="width:min(980px,100%)"><div class="ctop"><span class="tag">Ma galaxie</span><button class="x" id="gX">✕</button></div>
  <h2>Le système solaire</h2><p class="instr">${satCall()&&!IS_SAT?'🦭 Une ombre glisse sur les anneaux de Saturne ! Touche Saturne pour y aller avec la Comète.':fromShip&&SAVE.boss?'Touche une planète pour y voyager avec la Comète.':SAVE.lune.boss?'Mars et la Lune sont libérées ! Va aussi sur la Terre : plein de missions t’y attendent.':SAVE.boss?'Mars est libérée ! Monte dans la Comète pour aller sur la Lune ou rentrer sur la Terre.':'Libère Mars pour commencer ton voyage !'}</p>
  <div class="gal">${PLANETS.map(p=>{const w=st[p.n];return`<${can(p)?'button':'div'} class="pl${w?(w.done?' done':' play'):''}${p.ring?' ring':''}${can(p)?' go':''}"${can(p)?` data-go="${p.n==='Lune'?'lune':p.n==='Terre'?'terre':p.n==='Saturne'?'saturne':'mars'}"`:''}><i style="width:${p.s*1.3}px;height:${p.s*1.3}px;background:radial-gradient(circle at 35% 30%,#fff8,${p.c} 45%)"></i>${p.n}<small>${lab(p)}</small></${can(p)?'button':'div'}>`}).join('')}</div>
  <div class="btns"><button class="btn main" id="gOk">${fromShip?WV('Rester sur Mars','Rester sur la Lune','Rester sur la Terre','Rester sur Saturne'):'OK'}</button></div></div>`,'gal');
 const c=()=>{SFX.tap();closeModal();if(state==='menu')showMenu()};m.querySelector('#gX').onclick=c;m.querySelector('#gOk').onclick=c;
 m.querySelector('.gal').onclick=e=>{const b=e.target.closest('[data-go]');if(!b)return;SFX.ok();travel(b.dataset.go)};
}
function showVictory(){
 const m=openModal(`<div class="card" style="overflow:hidden"><div class="emo">🏆</div><h2>${WV('Mars est libérée !','La Lune est libérée !','La Terre est libérée !')}</h2>
  <p class="instr">${SAVE.name?SAVE.name+', tu':'Tu'} as retrouvé les 3 cristaux${WV('',' de lune',' de la Terre')} et fait fuir le Capitaine Grisaille${WV(' !',' : il file vers Saturne… Prochaine aventure bientôt !',' ! Il reste des missions : les bébés tortues et les arbres de la colline.')}</p>
  <p class="instr">⭐ ${SAVE.stars} étoiles · 📖 ${WS.facts.length}/${WFACTS.length} balises</p>
  <div class="btns"><button class="btn" id="vG">🪐 Ma galaxie</button><button class="btn main" id="vOk">${WV('Explorer Mars','Explorer la Lune','Explorer la Terre')}</button></div></div>`,'vic');
 speak(WV('Mars est libérée ! Bravo, chevalier des étoiles ! La Lune et la Terre t’attendent.','La Lune est libérée ! Bravo, chevalier des étoiles !','La Terre est libérée ! Bravo, chevalier des étoiles ! Les bébés tortues ont encore besoin de toi.'));
 m.querySelector('#vOk').onclick=()=>{SFX.tap();closeModal();setObjective();checkUnlocks(false,true)};m.querySelector('#vG').onclick=()=>{SFX.tap();closeModal();checkUnlocks(false,true);showGalaxy(true)};
}

/* ---------- Pause ---------- */
function pause(){if(state!=='play')return;const m=openModal(`<div class="card"><div class="emo">⏸</div><h2>Pause</h2>
 <div class="btns"><button class="btn main" id="pR">Reprendre</button><button class="btn" id="pS">🚀 Retour au vaisseau</button></div>
 ${Music.now()&&SAVE.music?`<p class="instr">🎵 En ce moment : ${Music.now().t}, ${/^[AEIOUÉ]/.test(Music.now().c)?'d’':'de '}${Music.now().c}${Music.now().w?` (${Music.now().w})`:''}</p>`:''}
 <div class="btns"><button class="btn" id="pJ">📜 Mission</button><button class="btn" id="pW2">👕 Garde-robe</button><button class="btn" id="pV">⚔️ Mes coups</button><button class="btn" id="pA">📖 Album</button><button class="btn" id="pB2">🐾 Bestiaire</button><button class="btn" id="pM">🎵 Musique : ${SAVE.music?'oui':'non'}</button><button class="btn" id="pQ">🏠 Menu</button></div></div>`,'pause');
 m.querySelector('#pR').onclick=resume;m.querySelector('#pB2').onclick=()=>{closeModal();state='play';showBestiaire()};m.querySelector('#pA').onclick=()=>{closeModal();state='play';showAlbum()};m.querySelector('#pV').onclick=()=>{closeModal();state='play';showMoves()};m.querySelector('#pJ').onclick=()=>{closeModal();state='play';showMission()};m.querySelector('#pW2').onclick=()=>{closeModal();state='play';showWardrobe()};
 m.querySelector('#pS').onclick=()=>{resume();if(!boss.on)rescue()};
 m.querySelector('#pM').onclick=e=>{SAVE.music=!SAVE.music;save();e.target.textContent='🎵 Musique : '+(SAVE.music?'oui':'non')};
 m.querySelector('#pQ').onclick=()=>{closeModal();showMenu()}}
function resume(){SFX.tap();closeModal()}
$('bMenu').addEventListener('click',()=>{audioInit();pause()});

/* ---------- Menu et réglages ---------- */
function showMenu(){
 state='menu';menuStill=3;$('menu').classList.remove('hide');$('bParents').classList.remove('hide');$('hud').classList.add('hide');$('acts').classList.add('hide');$('stickHint').classList.add('hide');$('bubble').classList.add('hide');$('quiz').classList.add('hide');
 const w=$('who');if(SAVE.age){w.classList.remove('hide');w.textContent=`${SAVE.name||'Chevalier'}${SAVE.rang==='chevalier'?' · 🎖️ Chevalier des Étoiles':''}${SAVE.rangLune?' · 🌙 Chevalier de la Lune':''} · ${SAVE.age} ans · ⭐ ${SAVE.stars}`}else w.classList.add('hide');
 $('play').textContent=WS.intro?'Continuer':'C’est parti !';
 document.querySelector('#menu .title p').textContent=WV('Mission Mars : libère la planète rouge !','Mission Lune : rattrape le Capitaine Grisaille !','Mission Terre : protège notre maison !','Mission Saturne : glisse sur les anneaux !');
 document.title='Chevaliers des Étoiles : '+WV('Mission Mars','Mission Lune','Mission Terre','Mission Saturne');
}
// « C'est parti » réagit dès que le doigt touche le bouton (même pendant qu'il « respire »)
let playGo=0;const playStart=e=>{if(e&&e.preventDefault)e.preventDefault();const n=performance.now();if(n-playGo<800||state!=='menu'||!__boot.ready)return;playGo=n;audioInit();SFX.tap();if(!SAVE.age)setup(true);else startGame()};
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
  SFX.ok();const changed=age!==SAVE.age;SAVE.age=age;if(changed){SAVE.sp.lv=-1;SAVE.m.idx=-1;SAVE.p.lv=-1}SAVE.name=m.querySelector('#nameIn').value.trim().slice(0,14);SAVE.color=col;setSaberColor(col);save();closeModal();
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
 const age=SAVE.age||6;const sl=spLv(),mi=mIdx(),pl=pLv();
 const spWeak=Object.entries(SAVE.sp.err).filter(([k,v])=>v>(SAVE.sp.ok[k]||0)).map(([k])=>k).slice(0,12);
 const mWeak=Object.entries(SAVE.m.err).sort((a,b)=>b[1]-a[1]).map(([k])=>k).slice(0,12);
 const m=openModal(`<div class="pcard"><h2>Espace parents</h2>
  <div class="btns" style="justify-content:flex-start;margin:4px 0 10px"><button class="btn main" id="pRep">📊 Tableau détaillé : mots acquis, phrases, export</button></div>
  <p>Le jeu ajuste tout seul la difficulté : l'âge fixe le point de départ, puis chaque matière monte d'un niveau quand l'étape en cours est maîtrisée. Les réponses ne sont jamais bloquantes : après deux erreurs, la bonne réponse brille.</p>
  <h3>Âge</h3><div class="row" id="pAge">${[5,6,7,8,9,10,11].map(a=>`<button class="seg${a===age?' sel':''}" data-a="${a}">${a===11?'11 ans et +':a+' ans'}</button>`).join('')}</div>
  <p style="font-size:14px;color:#7a6a9e">Changer l'âge remet le point de départ des trois matières au niveau correspondant (les mots et calculs réussis restent mémorisés).</p>
  <h3>✏️ Orthographe : cadenas et boucliers</h3><div class="lvls" id="pSp">${SPELL_LV.map((L,i)=>{const got=L.words.filter(w=>SAVE.sp.ok[w[0]]).length;return`<button class="lvl${i===sl?' cur':''}${i<sl?' done':''}" data-l="${i}"><span><b>${L.name}</b> · ${L.lv}</span><em>${got}/${L.words.length} mots réussis</em></button>`}).join('')}</div>
  <p style="font-size:14px;color:#7a6a9e">Touchez un niveau pour le choisir.</p>
  ${spWeak.length?`<p>Mots à retravailler :</p><div class="chips">${spWeak.map(w=>`<b>${w}</b>`).join('')}</div>`:''}
  <h3>🔢 Calcul : course du canyon et boss</h3><p>Étape en cours : <b>${M_CONCEPTS[mi].name}</b> (${M_LV[M_CONCEPTS[mi].lv]}). Plafond pour ${age} ans : ${M_LV[Math.min(5,M_CEIL[age]+1)]}.</p>
  <div class="row" id="pM">${M_LV.map((l,i)=>`<button class="seg${M_CONCEPTS[mi].lv===i?' sel':''}" data-m="${i}">${l}</button>`).join('')}</div>
  ${mWeak.length?`<p>Calculs ratés au premier essai :</p><div class="chips">${mWeak.map(w=>`<b>${w}</b>`).join('')}</div>`:''}
  <h3>📻 Lecture : messages radio (sur la Lune)</h3><div class="lvls" id="pR">${RADIO_LV.map((L,i)=>{const got=L.items.filter(x=>SAVE.r&&SAVE.r.ok[x.txt]).length;return`<button class="lvl${i===rLv()?' cur':''}${i<rLv()?' done':''}" data-l="${i}"><span><b>${L.name}</b> · ${L.lv}</span><em>${got}/${L.items.length} messages réussis</em></button>`}).join('')}</div>
  <h3>🤖 Programmation : porte du droïde</h3><div class="row" id="pP">${P_LV.map((L,i)=>`<button class="seg${i===pl?' sel':''}" data-p="${i}" title="${L.desc}">${L.name}</button>`).join('')}</div><p style="font-size:14px;color:#7a6a9e">${P_LV[pl].desc}.</p>
  ${sharedParentsHTML()}
  <h3>Réglages</h3>
  <p>Survie sur Mars (réserve d'oxygène, jamais de défaite) :</p><div class="row" id="pSv">${[['off','Désactivée'],['douce','Douce (7 min)'],['normale','Normale (3 min 40)']].map(([k,l])=>`<button class="seg${svMode()===k?' sel':''}" data-s="${k}">${l}</button>`).join('')}</div>
  <p style="font-size:14px;color:#7a6a9e">Par défaut : douce jusqu'à 6 ans, normale ensuite. La réserve se remplit dans le dôme de la base ou près du vaisseau.</p>
  <label class="tog"><input type="checkbox" id="pHurt" ${hurtOn()?'checked':''}> Les robots font perdre des cœurs (sinon ils ne font que repousser). Par défaut : à partir de 7 ans.</label>
  <label class="tog"><input type="checkbox" id="pMus" ${SAVE.music?'checked':''}> Musique</label>
  <details style="font-size:14px;color:#7a6a9e;margin:4px 0 8px"><summary>🎼 Crédits de la musique</summary>${Object.values(TRACKS).filter(x=>x.rec).map(x=>`<div>${x.c}, « ${x.t} »${x.w?' ('+x.w+')':''} · ${x.p} · ${x.li}</div>`).join('')}<div>Extraits raccourcis, via Free Music Archive. Les extraits CC BY-SA restent sous cette licence.</div></details>
  <h3>Progression</h3><p>⭐ ${SAVE.stars} étoiles.</p>
  <p>Mars : cristaux ${SAVE.crys.filter(Boolean).length}/3 · boss ${SAVE.boss?'vaincu':'pas encore'} · balises ${SAVE.facts.length}/${FACTS.length}</p>
  <p>Lune : ${SAVE.boss?`cristaux ${SAVE.lune.crys.filter(Boolean).length}/3 · boss ${SAVE.lune.boss?'vaincu':'pas encore'} · balises ${SAVE.lune.facts.length}/${FACTS_LUNE.length}`:'s’ouvre quand Mars est libérée'}</p>
  <p>Monstres devenus amis (Bestiaire) : ${monFriends().map(m=>m.e+' '+m.n).join(', ')||'aucun pour l’instant'}${monCur()&&monCur().s.film?` · en cours : ${monCur().n} (cristaux ${monCrys(monCur())}/3, session ${monSession(monCur())>=2?'2':'1'})`:''}</p>
  <p>Terre : ${SAVE.boss?`cristaux ${SAVE.terre.crys.filter(Boolean).length}/3 · boss ${SAVE.terre.boss?'vaincu':'pas encore'} · plage ${SAVE.terre.beach.length}/9 · fleurs ${SAVE.terre.garden.length}/5 · tortues ${SAVE.terre.turtles.filter(v=>v===2).length}/4 · arbres ${SAVE.terre.trees.length}/4 · balises ${SAVE.terre.facts.length}/${FACTS_TERRE.length}`:'s’ouvre quand Mars est libérée'}</p>
  <p>Saturne : ${satOpen()?`monstres amis ${monFriends('saturne').length} · balises ${SAVE.saturne.facts.length}/${FACTS_SAT.length}`:'s’ouvre quand Écho, le dernier monstre de la Lune, est devenu ami'}</p>
  <p>Monde actuel : <b>${WV('Mars','la Lune','la Terre','les anneaux de Saturne')}</b>.${SAVE.boss?' '+[['mars','sur Mars'],['lune','sur la Lune'],['terre','sur la Terre'],...(satOpen()?[['saturne','sur Saturne']]:[])].filter(w=>w[0]!==WORLD).map(w=>`<button class="seg pW" data-w="${w[0]}">Aller ${w[1]}</button>`).join(' '):''}</p>
  <div class="btns" style="justify-content:flex-start"><button class="btn" id="pMis">Rejouer la mission ${WV('de Mars','de la Lune','de la Terre','de Saturne')}</button><span class="phint">La mission et ses monstres recommencent, les uns à la suite des autres. Les étoiles, coups et déguisements gagnés sont gardés.</span><button class="btn" id="pRes">Recommencer tout le jeu</button><span class="phint">Les statistiques de mots et de calculs ne sont jamais effacées.</span><button class="btn main" id="pB">Fermer</button></div></div>`,'parents');
 m.querySelector('#pAge').onclick=e=>{const b=e.target.closest('.seg');if(!b)return;SAVE.age=+b.dataset.a;SAVE.sp.lv=-1;SAVE.m.idx=-1;SAVE.p.lv=-1;save();parents()};
 m.querySelector('#pSp').onclick=e=>{const b=e.target.closest('.lvl');if(!b)return;SAVE.sp.lv=+b.dataset.l;save();parents()};
 m.querySelector('#pM').onclick=e=>{const b=e.target.closest('.seg');if(!b)return;SAVE.m.idx=M_CONCEPTS.findIndex(c=>c.lv>=+b.dataset.m);save();parents()};
 m.querySelector('#pP').onclick=e=>{const b=e.target.closest('.seg');if(!b)return;SAVE.p.lv=+b.dataset.p;SAVE.p.wins=0;save();parents()};
 m.querySelector('#pHurt').onchange=e=>{SAVE.hurt=e.target.checked;save()};
 m.querySelector('#pSv').onclick=e=>{const b=e.target.closest('.seg');if(!b)return;SV.on=b.dataset.s;save();parents()};
 m.querySelector('#pMus').onchange=e=>{SAVE.music=e.target.checked;save()};
 m.querySelector('#pRep').onclick=()=>{SFX.tap();showReport()};// la fenêtre est remplacée, le menu reste caché
 m.querySelector('#pMis').onclick=()=>{if(IS_SAT)Object.assign(SAVE.saturne,{crys:[true,true,true],camp:true,boss:false});else if(IS_EARTH)Object.assign(SAVE.terre,{crys:[false,false,false],camp:false,beach:[],garden:[],boss:false,turtles:[],trees:[]});else if(IS_MOON)Object.assign(SAVE.lune,{crys:[false,false,false],camp:false,radio:0,plat:false,boss:false});else Object.assign(SAVE,{crys:[false,false,false],camp:false,door:false,race:false,boss:false,starsTaken:[]});monResetPlanet(WORLD);save();location.reload()};
 m.querySelector('#pR').onclick=e=>{const b=e.target.closest('.lvl');if(!b)return;rLv();SAVE.r.lv=+b.dataset.l;save();parents()};
 m.querySelectorAll('.pW').forEach(b=>b.onclick=()=>{SAVE.world=b.dataset.w;save();location.reload()});
 m.querySelector('#pRes').onclick=e=>{if(e.target.dataset.c){// on recommence le jeu, mais on garde l'enfant et ses statistiques
  const keep={name:SAVE.name,age:SAVE.age,color:SAVE.color};for(const k of STAT_KEYS)keep[k]=SAVE[k];store.set('save',keep);location.reload()}else{e.target.dataset.c=1;e.target.textContent='Touchez encore pour confirmer'}};
 m.querySelector('#pB').onclick=()=>{closeModal();showMenu()};
}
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
 m.querySelector('#rDl').onclick=async()=>{const t=reportText();const fn=`Bilan ${SAVE.name||'chevalier'} ${new Date().toISOString().slice(0,10)}.txt`;
  // dans la page claude.ai, on passe par le service de téléchargement de la page ; ailleurs (GitHub Pages), un lien classique
  try{const dl=window.claude&&window.claude.use?await Promise.race([window.claude.use('downloads'),new Promise(r=>setTimeout(()=>r(null),1500))]):null;
   if(dl){await dl.save({filename:fn,data:t});msg('✅ Note téléchargée.');return}}catch(e){msg('Téléchargement annulé.');return}
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([t],{type:'text/plain;charset=utf-8'}));
  a.download=fn;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500);msg('✅ Note téléchargée.')};
 const sh=m.querySelector('#rShare');if(sh)sh.onclick=async()=>{try{await navigator.share({title:'Bilan Chevaliers des Étoiles',text:reportText()})}catch(e){}};
 m.querySelector('#rX').onclick=m.querySelector('#rBack').onclick=()=>{SFX.tap();parents()};
}
