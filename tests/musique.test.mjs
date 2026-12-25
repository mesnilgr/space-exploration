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
