// Jour 25 : Roulette, le monstre de la chance, sur la station Nimbus (Jupiter). Tests légers, sans navigateur.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const lis = f => readFileSync(new URL('../' + f, import.meta.url), 'utf8');
const src = lis('src/m25_roulette.js'), lieu = lis('src/l02_jupiter.js');
const [haut, bas] = src.split(/^\/\/==== LIEU jupiter ====.*$/m);
const field = k => (haut.match(new RegExp(`\\b${k}:'([^']+)'`)) || [])[1];
const fn = (s, name) => { const i = s.indexOf(`function ${name}(`); assert.ok(i >= 0, name); let d = 0, j = s.indexOf('{', s.indexOf(')', i)); for (; j < s.length; j++) { if (s[j] === '{') d++; else if (s[j] === '}' && --d === 0) break; } return s.slice(i, j + 1); };
const ligne = (s, debut) => { const l = s.split('\n').find(l => l.startsWith(debut)); assert.ok(l, debut); return l + '\n'; };
const OUTILS = `const rint=(a,b)=>a+Math.floor(Math.random()*(b-a+1));`;
const G = new Function(OUTILS + ligne(bas, 'const RO_SEG=') + ligne(bas, 'const RO_PART=') + ligne(bas, 'const roSegA=') + ligne(bas, 'const roCible=')
  + ligne(bas, 'const roSwapD=') + fn(bas, 'roTire') + fn(bas, 'roCompte') + fn(bas, 'roEchanges')
  + 'return{RO_SEG,roSegA,roCible,roSwapD,roTire,roCompte,roEchanges}')();
const tapable = n => Number.isInteger(n) && n >= 0 && String(n).length <= 6;

test('Roulette vient le lendemain d’Aimantor, sur la station Nimbus de Jupiter, et Bip peut l’appeler d’ailleurs', () => {
  assert.match(lis('build.sh'), /src\/m24_aimantor\.js src\/m25_roulette\.js /);
  assert.match(haut, /addMonster\(\{id:'roulette',day:25,planet:'jupiter',apres:'aimantor',appel:'/);
  assert.ok(!/\.ready=/.test(src), 'sur un lieu sur gabarit, « apres » remplace ready()');
  assert.match(lis('src/m24_aimantor.js'), /next:\{id:'roulette'/);
  assert.match(src, /^\/\/==== LIEU jupiter ====/m);
  // ses quatre zones plates sont dans la fiche de la station
  for (const k of ['T1', 'T2', 'T3']) { const [x, z] = bas.match(new RegExp(`${k}:\\[(-?\\d+),(-?\\d+)\\]`)).slice(1).map(Number); assert.match(lieu, new RegExp(`\\[${x},${z},\\d+\\]`), k); }
});

test('sa carte du Bestiaire est complète, avec le vrai fait sur la journée de Jupiter, et le teaser montre Fouillis', () => {
  for (const k of ['n', 'e', 'where', 'fact', 'reward']) assert.ok(field(k), `champ ${k} manquant dans la fiche`);
  for (const k of ['why', 'factMore', 'story', 'fightT', 'wakeT']) assert.ok(new RegExp(`\\b${k}:'[^']+'`).test(bas), `champ ${k} manquant`);
  // la page de la NASA : « the shortest day in the solar system, taking about 9.9 hours »
  assert.match(field('fact'), /Jupiter .*plus courte du système solaire, dure environ 10 heures\./);
  assert.match(src, /science\.nasa\.gov\/jupiter\/facts/); assert.match(src, /Ebbinghaus/); assert.match(src, /1885/);
  assert.match(field('reward'), /roue de la chance/);
  assert.match(haut, /next:\{id:'fouillis',e:'[^']+',where:'Mars · ta base',txt:'[^']+'\}/, 'le teaser montre Fouillis, le monstre du jour 26');
});

test('la roue de la chance : dans le noyau (partout), un tour gratuit par jour, des étoiles doublées si c’est juste du premier coup', () => {
  assert.ok(!/\.(upd|fight|intro|start|daily)\s*=/.test(haut), 'rien de son jeu au-dessus de la ligne LIEU');
  assert.match(haut, /BEST_BTNS\.push\(\{id:'bRoue',lab:'[^']+',cond:\(\)=>RO\.s\.friend,act:/);
  assert.match(lis('src/m00_monstres.js'), /const BEST_BTNS=\[\];/);
  const roue = fn(haut, 'roRoue');
  assert.match(roue, /const libre=SAVE\.roue!==today\(\)/); assert.match(roue, /SAVE\.roue=today\(\);save\(\)/);
  assert.match(roue, /const g=first\?n\*2:n;SAVE\.stars\+=g/);
  const lots = JSON.parse(haut.match(/const RO_LOTS=(\[[^\]]+\]);/)[1]);
  assert.equal(lots.length, 6, 'six parts comme le dessin'); for (const n of lots) assert.ok(Number.isInteger(n) && n > 0);
  // la roue s'arrête au milieu de la part tirée : 5 tours moins le milieu de la part
  assert.match(roue, /rotate\(\$\{1800-\(k\*60\+30\)\}deg\)/);
});

test('les questions de révision : d’abord un mot ou un calcul raté cette semaine, jamais deux fois le même ; aux plus jeunes, rien d’imposé', () => {
  const code = ligne(haut, 'const roUsed=') + fn(haut, 'roQ');
  const fais = (lv, defi, rev) => new Function('spLv', 'spDefi', 'dayIdx', 'AGE', 'mRevS', 'mOptions', code + 'return roQ')(() => lv, () => defi, () => 100, () => 8, () => rev, () => [1, 2, 3, 4]);
  const d = [{ flash: true, m: { w: 'chat', e: '🐱' } }, { flash: true, m: { w: 'pont', e: '' } }], r = [['3 + 4 = ?', 7, '3 plus 4 ?', 98, 'a3b4', 0], ['9 − 2 = ?', 7, '9 moins 2 ?', 60, 'x', 0]];
  let q = fais(2, d, r);
  const a = q('sp', 't'); assert.equal(a.w[0], 'chat'); assert.equal(a.w.why, 'rev'); assert.equal(a.easy, false); assert.ok(a.intro);
  assert.equal(q('sp', 't').w[0], 'pont', 'le mot suivant, pas le même');
  assert.equal(q('sp', 't').w, undefined, 'plus rien à revoir : le moteur choisit le mot');
  const m = q('m', 't'); assert.equal(m.M.ans, 7); assert.equal(m.M.txt, '3 + 4 = ?'); assert.ok(m.M.rev);
  assert.equal(q('m', 't').M, undefined, 'un calcul raté il y a plus de 7 jours ne revient pas ici');
  q = fais(1, d, []); assert.equal(q('sp', 't').w, undefined, 'école des lettres : pas de mot imposé');
});

test('toutes ses questions s’écrivent au clavier et passent par askQ, au niveau normal de l’enfant', () => {
  assert.ok(!/openQuiz\(|openSpell\(|\bw:\[/.test(src), 'pas de choix ni de liste de mots à soi');
  const kinds = [...bas.matchAll(/\[('[a-z]+'(?:,'[a-z]+')+)\]\[(?:n|fight\.ph)\]/g)].flatMap(m => m[1].split(','));
  assert.ok(kinds.length >= 12, `${kinds.length} questions`); for (const k of kinds) assert.ok(["'m'", "'sp'"].includes(k), k);
  assert.match(fn(bas, 'roAsk'), /askQ\(Object\.assign\(roQ\(kind,title\)/);
  assert.match(bas, /RO\.busy=\(\)=>ROS\.asking\|\|ROR\.spin\|\|\(\['show','mix','rev'\]\.includes\(ROC\.st\)&&performance\.now\(\)-ROC\.t0<20000\)\|\|/, 'occupé seulement pendant une question, la roue qui tourne ou le mélange (20 s au plus)');
  // deux épreuves qui ne sont pas des gabarits : la grande roue et les gobelets
  assert.match(bas, /function roSpinUpd\(/); assert.match(bas, /function roCupsUpd\(/); assert.match(bas, /gabEpreuve\(\{mode:'compter'/);
});

test('la grande roue : elle s’arrête toujours au milieu de la part tirée, après au moins trois tours', () => {
  for (let k = 0; k < 2000; k++) {
    const a0 = (Math.random() - .5) * 200, s = k % 6, a1 = G.roCible(a0, s);
    assert.equal(G.roSegA(a1), s); assert.ok(a1 - a0 >= 2 * Math.PI * 3);
    // avec le petit hasard ajouté (un quart de part de chaque côté), toujours la même part
    assert.equal(G.roSegA(a1 + (Math.random() - .5) * Math.PI / 3 * .5), s);
  }
  for (let k = 0; k < 300; k++) { assert.equal(G.RO_SEG[G.roTire('m', false)], 'm'); assert.equal(G.RO_SEG[G.roTire('sp', false)], 'sp'); assert.equal(G.RO_SEG[G.roTire('sp', true)], 'star'); }
});

test('les dés qui rebondissent : les dés touchés donnent la réponse, et elle se tape au pavé', () => {
  for (let lv = 0; lv < 3; lv++) for (let i = 0; i < 3; i++) for (let k = 0; k < 300; k++) {
    const C = G.roCompte(lv, i), B = C.bornes;
    assert.ok(tapable(C.M.ans), C.M.txt); assert.ok(B.length >= 2 && B.length <= 6);
    const v = B.map(b => Number(b.lab.replace('🎲', '').trim()) || 0);
    if (lv === 0) assert.equal(C.M.ans, B.length);
    else if (lv === 1) { assert.equal(C.M.ans, v.reduce((a, b) => a + b, 0)); assert.ok(v.every(x => x >= 1 && x <= 6), 'un vrai dé'); }
    else { assert.equal(C.M.ans, v.reduce((a, b) => a + b, 0)); assert.equal(new Set(v).size, 1); assert.ok(v[0] >= 2 && v[0] <= 6); }
    assert.ok(!/undefined|NaN/.test(C.M.txt + C.M.say + C.M.full));
  }
});

test('les gobelets : chaque échange change deux gobelets de place, un peu plus de mélange à chaque manche, jamais trop vite', () => {
  for (let lv = 0; lv < 3; lv++) for (let i = 0; i < 3; i++) for (let k = 0; k < 200; k++) {
    const s = G.roEchanges(lv, i); assert.equal(s.length, [[2, 3, 3], [3, 4, 5], [4, 5, 6]][lv][i]);
    for (const [a, b] of s) { assert.notEqual(a, b); assert.ok(a >= 0 && a <= 2 && b >= 0 && b <= 2); }
    assert.ok(G.roSwapD(lv, i) >= .55, 'un échange se suit des yeux');
  }
  // on ne perd jamais : un gobelet vide montre où était l'étoile et la manche recommence ; après deux ratés, le bon brille
  const hit = fn(bas, 'roCupHit'); assert.match(hit, /ROC\.miss\+\+/); assert.match(hit, /roManche\(\)/); assert.ok(!/stars-=|SAVE\.hp|coeur|cœur/.test(hit), 'jamais de punition');
  assert.match(fn(bas, 'roCupsUpd'), /ROC\.miss>=2&&c===S/);
});
