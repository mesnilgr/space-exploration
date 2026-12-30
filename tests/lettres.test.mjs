// L'école des lettres (src/f0_lettres.js), sans navigateur : les listes relues une à une, et des enfants simulés pendant des semaines.
// Pour les plus jeunes : d'abord les lettres (les plus courantes en premier), puis les syllabes, puis seulement les mots.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
const lis = f => readFileSync(new URL('../src/' + f, import.meta.url), 'utf8');
const edu = lis('edu.js'), ui = lis('g3_ui.js'), clavier = lis('g3k_clavier.js'), ecole = lis('f0_lettres.js');
const KB_ROWS = JSON.parse(clavier.match(/const KB_ROWS=(\[[^\]]*\])/)[1].replace(/'/g, '"'));
const BASE = new Set(KB_ROWS.slice(0, 3).join('')), ACCENTS = new Set(KB_ROWS[3]);
// ce que la voix dit pour chaque lettre : son nom et son son (g3_ui.js)
const tables = ui.match(/^const SON_LETTRE=.*$/m)[0] + '\n' + ui.match(/^const NOM_LETTRE=.*$/m)[0] + '\n';
const API = ';({ECO_ORDRE,ECO_L,ECO_S,ecoleOn,ecoleQ,ecoleNote,ecoTexte,ecoS,ecoBilan,ecoMarque,ecoPetits,ecoSues,ecoConnues,ecoReguliere,ecoPremiereSyl,ecoParents,ecoRapport,ecoTuiles,ecoNu,spLv,spInit,dayIdx,MOTS,SON_LETTRE,NOM_LETTRE})';
const ALPHABET = 'abcdefghijklmnopqrstuvwxyz';
const J = x => JSON.parse(JSON.stringify(x));// (les tableaux du jeu viennent d'un autre « monde » : on les recopie avant de comparer)
// un monde de test : une sauvegarde, un âge, une date qu'on fait avancer, un hasard qu'on peut rejouer
function monde({ age = 5, sp = { lv: -1, ok: {}, err: {} }, graine = 1 } = {}) {
  let jour = Date.UTC(2027, 0, 4) / 864e5, x = graine;
  const rnd = () => { x = (x * 1664525 + 1013904223) % 4294967296; return x / 4294967296; };
  const M = Object.create(Math); M.random = rnd;
  const SAVE = { sp };
  const E = vm.runInNewContext(edu.slice(0, edu.indexOf('function mOptions')) + lis('edu_mots.js') + lis('edu_sons.js') + tables + ecole + API,
    { SAVE, AGE: () => age, today: () => new Date(jour * 864e5).toISOString().slice(0, 10), otherGames: () => [], Math: M, Date, console, jeuTest() { } });
  return { E, SAVE, rnd, demain: (n = 1) => { jour += n; }, age: a => { age = a; } };
}
// Un enfant simulé. Il retrouve presque toujours une lettre montrée ; il retient une lettre après l'avoir vue une ou deux fois ;
// p : ses chances d'écrire juste une syllabe ou un petit mot dictés. `connait` : les lettres qu'il sait déjà en arrivant.
function enfant(w, p, connait = '') {
  const vu = {};
  return Q => {
    if (Q.eco === 'L') { const n = vu[Q.l] || 0; vu[Q.l] = n + 1; if (connait.includes(Q.l)) return w.rnd() < .97; return Q.type === 1 ? w.rnd() < .98 : w.rnd() < (n ? Math.min(Math.max(p, .8), .55 + .15 * n) : .2); }
    return Q.montre ? w.rnd() < .97 : w.rnd() < p;
  };
}
function jouer(w, { jours, parJour, sait, chaque, o }) {
  const { E } = w;
  for (let d = 0; d < jours; d++) {
    for (let q = 0; q < parJour && E.ecoleOn(); q++) {
      const S = E.ecoS(), avant = { lt: J(S.lt), sl: J(S.sl) }, lv = E.spLv(), Q = E.ecoleQ(o ? o(q) : {}), ok = sait(Q), ev = E.ecoleNote(Q, ok);
      chaque && chaque({ Q, ok, ev, d, q, avant, lv });
    }
    w.demain();
  }
}
const boite = (S, l) => S.lt[l] ? S.lt[l][0] : -1;
// toutes les lettres sues, rien à revoir, rien de nouveau : l'école n'a plus qu'à s'entraîner (pour essayer les mots du décor)
function toutSu(w, lv, { syllabes = 0 } = {}) {
  const S = w.E.ecoS(), t = w.E.dayIdx(); S.lv = lv;
  for (const l of ALPHABET) S.lt[l] = [4, t + 5, 4, 0, 0, 4, 0];
  Object.keys(w.E.ECO_S).slice(0, syllabes).forEach(s => { S.sl[s] = [2, 0, 0, 0]; });
  return S;
}

test('les lettres arrivent des plus courantes aux plus rares, chacune avec son mot de référence et ses images', () => {
  const { E } = monde();
  assert.equal(E.ECO_ORDRE.length, 26); assert.deepEqual([...E.ECO_ORDRE].sort().join(''), ALPHABET, 'les 26 lettres, une fois chacune');
  // les dix lettres les plus courantes du français d'abord (le « a » devant le « e » : son son est plus net), les plus rares à la fin
  assert.deepEqual([...E.ECO_ORDRE.slice(0, 10)].sort().join(''), 'aeilnorstu'); assert.equal(E.ECO_ORDRE[0], 'a'); assert.equal(E.ECO_ORDRE[1], 'e');
  assert.deepEqual([...E.ECO_ORDRE.slice(-5)].sort().join(''), 'kwxyz');
  for (const l of ALPHABET) {
    const K = E.ECO_L[l]; assert.ok(K && K.length >= 2, `lettre ${l} : au moins deux mots`);
    for (const k of K) {
      assert.match(k.mot, /^[a-zàâéèêëîïôùûçœ]{2,}$/, `lettre ${l} : « ${k.mot} »`);
      assert.equal(E.ecoNu(k.mot[k.p]), l, `« ${k.mot} » : la lettre ${l} n’est pas à la place ${k.p}`);
      assert.ok(k.emo && /[^\x00-\x7f]/.test(k.emo), `« ${k.mot} » : pas d’image`);
    }
    assert.equal(new Set(K.map(k => k.mot)).size, K.length, `lettre ${l} : un mot en double`);
    // le mot de référence commence par sa lettre, sauf pour e, u et x (aucun mot simple ne commence par leur son : on les montre dans le mot)
    if (!'eux'.includes(l)) assert.equal(K[0].p, 0, `lettre ${l} : le mot de référence « ${K[0].mot} » doit commencer par elle`);
  }
  assert.deepEqual(['a', 'm', 's', 'f', 'e'].map(l => E.ECO_L[l][0].mot), ['avion', 'moto', 'soleil', 'fusée', 'renard']);
});

test('les syllabes : une consonne et une voyelle sans piège, et des mots qui commencent vraiment par elles', () => {
  const { E } = monde(), VOY = 'aeiouyéèêàâîôû';
  const S = Object.keys(E.ECO_S); assert.ok(S.length >= 70, `${S.length} syllabes`);
  const HIATUS = ['koala'];// ko|a|la : deux voyelles qui se suivent sans glisser
  for (const s of S) {
    assert.match(s, /^[bdfjklmnprstvzcg][aeioué]$/, `« ${s} » n’est pas consonne + voyelle`);
    assert.ok(!/^[cg][eié]$|^cu$/.test(s), `« ${s} » : le c ou le g y change de son (ou la syllabe sonne mal)`);
    assert.ok(BASE.has(s[0]) && (BASE.has(s[1]) || ACCENTS.has(s[1])), `« ${s} » ne se tape pas`);
    for (const k of E.ECO_S[s]) {
      assert.ok(k.mot.startsWith(s), `« ${k.mot} » ne commence pas par « ${s} »`); assert.ok(k.emo && /[^\x00-\x7f]/.test(k.emo), `« ${k.mot} » : pas d’image`);
      if (k.mot === s || HIATUS.includes(k.mot)) continue;
      // la première syllabe s'arrête là : ensuite une consonne puis une voyelle (sa|lade), ou deux consonnes qui commencent une syllabe (ti|gre)
      const c = k.mot[2], d = k.mot[3] || '';
      assert.ok(/[bcdfgjklmnpqrstvwzç]/.test(c), `« ${k.mot} » : après « ${s} » vient « ${c} », la syllabe ne s’arrête pas là (lion, piano, nuage…)`);
      assert.ok(VOY.includes(d) || (c !== d && /^(bl|br|cl|cr|dr|fl|fr|gl|gr|pl|pr|tr|vr|ch|qu)$/.test(c + d)), `« ${k.mot} » : la première syllabe est plus longue que « ${s} »`);
    }
  }
  for (const c of 'stnrldpmvbfj') assert.ok(S.filter(s => s[0] === c && s[1] !== 'é').length >= 4, `consonne ${c} : trop peu de syllabes`);
  // les mots du décor : la même règle, appliquée par le jeu
  const K = new Set(ALPHABET);
  for (const [mot, syl] of [['carotte', 'ca'], ['tomate', 'to'], ['salade', 'sa'], ['radis', 'ra'], ['patate', 'pa'], ['navet', 'na'], ['tableau', 'ta'], ['cochon', 'co'], ['tigre', 'ti']]) assert.equal(E.ecoPremiereSyl(mot, K, true), syl, mot);
  for (const mot of ['poireau', 'pomme', 'chou', 'courgette', 'concombre', 'cerise', 'girafe', 'haricot', 'maison', 'lion', 'piano', 'jambe', 'ballon', 'taxi', 'épinard', 'petit pois', 'dé']) assert.equal(E.ecoPremiereSyl(mot, K, true), null, mot);
  assert.equal(E.ecoPremiereSyl('carotte', new Set('aeist'), true), null, 'une syllabe avec une lettre pas encore connue ne se demande pas');
  assert.equal(E.ecoPremiereSyl('vélo', K, false), null, 'les syllabes en « é » attendent');
});

test('les petits mots : des syllabes simples, sans lettre muette au milieu ni son qui change', () => {
  const { E } = monde(), P = E.ecoPetits();
  assert.ok(P.length >= 35, `${P.length} petits mots`);
  for (const mot of ['moto', 'papa', 'lama', 'dodo', 'ami', 'salade', 'tomate', 'domino']) assert.ok(P.some(x => x.m.w === mot), `« ${mot} » manque`);
  for (const x of P) {
    const w = x.m.w; assert.equal(x.syl.join(''), w); assert.ok(x.m.e, `« ${w} » : pas d’image`); assert.ok(x.syl.length >= 2 && x.syl.length <= 3 && w.length <= 7, w);
    x.syl.forEach((s, i) => { assert.match(s, /^[bdfjklmnprstvzcg]?[aeioué]$/, `« ${w} » : syllabe « ${s} »`); assert.ok(!/^[cg][eié]/.test(s), `« ${w} » : « ${s} » change de son`); assert.ok(!(i && s[0] === 's'), `« ${w} » : un s entre deux voyelles fait z`); });
    for (const c of w) assert.ok(BASE.has(c) || c === 'é', `« ${w} » : « ${c} » ne se tape pas`);
  }
  // d'abord les mots sans « e » muet à la fin (moto avant lune)
  const muets = P.map(x => x.muet); assert.deepEqual(muets, muets.slice().sort(), 'les mots à « e » final viennent après');
  assert.ok(P.findIndex(x => x.m.w === 'moto') < P.findIndex(x => x.m.w === 'lune'));
});

test('5 ans, premier jour : la lettre « a » est montrée, puis retrouvée ; trois lettres dans la journée, pas une de plus, et aucune syllabe', () => {
  const w = monde({ age: 5 }), { E } = w, S = E.ecoS(), vus = [];
  assert.equal(E.spLv(), 0); assert.ok(E.ecoleOn());
  const Q1 = E.ecoleQ({});
  assert.deepEqual([Q1.eco, Q1.l, Q1.type, Q1.montre, Q1.mot, Q1.rep, Q1.neuf], ['L', 'a', 1, true, 'avion', 'a', true]);
  assert.match(E.ecoTexte(Q1).dit, /^Voici la lettre a\. Comme dans avion\. Touche-la/); assert.equal(E.ecoTexte(Q1).modele, 'A a');
  assert.equal([...Q1.lit].sort().join(''), 'ainov', 'à 5 ans, le clavier se limite aux lettres du mot : a, v, i, o, n (un vrai choix : au moins quatre touches)');
  E.ecoleNote(Q1, true); assert.equal(boite(S, 'a'), 1);
  const Q2 = E.ecoleQ({}); assert.deepEqual([Q2.l, Q2.type, Q2.montre, Q2.mot], ['a', 2, false, 'avion'], 'tout de suite après : la retrouver sans modèle, avec le même mot');
  assert.match(E.ecoTexte(Q2).dit, /^Trouve la lettre a, comme dans avion\./);
  E.ecoleNote(Q2, true); assert.equal(boite(S, 'a'), 2);
  jouer(w, { jours: 1, parJour: 14, sait: () => true, chaque: ({ Q }) => { assert.equal(Q.eco, 'L', 'à l’étape des lettres : ni syllabe ni mot'); vus.push(Q.l + Q.type); } });
  assert.deepEqual(Object.keys(S.lt).sort().join(''), 'aei', 'trois lettres le premier jour');
  assert.deepEqual(vus.slice(0, 5), ['e1', 'e2', 'i1', 'a2', 'i2'].slice(0, 5).map((x, i) => vus[i][0] === x[0] ? vus[i] : x), 'e puis i, chacune montrée avant d’être demandée');
  assert.ok(vus.indexOf('e1') < vus.indexOf('e2') && vus.indexOf('i1') < vus.indexOf('i2') && vus.indexOf('e1') < vus.indexOf('i1'));
  assert.equal(E.ecoSues().length, 0, 'une lettre n’est « sue » que retrouvée un autre jour'); assert.deepEqual(E.ecoConnues().join(''), 'aei');
  assert.equal(E.spLv(), 0);
});

test('5 ans, enfant sans faute : on commence la journée par revoir, les syllabes arrivent le troisième jour', () => {
  const w = monde({ age: 5 }), { E } = w, S = E.ecoS(), parJour = [[], [], []]; let etape = -1;
  jouer(w, { jours: 3, parJour: 14, sait: () => true, chaque: ({ Q, ev, d }) => { parJour[d].push(Q.eco === 'L' ? Q.l + Q.type : Q.eco); if (ev.etape) etape = d; } });
  // jour 2 : a, e, i sont revues d'abord (et deviennent sues), puis s, t, n arrivent
  assert.deepEqual(parJour[1].slice(0, 3).map(x => x[0]).sort().join(''), 'aei'); assert.ok(parJour[1].slice(0, 3).every(x => x[1] !== '1'), 'une lettre connue n’est plus montrée');
  assert.deepEqual(parJour[1].filter(x => x[1] === '1').join(' '), 's1 t1 n1');
  assert.equal(etape, 2, 'six lettres sues et huit bonnes réponses sur dix : les syllabes le troisième jour'); assert.equal(S.lv, 1);
  assert.ok(parJour[2].includes('S'), 'et la première syllabe vient aussitôt');
});

test('jamais plus de trois lettres nouvelles par jour à 5 ans, jamais plus de deux en cours quand une nouvelle arrive, toujours dans l’ordre', () => {
  for (let g = 1; g <= 20; g++) {
    const w = monde({ age: 5, graine: g }), { E } = w, neuves = {}, ordre = [];
    jouer(w, { jours: 30, parJour: 12, sait: enfant(w, .8), chaque: ({ Q, d, avant }) => {
      if (Q.eco !== 'L' || !Q.neuf) return;
      neuves[d] = (neuves[d] || 0) + 1; ordre.push(Q.l);
      assert.ok(Object.values(avant.lt).filter(x => x[0] <= 1).length < 2, `graine ${g}, jour ${d} : « ${Q.l} » arrive alors que deux lettres sont déjà en cours`);
      assert.equal(Q.type, 1, 'à 5 ans, une lettre nouvelle est toujours montrée');
    } });
    assert.ok(Math.max(...Object.values(neuves)) <= 3, `graine ${g} : ${Math.max(...Object.values(neuves))} lettres nouvelles le même jour`);
    assert.equal(ordre.join(''), E.ECO_ORDRE.slice(0, ordre.length), `graine ${g} : ordre des lettres`);
    assert.ok(ordre.length >= 12, `graine ${g} : seulement ${ordre.length} lettres en 30 jours`);
  }
});

test('une erreur : la lettre repart en apprentissage ; rater « par quelle lettre commence… » ne la fait pas oublier', () => {
  const w = monde({ age: 5 }), { E } = w, S = E.ecoS(), L = (l, type) => ({ eco: 'L', l, type, rep: l });
  E.ecoleNote(L('a', 1), true); E.ecoleNote(L('a', 2), false);
  assert.deepEqual([S.lt.a[0], S.lt.a[4]], [0, 1], 'montrée, puis ratée sans modèle : à remontrer');
  S.ec.q += 3; let Q = E.ecoleQ({}); assert.deepEqual([Q.l, Q.type, Q.montre], ['a', 1, true]);
  E.ecoleNote(Q, true); E.ecoleNote(L('a', 2), true); assert.equal(S.lt.a[0], 2);
  w.demain(); E.ecoleNote(L('a', 2), true); assert.equal(S.lt.a[0], 3, 'retrouvée le lendemain : sue');
  E.ecoleNote(L('a', 2), true); assert.equal(S.lt.a[0], 3, 'une seule marche par jour');
  // « par quelle lettre commence… » ratée : la lettre reste sue, elle revient vite, par son son
  E.ecoleNote(L('a', 3), false); assert.deepEqual([S.lt.a[0], S.lt.a[4]], [3, 1]);
  S.ec.q += 3; Q = E.ecoleQ({}); assert.deepEqual([Q.l, Q.type], ['a', 2]); E.ecoleNote(Q, true); assert.deepEqual([S.lt.a[0], S.lt.a[4]], [3, 0]);
  // retrouvée par son son puis ratée : elle redescend d'un cran (à retrouver, sans la remontrer) ; ratée encore : on la remontre
  E.ecoleNote(L('a', 2), false); assert.equal(S.lt.a[0], 1); S.ec.q += 3; Q = E.ecoleQ({}); assert.deepEqual([Q.l, Q.type], ['a', 2]);
  E.ecoleNote(Q, false); assert.equal(S.lt.a[0], 0); S.ec.q += 3; Q = E.ecoleQ({}); assert.deepEqual([Q.l, Q.type], ['a', 1]);
  assert.deepEqual([S.lt.a[5], S.lt.a[6]], [6, 4], 'réussites et erreurs sont comptées');
});

test('syllabes et petits mots : seulement avec des lettres connues ; les mots après douze syllabes ; les « é » plus tard ; les lettres continuent', () => {
  for (let g = 1; g <= 20; g++) {
    const w = monde({ age: 5, graine: g }), { E } = w; let syl = 0, mots = 0, lettres1 = 0;
    jouer(w, { jours: 40, parJour: 12, sait: enfant(w, .88), chaque: ({ Q, avant, lv }) => {
      const ou = `graine ${g} : « ${Q.rep} »`;
      for (const c of Q.rep) assert.ok(BASE.has(c) || c === 'é', `${ou} ne se tape pas`);
      for (const c of Q.rep) if (c !== 'é') assert.ok(Q.lit.includes(c), `${ou} : la touche « ${c} » est éteinte`);
      // à 5 ans : seulement les lettres du mot montré (sans accent quand il n'est pas à écrire), jamais une autre
      const duMot = new Set([...Q.mot].map(c => E.ecoNu(c)));
      assert.ok(Q.lit.length >= 1 && Q.lit.every(c => ALPHABET.includes(c) && duMot.has(c)), `${ou} (${Q.mot}) : touches allumées ${Q.lit}`);
      for (const c of duMot) if (ALPHABET.includes(c) && !(c === 'e' && Q.rep.includes('é') && ![...Q.mot].includes('e'))) assert.ok(Q.lit.includes(c), `${ou} (${Q.mot}) : la lettre « ${c} » du mot manque au clavier`);
      if (Q.eco === 'L') { if (lv === 1) lettres1++; assert.equal(Q.rep, Q.l); assert.equal(E.ecoNu(Q.vrai), Q.l); if (Q.type === 3) { assert.equal(Q.p, 0); assert.ok(!'ehxywkq'.includes(Q.l), `${ou} : pas de « par quelle lettre commence » pour ${Q.l}`); assert.ok(!(Q.l === 'c' && (avant.lt.k || avant.lt.q)), 'le c ne se demande plus ainsi quand k ou q sont là'); assert.ok(boite(avant, Q.l) >= 2, 'seulement pour une lettre déjà retrouvée par son son'); } return; }
      assert.equal(lv, 1, `${ou} : une syllabe ou un mot à l’étape des lettres`);
      for (const c of Q.rep) if (c !== 'é') assert.ok(boite(avant, c) >= 2, `${ou} : la lettre « ${c} » n’est pas encore connue`);
      const reussies = Object.values(avant.sl).filter(x => x[0] > 0).length;
      if (Q.rep.includes('é')) { assert.ok(boite(avant, 'e') >= 2 && reussies >= 15, `${ou} : trop tôt pour « é »`); }
      if (Q.eco === 'S') { syl++; assert.ok(E.ECO_S[Q.syl], ou); assert.ok(Q.mot.startsWith(Q.syl)); if (!Object.keys(avant.sl).length) assert.ok(Q.montre, 'la toute première syllabe est montrée'); if (avant.sl[Q.syl] && avant.sl[Q.syl][3]) assert.ok(Q.montre, 'une syllabe ratée revient avec son modèle'); }
      else { mots++; assert.ok(reussies >= 12, `${ou} : un mot avant douze syllabes réussies`); assert.equal(Q.syls.join(''), Q.mot); assert.deepEqual(J(Q.groupes), J(Q.syls).map(s => s.length)); }
    } });
    assert.ok(syl >= 25 && mots >= 15 && lettres1 >= 30, `graine ${g} : ${syl} syllabes, ${mots} mots, ${lettres1} questions de lettres à l’étape des syllabes`);
  }
});

test('passage aux mots entiers : un enfant qui réussit y arrive en quelques semaines, avec ses 26 lettres ; un enfant en difficulté reste aux syllabes', () => {
  for (let g = 1; g <= 20; g++) {
    const w = monde({ age: 5, graine: g }), { E } = w, S = E.ecoS(); let jour = -1, B = null;
    jouer(w, { jours: 60, parJour: 15, sait: enfant(w, .93), chaque: ({ ev, d }) => { if (ev.etape === 2) { jour = d; B = E.ecoBilan(); } } });
    assert.ok(jour >= 8 && jour < 45, `graine ${g} : passage au jour ${jour}`); assert.equal(S.lv, 2); assert.ok(!E.ecoleOn());
    assert.equal(B.connues.length, 26, 'aucune lettre laissée de côté'); assert.ok(B.sues.length >= 22 && B.syls.length >= 25 && B.mots.length >= 12, JSON.stringify([B.sues.length, B.syls.length, B.mots.length]));
    assert.deepEqual(J([S.ok, S.err, S.b]), [{}, {}, {}], 'les statistiques des mots entiers ne sont pas touchées par l’école des lettres');
    assert.ok(S.last.length <= 10 && Object.keys(S.act).length >= 8);
  }
  for (let g = 1; g <= 10; g++) {
    const w = monde({ age: 5, graine: g }), { E } = w;
    jouer(w, { jours: 60, parJour: 15, sait: enfant(w, .5) });
    assert.equal(E.spLv(), 1, `graine ${g} : un petit mot sur deux raté, on ne passe pas aux mots entiers`);
    assert.ok(E.ecoSues().length >= 15, 'mais les lettres, elles, avancent');
  }
});

test('à 5 ans, le clavier se limite aux lettres du mot ; à 6 ans et plus, il garde les lettres déjà rencontrées', () => {
  const tri = Q => [...Q.lit].sort().join('');
  // 1. une lettre, avec son mot de référence : les lettres du mot, pas une de plus — même quand l'enfant en connaît beaucoup d'autres
  let w = monde({ age: 5 }), E = w.E, S = toutSu(w, 0);
  for (const [l, mot, touches] of [['a', 'avion', 'ainov'], ['m', 'moto', 'mot'], ['y', 'yoyo', 'oy'], ['v', 'vélo', 'elov'], ['x', 'taxi', 'aitx']]) {
    const k = E.ECO_L[l].find(k => k.mot === mot); assert.ok(k, `${mot} n'est plus un mot de la lettre ${l}`);
    S.lt[l] = [1, 0, 1, 0, 0, 1, 0]; S.ec.q += 5; const Q = E.ecoleQ({}); assert.deepEqual([Q.eco, Q.l, Q.mot], ['L', l, mot]); assert.equal(tri(Q), touches, `${mot} pour la lettre ${l}`);
    assert.ok(!Q.lit.includes('é'), 'un accent qui n’est pas à écrire ne se montre pas'); E.ecoleNote(Q, true); S.lt[l] = [4, E.dayIdx() + 5, 4, 0, 0, 4, 0];
  }
  // 2. un mot du décor : « île » se demande par sa première lettre, i ; le clavier : i, l, e
  { const Q = E.ecoleQ({ w: ['île', '🏝️'] }); assert.deepEqual([Q.eco, Q.rep, Q.vrai, Q.mot], ['L', 'i', 'î', 'île']); assert.equal(tri(Q), 'eil'); }
  // 3. une syllabe : les lettres du mot qui la porte ; un petit mot : ses lettres ; le « é » à écrire a sa propre touche (rangée des accents), pas le « e »
  w = monde({ age: 5 }); E = w.E; S = toutSu(w, 1, { syllabes: 80 }); const vus = { S: 0, M: 0, é: 0 };
  for (let i = 0; i < 400; i++) {
    const Q = E.ecoleQ({}); if (Q.eco === 'L') { E.ecoleNote(Q, true); continue; } vus[Q.eco]++;
    const mot = new Set([...Q.mot].filter(c => !Q.rep.includes(c)).map(c => E.ecoNu(c))), attendu = new Set([...Q.rep].filter(c => ALPHABET.includes(c))); for (const c of mot) if (ALPHABET.includes(c)) attendu.add(c);
    assert.equal(tri(Q), [...attendu].sort().join(''), `${Q.eco} « ${Q.rep} » dans ${Q.mot}`);
    if (Q.rep.includes('é')) { vus.é++; assert.ok(!Q.lit.includes('é')); if (![...Q.mot].includes('e')) assert.ok(!Q.lit.includes('e'), `« ${Q.mot} » : pas de touche e à côté du é`); }
    E.ecoleNote(Q, true);
  }
  assert.ok(vus.S > 20 && vus.M > 20 && vus.é > 3, `syllabes, petits mots et accents ont été essayés : ${JSON.stringify(vus)}`);
  // 4. à 6 ans, rien ne change : toutes les lettres rencontrées restent allumées (et au moins quatre touches au tout début)
  w = monde({ age: 6 }); E = w.E; S = E.ecoS(); S.lv = 0; let Q = E.ecoleQ({}); assert.ok(Q.lit.length >= 4, 'au tout début : ' + Q.lit);
  S = toutSu(w, 1, { syllabes: 80 }); Q = E.ecoleQ({}); assert.equal(Q.lit.length, 26, 'à 6 ans, les 26 lettres connues sont allumées');
  // le câblage : la carte de l'école et celle des mots entiers (un enfant de 5 ans monté jusqu'aux mots) éteignent les autres touches, qui ne répondent pas
  assert.match(ecole, /<div class="kb eco\$\{ecoJuste\(\)\?' mot':''\} wait" id="aKb">/); assert.match(ecole, /if\(!b\|\|b\.disabled\|\|b\.classList\.contains\('eteinte'\)\)return/); assert.match(ecole, /if\(i<0\|\|!lit\.has\(k\)&&!acc\.includes\(k\)\)return/);
  assert.match(clavier, /const juste=AGE\(\)<=5&&!first\?new Set\(cells\.filter\(c=>!c\.fixed\)\.map\(c=>c\.ch\)\):null/);
  assert.match(clavier, /class="key\$\{juste&&!juste\.has\(c\)\?' eteinte':''\}"/); assert.match(clavier, /filter\(c=>ri<3\|\|!juste\|\|juste\.has\(c\)\)/); assert.match(clavier, /if\(juste&&!juste\.has\(k\)\)return;/);
  assert.match(lis('head.html'), /\.kb \.key\.eteinte\{[^}]*pointer-events:none\}/);
});

test('à 6 ans : une lettre est d’abord demandée par son son ; trouvée, elle est sue sans être apprise ; ratée, elle est montrée', () => {
  const w = monde({ age: 6 }), { E } = w, S = E.ecoS(), types = [];
  assert.equal(E.spLv(), 1, 'à 6 ans on commence à l’étape des syllabes : les lettres d’abord, tant qu’il en manque');
  let Q = E.ecoleQ({}); assert.deepEqual([Q.eco, Q.l, Q.type, Q.montre], ['L', 'a', 2, false]);
  const ev = E.ecoleNote(Q, true); assert.equal(ev.sue, 'a'); assert.equal(S.lt.a[0], 3);
  Q = E.ecoleQ({}); assert.deepEqual([Q.l, Q.type], ['e', 2]); E.ecoleNote(Q, false); assert.equal(S.lt.e[0], 0);
  jouer(w, { jours: 1, parJour: 30, sait: Q => { types.push(Q.eco === 'L' ? Q.l + Q.type : Q.eco); return true; } });
  assert.ok(types.includes('e1'), 'la lettre ratée est ensuite montrée'); assert.ok(types.indexOf('e1') < types.indexOf('e2'));
  assert.ok(E.ecoSues().length >= 9, `un enfant qui sait ses lettres n’est pas freiné : ${E.ecoSues().length} lettres sues le premier jour`);
  assert.ok(types.includes('S'), 'et les syllabes commencent le jour même');
});

test('anciennes sauvegardes : les « premières lettres » déjà réussies comptent, rien n’est effacé ; les enfants des mots entiers ne voient rien changer', () => {
  const pl = { lune: [3, 0], lapin: [2, 0], moto: [1, 0], robot: [0, 3], avion: [4, 1], île: [2, 0], 'étoile': [5, 0] }, copie = JSON.stringify(pl);
  const w = monde({ age: 5, sp: { lv: 0, ok: {}, err: {}, pl, sy: { moto: [2, 1] } } }), { E } = w, S = E.ecoS();
  assert.deepEqual(Object.keys(S.lt).sort().join(''), 'aeil', 'a, e, i, l : au moins deux réussites, peu d’erreurs');
  assert.ok(Object.values(S.lt).every(x => x[0] === 2), 'connues, à vérifier'); assert.equal(JSON.stringify(S.pl), copie); assert.deepEqual(J(S.sy.moto), [2, 1]);
  const Q = E.ecoleQ({}); assert.ok('aeil'.includes(Q.l) && Q.type !== 1, 'une lettre déjà réussie est vérifiée, pas réapprise');
  E.ecoS(); assert.equal(Object.keys(S.lt).length, 4, 'la reprise ne se fait qu’une fois');
  // 5 ans, aux « syllabes » d'avant (des mots entiers) : on reprend par les lettres, une seule fois ; à 6 ans on reste aux syllabes
  const c = monde({ age: 5, sp: { lv: 1, ok: {}, err: {} } }); assert.ok(c.E.ecoleOn()); assert.equal(c.E.spLv(), 0, 'à 5 ans : retour aux lettres');
  c.SAVE.sp.lv = 1; assert.ok(c.E.ecoleOn()); assert.equal(c.E.spLv(), 1, 'si les parents remettent « Syllabes », on n’y touche plus');
  const d6 = monde({ age: 6, sp: { lv: 1, ok: {}, err: {} } }); d6.E.ecoS(); assert.equal(d6.E.spLv(), 1);
  // 8 ans, mots entiers : l'école des lettres ne s'ouvre pas et n'écrit rien
  const g = monde({ age: 8 }); assert.equal(g.E.spLv(), 2); assert.ok(!g.E.ecoleOn()); assert.equal(g.SAVE.sp.lt, undefined); assert.equal(g.SAVE.sp.ec, undefined);
});

test('les mots du décor (légumes de la serre…) servent quand l’enfant le peut, jamais quand leur début est trompeur', () => {
  const w = monde({ age: 5 }), { E } = w, S = toutSu(w, 0);
  let Q = E.ecoleQ({ w: ['tomate', '🍅'] }); assert.deepEqual([Q.eco, Q.l, Q.type, Q.mot, Q.emo, Q.apres], ['L', 't', 3, 'tomate', '🍅', 'omate']);
  assert.match(E.ecoTexte(Q).dit, /Par quelle lettre commence le mot : tomate \?/);
  Q = E.ecoleQ({ w: ['île', '🏝️'] }); assert.deepEqual([Q.l, Q.rep, Q.vrai, Q.type], ['i', 'i', 'î', 3], 'île → i, la touche sans accent'); assert.match(E.ecoTexte(Q).bravo, /avec un petit accent/);
  for (const mot of ['oignon', 'épinard', 'haricot', 'chou', 'cerise', 'girafe', 'ours', 'ange', 'orange jus', 'kiwi', 'quille', 'wagon', 'yaourt', 'xylophone', 'eau', 'œuf', 'août', 'photo'])
    for (let k = 0; k < 4; k++) { Q = E.ecoleQ({ w: [mot, '❓'] }); assert.notEqual(Q.mot, mot, `« ${mot} » ne doit pas servir pour sa première lettre`); }
  Q = E.ecoleQ({ w: ['carotte', '🥕'] }); assert.notEqual(Q.mot, 'carotte', 'k et q sont là : le son « queue » ne dit plus quelle lettre');
  delete S.lt.k; delete S.lt.q; S.ec.nl = [E.dayIdx(), 9];
  Q = E.ecoleQ({ w: ['carotte', '🥕'] }); assert.deepEqual([Q.l, Q.type, Q.mot], ['c', 3, 'carotte']);
  // un mot choisi par le moteur des mots entiers (il porte un niveau) n'est pas un mot du décor
  Q = E.ecoleQ({ w: Object.assign(['tomate', '🍅'], { lv: 2 }) }); assert.notEqual(Q.mot + Q.type, 'tomate3');
  // une lettre encore en apprentissage passe avant le décor
  S.lt.s = [1, E.dayIdx(), 1, 0, 0, 1, 0]; Q = E.ecoleQ({ w: ['tomate', '🍅'] }); assert.deepEqual([Q.l, Q.type], ['s', 2]);
  // étape des syllabes : la première syllabe du légume
  const v = monde({ age: 5 }); toutSu(v, 1, { syllabes: 30 });
  for (let k = 0; k < 8; k++) { Q = v.E.ecoleQ({ w: ['carotte', '🥕', 'ca|rot|te'] }); assert.deepEqual([Q.eco, Q.syl, Q.mot, Q.apres, Q.rep], ['S', 'ca', 'carotte', 'rotte', 'ca']); }
  for (let k = 0; k < 8; k++) { Q = v.E.ecoleQ({ w: ['poireau', '🥬'] }); assert.notEqual(Q.mot, 'poireau'); assert.ok(Q.eco === 'S' || Q.eco === 'M'); }
});

test('espace parents : cocher une lettre déjà connue la fait vérifier au lieu de l’apprendre ; la décocher la fait réapprendre, sans rien effacer', () => {
  const w = monde({ age: 5 }), { E } = w, S = E.ecoS();
  E.ecoMarque('m', true); assert.equal(S.lt.m[0], 2); E.ecoMarque('1', true); E.ecoMarque('é', true); assert.deepEqual(Object.keys(S.lt), ['m']);
  let Q = E.ecoleQ({}); assert.deepEqual([Q.l, Q.type, Q.montre], ['m', 2, false]); assert.match(E.ecoTexte(Q).dit, /^Trouve la lettre qui fait meuh, comme dans moto\./);
  assert.equal(E.ecoleNote(Q, true).sue, 'm'); assert.equal(S.lt.m[0], 3);
  E.ecoMarque('m', false); assert.deepEqual([S.lt.m[0], S.lt.m[5]], [0, 1], 'à réapprendre, la réussite reste comptée');
  S.ec.q += 3; Q = E.ecoleQ({}); assert.deepEqual([Q.l, Q.type, Q.montre], ['m', 1, true]);
  const html = E.ecoParents(); assert.equal((html.match(/class="seg let/g) || []).length, 26); assert.match(html, /data-e="a"/); assert.match(html, /L’école des lettres/);
  assert.ok(E.ecoRapport().join('\n').includes('Lettres en cours : M')); assert.match(E.ecoTuiles(), /lettres sues/);
  for (const t of [html, E.ecoRapport().join('\n'), E.ecoTuiles()]) assert.ok(!/undefined|NaN|null/.test(t), t);
});

test('ce que dit Bip : le nom de la lettre, son son, son mot ; une seule façon de comprendre la question', () => {
  const { E } = monde();
  for (const l of ALPHABET) for (const k of E.ECO_L[l]) for (const type of [1, 2, 3]) for (const indice of [true, false]) {
    if (type === 3 && k.p) continue;
    const Q = { eco: 'L', type, l, mot: k.mot, emo: k.emo, p: k.p, rep: l, vrai: k.mot[k.p], indice }, T = E.ecoTexte(Q);
    for (const c of ['ligne', 'dit', 'bravo', 'aide', 'aideTxt', 'modele']) { assert.equal(typeof T[c], 'string'); assert.ok(T[c].length > 2 && !/undefined|null|NaN/.test(T[c]), `${l} ${type} ${c} : ${T[c]}`); }
    assert.ok(T.dit.includes(k.mot), T.dit); assert.equal(T.modele, `${l.toUpperCase()} ${l}`); assert.ok(T.aide.includes(E.NOM_LETTRE[l]));
    if (type === 1) assert.ok(T.dit.startsWith(`Voici la lettre ${E.NOM_LETTRE[l]}.`), T.dit);
    if (type === 2) {
      if ('aeiouhxyw'.includes(l)) assert.ok(T.dit.startsWith(`Trouve la lettre ${E.NOM_LETTRE[l]}, comme dans`), T.dit);       // demandées par leur nom
      else if ('ckq'.includes(l)) assert.ok(T.dit.includes(E.NOM_LETTRE[l]) && T.dit.includes('fait queue'), `c, k et q font le même son : il faut aussi le nom (${T.dit})`);
      else assert.ok(T.dit.startsWith(`Trouve la lettre qui fait ${E.SON_LETTRE[l]}, comme dans`), T.dit);
    }
  }
  assert.match(E.ecoTexte({ eco: 'L', type: 1, l: 'h', mot: 'hibou', p: 0, vrai: 'h' }).dit, /ne fait pas de bruit/);
  assert.match(E.ecoTexte({ eco: 'L', type: 3, l: 'm', mot: 'mouton', p: 0, vrai: 'm', indice: true }).dit, /^Écoute bien : mouton\. Au début, on entend meuh\./);
  assert.match(E.ecoTexte({ eco: 'L', type: 3, l: 'm', mot: 'mouton', p: 0, vrai: 'm', indice: false }).dit, /^Par quelle lettre commence le mot : mouton \?/);
  for (const s of Object.keys(E.ECO_S)) for (const k of E.ECO_S[s]) for (const montre of [true, false]) {
    const T = E.ecoTexte({ eco: 'S', syl: s, mot: k.mot, rep: s, montre });
    assert.ok(T.dit.includes(`: ${s}.`) && !/undefined|null/.test(T.dit + T.aide + T.bravo), T.dit); assert.equal(T.modele, s);
    if (k.mot !== s) assert.ok(T.dit.includes(`Comme au début de ${k.mot}.`), T.dit); else assert.ok(!T.dit.includes('Comme au début'), T.dit);
  }
  const T = E.ecoTexte({ eco: 'M', mot: 'moto', rep: 'moto', syls: ['mo', 'to'] }); assert.equal(T.dit, 'Écris le mot : moto.'); assert.equal(T.modele, 'mo to'); assert.match(T.aide, /mo, to/);
});

test('le jeu passe bien par l’école des lettres : toute question de mots des plus jeunes, et après une erreur seule la bonne touche répond', () => {
  const q = clavier.slice(clavier.indexOf('function askQ('), clavier.indexOf('function askShell('));
  assert.ok(q.indexOf("if(kind==='m')return askMath(o)") < q.indexOf('if(ecoleOn())return askEcole(o)'), 'le calcul n’est pas concerné');
  assert.ok(q.indexOf('if(ecoleOn())return askEcole(o)') < q.indexOf("if(kind==='fr')"), 'même une question du carnet de français devient une question de lettres');
  assert.ok(q.indexOf('if(ecoleOn())return askEcole(o)') < q.indexOf('askSpell(o)'));
  assert.match(ui, /function spNext\(easy\)\{\n if\(ecoleOn\(\)\)return null;/, 'le moteur des mots entiers ne tire pas de mot pour un enfant de l’école des lettres');
  assert.match(ecole, /if\(S\.aide&&k!==cells\[i\]\.ch\)\{SFX\.boing\(\);return\}/, 'avec l’aide, une autre touche ne compte pas');
  assert.match(ecole, /S\.tries\+\+;[\s\S]{0,400}S\.aide=true/, 'l’aide arrive dès la première erreur');
  assert.match(ecole, /class="key\$\{lit\.has\(c\)\?'':' eteinte'\}"/, 'les lettres pas encore rencontrées sont éteintes');
  const build = readFileSync(new URL('../build.sh', import.meta.url), 'utf8');
  assert.ok(build.indexOf('src/g3k_clavier.js') < build.indexOf('src/f0_lettres.js') && build.indexOf('src/f0_lettres.js') < build.indexOf('src/g4_loop.js'));
});
