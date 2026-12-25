// Saturne s’ouvre quand Écho devient ami : Glissouille doit y attendre tout de suite, pas le lendemain.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const src=readFileSync(new URL('../src/m14_glissouille.js',import.meta.url),'utf8');
const line=src.match(/^const glChain=.*;$/m);
const chain=(friend,date)=>{
 const EC={s:{friend,date}},today=()=>'2026-12-25',SAVE={mon:{}};
 const monAfter=p=>p.s.friend&&p.s.date!==today();
 return !!new Function('EC','monAfter','SAVE',line[0]+'return glChain()')(EC,monAfter,SAVE);
};
test('Glissouille est là le jour même où Saturne s’ouvre',()=>{
 assert.ok(line,'glChain introuvable');
 assert.equal(chain(true,'2026-12-25'),true);
 assert.equal(chain(true,'2026-12-24'),true);
 assert.equal(chain(false,null),false);
});
