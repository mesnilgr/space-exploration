// Le clavier des mots : nom des lettres, salade de lettres, mot timide, mot boomerang. Sans navigateur.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const lis = f => readFileSync(new URL('../src/' + f, import.meta.url), 'utf8');
const kb = lis('g3k_clavier.js'), ui = lis('g3_ui.js');
const bloc = kb.slice(kb.indexOf('const sansAcc='), kb.indexOf('/* ---------- Orthographe : les cases et le clavier'));
const K = () => new Function(bloc + 'return{saladeDeLettres,BOOM,boomTick,boomPrend,boomLance}')();
const S = K().saladeDeLettres, sal = (mis, but, ms) => S([...mis], [...but], ms);

test('taper partout au hasard est reconnu, jamais un vrai essai raté', () => {
  // au hasard : très vite et sans rapport, ou toujours la même touche
  assert.ok(sal('dfghj', 'lapin', 120)); assert.ok(sal('zzz', 'mur', 900)); assert.ok(sal('qqqqqq', 'bateau', 700)); assert.ok(sal('hjkwx', 'école', 200));
  // de vraies fautes d'enfant, même tapées vite
  for (const [m, b] of [['bato', 'bateau'], ['oto', 'auto'], ['lapun', 'lapin'], ['chta', 'chat'], ['ecole', 'école'], ['fam', 'femme'], ['meson', 'maison'], ['jarsin', 'jardin'], ['pulo', 'loup']])
    assert.ok(!sal(m.padEnd(b.length, b.at(-1)).slice(0, b.length), b, 200), `${m} pour ${b} est un vrai essai`);
  // tapé lentement, sans rapport mais varié : on laisse sa chance à l'enfant
  assert.ok(!sal('dfghj', 'lapin', 1200)); assert.ok(!sal('df', 'os', 100));
});

test('la salade ne compte pas comme un essai, et ne peut pas bloquer la question', () => {
  const check = kb.slice(kb.indexOf('const check=()=>'), kb.indexOf('const key=k=>', kb.indexOf('const check=()=>')));
  assert.match(check, /!S\.copy&&S\.salades<2&&saladeDeLettres/);
  assert.ok(check.indexOf('saladeDeLettres(') < check.indexOf('S.tries++'), 'la salade doit être vue avant de compter l’essai');
});

test('un mot recopié revient trois questions plus tard, une seule fois', () => {
  const k = K(), w = Object.assign(['lune', '🌙'], { m: { w: 'lune' }, flash: true });
  assert.ok(k.boomLance(w)); assert.ok(!k.boomLance(w), 'pas deux fois le même mot');
  k.boomTick(); k.boomTick(); assert.equal(k.boomPrend(), null, 'pas tout de suite');
  k.boomTick(); const b = k.boomPrend();
  assert.equal(b[0], 'lune'); assert.equal(b[1], '🌙'); assert.equal(b.m.w, 'lune'); assert.equal(b.flash, false, 'sans modèle'); assert.ok(b.boom);
  assert.ok(!k.boomLance(b), 'un boomerang ne repart pas'); assert.equal(k.boomPrend(), null);
});

test('chaque touche du clavier a un nom de lettre', () => {
  const N = new Function(ui.match(/const NOM_LETTRE=\{[^}]*\};/)[0] + 'return NOM_LETTRE')();
  const rows = JSON.parse(kb.match(/const KB_ROWS=(\[[^\]]*\])/)[1].replace(/'/g, '"'));
  for (const c of rows.join('')) assert.ok(N[c] || 'aiou'.includes(c) || !/\p{L}/u.test(c), `touche ${c} sans nom`);
  assert.equal(N.h, 'hache'); assert.equal(N.y, 'i grec');
  assert.match(kb, /if\(!vite\)direLettre\(k\)/);
});

test('le mot timide ne concerne que les 7 ans et plus, et se revoit en le touchant', () => {
  assert.match(kb, /if\(on&&\(first\|\|AGE\(\)<=6\)\)return/);
  assert.match(kb, /\$a\('#aCopy'\)\.addEventListener\('pointerdown'/);
});
