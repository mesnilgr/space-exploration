// Le carnet de français (src/f1_francais.js), sans navigateur : chaque notion, chaque marche, des centaines de tirages, et les listes relues une à une.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
const lis = f => readFileSync(new URL('../src/' + f, import.meta.url), 'utf8');
const edu = lis('edu.js'), clavier = lis('g3k_clavier.js');
const KB = new Set(clavier.match(/const KB_ROWS=\[([^\]]+)\]/)[1].replace(/[',]/g, ''));
const API = ';({FRA,FRA_GEN,FRA_NOM,FRA_NIV,FRA_ENVERS,FRA_TROUS,FRA_DICTEES,FRA_NOMS,FRA_PLURIELS,FRA_REGLES,FRA_CACHES,FRA_FAMILLES,FRA_NOMBRES,FRA_RACINES,FRA_OUTILS,FRA_JUMEAUX,FRA_HIER,FRA_VERBES,FRA_FUTURS,FRA_CONTRAIRES,FRA_OPPOSES,FRA_PREFIXES,fraCache,fraCases,fraBut,fraQ,fraDictee,fraOuvre,fraOuverts,fraAuto,fraResult,fraI,fraS,fraAge})';
function monde({ age = 8, graine = 1, jour = '2027-01-21' } = {}) {
  let x = graine; const R = Object.create(Math); R.random = () => { x = (x * 1664525 + 1013904223) % 4294967296; return x / 4294967296; };
  const SAVE = {}, toasts = []; let sauve = 0;
  const E = vm.runInNewContext(edu.slice(0, edu.indexOf('function mOptions')) + lis('f1_francais.js') + API,
    { SAVE, AGE: () => age, today: () => jour, save: () => { sauve++; }, toast: t => toasts.push(t), jeuTest() { }, Math: R, console, setTimeout: f => f() });
  return { E, SAVE, toasts, sauves: () => sauve, age: a => { age = a; } };
}
const lettres = t => [...t.toLowerCase()].filter(c => /[a-zàâäéèêëîïôöùûüçœ]/.test(c));
const tapable = (t, ou) => { for (const c of t.toLowerCase().replace(/'/g, '’')) assert.ok(KB.has(c) || ' ’-.!?'.includes(c), `${ou} : « ${c} » ne se tape pas et n’est pas écrit d’avance (${t})`); };
const J = x => JSON.parse(JSON.stringify(x));

test('sept notions, six marches chacune, des questions qui se tapent au clavier du jeu', () => {
  const { E } = monde();
  assert.deepEqual([...E.FRA], ['envers', 'phrase', 'pluriel', 'savant', 'jumeaux', 'temps', 'contraire']);
  for (const id of E.FRA) {
    assert.equal(E.FRA_NIV[id].length, 6, id); assert.ok(E.FRA_NOM[id][0] && E.FRA_NOM[id][1].length > 5, id);
    for (let lv = 0; lv < 6; lv++) {
      const vues = new Set();
      for (let k = 0; k < 400; k++) {
        const F = E.FRA_GEN[id](lv), ou = `${id} marche ${lv} « ${F.txt} » → ${F.rep}`;
        for (const c of ['txt', 'say', 'rep', 'full', 'aide']) { assert.equal(typeof F[c], 'string', `${ou} : ${c}`); assert.ok(F[c].trim().length > 0, `${ou} : ${c} vide`); }
        assert.ok(!/undefined|NaN|null|\[object/.test(JSON.stringify(F)), ou + ' : une valeur ratée');
        assert.ok(!/＿/.test(F.say + F.full + F.aide + F.rep), ou + ' : un trou dans ce qui est dit');
        assert.ok((F.txt.match(/＿/g) || []).length <= 1, ou + ' : un seul trou à l’écran');
        tapable(F.rep, ou); const L = lettres(F.rep);
        assert.ok(L.length >= 1 && F.rep.length <= 28, `${ou} : réponse trop longue (${F.rep.length})`); assert.ok(F.long || L.length <= 13, `${ou} : trop de lettres pour une question courte`);
        assert.ok(F.say.length >= 15 && F.say.length <= 190, `${ou} : phrase dite de ${F.say.length} caractères`); assert.ok(F.txt.length <= 64, `${ou} : consigne de ${F.txt.length} caractères`);
        assert.match(F.say, /[.!?]$/, ou + ' : ' + F.say); assert.match(F.full, /[.!?]$/, ou + ' : ' + F.full); assert.match(F.aide, /[.!?]$/, ou + ' : ' + F.aide);
        assert.ok(!/ {2}|\.\.| ,|,,| \./.test(F.say + ' ' + F.full + ' ' + F.aide), `${ou} : ponctuation (${F.say} | ${F.full} | ${F.aide})`);
        if (F.choix) { assert.ok(F.choix.length >= 2 && F.choix.length <= 3, ou); assert.ok([...F.choix].some(c => c.toLowerCase() === F.rep.toLowerCase()), `${ou} : la réponse n’est pas sur une étiquette (${[...F.choix]})`);
          for (const c of F.choix) tapable(c, ou); assert.equal(new Set(F.choix).size, F.choix.length, ou);
          const longs = new Set([...F.choix].map(c => c.length)); if (longs.size > 1) assert.equal(F.cases, Math.max(...longs), `${ou} : le nombre de cases ne doit pas trahir la réponse`); }
        if (F.cases) { assert.ok(F.choix, ou + ' : des cases libres seulement avec des étiquettes'); assert.ok(L.length === F.rep.length && F.rep.length <= F.cases, ou); }
        if (F.legende) { assert.ok(F.legende.length >= 2 && F.legende.length <= 3, ou); for (const l of F.legende) assert.match(l, /^[a-zéèêô]+ = [A-Za-zéèêàç’ ]+$/, ou); }
        if (F.donne) assert.ok(F.donne < L.length, ou);
        if (F.modele) tapable(F.modele, ou);
        vues.add(F.txt + (F.modele || '') + '→' + F.rep);
      }
      assert.ok(vues.size >= 8, `${id} marche ${lv} : seulement ${vues.size} questions différentes`);
    }
  }
});

test('les cases : une par lettre, la ponctuation déjà écrite, les majuscules, les étiquettes de longueurs différentes', () => {
  const { E } = monde();
  const C = J(E.fraCases({ rep: 'Où est passée la Lune ?' }));
  assert.equal(C.length, 23); assert.equal(C.filter(c => c.fixed).map(c => c.ch).join(''), '     ?'); assert.deepEqual(C.filter(c => c.maj).map(c => c.ch), ['o', 'l']);
  assert.equal(E.fraBut({ rep: 'Où est passée la Lune ?' }), 'où est passée la lune ?'); assert.equal(C.map(c => c.fixed ? c.v : c.ch).join(''), 'où est passée la lune ?');
  assert.equal(E.fraBut({ rep: "C'est" }), 'c’est'); assert.deepEqual(J(E.fraCases({ rep: 'c’est' })).map(c => !!c.fixed), [false, true, false, false, false]);
  // deux étiquettes de longueurs différentes (et / est) : toujours autant de cases, que la réponse soit courte ou longue
  for (const rep of ['et', 'Est']) { const L = J(E.fraCases({ rep, cases: 3, choix: ['et', 'est'] })); assert.equal(L.length, 3); assert.ok(L.every(c => !c.fixed && c.v === '')); assert.equal(!!L[0].maj, rep === 'Est'); assert.equal(E.fraBut({ rep, cases: 3 }), rep.toLowerCase()); }
  // la première lettre offerte
  const D = J(E.fraCases({ rep: 'petit', donne: 1 })); assert.deepEqual(D.map(c => c.v), ['p', '', '', '', '']); assert.ok(D[0].lock && D[0].given);
  assert.equal(E.fraCache('Bip a un sabre.', 'a'), 'Bip ＿ un sabre.'); assert.equal(E.fraCache('La Lune brille.', 'la'), '＿ Lune brille.'); assert.equal(E.fraCache('Aube a faim.', 'a'), 'Aube ＿ faim.');
});

test('les mots à l’endroit : le bon nombre de lettres à chaque marche, jamais un mot qui se lit pareil dans les deux sens', () => {
  const { E } = monde({ graine: 3 }); const tous = new Set();
  J(E.FRA_ENVERS).forEach((L, lv) => { assert.ok(L.length >= 12, 'marche ' + lv);
    for (const w of L) { assert.ok(!tous.has(w), w + ' en double'); tous.add(w); assert.notEqual([...w].reverse().join(''), w, w + ' se lit pareil dans les deux sens'); assert.match(w, /^[a-zàâéèêëîïôùûç]+$/, w);
      assert.ok([w.length === 2, w.length === 3, w.length === 4, w.length === 5, w.length >= 6 && w.length <= 7, w.length >= 8 && w.length <= 10][lv], `${w} : ${w.length} lettres à la marche ${lv}`); } });
  for (let lv = 0; lv < 6; lv++) for (let k = 0; k < 60; k++) { const F = E.FRA_GEN.envers(lv); assert.equal([...F.modele].reverse().join(''), F.rep); assert.ok(lv > 1 || F.say.includes(F.rep), 'les plus jeunes entendent le mot'); assert.ok(lv <= 1 || !F.say.includes(F.rep), 'les grands le lisent'); assert.ok(F.aide.includes(F.rep)); }
});

test('la dictée : le mot caché est bien un mot entier de la phrase, les phrases tiennent sur la carte', () => {
  const { E } = monde({ graine: 5 });
  for (const [L, noms] of [[J(E.FRA_TROUS), 'dictée'], [J(E.FRA_OUTILS), 'mots jumeaux']]) L.forEach((items, lv) => { assert.ok(items.length >= 10, `${noms} marche ${lv}`);
    for (const [ph, mot] of items) { const t = E.fraCache(ph, mot); assert.equal((t.match(/＿/g) || []).length, 1, `${ph} / ${mot}`); assert.equal(t.replace('＿', mot).toLowerCase(), ph.toLowerCase(), ph); assert.match(ph, /^[A-ZÀÉ].*[.!?]$/, ph); assert.ok(mot.length <= (lv ? 5 : 2), `${mot} : trop long pour la marche ${lv}`); assert.ok(lv || /^[a-z]+$/.test(mot), mot + ' : pas d’accent pour les plus jeunes'); } });
  J(E.FRA_DICTEES).forEach((L, i) => { assert.ok(L.length >= 12, 'dictées marche ' + (i + 2)); assert.equal(new Set(L).size, L.length);
    for (const ph of L) { assert.match(ph, /^[A-ZÀÉÔ].*[.!?]$/, ph); assert.ok(ph.length <= 28, `${ph} : ${ph.length} caractères`); const mots = ph.replace(/[.!?]/g, '').trim().split(' ').length; assert.ok(mots >= 3 && mots <= (i ? 6 : 4), `${ph} : ${mots} mots à la marche ${i + 2}`); tapable(ph, ph); } });
  for (let lv = 2; lv < 6; lv++) { const F = E.FRA_GEN.phrase(lv); assert.equal(F.long, true); assert.equal(F.rep, F.full); assert.ok(F.say.endsWith(F.rep)); assert.match(F.aide, /mot par mot : [^.]+, [^.]+\./); }
  for (let lv = 0; lv < 2; lv++) for (let k = 0; k < 40; k++) { const F = E.FRA_GEN.phrase(lv); assert.ok(F.txt.includes('＿') && !F.long); assert.equal(F.txt.replace('＿', F.rep), F.full); }
});

test('la phrase du jour (fraDictee) : un mot aux deux premières marches, la phrase ensuite, et jamais une carte impossible', () => {
  const dictees = E => new Set([...E.FRA_TROUS.flat().map(x => x[0]), ...E.FRA_DICTEES.flat()]);
  for (const [ph, mot, court, dernier] of [['J’ai trouvé une planète.', 'planète', 'une', 'planète'], ['Mars est rouge.', 'Mars', 'est', 'Mars'], ["Bip a vu l'aurore.", undefined, 'a', 'vu'], ['Où est la comète ?', 'comète', 'où', 'comète']]) {
    const propre = ph.replace(/'/g, '’');
    for (let n = 0; n < 6; n++) {
      const { E } = monde({ age: 11 }); E.fraI('phrase').n = n; const F = E.fraDictee(ph, mot), ou = `« ${ph} » marche ${n}`;
      assert.equal(F.fra, 'phrase', ou); assert.equal(F.lv, n, ou); assert.equal(F.full, propre, ou); tapable(F.rep, ou);
      assert.ok(!/＿/.test(F.say + F.full + F.aide + F.rep), ou); assert.ok(!/undefined|null/.test(JSON.stringify(F)), ou + ' : ' + JSON.stringify(F));
      assert.match(F.say, /[.!?]$/, ou); assert.match(F.aide, /[.!?]$/, ou); assert.ok(!/ {2}|\.\.| ,|,,| \./.test(F.say + ' ' + F.aide), `${ou} : ponctuation (${F.say} | ${F.aide})`);
      if (n <= 1) { const m = n === 0 ? court : dernier;
        assert.equal(F.rep.toLowerCase(), m.toLowerCase(), `${ou} : le mot à écrire`); assert.equal((F.txt.match(/＿/g) || []).length, 1, ou + ' : ' + F.txt);
        assert.equal(F.txt.replace('＿', F.rep), propre, ou + ' : le trou remis donne la phrase'); assert.ok(!F.long, ou);
      } else { assert.equal(F.rep, propre, ou); assert.equal(F.long, true, ou); assert.equal(E.fraBut(F), propre.toLowerCase(), ou);
        const C = E.fraCases(F); assert.equal(C.length, propre.length, ou); assert.ok(C.every(c => c.fixed ? ' ’-.!?,'.includes(c.ch) : KB.has(c.ch)), ou + ' : une case qui ne se tape pas'); }
      // la progression est celle de la dictée de Bip : trois réussites de suite font monter d’une marche
      if (n < 5) { for (let k = 0; k < 3; k++) E.fraResult(E.fraDictee(ph, mot), true); assert.equal(E.fraI('phrase').n, n + 1, ou + ' : trois réussites'); }
    }
  }
  // ce qui ne peut pas se taper ou ne tient pas sur la carte rend une dictée des listes
  for (const mauvaise of ['', 'Bip', 'Une phrase beaucoup trop longue pour tenir sur la carte.', 'Le Größe est là.', 'Sans point final', 'Bip a 3 amis.', null, undefined]) {
    for (const n of [0, 2, 4]) { const { E } = monde({ age: 11 }); E.fraI('phrase').n = n; const F = E.fraDictee(mauvaise, 'amis');
      assert.equal(F.fra, 'phrase'); assert.ok(dictees(E).has(F.full), `« ${mauvaise} » marche ${n} : ${F.full} ne vient pas des listes`); }
  }
});

test('le pluriel : chaque mot suit la règle qu’on lui donne en aide', () => {
  const { E } = monde({ graine: 7 }), R = J(E.FRA_REGLES), SEPT = ['bijou', 'caillou', 'chou', 'genou', 'hibou', 'joujou', 'pou'];
  const regle = { s: s => s + 's', inv: s => s, eau: s => s + 'x', al: s => s.slice(0, -2) + 'aux', eu: s => s + 'x', ou: s => s + 's', oux: s => s + 'x', als: s => s + 's', ail: s => s + 's', aux: s => s.slice(0, -3) + 'aux', eus: s => s + 's', aus: s => s + 's' };
  const fin = { s: /[^sxz]$/, inv: /[sxz]$/, eau: /eau$/, al: /al$/, eu: /eu$/, ou: /ou$/, oux: /ou$/, als: /al$/, ail: /ail$/, aux: /ail$/, eus: /eu$/, aus: /au$/ };
  const vus = new Set();
  J(E.FRA_PLURIELS).forEach((L, lv) => { if (lv < 2) return assert.equal(L, null); assert.ok(L.length >= 16, 'marche ' + lv);
    for (const [sing, plur, r] of L) { assert.ok(R[r], `${sing} : règle « ${r} » inconnue`); assert.ok(!vus.has(sing), sing + ' en double'); vus.add(sing);
      const nom = sing.replace(/^une? /, '');
      if (regle[r]) { assert.match(nom, fin[r], `${sing} : ne finit pas comme le dit sa règle`); assert.equal(plur, regle[r](nom), `${sing} → ${plur} ne suit pas la règle « ${r} »`); if (r === 'oux') assert.ok(SEPT.includes(nom), nom); if (r === 'ou') assert.ok(!SEPT.includes(nom), nom); }
      else if (r === 'grp') { const a = nom.split(' '), b = plur.split(' '); assert.equal(a.length, 2, sing); assert.equal(b.length, 2, plur); for (const i of [0, 1]) { assert.notEqual(a[i], b[i], `${sing} : « ${a[i]} » doit changer au pluriel`); assert.match(b[i], /[sx]$/, plur); } }
      else assert.equal(r, 'irr', sing); } });
  for (const [n, e, g] of J(E.FRA_NOMS)) { assert.match(n, /[^sxz]$/, n); assert.ok(e && (g === 'm' || g === 'f'), n); }
  for (let k = 0; k < 200; k++) { const F = E.FRA_GEN.pluriel(0); assert.ok(['un', 'une', 'des'].includes(F.rep)); const n = [...F.txt].filter(c => c === [...F.txt][0]).length; assert.equal(F.rep === 'des', n === 3, `${F.txt} → ${F.rep}`); assert.equal(F.rep === 'des', /s$/.test(F.txt), F.txt);
    const G = E.FRA_GEN.pluriel(1); assert.match(G.rep, /s$/); assert.ok(G.txt.includes(G.rep.slice(0, -1) + '  →'), G.txt); }
});

test('les mots savants : le petit mot est bien caché dans le grand, les morceaux collés font le mot', () => {
  const { E } = monde({ graine: 9 });
  const [debut, finL] = J(E.FRA_CACHES); assert.ok(debut.length >= 12 && finL.length >= 12);
  for (const [grand, petit, indice] of debut) { assert.ok(grand.startsWith(petit) && grand.length > petit.length, `${petit} n’est pas au début de ${grand}`); assert.ok(indice.length > 8, grand); assert.ok(petit.length <= 6, petit); }
  for (const [grand, petit] of finL) assert.ok(grand.endsWith(petit) && grand.length > petit.length, `${petit} n’est pas à la fin de ${grand}`);
  for (const [ph, mot] of J(E.FRA_FAMILLES)) { assert.equal((ph.match(/＿/g) || []).length, 1, ph); assert.match(ph, /＿\.$/, ph); assert.ok(mot.length >= 3 && mot.length <= 7, mot); }
  const NB = { deux: ['bi', 'duo'], trois: ['tri'], quatre: ['quadri', 'quadru'], cinq: ['penta'], six: ['hexa'], huit: ['octo'], dix: ['déca'], mille: ['kilo'] };
  for (const [ph, mot, sens] of J(E.FRA_NOMBRES)) { assert.equal((ph.match(/＿/g) || []).length, 1, ph); assert.ok(NB[mot], mot); const m = sens.match(/^(\S+) veut dire (\S+)$/); assert.ok(m, sens); assert.equal(m[2], mot, sens); assert.ok(NB[mot].includes(m[1]), sens); assert.ok(ph.toLowerCase().includes(m[1]), `${ph} : le morceau « ${m[1]} » n’est pas dans la phrase`); }
  const sensDe = new Map();
  let collables = 0;
  for (const [mot, a, b, def] of J(E.FRA_RACINES)) { if (a[0] + b[0] === mot) collables++; else assert.equal(mot, 'télescope', `${a[0]} + ${b[0]} ne fait pas ${mot}`); assert.ok(mot.includes(a[0]) || mot.includes(b[0]), mot); assert.ok(def.length > 8 && !def.toLowerCase().includes(mot), def);
    for (const [r, s] of [a, b]) { if (sensDe.has(r)) assert.equal(sensDe.get(r), s, `« ${r} » a deux sens différents`); sensDe.set(r, s); } }
  assert.ok(J(E.FRA_RACINES).length >= 16 && collables >= 16);
  for (let k = 0; k < 300; k++) { const F = E.FRA_GEN.savant(5), leg = new Map([...F.legende].map(l => l.split(' = ')));
    assert.equal(leg.size, 3, 'trois étiquettes différentes'); const m = F.txt.match(/^Dans (\S+), « (\S+) » veut dire ＿\.$/);
    if (m) { assert.equal(leg.get(m[2]), F.rep, F.txt); assert.ok(m[1].includes(m[2]), `${F.txt} : le morceau ne se voit pas dans le mot`); } else { const R = J(E.FRA_RACINES).find(r => r[0] === F.rep); assert.ok(R && leg.has(R[1][0]) && leg.has(R[2][0]), F.txt + ' : les deux bons morceaux sont sur les étiquettes'); assert.equal(R[1][0] + R[2][0], F.rep, 'on ne fait coller que ce qui se colle'); }
    const G = E.FRA_GEN.savant(4), R4 = J(E.FRA_RACINES).find(r => r[0] === G.rep); assert.deepEqual([...G.legende], [`${R4[1][0]} = ${R4[1][1]}`, `${R4[2][0]} = ${R4[2][1]}`]); assert.equal(R4[1][0] + R4[2][0], G.rep); assert.notEqual(G.rep, 'télescope'); }
});

test('les mots jumeaux : chaque phrase a un seul trou, la bonne réponse est l’un des deux jumeaux, et chacun revient assez souvent', () => {
  const { E } = monde({ graine: 11 });
  J(E.FRA_JUMEAUX).forEach((L, lv) => { if (lv < 2) return assert.equal(L, null); assert.ok(L.length >= 2, 'marche ' + lv);
    for (const Jm of L) { assert.equal(Jm.c.length, 2); assert.ok(Jm.aide.length > 20, Jm.c.join('/')); assert.ok(Jm.p.length >= 8, Jm.c.join('/')); const n = [0, 0];
      assert.equal(new Set(Jm.p.map(x => x[0])).size, Jm.p.length, Jm.c.join('/') + ' : une phrase en double');
      for (const [ph, mot] of Jm.p) { assert.equal((ph.match(/＿/g) || []).length, 1, ph); assert.ok(Jm.c.includes(mot), `${ph} : ${mot}`); n[Jm.c.indexOf(mot)]++; assert.match(ph, /[.!?]$/, ph); assert.ok(ph.length <= 34, ph); }
      assert.ok(Math.min(...n) >= 3, `${Jm.c.join(' / ')} : ${n.join(' et ')} phrases, il en faut au moins 3 de chaque`); } });
  // la réponse prend une majuscule en début de phrase, et le nombre de cases est le même pour les deux jumeaux
  for (let lv = 2; lv < 6; lv++) for (let k = 0; k < 300; k++) { const F = E.FRA_GEN.jumeaux(lv); assert.equal(/^＿/.test(F.txt), F.rep[0] !== F.rep[0].toLowerCase(), F.txt + ' → ' + F.rep);
    assert.equal(F.full.toLowerCase(), F.txt.replace('＿', F.rep).toLowerCase(), F.txt); assert.ok(F.say.startsWith(F.full), F.say); assert.equal(J(E.fraCases(F)).length, Math.max(...[...F.choix].map(c => c.length)), F.txt); }
});

test('les temps : des verbes bien conjugués, à chaque personne', () => {
  const { E } = monde({ graine: 13 });
  const FIN = { présent: ['e', 'es', 'e', 'ons', 'ez', 'ent'], futur: ['erai', 'eras', 'era', 'erons', 'erez', 'eront'], imparfait: ['ais', 'ais', 'ait', 'ions', 'iez', 'aient'] }, SUJ = ['je', 'tu', 'il', 'nous', 'vous', 'ils'];
  const personne = t => { const m = t.match(/, (j’|je |tu |il |nous |vous |ils |elle |elles )/i); assert.ok(m, t); return m[1].trim() === 'j’' ? 0 : SUJ.indexOf(m[1].trim()); };
  for (const [v, suite, avoir] of J(E.FRA_VERBES)) { assert.match(v, /^[a-zéèê]+er$/, v); assert.ok(!/(g|c|y|i|el|et)er$/.test(v), v + ' : un verbe à piège (manger, lancer, payer, crier, appeler, jeter…)'); assert.ok(suite.length > 3 && (avoir === 0 || avoir === 1), v); }
  assert.deepEqual(J(E.FRA_VERBES).filter(x => !x[2]).map(x => x[0]).sort(), ['arriver', 'entrer', 'monter', 'rester', 'tomber'], 'les verbes qui se conjuguent avec être');
  const FUT = { être: ['serai', 'seras', 'sera', 'serons', 'serez', 'seront'], avoir: ['aurai', 'auras', 'aura', 'aurons', 'aurez', 'auront'], aller: ['irai', 'iras', 'ira', 'irons', 'irez', 'iront'], faire: ['ferai', 'feras', 'fera', 'ferons', 'ferez', 'feront'], voir: ['verrai', 'verras', 'verra', 'verrons', 'verrez', 'verront'], venir: ['viendrai', 'viendras', 'viendra', 'viendrons', 'viendrez', 'viendront'], pouvoir: ['pourrai', 'pourras', 'pourra', 'pourrons', 'pourrez', 'pourront'] };
  assert.deepEqual(J(E.FRA_FUTURS).map(x => x[0]).sort(), Object.keys(FUT).sort());
  const ETRE = ['suis', 'es', 'est', 'sommes', 'êtes', 'sont'], AVOIR = ['ai', 'as', 'a', 'avons', 'avez', 'ont'];
  for (let k = 0; k < 800; k++) {
    let F = E.FRA_GEN.temps(0); assert.ok(['Hier', 'Demain'].includes(F.rep)); assert.equal(F.rep === 'Hier', /(a|ai) (vu|joué|plu|mangé|dormi)/.test(F.txt), F.txt);
    F = E.FRA_GEN.temps(1); assert.equal(F.rep, /^Hier/.test(F.txt) ? 'passé' : /^Demain/.test(F.txt) ? 'futur' : 'présent', F.txt); assert.ok(!/j’ai (arriv|entr|tomb|mont|rest)/.test(F.txt), F.txt + ' : ces verbes se conjuguent avec être');
    F = E.FRA_GEN.temps(2); let p = personne(F.txt), v = F.note.replace('verbe : ', '');
    if (v === 'être') assert.equal(F.rep, ETRE[p], F.txt); else if (v === 'avoir') assert.equal(F.rep, AVOIR[p], F.txt); else assert.equal(F.rep, v.slice(0, -2) + FIN.présent[p], F.txt);
    assert.equal(/j’＿/.test(F.txt), p === 0 && /^[aeiouéèê]/.test(F.rep), F.txt + ' : « je » s’élide devant une voyelle, et seulement là');
    F = E.FRA_GEN.temps(3); p = personne(F.txt); v = F.note.replace('verbe : ', ''); assert.equal(F.rep, v.slice(0, -2) + (/^Demain/.test(F.txt) ? FIN.futur : FIN.imparfait)[p], F.txt); assert.match(F.txt, /^(Demain|Autrefois), /);
    F = E.FRA_GEN.temps(4); p = personne(F.txt); v = F.note.replace('verbe : ', '');
    if (/^Demain/.test(F.txt)) assert.equal(F.rep, FUT[v][p], F.txt); else { assert.match(F.txt, new RegExp(`^Hier, (j’|${SUJ[p]} )${AVOIR[p]} ＿ `), F.txt); assert.equal(F.rep, v.slice(0, -2) + 'é', F.txt); assert.ok(J(E.FRA_VERBES).find(x => x[0] === v)[2], v + ' se conjugue avec être'); }
    F = E.FRA_GEN.temps(5); v = F.note.replace('verbe : ', '');
    if (/^Ce jour-là, il /.test(F.txt)) assert.equal(F.rep, v.slice(0, -2) + 'a'); else if (/^Ce jour-là, ils /.test(F.txt)) assert.equal(F.rep, v.slice(0, -2) + 'èrent');
    else { const m = F.txt.match(/^Hier, (il|elle|ils|elles) (est|sont) ＿ /); assert.ok(m, F.txt); assert.equal(m[2], /s$/.test(m[1]) ? 'sont' : 'est'); assert.equal(F.rep, v.slice(0, -2) + { il: 'é', elle: 'ée', ils: 'és', elles: 'ées' }[m[1]], F.txt); assert.ok(!J(E.FRA_VERBES).find(x => x[0] === v)[2], v + ' se conjugue avec avoir'); }
    for (let lv = 2; lv < 6; lv++) { const G = E.FRA_GEN.temps(lv); assert.equal(G.full, G.txt.replace('＿', G.rep), G.txt); assert.ok(G.say.startsWith(G.full), G.say); }
  }
});

test('les contraires : pas de mot en double, l’intrus n’est jamais un contraire, les préfixes collent', () => {
  const { E } = monde({ graine: 17 });
  const C = J(E.FRA_CONTRAIRES); assert.ok(C.length >= 12);
  for (const [a, b, intrus] of C) { assert.notEqual(a, b); assert.ok(intrus !== a && intrus !== b, a); assert.ok(Math.max(a.length, b.length, intrus.length) <= 7, a); assert.ok(!C.some(x => (x[0] === a && x[1] === intrus) || (x[1] === a && x[0] === intrus) || (x[0] === b && x[1] === intrus) || (x[1] === b && x[0] === intrus)), `${intrus} est le contraire de ${a} ou de ${b} dans la liste`); }
  const vus = new Set();
  J(E.FRA_OPPOSES).forEach((L, lv) => { if (lv < 2) return assert.equal(L, null); assert.ok(L.length >= 16, 'marche ' + lv);
    for (const [mot, rep, pre] of L) { assert.ok(!vus.has(mot), mot + ' en double'); vus.add(mot); assert.notEqual(mot, rep); assert.ok(!/ /.test(mot + rep), mot + ' : un seul mot'); assert.ok(rep.length <= 13, rep);
      if (pre) { assert.ok(E.FRA_PREFIXES[pre], pre); if (pre === 'dis') assert.equal(rep, 'dis' + mot.slice(2)); else assert.equal(rep, pre + mot, `${pre} + ${mot} ne fait pas ${rep}`);
        if (pre === 'im') assert.match(mot, /^[mbp]/, mot); if (pre === 'il') assert.match(mot, /^l/, mot); if (pre === 'ir') assert.match(mot, /^r/, mot); if (pre === 'dés') assert.match(mot, /^[aeiouéh]/, mot); if (pre === 'in') assert.match(mot, /^[^mbplr]/, mot); } } });
  // « d’obéir », « d’heureux », mais « de haut » et « de oui »
  const dits = new Set(); for (let lv = 0; lv < 6; lv++) for (let k = 0; k < 400; k++) dits.add(E.FRA_GEN.contraire(lv).txt.match(/^Le contraire (d’\S+|de \S+) : ＿$/)[1]);
  for (const d of dits) { const m = d.replace(/^d’|^de /, ''); assert.equal(d.startsWith('d’'), /^[aeiouyéèêh]/.test(m) && m !== 'haut' && m !== 'oui', d); }
  assert.ok(dits.has('d’obéir') && dits.has('de haut') && dits.has('d’heureux') && dits.has('de oui'), 'les quatre cas se présentent');
  for (let k = 0; k < 300; k++) { const F = E.FRA_GEN.contraire(0); assert.equal(F.choix.length, 2); assert.ok(F.say.includes(F.choix[0]) && F.say.includes(F.choix[1]), F.say); const G = E.FRA_GEN.contraire(1); assert.equal(G.donne, 1); assert.ok(!G.choix); }
});

test('la progression : à part de l’orthographe, bornée par l’âge, et la notion s’offre une seule fois', () => {
  const w = monde({ age: 8 }), { E, SAVE } = w;
  assert.deepEqual([...E.fraOuverts()], []); assert.equal(E.fraAuto(), null, 'sans notion offerte, Bip ne sort rien du carnet');
  assert.equal(E.fraOuvre('licorne'), false); assert.equal(E.fraOuvre('envers'), true); assert.equal(E.fraOuvre('envers'), false);
  assert.deepEqual([...E.fraOuverts()], ['envers']); assert.equal(SAVE.fra.i.envers.o, '2027-01-21'); assert.deepEqual([...SAVE.fra.ecrits], []);
  assert.equal(E.fraI('envers').n, 2, 'à 8 ans (CE2), on commence une marche en dessous : CE1');
  const F = E.fraQ('envers'); assert.equal(F.fra, 'envers'); assert.equal(F.lv, 2); assert.equal(F.rep.length, 4);
  E.fraResult(F, true); E.fraResult(F, true); assert.equal(E.fraI('envers').n, 2); E.fraResult(F, true);
  assert.equal(E.fraI('envers').n, 3); assert.equal(w.toasts.length, 1); assert.match(w.toasts[0], /Nouveau défi : Cinq lettres/);
  // une question d'une autre marche (posée par un monstre) ne compte pas dans la série
  for (let i = 0; i < 3; i++) E.fraResult({ fra: 'envers', lv: 0 }, true); assert.equal(E.fraI('envers').n, 3);
  const F3 = { fra: 'envers', lv: 3 }; E.fraResult(F3, false); E.fraResult(F3, true); E.fraResult(F3, false); assert.equal(E.fraI('envers').n, 3); E.fraResult(F3, false); assert.equal(E.fraI('envers').n, 2);
  for (let i = 0; i < 30; i++) E.fraResult({ fra: 'envers', lv: E.fraI('envers').n }, true);
  assert.equal(E.fraI('envers').n, 4, 'le plafond de l’âge : CE2 + 1'); assert.equal(SAVE.fra.i.envers.ok, 3 + 3 + 1 + 30); assert.equal(SAVE.fra.i.envers.err, 3);
  const p = monde({ age: 5 }); p.E.fraOuvre('pluriel'); assert.equal(p.E.fraI('pluriel').n, 0); for (let i = 0; i < 6; i++) p.E.fraResult({ fra: 'pluriel', lv: 0 }, false); assert.equal(p.E.fraI('pluriel').n, 0);
  for (let i = 0; i < 9; i++) p.E.fraResult({ fra: 'pluriel', lv: p.E.fraI('pluriel').n }, true); assert.equal(p.E.fraI('pluriel').n, 1, 'à 5 ans : GS, puis CP au plus');
  // rien dans les statistiques de mots ni de calcul
  assert.equal(SAVE.sp, undefined); assert.equal(SAVE.m, undefined); assert.ok(w.sauves() > 5);
  w.age(6); E.fraAge(); assert.equal(E.fraI('envers').n, 0); assert.equal(SAVE.fra.i.envers.ok, 37); w.age(10); E.fraAge(); assert.equal(E.fraI('envers').n, 4);
  // une sauvegarde abîmée ne casse rien
  SAVE.fra = 'x'; assert.deepEqual([...E.fraOuverts()], []); SAVE.fra = { i: { envers: { o: '2027-01-21' } }, ecrits: 3 }; assert.equal(E.fraI('envers').n, 0); assert.equal(E.fraQ('envers').lv, 0); assert.deepEqual([...E.fraS().ecrits], []);
});

test('Bip ressort une notion de temps en temps, la moins vue d’abord, sans se répéter, et jamais une phrase entière à la volée', () => {
  const { E, SAVE } = monde({ graine: 23, age: 9 }); E.fraOuvre('envers'); E.fraOuvre('contraire'); E.fraOuvre('phrase');
  SAVE.fra.i.envers.ok = 40; assert.equal(E.fraI('phrase').n, 3);
  let n = 0; const par = { envers: 0, contraire: 0, phrase: 0 }, suite = [];
  for (let i = 0; i < 6000; i++) { const F = E.fraAuto(true); if (F) { n++; par[F.fra]++; suite.push(F.fra + F.txt + F.rep); } }
  assert.ok(n > 6000 * .11 && n < 6000 * .19, `une question sur six ou sept environ (${n} sur 6000)`);
  assert.equal(par.phrase, 0, 'pas de phrase entière dans une question rapide'); assert.ok(par.contraire > par.envers * 2, 'la moins vue sort plus souvent'); assert.ok(par.envers > 60, 'mais l’autre revient aussi');
  let doubles = 0; for (let i = 1; i < suite.length; i++) if (suite[i] === suite[i - 1]) doubles++; assert.ok(doubles < suite.length * .03, `${doubles} questions répétées coup sur coup`);
  let longues = 0; for (let i = 0; i < 3000; i++) { const F = E.fraAuto(false); if (F && F.fra === 'phrase') longues++; } assert.ok(longues > 20, 'dans une épreuve, la dictée revient');
  // chez les plus jeunes, la dictée n'est qu'un petit mot : elle peut revenir à la volée
  const j = monde({ graine: 29, age: 6 }); j.E.fraOuvre('phrase'); let petits = 0; for (let i = 0; i < 2000; i++) { const F = j.E.fraAuto(true); if (F) { petits++; assert.ok(!F.long); } } assert.ok(petits > 150);
});
