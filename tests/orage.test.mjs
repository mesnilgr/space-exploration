// Jour 21 : le Grand Orage, sur la station Nimbus au-dessus des nuages de Jupiter (premier monstre d'un lieu sur gabarit). Tests légers, sans navigateur.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const lis = f => readFileSync(new URL('../' + f, import.meta.url), 'utf8');
const src = lis('src/m21_orage.js'), lieu = lis('src/l02_jupiter.js');
const [haut, bas] = src.split(/^\/\/==== LIEU jupiter ====.*$/m);
const field = k => (haut.match(new RegExp(`\\b${k}:'([^']+)'`)) || [])[1];
const fn = (s, name) => { const i = s.indexOf(`function ${name}(`); assert.ok(i >= 0, name); let d = 0, j = s.indexOf('{', s.indexOf(')', i)); for (; j < s.length; j++) { if (s[j] === '{') d++; else if (s[j] === '}' && --d === 0) break; } return s.slice(i, j + 1); };
const OUTILS = `const rint=(a,b)=>a+Math.floor(Math.random()*(b-a+1));const orNb=${/const orNb=([^;]+);/.exec(src)[1]};`;
const G = new Function(OUTILS + fn(bas, 'orGrand') + fn(bas, 'orNombres') + fn(bas, 'orOrdre') + 'return{orGrand,orNombres,orOrdre,orNb}')();

test('le Grand Orage vient le lendemain de Madame Grêlon, sur le lieu Jupiter, et Bip peut l’appeler d’ailleurs', () => {
  assert.match(lis('build.sh'), /src\/m20_grelon\.js src\/m21_orage\.js /);
  assert.match(lis('build.sh'), /src\/l01_soleil\.js src\/l02_jupiter\.js /);
  assert.match(haut, /addMonster\(\{id:'orage',day:21,planet:'jupiter',apres:'grelon',appel:'/);
  assert.ok(!/\.ready=/.test(src), 'sur un lieu sur gabarit, « apres » remplace ready()');
  assert.match(lis('src/m20_grelon.js'), /next:\{id:'orage'/);
  assert.match(lieu, /^lieuDef\('jupiter',\{/m); assert.match(lieu, /gal:\{n:'Jupiter'/); assert.match(lieu, /ouvre:'2026-12-29'/);
});

test('sa carte du Bestiaire est complète, avec le vrai fait sur Jupiter et la Grande Tache rouge', () => {
  for (const k of ['n', 'e', 'where', 'fact', 'reward']) assert.ok(field(k), `champ ${k} manquant dans la fiche`);
  for (const k of ['why', 'factMore', 'story', 'fightT', 'wakeT']) assert.ok(new RegExp(`\\b${k}:'[^']+'`).test(bas), `champ ${k} manquant`);
  assert.match(field('fact'), /planète de gaz/); assert.match(field('fact'), /Grande Tache rouge est une tempête plus grande que la Terre/);
  assert.match(bas, /factMore:'La Grande Tache rouge souffle depuis plusieurs siècles/);
  assert.match(field('reward'), /bouclier anti-éclair/);
  assert.match(haut, /next:\{id:'abyssou'/, 'le teaser montre Abyssou, le monstre du jour 22');
});

test('le bouclier anti-éclair : dans le noyau (garde-robe partout), jamais mis d’office', () => {
  assert.match(haut, /COSTUMES\.push\(\{id:'bouclier',slot:'bras'/); assert.match(haut, /cosParts\.bouclier=g/);
  assert.match(bas, /const prev=Q\.cos\.bras\|\|null;giveCostume\('bouclier'\);Q\.cos\.bras=prev;applyCostumes\(\)/);
});

test('toutes ses questions s’écrivent au clavier et passent par askQ, au niveau normal de l’enfant', () => {
  assert.ok(!/openQuiz\(|openSpell\(|\bw:\[/.test(src), 'pas de choix ni de liste de mots à soi');
  const kinds = [...bas.matchAll(/\(\[([^\]]+)\]\[(?:n|fight\.ph)\]/g)].flatMap(m => m[1].split(','));
  assert.ok(kinds.length >= 9, `${kinds.length} questions`); for (const k of kinds) assert.ok(["'m'", "'sp'", "'g'"].includes(k), k);
  assert.match(fn(bas, 'orAsk'), /easy:false/);
  assert.match(bas, /OR\.busy=\(\)=>ORS\.asking\|\|/);
  // une épreuve qui n'est pas un gabarit : la course des nuages et le cache-cache des Orageons
  assert.match(bas, /function orRaceUpd\(/); assert.match(bas, /function orCloudHit\(/);
});

test('les questions de grands nombres : une réponse entière qu’on tape au pavé, et la phrase complète la redit', () => {
  for (let lv = 0; lv < 3; lv++) for (let i = 0; i < 3; i++) for (let k = 0; k < 300; k++) {
    const M = G.orGrand(lv, i);
    assert.ok(Number.isInteger(M.ans) && M.ans >= 0, `${M.txt} → ${M.ans}`);
    assert.ok(String(M.ans).length <= 6, 'trop long pour le pavé : ' + M.ans);
    assert.ok(M.txt.includes('?') && M.say && M.full.includes(String(M.ans)) && M.cid === 'ext', JSON.stringify(M));
    assert.ok(!/undefined|NaN/.test(M.txt + M.say + M.full));
    // le calcul affiché donne bien la réponse
    const e = M.txt.replace(/ = \?$/, '').replace(/(\d) (\d{3})/g, '$1$2');
    if (/^[\d +×]+$/.test(e)) assert.equal(e.split(' + ').reduce((s, t) => s + t.split(' × ').reduce((p, x) => p * +x, 1), 0), M.ans, M.txt);
    if (lv === 0) assert.ok(M.ans <= 20, 'à 5-6 ans, des nombres jusqu’à 20');
  }
});

test('les paratonnerres : des nombres tous différents, à la portée de l’âge, dans l’ordre puis à l’envers', () => {
  const R = [[1, 20], [100, 999], [1000, 99999]];
  for (let lv = 0; lv < 3; lv++) for (let i = 0; i < 3; i++) for (let k = 0; k < 200; k++) {
    const M = G.orOrdre(lv, i), v = M.bornes.map(b => b.v);
    assert.equal(new Set(v).size, v.length, 'deux paratonnerres pareils');
    assert.ok(v.every(x => x >= R[lv][0] && x <= R[lv][1]));
    assert.ok(M.bornes.every(b => b.lab === G.orNb(b.v) && b.lab.length <= 7), 'étiquette lisible');
    assert.equal(M.sens, i === 1 ? -1 : 1); assert.ok(M.consigne && M.court);
  }
});
