// Le bouton « C'est parti » répond avant que la 3D soit construite, et l'appui n'est jamais perdu.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
const early=html.match(/<script>\n([\s\S]*?)<\/script>/);
test('un appui pendant le chargement est retenu et se voit',()=>{
 assert.ok(early&&html.indexOf(early[0])<html.indexOf('<script type="module">'),'script de départ absent');
 const on={},cls=new Set(),play={textContent:'',classList:{add:c=>cls.add(c)},addEventListener:(t,f)=>on[t]=f};
 const w={document:{getElementById:()=>play,addEventListener:()=>{}},localStorage:{getItem:()=>null},JSON};w.window=w;
 vm.runInNewContext(early[1],w);
 on.pointerdown({});
 assert.equal(w.__boot.want,true);assert.ok(cls.has('wait'));assert.match(play.textContent,/décolle/);
});
test('le jeu reprend l’appui retenu, et rien ne tourne derrière le menu',()=>{
 assert.match(html,/__boot\.ready=true/);assert.match(html,/else if\(__boot\.want\)playStart\(\)/);
 assert.match(html,/if\(menuStill<=0\)return/);
});
