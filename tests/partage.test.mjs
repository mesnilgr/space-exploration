// Les progrès partagés entre les jeux de la famille (src/g2c_shared.js), sans navigateur.
// Chevaliers des Étoiles doit lire ce que Spelling Empires et Course des Dragons écrivent dans localStorage['mesnil.progres'],
// et l'espace parents doit dire lui-même pourquoi un jeu n'apparaît pas (autre adresse, icône de l'écran d'accueil, autre navigateur).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
const src = readFileSync(new URL('../src/g2c_shared.js', import.meta.url), 'utf8');
const J = x => JSON.parse(JSON.stringify(x));// (les tableaux viennent d'un autre « monde » : on les recopie avant de comparer)
const API = ';({SHARED_KEY,SELF_ID,JEUX_FAMILLE,readShared,publishShared,otherGames,extWords,extFacts,partageOu,sharedParentsHTML})';
function monde({ hote = 'mesnilgr.github.io', icone = false, stock = {} } = {}) {
  const mem = { ...stock };
  const localStorage = { getItem: k => (k in mem ? mem[k] : null), setItem: (k, v) => { mem[k] = String(v); } };
  const SAVE = { age: 8, sp: { ok: { maison: 3 }, err: { chapeau: 1 } }, m: { ok: { '2 + 2': 4 }, err: {} } };
  const E = vm.runInNewContext(src + API, { SAVE, localStorage, location: { hostname: hote }, navigator: { standalone: icone }, matchMedia: () => ({ matches: false }), Date, JSON, console });
  return { E, SAVE, mem };
}
// Ce que les deux autres jeux écrivent, tel que leur code le fait (mêmes identifiants, mêmes champs).
function ecritSpelling(mem) {
  const all = JSON.parse(mem['mesnil.progres'] || '{}') || {}; const now = Date.UTC(2026, 11, 28);
  all.v = 1; all.jeux ??= {}; all.age = 8;
  all.jeux['spelling-empires'] = { nom: 'Spelling Empires', maj: now, mots: {
    'fr:bateau': { mot: 'bateau', lang: 'fr', ok: 1, rate: 3, premier: 0, vu: now },      // raté souvent : à revoir
    'fr:maison': { mot: 'maison', lang: 'fr', ok: 0, rate: 2, premier: 0, vu: now },      // raté là-bas, mais déjà réussi trois fois ici
    'fr:lune': { mot: 'lune', lang: 'fr', ok: 6, rate: 1, premier: 5, vu: now },          // su
    'en:house': { mot: 'house', lang: 'en', ok: 0, rate: 4, premier: 0, vu: now } } };    // anglais : pas pour ce jeu
  all.maj = now; mem['mesnil.progres'] = JSON.stringify(all);
}
function ecritDragons(mem) {
  const all = JSON.parse(mem['mesnil.progres'] || '{}') || {}; const now = Date.UTC(2026, 11, 27);
  all.v = 1; all.jeux = all.jeux || {}; all.age = 8;
  all.jeux['course-des-dragons'] = { nom: 'Course des Dragons', maj: now, calculs: { '7×8': { txt: '7 × 8', say: '7 fois 8', ans: 56, ok: 1, rate: 2 }, '2×3': { txt: '2 × 3', say: '2 fois 3', ans: 6, ok: 5, rate: 0 } } };
  all.maj = now; mem['mesnil.progres'] = JSON.stringify(all);
}

test('Chevaliers des Étoiles lit ce que Spelling Empires et Course des Dragons écrivent, et n’efface pas leur partie', () => {
  const { E, mem } = monde(); ecritSpelling(mem); ecritDragons(mem);
  assert.deepEqual(J(E.otherGames().map(([id]) => id).sort()), ['course-des-dragons', 'spelling-empires']);
  assert.deepEqual(J(E.JEUX_FAMILLE.map(x => x[0]).sort()), ['course-des-dragons', 'spelling-empires'], 'les identifiants attendus sont ceux que les jeux écrivent');
  assert.deepEqual(J(E.extWords().map(x => x.w)), ['bateau'], 'seulement le mot français raté ailleurs et pas encore su ici');
  assert.equal(E.extWords()[0].from, 'Spelling Empires');
  assert.deepEqual(J(E.extFacts().map(x => [x.txt, x.ans])), [['7 × 8', 56]]);
  E.publishShared(true);
  const all = JSON.parse(mem['mesnil.progres']);
  assert.deepEqual(Object.keys(all.jeux).sort(), ['chevaliers-des-etoiles', 'course-des-dragons', 'spelling-empires'], 'chaque jeu garde sa partie');
  assert.equal(Object.keys(all.jeux['spelling-empires'].mots).length, 4); assert.equal(all.jeux['chevaliers-des-etoiles'].mots['fr:maison'].ok, 3);
  const html = E.sharedParentsHTML();
  assert.match(html, /<b>Spelling Empires<\/b> : 4 mots, 0 calculs/); assert.match(html, /<b>Course des Dragons<\/b> : 0 mots, 2 calculs/);
  assert.match(html, /<b>bateau<\/b>/); assert.match(html, /<b>7 × 8<\/b>/); assert.ok(!/Pas encore vu|⚠️/.test(html), 'tout est là : aucun avertissement');
});

test('un jeu manque : l’espace parents dit pourquoi et quoi faire, selon l’endroit d’où le jeu est ouvert', () => {
  // dans un navigateur, à la bonne adresse : des liens pour ouvrir les jeux ici même
  let w = monde(); let html = w.E.sharedParentsHTML();
  assert.match(html, /Aucun autre jeu trouvé ici/); assert.match(html, /<a href="\/spelling-empire\/">Spelling Empires<\/a>/); assert.match(html, /<a href="\/multiplication-dragon\/">Course des Dragons<\/a>/);
  assert.match(html, /L’ouvrir suffit/); assert.match(html, /même appareil et dans le même navigateur/); assert.match(html, /chaque icône a sa propre mémoire/);
  // un seul des deux jeux a été ouvert dans ce navigateur
  w = monde(); ecritDragons(w.mem); html = w.E.sharedParentsHTML();
  assert.match(html, /<b>Course des Dragons<\/b> : 0 mots, 2 calculs/); assert.match(html, /Pas encore vu ici : <b>Spelling Empires<\/b>/);
  assert.match(html, /<a href="\/spelling-empire\/">/); assert.ok(!html.includes('href="/multiplication-dragon/"'), 'pas de lien vers le jeu déjà vu');
  // depuis une icône de l'écran d'accueil : chaque icône a sa propre mémoire, il faut passer par Safari
  w = monde({ icone: true }); html = w.E.sharedParentsHTML();
  assert.deepEqual({ ...w.E.partageOu() }, { site: true, app: true });
  assert.match(html, /ouvert depuis une icône de l’écran d’accueil/); assert.match(html, /ouvrez les trois jeux dans Safari/); assert.ok(!html.includes('<a '), 'pas de lien depuis une icône : on ne sait pas où il s’ouvrirait');
  // à une autre adresse (lien Claude, autre site) : rien ne peut arriver
  w = monde({ hote: 'claude.ai' }); html = w.E.sharedParentsHTML();
  assert.match(html, /n’est pas ouverte à l’adresse <b>mesnilgr\.github\.io<\/b>/); assert.ok(!html.includes('<a '));
  for (const o of [{}, { icone: true }, { hote: 'claude.ai' }]) assert.ok(!/undefined|null|NaN/.test(monde(o).E.sharedParentsHTML()));
});
