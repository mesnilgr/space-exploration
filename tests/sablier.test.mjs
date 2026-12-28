// Le Défi du Sablier et l'Arche (src/s1_sablier.js, spDefi dans src/edu_sons.js), sans navigateur. Données inventées.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
const lis = f => readFileSync(new URL('../src/' + f, import.meta.url), 'utf8');
const API = ';({MOTS,spDefi,spInit,spCeil,dayIdx,mDefi,mRevNote,sablierQuestions,sablierS,archeAjoute,archeRentre,archeS,ARCHE,SABLIER_NOMS})';
function monde({ age = 8, sp = { lv: 2, ok: {}, err: {} }, m = { ok: {}, err: {} }, jour = '2027-01-16', lvSp = 2, outils = [], carnet = [] } = {}) {
  const SAVE = { sp, m, stars: 0 }; let sauve = 0, facile = 0;
  const ctx = { SAVE, Math, Date, console, AGE: () => age, today: () => jour, otherGames: () => [], save: () => { sauve++; }, spLv: () => lvSp,
    mOptions: Q => [Q.ans, Q.ans + 1], mNext: () => ({ txt: `1 + ${++facile} = ?`, ans: 1 + facile, say: 'facile', cid: 'add10' }),
    mesOuverts: () => outils, mesQ: () => ({ txt: '? cm', ans: 3, mes: outils[0] }), fraOuverts: () => carnet, fraQ: id => ({ txt: 'un chat → des ＿', rep: 'chats', fra: id || carnet[0] }),
    $: () => ({ addEventListener() { }, classList: { add() { } } }), jeuTest() { } };
  const E = vm.runInNewContext(lis('edu_mots.js') + lis('edu_sons.js') + lis('s1_sablier.js') + API, ctx);
  return { E, SAVE, sauves: () => sauve };
}
// des mots de la banque, simples, pris au hasard (aucun ne vient d'une vraie partie)
const W = monde().E, simples = [...W.MOTS.values()].filter(m => m.d === 1 && m.w.length <= 6).slice(40, 60).map(m => m.w);

test('les mots du défi : ceux ratés cette semaine reviennent avec leur modèle, et on finit sur une réussite', () => {
  const { E, SAVE } = monde(), t = E.dayIdx(), S = E.spInit();
  // [boîte, dû, montré, dernier jour, dernière réponse fausse]
  S.b[simples[0]] = [1, t, 2, t - 1, 1]; S.b[simples[1]] = [1, t, 3, t - 3, 1]; S.b[simples[2]] = [1, t, 1, t - 6, 1];
  S.b[simples[3]] = [3, t + 5, 2, t - 2, 0]; S.b[simples[4]] = [4, t + 9, 3, t - 1, 0]; S.b[simples[5]] = [2, t + 1, 1, t - 5, 0];
  S.b[simples[6]] = [1, t, 2, t - 9, 1];   // raté, mais il y a plus d'une semaine : il attend sa révision normale
  S.b[simples[7]] = [0, t, 0, t, 0];       // jamais montré
  const D = [...E.spDefi(4)];
  assert.equal(D.length, 4);
  assert.deepEqual(D.map(x => x.flash), [true, false, true, false], 'un raté, une réussite, un raté, une réussite');
  assert.deepEqual(D.filter(x => x.flash).map(x => x.m.w), [simples[0], simples[1]], 'les ratés les plus récents d’abord');
  assert.ok(!D.some(x => x.m.w === simples[6] || x.m.w === simples[7]));
  assert.equal(new Set(D.map(x => x.m.w)).size, 4, 'jamais deux fois le même mot');
  assert.deepEqual([...E.spDefi(3)].map(x => x.flash), [true, false, false], 'à 5-6 ans : trois mots, un seul raté');
  assert.equal(JSON.stringify(SAVE.sp.b[simples[0]]), JSON.stringify([1, t, 2, t - 1, 1]), 'rien n’est noté en préparant le défi');
});

test('les mots du défi : semaine sans erreur, semaine vide, mots trop durs', () => {
  const a = monde(), t = a.E.dayIdx(), S = a.E.spInit();
  S.b[simples[0]] = [3, t + 5, 2, t - 2, 0]; S.b[simples[1]] = [4, t + 9, 3, t - 1, 0];
  assert.deepEqual([...a.E.spDefi(4)].map(x => x.flash), [false, false], 'pas d’erreur : seulement des réussites, et moins de 4 si la semaine a été courte');
  assert.equal(monde().E.spDefi(4).length, 0);
  const b = monde({ age: 6 }), S2 = b.E.spInit(), dur = [...b.E.MOTS.values()].find(m => m.d === 5);
  S2.b[dur.w] = [1, t, 1, t - 1, 1];
  assert.equal(b.E.spDefi(4).length, 0, 'un mot au-dessus du niveau de l’enfant ne revient pas');
  // les questions de la manche des mots sont complétées par le moteur habituel
  const Q = [...a.E.sablierQuestions(0)]; assert.equal(Q.length, 4); assert.equal(Q.filter(q => q.w).length, 2); assert.ok(Q.slice(2).every(q => q.easy === true && !q.w));
  assert.ok(Q[0].w.m && Q[0].w.lv === 2 && Q[0].w.why === 'rev' && Q[0].w.flash === false);
  // les plus jeunes (première lettre, syllabes) gardent leurs questions habituelles
  assert.ok([...monde({ age: 5, lvSp: 0 }).E.sablierQuestions(0)].every(q => q.kind === 'sp' && q.easy === true && !q.w));
  assert.equal(monde({ age: 5, lvSp: 0 }).E.sablierQuestions(0).length, 3);
});

test('les calculs ratés gardent leur date, et sortent de la liste une fois réussis', () => {
  const { E, SAVE } = monde(), t = E.dayIdx(), Q = (txt, ans, cid = 'mul7') => ({ txt, ans, say: 'Combien font ' + txt, cid });
  E.mRevNote(Q('7 × 8 = ?', 56), false); E.mRevNote(Q('6 × 7 = ?', 42), false); E.mRevNote(Q('9 + 4 = ?', 13, 'add20'), true);
  E.mRevNote({ txt: '3 + 2 = ?', ans: 5, say: 'Tu as attrapé 3 flocons…', cid: 'ext' }, false);   // calcul d'une épreuve : pas gardé
  E.mRevNote({ txt: '5 + 5 = ?', ans: 10, cid: 'add10' }, false);                                  // sans phrase à lire : pas gardé
  assert.deepEqual([...SAVE.m.rev].map(x => x[0]), ['7 × 8 = ?', '6 × 7 = ?']);
  assert.deepEqual([...SAVE.m.rev[0]], ['7 × 8 = ?', 56, 'Combien font 7 × 8 = ?', t, 'mul7', 8]);
  E.mRevNote(Q('7 × 8 = ?', 56), false); assert.equal(SAVE.m.rev.length, 2, 'raté deux fois : une seule ligne'); assert.equal(SAVE.m.rev[1][0], '7 × 8 = ?');
  E.mRevNote(Q('6 × 7 = ?', 42), true); assert.deepEqual([...SAVE.m.rev].map(x => x[0]), ['7 × 8 = ?'], 'réussi du premier coup : il sort');
  for (let i = 0; i < 50; i++) E.mRevNote(Q(`${i} + 100 = ?`, i + 100), false); assert.equal(SAVE.m.rev.length, 40, 'les 40 derniers seulement');
});

test('les calculs du défi : la moitié au plus sont des ratés de la semaine, et on finit sur un facile', () => {
  const { E, SAVE } = monde(), t = E.dayIdx();
  SAVE.m.rev = [['2 × 9 = ?', 18, 'vieux', t - 8, 'mul2'], ['7 × 8 = ?', 56, 'a', t - 3, 'mul7'], ['6 × 7 = ?', 42, 'b', t - 1, 'mul6'], ['8 × 8 = ?', 64, 'c', t, 'mul8']];
  const D = [...E.mDefi(4)];
  assert.deepEqual(D.map(q => !!q.rev), [true, false, true, false]);
  assert.deepEqual(D.filter(q => q.rev).map(q => q.txt), ['8 × 8 = ?', '6 × 7 = ?'], 'les plus récents d’abord, jamais celui d’il y a 8 jours');
  assert.ok(D[0].ans === 64 && D[0].cid === 'mul8' && D[0].opts.length === 2 && D[0].say === 'c');
  assert.deepEqual([...E.mDefi(3)].map(q => !!q.rev), [true, false, false]);
  assert.deepEqual([...monde().E.mDefi(4)].map(q => !!q.rev), [false, false, false, false], 'rien de raté : quatre calculs faciles');
  // tablette partagée : un calcul raté avec le réglage « 8 ans » ne revient pas quand le jeu est réglé sur 5 ans
  const petit = monde({ age: 5 }); petit.SAVE.m.rev = [['7 × 8 = ?', 56, 'a', t - 1, 'mul7', 8], ['2 + 1 = ?', 3, 'b', t - 2, 'add5', 5], ['1 + 1 = ?', 2, 'c', t - 2, 'add5']];
  assert.deepEqual([...petit.E.mDefi(3)].filter(q => q.rev).map(q => q.txt), ['1 + 1 = ?'], 'un seul raté sur trois (le dernier noté), et jamais celui du grand');
  assert.deepEqual([...petit.E.mDefi(6)].filter(q => q.rev).map(q => q.txt), ['1 + 1 = ?', '2 + 1 = ?'], 'une ligne sans âge revient aussi');
  const th = [...E.sablierQuestions(2, { theme: i => ({ txt: 'thème ' + i, ans: i }) })]; assert.deepEqual(th.map(q => q.M.txt), ['thème 0', 'thème 1', 'thème 2', 'thème 3']);
  assert.deepEqual([...E.sablierQuestions(2)].map(q => q.kind), ['sp', 'm', 'sp', 'm']);
  assert.ok([...E.sablierQuestions(2)].every(q => !q.M), 'sans instrument offert, la surprise ne sort pas la boîte à mesures');
  const boite = [...monde({ outils: ['regle'] }).E.sablierQuestions(2)];
  assert.deepEqual(boite.map(q => q.kind + (q.M ? ':' + q.M.mes : '')), ['sp', 'm:regle', 'sp', 'm:regle'], 'avec un instrument offert, les calculs de la surprise sont des mesures');
  // le carnet de français : une notion offerte prend la place des mots de la surprise ; un thème peut rendre une question de français
  const carnet = [...monde({ outils: ['regle'], carnet: ['pluriel'] }).E.sablierQuestions(2)];
  assert.deepEqual(carnet.map(q => q.kind + (q.M ? ':' + q.M.mes : q.F ? ':' + q.F.fra : '')), ['fr:pluriel', 'm:regle', 'fr:pluriel', 'm:regle']);
  const mixte = [...E.sablierQuestions(2, { theme: i => i % 2 ? { txt: 'un nez → des ＿', rep: 'nez', fra: 'pluriel' } : { txt: '2 + 2', ans: 4 } })];
  assert.deepEqual(mixte.map(q => q.kind), ['m', 'fr', 'm', 'fr']); assert.equal(mixte[1].F.rep, 'nez'); assert.equal(mixte[0].M.ans, 4);
});

test('le défi du jour : trois manches, remises à zéro le lendemain', () => {
  const a = monde({ jour: '2027-01-16' }); a.SAVE.sab = { j: '2027-01-15', m: [4, 3, 2] };
  assert.deepEqual([...a.E.sablierS().m], [null, null, null]); assert.equal(a.SAVE.sab.j, '2027-01-16');
  a.SAVE.sab.m[0] = 3; assert.equal(a.E.sablierS().m[0], 3, 'le même jour, on garde');
  assert.equal(a.E.SABLIER_NOMS.length, 3);
});

test('l’Arche : seize Égarés, recueillis un samedi, ramenés un samedi, comme dans le plan', () => {
  const { E, SAVE, sauves } = monde({ jour: '2027-01-16' }), A = [...E.ARCHE].map(x => [...x]);
  assert.equal(A.length, 16); assert.equal(new Set(A.map(x => x[0])).size, 16);
  let avant = '';
  for (const [id, nom, img, ou, d, r] of A) {
    assert.match(id, /^[a-z]+$/); assert.ok(nom.length > 3 && img && ou.length > 8, id);
    assert.equal(new Date(d + 'T12:00:00Z').getUTCDay(), 6, id + ' : recueilli un samedi'); assert.equal(new Date(r + 'T12:00:00Z').getUTCDay(), 6, id + ' : ramené un samedi');
    assert.ok(d > avant && r > d, id); avant = d;
  }
  for (let i = 1; i < A.length; i++) assert.equal((Date.parse(A[i][4]) - Date.parse(A[i - 1][4])) / 864e5, 7, 'un Égaré par samedi');
  const retours = {}; for (const x of A) (retours[x[5]] = retours[x[5]] || []).push(x[0]);
  assert.deepEqual(retours, { '2027-05-01': ['mammouth', 'chaton', 'rhinoceros'], '2027-05-08': ['pterosaure', 'triceratops'], '2027-05-15': ['oeuf'], '2027-05-22': ['tiktaalik', 'trilobite', 'libellule'],
    '2027-05-29': ['goutte', 'caillou', 'bulle'], '2027-06-05': ['galaxie'], '2027-06-12': ['etincelle'], '2027-06-19': ['aube', 'minus'] });
  // monter à bord, rentrer chez soi
  assert.equal(SAVE.arche, undefined);
  assert.equal(E.archeRentre('oeuf'), false, 'on ne ramène pas un Égaré qui n’est pas à bord');
  assert.equal(E.archeAjoute('oeuf'), true); assert.equal(E.archeAjoute('oeuf'), false); assert.equal(E.archeAjoute('licorne'), false);
  assert.equal(SAVE.arche.e.oeuf, '2027-01-16');
  assert.equal(E.archeRentre('oeuf'), true); assert.equal(E.archeRentre('oeuf'), false); assert.equal(SAVE.arche.r.oeuf, '2027-01-16');
  assert.ok(sauves() >= 2);
});
