// Jour 17 : Brumax, le monstre de brouillard (Titan). Tests légers, sans navigateur.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const lis = f => readFileSync(new URL('../' + f, import.meta.url), 'utf8');
const src = lis('src/m17_brumax.js'), monde = lis('src/g1_world.js'), boucle = lis('src/g4_loop.js'), bruits = lis('src/g3b_bruits.js');
const field = k => (src.match(new RegExp(`\\b${k}:'([^']+)'`)) || [])[1];
const fn = (s, name) => { const i = s.indexOf(`function ${name}(`); assert.ok(i >= 0, name); let d = 0, j = s.indexOf('{', i); for (; j < s.length; j++) { if (s[j] === '{') d++; else if (s[j] === '}' && --d === 0) break; } return s.slice(i, j + 1); };
const OUTILS = `const clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t,rint=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=rint(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};function smoothE(t){return t*t*(3-2*t)}`;

test('Brumax est assemblé après Pixelor et arrive le lendemain', () => {
  assert.match(lis('build.sh'), /src\/m16_pixelor\.js src\/m17_brumax\.js /);
  assert.match(src, /BM\.ready=\(\)=>IS_SAT&&[^;]*monAfter\(PX\)/);
});

test('sa carte du Bestiaire est complète, avec les vrais faits sur Titan', () => {
  for (const k of ['n', 'e', 'where', 'why', 'fact', 'factMore', 'reward', 'story', 'fightT']) assert.ok(field(k), `champ ${k} manquant`);
  assert.match(field('fact'), /méthane, pas d’eau/); assert.match(field('fact'), /180 degrés sous zéro/);
  assert.match(field('factMore'), /Mercure/); assert.match(field('factMore'), /2005/);
  assert.match(field('reward'), /barque à voile/); assert.match(src, /next:\{id:'tambourix'/);
});

test('toutes ses questions s’écrivent au clavier, au niveau de l’enfant', () => {
  assert.ok(!/openQuiz\(|openSpell\(|opts:/.test(src));
  const kinds = [...src.matchAll(/kind:\[([^\]]+)\]/g)].flatMap(m => m[1].split(','));
  assert.ok(kinds.length >= 15, `${kinds.length} questions`); for (const k of kinds) assert.ok(["'m'", "'sp'"].includes(k));
  assert.match(fn(src, 'bmAsk'), /easy:false/);
});

test('la barque : on peut toujours tomber pile, avec au moins deux passagers', () => {
  const crew = new Function(OUTILS + fn(src, 'bmCrewSet') + 'return bmCrewSet')();
  for (let lv = 0; lv < 3; lv++) for (let n = 0; n < 3; n++) for (let k = 0; k < 300; k++) {
    const { T, w } = crew(lv, n); assert.equal(w.length, 5);
    for (const x of w) assert.ok(Number.isInteger(x) && x > 0, `poids ${x}`);
    let ok = false; for (let b = 1; b < 32; b++) { const s = w.filter((_, i) => b >> i & 1); if (s.length >= 2 && s.reduce((a, c) => a + c, 0) === T) ok = true; }
    assert.ok(ok, `impossible : ${w} pour ${T}`);
  }
});

test('la pluie : un nombre de gouttes raisonnable, juste, et facile à dire', () => {
  const Q = new Function(OUTILS + fn(src, 'bmDropQ') + 'return bmDropQ')();
  for (let lv = 0; lv < 3; lv++) for (let n = 0; n < 3; n++) for (let k = 0; k < 60; k++) {
    const q = Q(lv, n), t = q.txt; assert.ok(q.ans >= 3 && q.ans <= 12, `${t} = ${q.ans}`); assert.ok(q.say);
    const m = t.match(/(\d+) ([+−×]) (\d+)/); if (m) assert.equal(q.ans, m[2] === '+' ? +m[1] + +m[3] : m[2] === '−' ? m[1] - m[3] : m[1] * m[3]);
    const d = t.match(/double de (\d+)/); if (d) assert.equal(q.ans, 2 * d[1]); const h = t.match(/moitié de (\d+)/); if (h) assert.equal(q.ans, h[1] / 2);
  }
});

test('Titan : le sol existe partout, les lacs sont plus bas, et rien d’important n’est dans l’eau', () => {
  const T = new Function(OUTILS + monde.match(/const TITAN=.*;/)[0] + fn(monde, 'titanH') + 'return{titanH,TI_LAKES,TI_R}')();
  for (let u = -100; u <= 100; u += 4) for (let v = -100; v <= 100; v += 4) { const h = T.titanH(u, v); assert.ok(Number.isFinite(h) && h > -3 && h < 14, `${u},${v} : ${h}`); }
  assert.ok(T.titanH(30, 6) < -1);
  const W = new Function('TI_LAKES', 'return ' + src.match(/const BMW=(\{[\s\S]*?\});/)[1])(T.TI_LAKES);
  const sec = ([u, v]) => T.TI_LAKES.every(([a, b, r]) => Math.hypot(u - a, v - b) > r) && Math.hypot(u, v) < T.TI_R;
  for (const p of [W.SHIP, W.LAND, W.VIL, W.FOG, W.DA, W.DB, W.RAIN, W.AR, ...W.PUFFS, ...W.TANKS, ...W.LANT, ...W.CLOUDS]) assert.ok(sec(p), `${p} est dans un lac ou hors de Titan`);
  const [a, b, r] = W.L; for (const [u, v] of W.BUOYS) for (const s of [1, -1]) assert.ok(Math.hypot(u - a, 6 + (v - 6) * s - b) < r - 2, 'une bouée hors d’atteinte de la barque');
});

test('Titan reste à part : décor seulement sur Saturne, et on peut toujours en repartir', () => {
  assert.match(src, /BM\.start=\(\)=>\{\n if\(!IS_SAT\)return;/); assert.match(src, /BM\.upd=\(dt,t\)=>\{\n if\(!IS_SAT\)return;/);
  assert.match(monde, /const onTitan=\(\)=>IS_SAT&&/); assert.match(src, /label:'Décoller',cond:\(\)=>onTitan\(\)/);
  assert.match(src, /BM\.s\.tr=Object\.assign\(\{f:0,b:0,r:0,cl:\[false,false,false\]\},BM\.s\.tr\|\|\{\}\)/);
});

test('les bruits de Brumax et des Givrons sont de vrais bruits', () => {
  const d = new Function(bruits.slice(bruits.indexOf('const BR_MOTS'), bruits.indexOf('function bruit(')) + 'return decoupeBruits')();
  const k = t => d(t).map(x => x.b || x.v).join('|');
  assert.equal(k('C’est Brumax ! Fffouuu ! Il souffle.'), 'C’est Brumax !|pfff|Il souffle.'); assert.match(k('« Atchoum ! À l’aide ! »'), /^atchoum\|/);
});

test('tout ce que l’outil d’essai expose existe vraiment (une faute de nom cassait la fin du démarrage)', () => {
  const noms = boucle.match(/window\.__game=\{([^\n]*)/)[1].match(/\bbm[A-Z]\w+/g);
  for (const n of new Set(noms)) assert.ok(new RegExp(`(function ${n}\\(|const ${n}=)`).test(src), `${n} n’existe pas`);
});
