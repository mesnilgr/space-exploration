// « Bzzz », « Pouet », « Chut ! »… : un vrai bruit, jamais une épellation. Les prénoms (Bip, Chut) restent dits par la voix.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const s=readFileSync(new URL('../src/g3b_bruits.js',import.meta.url),'utf8');
const ui=readFileSync(new URL('../src/g3_ui.js',import.meta.url),'utf8')+readFileSync(new URL('../src/g3k_clavier.js',import.meta.url),'utf8');
const d=new Function(s.slice(s.indexOf('const BR_MOTS'),s.indexOf('function bruit('))+'return decoupeBruits')();
const vol=new Function(s.match(/const BR_VOL=.*/)[0]+'return BR_VOL')();
const k=t=>d(t).map(x=>x.b?`${x.b}${x.n}`:x.v).join('|');
test('les bruits deviennent des sons, dans l’ordre de la phrase',()=>{
 assert.equal(k('Psst ! Pouet pouet ! Bzzz… Tut tut !'),'pschitt1|pouet2|bzz1|tut2');
 assert.equal(k('Bip bip ! Un message : « Wiiiiz… BONG ! »'),'bip2|Un message :|zou1|dong1');
 assert.equal(k('le « bip » de la radio'),'le|bip1|de la radio');
 assert.equal(k('Shhh… écoute'),'chut1|écoute');
 assert.equal(k('Chut ! Il dort.'),'chut1|Il dort.');
 assert.equal(k('Glouglou : « Burp ! Oups, pardon ! »'),'Glouglou :|burp1|Oups, pardon !');
 assert.equal(k('Bip : « Bravo ! »'),'bip2|Bravo !');
 assert.equal(k('Bip ! Je t’ai ramené.'),'bip2|Je t’ai ramené.');
});
test('les prénoms et les phrases ordinaires ne changent pas',()=>{
 for(const t of['Chut est ton ami !','Merci, Chut !','Bip te rattrape','Merci, Bip !','Il y a trois cristaux.','Le Pinçou rit.','Va vers la grotte !'])assert.equal(k(t),t);
});
test('chaque bruit cité existe, et les questions ne passent jamais par les bruits',()=>{
 for(const[,id]of s.slice(s.indexOf('const BR_MOTS')).matchAll(/\['([a-z]+)','/g))assert.match(s,new RegExp(`\\n ${id}:`),id);
 assert.deepEqual(Object.keys(vol).sort(),[...s.matchAll(/\n ([a-z]+):(?:t|\(t,k\))=>/g)].map(m=>m[1]).sort());
 assert.equal((ui.match(/parler\(/g)||[]).length,1);
});
