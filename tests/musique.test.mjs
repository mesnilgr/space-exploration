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
function monde(reseau){
 // une horloge à la main : minuteries et promesses avancent seulement quand l'essai le dit
 let now=0;const T=[];const lance=[],notes=[];
 const gain=()=>({gain:{value:1,setValueAtTime(){},exponentialRampToValueAtTime(){},setTargetAtTime(v){this.value=v}},connect(){},disconnect(){}});
 const AC={get currentTime(){return now},createGain:gain,
  createOscillator:()=>({frequency:{value:0},connect(){},start(){notes.push(now)},stop(){}}),
  createBufferSource:()=>{const s={buffer:null,loop:false,connect(){},start(t){lance.push({quand:t,duree:s.buffer.duration});},stop(){s.stoppe=true}};return s},
  decodeAudioData:(b,ok)=>ok({duration:b.duree})};
 const ctx={AC,master:{},SAVE:{music:true},state:'play',IS_SAT:false,IS_MOON:false,IS_EARTH:false,ICI:null,voixDem:null,voixParle:()=>false,toast(){},tbHush:()=>false,Math:Object.assign(Object.create(Math),{random:()=>.5}),Object,Promise,Infinity,// (le hasard est fixé : sur Mars, le 3e morceau de la liste, qui a un morceau de secours)
  setTimeout:(f,ms)=>{T.push({f,t:now+ms/1000,on:true});return T.length},clearTimeout:i=>{if(T[i-1])T[i-1].on=false},setInterval:f=>{ctx.tick=f;return 1},
  fetch:u=>reseau(u,()=>now),window:{speechSynthesis:null},speechSynthesis:null};
 const src=s.slice(s.indexOf('const TRACKS={'),s.indexOf('// Voix\n'));
 const Music=vm.runInNewContext(src+';Music',ctx);
 // avance le temps par pas de 0,2 s, comme le jeu : minuteries échues, puis le tic de la musique, puis les promesses
 const passe=async sec=>{const fin=now+sec;while(now<fin-1e-9){now=Math.round((now+.2)*10)/10;for(const m of T)if(m.on&&m.t<=now){m.on=false;m.f()}ctx.tick&&ctx.tick();for(let i=0;i<6;i++)await Promise.resolve()}};
 return {Music,ctx,lance,notes,passe,get now(){return now}};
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
