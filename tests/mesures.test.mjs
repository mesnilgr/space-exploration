// La boîte à mesures (src/e1_mesures.js et src/e2_instruments.js), sans navigateur : chaque instrument, chaque marche, des centaines de tirages.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
const lis = f => readFileSync(new URL('../src/' + f, import.meta.url), 'utf8');
const edu = lis('edu.js'), API = ';({MES,MES_GEN,MES_NOM,MES_NIV,M_LV,mesQ,mesOuvre,mesOuverts,mesAuto,mesResult,mesI,mesS,mesAge,mesMasses,MES_SERIES,MES_AMIS,MES_ESPACE,MES_JADIS,MES_JOURS,MES_MOIS,MES_MOIS_COURT})';
function monde({ age = 8, graine = 1, jour = '2027-01-11' } = {}) {
  let x = graine; const R = Object.create(Math); R.random = () => { x = (x * 1664525 + 1013904223) % 4294967296; return x / 4294967296; };
  const SAVE = {}, toasts = []; let sauve = 0;
  const E = vm.runInNewContext(edu.slice(0, edu.indexOf('function mOptions')) + lis('e1_mesures.js') + lis('e2_instruments.js') + API,
    { SAVE, AGE: () => age, today: () => jour, save: () => { sauve++; }, toast: t => toasts.push(t), jeuTest() { }, Math: R, console, setTimeout: f => f() });
  return { E, SAVE, toasts, sauves: () => sauve, age: a => { age = a; } };
}
// un SVG bien formé : mêmes balises ouvertes et fermées, aucun nombre raté
function svgOk(s, ou) {
  assert.ok(s.startsWith('<svg class="mesv') && s.endsWith('</svg>'), ou);
  assert.ok(!/NaN|undefined|null|Infinity|\[object/.test(s), ou + ' : une valeur ratée dans le dessin');
  assert.match(s, /role="img" aria-label="[^"]+"/, ou);
  const pile = [];
  for (const m of s.matchAll(/<(\/?)([a-zA-Z]+)((?:\s+[a-zA-Z][a-zA-Z0-9:-]*="[^"<>]*")*)\s*(\/?)>/g)) { if (m[4]) continue; if (m[1]) assert.equal(pile.pop(), m[2], ou + ' : balise mal fermée'); else pile.push(m[2]); }
  assert.equal(pile.length, 0, ou);
  assert.equal(s.replace(/<(\/?)([a-zA-Z]+)((?:\s+[a-zA-Z][a-zA-Z0-9:-]*="[^"<>]*")*)\s*(\/?)>/g, '').replace(/[^<>]/g, ''), '', ou + ' : un chevron traîne');
  for (const m of s.matchAll(/="(-?\d+\.\d{3,})/g)) assert.fail(ou + ' : nombre trop long ' + m[1]);
  const vb = s.match(/viewBox="0 0 (\d+) (\d+)"/); assert.ok(vb, ou);
  for (const m of s.matchAll(/\b(?:x|x1|x2|cx)="(-?[\d.]+)"/g)) assert.ok(+m[1] >= -1 && +m[1] <= +vb[1] + 1, `${ou} : ${m[0]} sort du cadre`);
  for (const m of s.matchAll(/\b(?:y1|y2|cy)="(-?[\d.]+)"/g)) assert.ok(+m[1] >= -1 && +m[1] <= +vb[2] + 1, `${ou} : ${m[0]} sort du cadre`);
}
const fr = n => String(n).replace('.', ',');

test('chaque instrument, chaque marche : une seule réponse, qui se tape au pavé, et un dessin bien formé', () => {
  const { E } = monde();
  assert.deepEqual([...E.MES], ['heure', 'thermo', 'regle', 'balance', 'pichet', 'compteur', 'diagramme', 'calendrier', 'partage']);
  for (const id of E.MES) {
    assert.equal(E.MES_NIV[id].length, 6, id); assert.ok(E.MES_NOM[id][0] && E.MES_NOM[id][1].length > 5, id);
    for (let lv = 0; lv < 6; lv++) {
      const vues = new Set();
      for (let k = 0; k < 300; k++) {
        const Q = E.MES_GEN[id](lv), ou = `${id} marche ${lv} « ${Q.txt} »`;
        assert.equal(typeof Q.ans, 'number', ou); assert.ok(Q.ans > 0 && Q.ans <= 9999, ou + ' : ' + Q.ans);
        const s = fr(Q.ans); assert.match(s, /^\d{1,4}(,\d)?$/, ou + ' : réponse ' + s); assert.ok(s.length <= 6, ou);
        if (!Number.isInteger(Q.ans)) assert.equal(Q.dec, 1, ou + ' : une réponse à virgule doit le dire (dec)');
        assert.equal((Q.txt.match(/\?/g) || []).length, 1, ou + ' : un seul « ? » dans le texte'); assert.ok(Q.txt.length <= 28, ou + ' : texte trop long pour la carte');
        assert.match(Q.say, /\?( [A-ZÉ][^?]*[.!])?$/, ou + ' : la question lue pose une question'); assert.ok(Q.say.length >= 20 && Q.say.length <= 130, ou + ' : ' + Q.say);
        assert.match(Q.full, /\.$/, ou); assert.ok(Q.full.includes(fr(Q.ans)), `${ou} : la phrase de fin ne dit pas la réponse (${Q.full})`);
        assert.ok(!/NaN|undefined|null/.test(Q.txt + Q.say + Q.full), ou);
        assert.ok(!/(?<![\d,])1(,\d)? (heures|degrés|kilos|litres|centimètres|minutes|masses|jours|jetons|cubes|barres|dizaines|centaines|unités|biscuits|parts|dixièmes|cases|carrés|zéros|amis|ans|millions|milliards|cristaux|chats|chiens|lapins|poules|pommes|bananes|fraises|poires|demis|quarts|cinquièmes|sixièmes|huitièmes)\b/.test(Q.say + ' ' + Q.full), `${ou} : accord au singulier (${Q.say} ${Q.full})`);
        svgOk(Q.svg, ou); if (Q.aide) { svgOk(Q.aide, ou + ' (aide)'); assert.notEqual(Q.aide, Q.svg, ou + ' : l’aide doit changer le dessin'); }
        if (Q.opts) for (const v of Q.opts) { assert.equal(typeof v, 'number', ou); assert.ok(Number.isFinite(v), ou); }
        vues.add(Q.txt + '=' + Q.ans);
      }
      assert.ok(vues.size >= (id === 'balance' && lv === 0 ? 5 : id === 'pichet' && lv === 0 ? 5 : id === 'partage' && lv === 0 ? 7 : 8), `${id} marche ${lv} : seulement ${vues.size} questions différentes`);
    }
  }
});

test('l’horloge : la bonne heure, les bonnes minutes, à chaque marche', () => {
  const { E } = monde({ graine: 5 });
  for (let k = 0; k < 400; k++) {
    for (let lv = 0; lv < 6; lv++) {
      const Q = E.MES_GEN.heure(lv);
      // on relit l'heure sur le dessin : angle des deux aiguilles
      const L = [...Q.svg.matchAll(/<line x1="120" y1="120" x2="([\d.]+)" y2="([\d.]+)" stroke="(#1d7fd1|#e0457b)"/g)];
      assert.equal(L.length, 2, Q.txt);
      const ang = ([, x, y]) => (Math.atan2(+x - 120, 120 - +y) * 180 / Math.PI + 360) % 360;
      const min = Math.round(ang(L.find(l => l[3] === '#1d7fd1')) / 6) % 60, hAng = ang(L.find(l => l[3] === '#e0457b'));
      const h = Math.floor(((hAng - min / 2 + 360.5) % 360) / 30) || 12;
      const m = Q.full.match(/(\d+) h(?: (\d\d))?|(\d+) heures? ?(et demie|et quart|\d+)?/);
      assert.ok(m, Q.full);
      if (/^Il est \? h/.test(Q.txt)) { assert.equal(Q.ans, h, `${Q.txt} : l’aiguille rose montre ${h}`); if (lv === 0) assert.equal(min, 0); }
      else if (/^Il est \d+ h \?$/.test(Q.txt)) { assert.equal(Q.ans, min, `${Q.txt} : l’aiguille bleue montre ${min}`); assert.equal(+Q.txt.match(/\d+/)[0], h); if (lv === 2) assert.ok([15, 30, 45].includes(min)); if (lv === 3) assert.equal(min % 5, 0); }
      else if (/^Dans \? min/.test(Q.txt)) assert.equal(Q.ans, 60 - min, Q.txt);
      else if (/^L’après-midi/.test(Q.txt)) { assert.equal(Q.ans, h + 12); assert.ok(Q.ans >= 13 && Q.ans <= 23); }
      else if (/^Jusqu’à/.test(Q.txt)) { const [, h2, m2] = Q.txt.match(/(\d+) h (\d\d)/); assert.equal(Q.ans, ((+h2 - h + 12) % 12) * 60 + +m2 - min, Q.txt + ' depuis ' + h + ' h ' + min); assert.ok(Q.ans >= 10 && Q.ans <= 85); }
      else assert.fail('question d’horloge inconnue : ' + Q.txt);
    }
  }
});

test('thermomètre, règle, pichet : la réponse est bien ce que montre le dessin', () => {
  const { E } = monde({ graine: 9 });
  for (let k = 0; k < 300; k++) {
    for (let lv = 0; lv < 6; lv++) {
      // thermomètre : le haut du rouge, relu sur l'échelle du dessin
      const T = E.MES_GEN.thermo(lv), lab = [...T.svg.matchAll(/<text x="[\d.]+" y="([\d.]+)" dy=".35em" font-size="[\d.]+" font-weight="700" fill="#[0-9a-f]+">([−\d,]+)<\/text>/g)].map(m => [+m[1], +m[2].replace('−', '-').replace(',', '.')]);
      const rouge = [...T.svg.matchAll(/<rect x="[\d.]+" y="([\d.]+)" width="13"/g)].map(m => +m[1]);
      const lire = y => { const [a, b] = [lab[0], lab[lab.length - 1]]; return Math.round((a[1] + (y - a[0]) / (b[0] - a[0]) * (b[1] - a[1])) * 2) / 2; };
      assert.ok(lab.length >= 3, T.txt);
      if (rouge.length === 1) { const v = lire(rouge[0]); assert.equal(Q(T), /sous zéro/.test(T.txt) ? -v : v, `thermomètre marche ${lv} : le dessin montre ${v}`); }
      else { const half = lab.length / 2; assert.equal(T.ans, lire(rouge[1]) - lire(rouge[0]), `écart marche ${lv}`); assert.ok(T.ans >= 3 && T.ans <= 12); assert.ok(lire(rouge[1]) <= 10); }
      // règle : les deux pointes du cristal, relues sur les nombres de la règle
      const R = E.MES_GEN.regle(lv), nb = [...R.svg.matchAll(/<text x="([\d.]+)" y="103"[^>]*>(\d+)<\/text>/g)].map(m => [+m[1], +m[2]]), pc = (nb[nb.length - 1][0] - nb[0][0]) / (nb.length - 1);
      const [, xa, xb] = R.svg.match(/<path d="M([\d.]+) 46 L[\d.]+ 30 L[\d.]+ 30 L([\d.]+) 46/), long = Math.round((+xb - +xa) / pc * 10) / 10;
      const attendu = lv === 3 ? Math.round(long * 10) : lv === 5 ? long * +R.svg.match(/1 cm = (\d+) km/)[1] : long;
      assert.equal(R.ans, attendu, `règle marche ${lv} « ${R.txt} » : le cristal mesure ${long} cm`);
      assert.ok(+xb <= nb[nb.length - 1][0] + .5, 'le cristal ne dépasse pas la règle');
      // pichet : le niveau de l'eau, relu entre le fond et le trait du haut
      const P = E.MES_GEN.pichet(lv), [, ye] = P.svg.match(/<rect x="61" y="([\d.]+)" width="88"/), tr = [...P.svg.matchAll(/<text x="52" y="([\d.]+)"[^>]*>([\d,]+)<\/text>/g)].map(m => [+m[1], +m[2].replace(',', '.')]);
      const haut = tr.reduce((a, b) => b[1] > a[1] ? b : a), niveau = (206 - +ye) / (206 - haut[0]) * haut[1];
      assert.ok(Math.abs(niveau - P.ans) < haut[1] / 150, `pichet marche ${lv} « ${P.txt} » : le dessin montre ${niveau}, la réponse est ${P.ans}`);
    }
  }
  function Q(T) { return T.ans; }
});

test('la balance : les deux plateaux pèsent pareil', () => {
  const { E } = monde({ graine: 3 });
  assert.deepEqual([...E.mesMasses(29, [10, 5, 2, 1])], [10, 10, 5, 2, 2]); assert.equal(E.mesMasses(37, [10, 5, 2, 1]), null);
  for (let k = 0; k < 400; k++) for (let lv = 0; lv < 6; lv++) {
    const B = E.MES_GEN.balance(lv), ou = `balance marche ${lv} « ${B.txt} » ${B.full}`;
    // on relit les étiquettes des masses, plateau par plateau (à gauche : x < 160)
    const masses = [...B.svg.matchAll(/<text x="([\d.]+)" y="[\d.]+" dy=".35em" text-anchor="middle" font-size="11.5"[^>]*>(\d+) (kg|g)<\/text>/g)].map(m => [+m[1], +m[2] * (m[3] === 'kg' && /\? g$/.test(B.txt) ? 1000 : 1)]);
    const cailloux = [...B.svg.matchAll(/<text x="([\d.]+)" y="[\d.]+" dy=".35em" text-anchor="middle" font-size="15"[^>]*>\?<\/text>/g)].length;
    const g = masses.filter(m => m[0] < 160).reduce((a, m) => a + m[1], 0), d = masses.filter(m => m[0] > 160).reduce((a, m) => a + m[1], 0);
    assert.ok(cailloux >= 1 && cailloux <= 3, ou); assert.equal(cailloux * B.ans + g, d, ou + ` : ${cailloux} × ${B.ans} + ${g} ≠ ${d}`);
    assert.ok(masses.filter(m => m[0] > 160).length <= 5 && masses.length >= 1, ou);
    for (const [x] of masses) assert.ok(x > 8 && x < 312, ou + ' : une masse sort du dessin');
    assert.match(B.aide, /font-size="19"[^>]*>[^<]*= (\?|\d+)<\/text>/, ou);
  }
});

test('la progression : à part du calcul, bornée par l’âge, et l’instrument s’offre une seule fois', () => {
  const w = monde({ age: 8 }), { E, SAVE } = w;
  assert.deepEqual([...E.mesOuverts()], []); assert.equal(E.mesAuto(), null, 'sans instrument offert, Bip ne sort rien de la boîte');
  assert.equal(E.mesOuvre('licorne'), false); assert.equal(E.mesOuvre('heure'), true); assert.equal(E.mesOuvre('heure'), false);
  assert.deepEqual([...E.mesOuverts()], ['heure']); assert.equal(SAVE.mes.i.heure.o, '2027-01-11');
  assert.equal(E.mesI('heure').n, 2, 'à 8 ans (CE2), on commence une marche en dessous : CE1');
  const Q = E.mesQ('heure'); assert.equal(Q.mes, 'heure'); assert.equal(Q.lv, 2); assert.equal(Q.cid, 'ext');
  // trois réussites de suite du premier coup : la marche suivante, avec une annonce
  E.mesResult(Q, true); E.mesResult(Q, true); assert.equal(E.mesI('heure').n, 2); E.mesResult(Q, true);
  assert.equal(E.mesI('heure').n, 3); assert.equal(w.toasts.length, 1); assert.match(w.toasts[0], /Nouveau défi : De 5 minutes en 5 minutes/);
  // une question d'une autre marche (posée par un monstre) ne compte pas dans la série
  E.mesResult({ mes: 'heure', lv: 0 }, true); E.mesResult({ mes: 'heure', lv: 0 }, true); E.mesResult({ mes: 'heure', lv: 0 }, true); assert.equal(E.mesI('heure').n, 3);
  // deux erreurs de suite : la marche d'avant ; une réussite entre deux erreurs remet le compte à zéro
  const Q3 = { mes: 'heure', lv: 3 }; E.mesResult(Q3, false); E.mesResult(Q3, true); E.mesResult(Q3, false); assert.equal(E.mesI('heure').n, 3);
  E.mesResult(Q3, false); assert.equal(E.mesI('heure').n, 2);
  // le plafond de l'âge : CE2 + 1 = CM1 (4), jamais plus
  for (let i = 0; i < 30; i++) E.mesResult({ mes: 'heure', lv: E.mesI('heure').n }, true);
  assert.equal(E.mesI('heure').n, 4); assert.equal(SAVE.mes.i.heure.ok, 3 + 3 + 1 + 30); assert.equal(SAVE.mes.i.heure.err, 3);
  // jamais sous la première marche
  const p = monde({ age: 5 }); p.E.mesOuvre('thermo'); assert.equal(p.E.mesI('thermo').n, 0);
  for (let i = 0; i < 6; i++) p.E.mesResult({ mes: 'thermo', lv: 0 }, false); assert.equal(p.E.mesI('thermo').n, 0);
  for (let i = 0; i < 9; i++) p.E.mesResult({ mes: 'thermo', lv: p.E.mesI('thermo').n }, true); assert.equal(p.E.mesI('thermo').n, 1, 'à 5 ans : GS, puis CP au plus');
  // rien dans les statistiques de calcul
  assert.equal(SAVE.m, undefined); assert.ok(w.sauves() > 5);
  // changement d'âge par les parents : chaque instrument repart de la marche de cet âge, les compteurs restent
  w.age(6); E.mesAge(); assert.equal(E.mesI('heure').n, 0); assert.equal(SAVE.mes.i.heure.ok, 37); assert.equal(SAVE.mes.i.heure.o, '2027-01-11');
  w.age(10); assert.equal(E.mesI('heure').n, 0); E.mesAge(); assert.equal(E.mesI('heure').n, 4);
  // une sauvegarde abîmée ne casse rien
  SAVE.mes = 'x'; assert.deepEqual([...E.mesOuverts()], []); SAVE.mes = { i: { heure: { o: '2027-01-11' } } }; assert.equal(E.mesI('heure').n, 0); assert.equal(E.mesQ('heure').lv, 0);
});

test('Bip sort un instrument de temps en temps, le moins utilisé d’abord, et sans se répéter', () => {
  const { E, SAVE } = monde({ graine: 21 }); E.mesOuvre('heure'); E.mesOuvre('thermo');
  SAVE.mes.i.heure.ok = 40;
  let n = 0; const par = { heure: 0, thermo: 0 }, suite = [];
  for (let i = 0; i < 4000; i++) { const Q = E.mesAuto(); if (Q) { n++; par[Q.mes]++; suite.push(Q.mes + Q.txt + Q.ans); assert.ok(['heure', 'thermo'].includes(Q.mes)); } }
  assert.ok(n > 4000 * .13 && n < 4000 * .23, `une question sur cinq ou six environ (${n} sur 4000)`);
  assert.ok(par.thermo > par.heure * 2, 'le moins utilisé sort plus souvent'); assert.ok(par.heure > 50, 'mais l’autre revient aussi');
  let doubles = 0; for (let i = 1; i < suite.length; i++) if (suite[i] === suite[i - 1]) doubles++;
  assert.ok(doubles < suite.length * .02, `presque jamais deux fois de suite la même question (${doubles})`);
  // mesQ() sans nom : un instrument offert ; une marche imposée par un monstre
  for (let i = 0; i < 50; i++) assert.ok(['heure', 'thermo'].includes(E.mesQ().mes));
  assert.equal(E.mesQ('balance', 0).lv, 0); assert.equal(E.mesQ('balance', 9).lv, 5); assert.equal(E.mesQ('pichet').mes, 'pichet');
});

/* ---------- Les quatre instruments ajoutés le 28 décembre 2026 : on relit chaque dessin ---------- */
const tous = (s, re) => [...s.matchAll(re)];
const proche = (a, b, e = 1e-6) => Math.abs(a - b) <= e;

test('le compteur : les jetons, les cubes et le tableau des nombres disent bien la réponse', () => {
  const { E } = monde({ graine: 31 });
  // le tableau des nombres, relu colonne par colonne : y = la ligne (52 : le nombre de départ ; 121 : les chiffres arrivés, dans l'aide)
  const tableau = (svg, y, rose) => {
    const col = new Map(tous(svg, /<text x="([\d.]+)" y="18" dy=".35em" text-anchor="middle" font-size="11.5" font-weight="700" fill="#26214d">(\S+)<\/text>/g).map(m => [+m[1], { milliers: 3, centaines: 2, dizaines: 1, unités: 0, dixièmes: -1 }[m[2]]]));
    assert.ok(col.size >= 4, 'les colonnes du tableau');
    let v = 0, n = 0;
    for (const m of tous(svg, new RegExp(`<text x="([\\d.]+)" y="${y}" dy=".35em" text-anchor="middle" font-size="30" font-weight="700" fill="${rose ? '#e0457b' : '#26214d'}">(\\d)</text>`, 'g'))) { assert.ok(col.has(+m[1]), 'un chiffre hors des colonnes'); v += +m[2] * 10 ** col.get(+m[1]); n++; }
    return [Math.round(v * 10) / 10, n];
  };
  for (let k = 0; k < 400; k++) for (let lv = 0; lv < 6; lv++) {
    const Q = E.MES_GEN.compteur(lv), ou = `compteur marche ${lv} « ${Q.txt} » = ${Q.ans}`;
    if (lv === 0) { const n = tous(Q.svg, /<circle /g).length; assert.equal(Q.ans, Q.txt === '? jetons' ? n : 10 - n, ou + ` : ${n} jetons dessinés`); assert.equal(tous(Q.aide, /font-size="19"/g).length, Q.ans, ou + ' : l’aide numérote ce qu’il faut compter'); continue; }
    if (lv <= 2) {
      const c = tous(Q.svg, /fill="#8fd3ff"/g).length, d = tous(Q.svg, /fill="#ffd166"/g).length, u = tous(Q.svg, /fill="#ff9ab8"/g).length, N = 100 * c + 10 * d + u;
      let m;
      if (Q.txt === '? cubes') assert.equal(Q.ans, N, ou + ` : ${c} plaques, ${d} barres, ${u} cubes`);
      else if ((m = Q.txt.match(/^Dans (\d+) : \? dizaines$/))) { assert.equal(+m[1], N, ou); assert.equal(Q.ans, d, ou); assert.equal(c, 0); }
      else if ((m = Q.txt.match(/^(\d) × 10 = \?$/))) { assert.equal(d, +m[1], ou); assert.equal(c + u, 0, ou); assert.equal(Q.ans, 10 * d, ou); }
      else assert.fail('question de cubes inconnue : ' + Q.txt);
      assert.ok(lv === 2 || c === 0, 'pas de plaque de cent avant le CE1'); continue;
    }
    let m;
    if ((m = Q.txt.match(/^(.+) : \? zéros$/))) { assert.equal(tous(Q.svg, />0<\/text>/g).length, Q.ans, ou); assert.equal(tous(Q.svg, />1<\/text>/g).length, 1, ou); assert.equal(tous(Q.aide, /font-size="14"/g).length, Q.ans, ou); assert.equal(lv, 5); continue; }
    if (!(m = Q.txt.match(/^([\d,]+) (×|÷) (1 000|\d+) = \?$/))) m = null;
    const [a, na] = tableau(Q.svg, 52, false), [r, nr] = tableau(Q.aide, 121, true), zeros = tous(Q.aide, /stroke-dasharray="6 4"/g).length;
    assert.ok(na >= 1 && nr >= 1, ou + ' : des chiffres en haut, et dans l’aide en bas');
    if (m) {
      assert.ok(proche(r, Q.ans), `${ou} : l’aide fait lire ${r}`);
      const f = +m[3].replace(' ', ''); assert.ok(proche(a, +m[1].replace(',', '.')), `${ou} : le tableau montre ${a}`);
      assert.ok(proche(Q.ans, m[2] === '×' ? a * f : a / f, 1e-9), ou); assert.match(Q.svg, new RegExp(`🧮 ${m[2]} ${m[3]}<`), ou);
      // un zéro à écrire par colonne vide entre le dernier chiffre arrivé et les unités
      if (m[2] === '×' && Number.isInteger(a)) assert.equal(zeros, String(f).length - 1, ou + ' : autant de cases en pointillés que de zéros qui arrivent');
      if (lv === 3) { assert.equal(m[2], '×'); assert.ok(f === 10 || f === 100); assert.ok(Number.isInteger(a)); }
      if (lv === 4) assert.ok(Number.isInteger(a) && Number.isInteger(Q.ans), ou + ' : pas de virgule avant le CM2');
    } else {
      const c = Q.txt.match(/^× (10|100) puis × (10|100) : × \?$/); assert.ok(c, 'question inconnue : ' + Q.txt); assert.equal(lv, 4);
      assert.equal(Q.ans, c[1] * c[2], ou); assert.equal(r, a * Q.ans, ou + ' : le nombre du dessin est bien multiplié'); assert.ok(!/🧮 × 1 ?000?</.test(Q.svg) && !Q.svg.includes(`× ${Q.ans}<`), ou + ' : le dessin ne donne pas la réponse');
    }
  }
});

test('le diagramme : les barres et les tableaux disent bien la réponse', () => {
  const { E } = monde({ graine: 37 });
  const serieDe = mot => E.MES_SERIES.find(S => S.cat.some(c => c[4].toLowerCase() === mot.toLowerCase())), cat = mot => serieDe(mot).cat.find(c => c[4].toLowerCase() === mot.toLowerCase());
  for (let k = 0; k < 400; k++) for (let lv = 0; lv < 6; lv++) {
    const Q = E.MES_GEN.diagramme(lv), ou = `diagramme marche ${lv} « ${Q.txt} » = ${Q.ans}`;
    let m;
    if (Q.svg.includes('Un diagramme en barres')) {
      // la valeur de chaque barre, relue par sa couleur : des cases à compter, ou une hauteur lue contre les nombres de l'axe
      const axe = tous(Q.svg, /<text x="46" y="([\d.]+)" dy=".35em" text-anchor="end" font-size="[\d.]+" font-weight="700" fill="#26214d">(\d+)<\/text>/g).map(x => [+x[1], +x[2]]), val = new Map();
      if (/rx="4"/.test(Q.svg)) for (const x of tous(Q.svg, /<rect x="[\d.]+" y="[\d.]+" width="\d+" height="[\d.]+" rx="4" fill="(#[0-9a-f]{6})"\/>/g)) val.set(x[1], (val.get(x[1]) || 0) + 1);
      else { assert.ok(axe.length >= 3, ou); const [y0, v0] = axe[0], [y1, v1] = axe[axe.length - 1]; assert.equal(v0, 0);
        for (const x of tous(Q.svg, /<rect x="[\d.]+" y="([\d.]+)" width="\d+" height="[\d.]+" rx="3" fill="(#[0-9a-f]{6})"\/>/g)) val.set(x[2], Math.round((y0 - +x[1]) / (y0 - y1) * v1)); }
      assert.ok(val.size >= 3 && val.size <= 4, ou + ' : trois ou quatre barres');
      const v = mot => { const c = cat(mot); assert.ok(val.has(c[3]), `${ou} : pas de barre pour ${mot}`); return val.get(c[3]); };
      if ((m = Q.txt.match(/^(\S+) : \?$/))) { if (m[1] === 'tout') assert.fail(); assert.equal(Q.ans, v(m[1]), ou); }
      else if ((m = Q.txt.match(/^(\S+) − (\S+) = \?$/))) assert.equal(Q.ans, v(m[1]) - v(m[2]), ou);
      else if ((m = Q.txt.match(/^(\S+) \+ (\S+) = \?$/))) assert.equal(Q.ans, v(m[1]) + v(m[2]), ou);
      else if ((m = Q.txt.match(/^(\S+) : \? fois les (\S+)$/))) { assert.equal(Q.ans * v(m[2]), v(m[1]), ou); assert.ok(Q.ans >= 2 && Q.ans <= 5, ou); }
      else if (Q.txt === 'En tout : ?') assert.equal(Q.ans, [...val.values()].reduce((a, b) => a + b, 0), ou);
      else assert.fail('question de barres inconnue : ' + Q.txt);
      assert.equal(new Set(val.values()).size, val.size, ou + ' : deux barres de la même hauteur, la question serait ambiguë');
      if (lv <= 1) assert.match(Q.svg, /rx="4"/, 'des cases à compter pour les plus jeunes'); else assert.ok(tous(Q.aide, /stroke-dasharray="6 4"/g).length >= 1, ou + ' : l’aide tire un trait jusqu’à l’axe');
    } else {
      assert.match(Q.svg, /Un tableau à double entrée/, ou);
      const noms = tous(Q.svg, /<text x="50" y="(\d+)" dy=".35em" text-anchor="middle" font-size="15" font-weight="700" fill="#5a3a00">(\S+)<\/text>/g).map(x => [+x[1], x[2]]);
      const cols = [...tous(Q.svg, /<text x="([\d.]+)" y="26" dy=".35em" text-anchor="middle" font-size="19">(\S+)<\/text>/g).map(x => [+x[1], x[2]]), ...tous(Q.svg, /<path d="M([\d.]+) 16\.5 [^"]+" fill="(#[0-9a-f]{6})"/g).map(x => [+x[1], x[2]])].sort((a, b) => a[0] - b[0]);
      const cells = tous(Q.svg, /<text x="([\d.]+)" y="(\d+)" dy=".35em" text-anchor="middle" font-size="19" font-weight="700" fill="(#26214d|#e0457b)">(\d+|\?)<\/text>/g).map(x => ({ x: +x[1], y: +x[2], v: x[4] === '?' ? null : +x[4] }));
      const tot = new Map(tous(Q.svg, /<text x="[\d.]+" y="(\d+)" dy=".35em" text-anchor="middle" font-size="19" font-weight="700" fill="#1d7fd1">(\d+)<\/text>/g).map(x => [+x[1], +x[2]]));
      assert.equal(cells.length, noms.length * cols.length, ou + ' : une case par ligne et par colonne'); assert.deepEqual(noms.map(n => n[1]), [...E.MES_AMIS].slice(0, noms.length));
      const ligne = nom => { const y = noms.find(n => n[1] === nom)[0]; return cells.filter(c => c.y === y).sort((a, b) => a.x - b.x).map(c => c.v); };
      const colonne = mot => { const c = cat(mot), j = cols.findIndex(x => x[1] === (c[0] || c[3])); assert.ok(j >= 0, `${ou} : pas de colonne pour ${mot}`); return noms.map(n => ligne(n[1])[j]); };
      if ((m = Q.txt.match(/^(\S+), (\S+) : \?$/))) assert.equal(Q.ans, colonne(m[2])[noms.findIndex(n => n[1] === m[1])], ou);
      else if ((m = Q.txt.match(/^Total de (\S+) : \?$/))) assert.equal(Q.ans, ligne(m[1]).reduce((a, b) => a + b, 0), ou);
      else if ((m = Q.txt.match(/^Total des (\S+) : \?$/))) assert.equal(Q.ans, colonne(m[1]).reduce((a, b) => a + b, 0), ou);
      else if (Q.txt === 'La case qui manque : ?') {
        assert.equal(cells.filter(c => c.v === null).length, 1, ou); assert.equal(tot.size, noms.length, ou + ' : un total par ligne');
        for (const [y, nom] of noms) { const L = ligne(nom), s = L.reduce((a, b) => a + (b ?? Q.ans), 0); assert.equal(s, tot.get(y), `${ou} : la ligne de ${nom} ne fait pas son total`); }
        assert.match(Q.say, new RegExp(`la ligne de ${noms.find(n => ligne(n[1]).includes(null))[1]} `), ou);
      } else assert.fail('question de tableau inconnue : ' + Q.txt);
      if (Q.txt !== 'La case qui manque : ?') assert.ok(!Q.svg.includes('>?<'), ou + ' : pas de case vide sans le dire');
    }
  }
});

for (const jourDuJeu of ['2027-01-11', '2028-02-29', '2026-12-29']) test(`le calendrier (${jourDuJeu.slice(0, 4)}) : la semaine, le mois de l’année où l’on joue, les mois, puis la frise des années, des siècles et des millions d’années`, () => {
  const { E } = monde({ graine: 41, jour: jourDuJeu }), AN = +jourDuJeu.slice(0, 4), bissextile = AN % 4 === 0;
  const JOURS = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'], MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'], NB = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  assert.deepEqual([...E.MES_JOURS], JOURS); assert.deepEqual([...E.MES_MOIS], MOIS);
  // les dates vérifiées le 28 décembre 2026 (README) : les changer demande de rouvrir une page
  assert.deepEqual([...E.MES_ESPACE].map(e => e[0]), [1610, 1781, 1846, 1930, 1957, 1961, 1969, 1977, 1981, 1990, 1997, 2000, 2012, 2014, 2015, 2019, 2021]);
  for (const [an, mot] of [[1610, 'Jupiter'], [1781, 'Uranus'], [1846, 'Neptune'], [1930, 'Pluton'], [1957, 'Spoutnik'], [1961, 'Gagarine'], [1969, 'Lune'], [1977, 'Voyager'], [1981, 'navette'], [1990, 'Hubble'], [1997, 'Mars'], [2000, 'Station'], [2012, 'Curiosity'], [2014, 'Philae'], [2015, 'Pluton'], [2019, 'trou noir'], [2021, 'hélicoptère']])
    assert.ok(E.MES_ESPACE.find(e => e[0] === an)[2].includes(mot), `${an} : ${mot}`);
  assert.deepEqual([...E.MES_JADIS].map(e => [e[0], e[2]]), [[375, 'Le Tiktaalik'], [335, 'La Pangée'], [300, 'La libellule géante'], [150, 'Le stégosaure'], [66, 'L’astéroïde']]);
  // une frise relue : les nombres écrits sous les grands traits donnent l'échelle, les ronds bleus donnent les repères
  const reperes = svg => { const lab = tous(svg, /<text x="([\d.]+)" y="110" text-anchor="middle" font-size="12.5" font-weight="700" fill="#26214d">(\d+|nous)<\/text>/g).map(x => [+x[1], x[2] === 'nous' ? 0 : +x[2]]);
    assert.ok(lab.length >= 5, 'les nombres de la frise'); const [x0, t0] = lab[0], [x1, t1] = lab[lab.length - 1];
    return tous(svg, /<circle cx="([\d.]+)" cy="80" r="4.5"/g).map(x => t0 + (+x[1] - x0) / (x1 - x0) * (t1 - t0)); };
  const vus = new Set();
  for (let k = 0; k < 500; k++) for (let lv = 0; lv < 6; lv++) {
    const Q = E.MES_GEN.calendrier(lv), ou = `calendrier marche ${lv} « ${Q.txt} » = ${Q.ans}`;
    let m;
    if (lv === 0) { const B = tous(Q.svg, /<rect x="\d+" y="36" width="42" height="42" rx="9" fill="#[0-9a-f]+" stroke="(#[0-9a-f]+)"/g).map(x => x[1]), a = B.indexOf('#d9a520'), b = B.indexOf('#e0457b');
      assert.equal(B.length, 7, ou); assert.ok(a >= 0 && b > a, ou); assert.equal(Q.ans, b - a, ou); assert.ok(Q.txt.startsWith(JOURS[b][0].toUpperCase() + JOURS[b].slice(1) + ' :'), ou);
      assert.ok(Q.say.includes(`c’est ${JOURS[a]}.`) && Q.say.includes(`est ${JOURS[b]}.`), ou + ' : ' + Q.say); assert.equal(tous(Q.aide, /<path d="M/g).length, Q.ans, ou + ' : un saut par jour dans l’aide'); continue; }
    if (lv === 1) { const mo = MOIS.indexOf(Q.svg.match(new RegExp(`>(\\S+) ${AN}<`))[1]), nbj = NB[mo] + (mo === 1 && bissextile ? 1 : 0); assert.ok(mo >= 0, ou);
      const J = tous(Q.svg, /<text x="(\d+)" y="(\d+)" dy=".35em" text-anchor="middle" font-size="15" font-weight="700" fill="#26214d">(\d+)<\/text>/g).map(x => ({ c: (+x[1] - 30) / 40, y: +x[2], n: +x[3] }));
      assert.deepEqual(J.map(j => j.n), Array.from({ length: nbj }, (_, i) => i + 1), ou + ' : tous les jours du mois, une fois chacun');
      // chaque jour est dans la colonne de son vrai jour de la semaine (calcul à part, en temps universel)
      for (const j of J) assert.equal(j.c, (new Date(Date.UTC(AN, mo, j.n)).getUTCDay() + 6) % 7, `${ou} : le ${j.n} ${MOIS[mo]} ${AN} n’est pas dans la bonne colonne`);
      const [, hx, hy] = Q.svg.match(/<rect x="(\d+)" y="(\d+)" width="34" height="26" rx="8" fill="#ffc23d"/), jour = J.find(j => j.c === (+hx + 17 - 30) / 40 && j.y === +hy + 13); assert.ok(jour, ou);
      if (Q.txt === 'Demain : le ?') assert.equal(Q.ans, jour.n + 1, ou); else if (Q.txt === 'Hier : le ?') assert.equal(Q.ans, jour.n - 1, ou);
      else { m = Q.txt.match(/^Le (\S+) d’après : le \?$/); assert.ok(m, 'question de calendrier inconnue : ' + Q.txt); assert.equal(Q.ans, jour.n + 7, ou); assert.equal(m[1], JOURS[jour.c], ou + ' : le jour dit n’est pas celui du calendrier'); }
      assert.ok(Q.ans >= 1 && Q.ans <= nbj, ou + ' : la réponse reste dans le mois'); assert.ok(Q.say.includes(MOIS[mo]), ou); assert.match(Q.aide, /stroke-dasharray="5 3"/, ou); continue; }
    if (lv === 2) { const B = tous(Q.svg, /<rect x="\d+" y="\d+" width="52" height="48" rx="9" fill="#[0-9a-f]+" stroke="(#[0-9a-f]+)"/g).map(x => x[1]), a = B.indexOf('#d9a520'), b = B.indexOf('#e0457b'); assert.equal(B.length, 12, ou);
      if ((m = Q.txt.match(/^De (\S+) à (\S+) : \? mois$/))) { assert.ok(a >= 0 && b > a, ou); assert.equal(Q.ans, b - a, ou); assert.equal(m[1], E.MES_MOIS_COURT[a]); assert.equal(m[2], E.MES_MOIS_COURT[b]); assert.ok(Q.say.includes(`en ${MOIS[a]}.`) && Q.say.includes(`en ${MOIS[b]}.`), ou); }
      else if ((m = Q.txt.match(/^(\S+) : le mois n° \?$/))) { assert.equal(m[1].toLowerCase(), MOIS[a], ou); assert.equal(Q.ans, a + 1, ou); }
      else if ((m = Q.txt.match(/^(\S+) : \? jours$/))) { assert.equal(m[1].toLowerCase(), MOIS[a], ou); assert.equal(Q.ans, NB[a], ou); assert.match(Q.say, /dans le mois (de |d’)\S+ \?$/); assert.equal(/d’/.test(Q.say), /^[ao]/.test(MOIS[a]), ou + ' : « d’avril », « de mars »'); }
      else assert.fail('question de mois inconnue : ' + Q.txt); continue; }
    const R = reperes(Q.svg);
    if (lv === 3) { if (/En quelle année \?$/.test(Q.txt)) { assert.equal(R.length, 1, ou); assert.ok(proche(R[0], Q.ans, .2), `${ou} : le repère est posé sur ${R[0]}`); const ev = E.MES_ESPACE.find(e => e[0] === Q.ans); assert.ok(ev && Q.txt.startsWith(ev[1]) && Q.say.startsWith(ev[2]), ou); vus.add(Q.ans); }
      else { assert.match(Q.txt, /^\S+ → \S+ : \? ans$/u, ou); assert.equal(R.length, 2, ou); assert.ok(proche(Math.abs(R[1] - R[0]), Q.ans, .3), ou); assert.ok(Q.ans >= 6, ou + ' : deux repères trop serrés'); assert.equal(tous(Q.aide, /font-size="13" font-weight="700" fill="#e0457b">(\d{4})</g).length, 2, ou + ' : l’aide écrit les deux années'); }
      continue; }
    if (lv === 4) { if ((m = Q.txt.match(/^(\d{4}) : le \?e siècle$/))) { assert.equal(Q.ans, Math.ceil(+m[1] / 100), ou); assert.ok(+m[1] % 100, 'pas d’année ronde : 2000 est encore le 20e siècle'); assert.equal(R.length, 1); assert.ok(proche(R[0], +m[1], .9), ou); assert.ok(Q.aide.includes(`de ${Q.ans * 100 - 99} à ${Q.ans * 100}`), ou); assert.ok(!Q.aide.includes(`${Q.ans}e`), ou + ' : l’aide ne donne pas la réponse'); }
      else { m = Q.txt.match(/^De (\d{4}) à (\d{4}) : \? ans$/); assert.ok(m, 'question de siècles inconnue : ' + Q.txt); assert.equal(Q.ans, m[2] - m[1], ou); assert.equal(R.length, 2); assert.ok(Q.ans >= 60, ou + ' : deux repères trop serrés'); assert.ok(Q.say.includes(`en ${m[1]}.`) && Q.say.includes(`en ${m[2]}.`), ou); }
      continue; }
    if ((m = Q.txt.match(/^De (\d+) à (\d+) : \? millions$/))) { assert.equal(Q.ans, m[1] - m[2], ou); assert.equal(R.length, 2); assert.deepEqual(R.map(Math.round).sort((a, b) => b - a), [+m[1], +m[2]], ou + ' : les repères sont bien posés'); for (const t of [+m[1], +m[2]]) assert.ok(E.MES_JADIS.some(e => e[0] === t && Q.say.includes(e[2])), ou); }
    else { m = Q.txt.match(/^([\d,]+) milliards? = \? millions$/); assert.ok(m, 'question de millions inconnue : ' + Q.txt); assert.ok(proche(Q.ans, +m[1].replace(',', '.') * 1000), ou); assert.equal(R.length, 1); assert.ok(proche(R[0], Q.ans, 1), ou); assert.ok(!tous(Q.aide, /fill="#e0457b">(\d+)</g).some(x => +x[1] === Q.ans), ou + ' : l’aide n’écrit pas la réponse'); }
  }
  assert.ok(vus.size >= 12, `la frise des années montre presque tous les événements (${vus.size})`);
});

test('le partage : les biscuits, la tablette, le gâteau, la bande et la droite disent bien la réponse', () => {
  const { E } = monde({ graine: 43 });
  for (let k = 0; k < 400; k++) for (let lv = 0; lv < 6; lv++) {
    const Q = E.MES_GEN.partage(lv), ou = `partage marche ${lv} « ${Q.txt} » = ${Q.ans}`;
    let m;
    if (lv === 0) { m = Q.txt.match(/^(\d+) biscuits, (\d) amis : \?$/); assert.ok(m, ou); const n = tous(Q.svg, /r="15"/g).length, a = tous(Q.svg, /ry="22"/g).length;
      assert.equal(n, +m[1], ou + ' : les biscuits dessinés'); assert.equal(a, +m[2], ou + ' : les assiettes'); assert.equal(Q.ans * a, n, ou); assert.equal(tous(Q.aide, /r="12"/g).length, n, ou + ' : dans l’aide, tous les biscuits sont dans les assiettes'); assert.ok(n <= 10 && Q.ans <= 5); continue; }
    if (lv <= 2) { m = Q.txt.match(/^(La moitié|Le quart|Le tiers) de (\d+) : \?$/); assert.ok(m, ou); const C = tous(Q.svg, /<rect x="[\d.]+" y="(\d+)" width="\d+" height="\d+" rx="5" fill="#a9744f"\/>/g), rangs = new Set(C.map(x => x[1])).size;
      assert.equal(C.length, +m[2], ou + ' : les carrés de la tablette'); assert.equal(rangs, { 'La moitié': 2, 'Le quart': 4, 'Le tiers': 3 }[m[1]], ou); assert.equal(Q.ans * rangs, +m[2], ou); assert.equal(tous(Q.aide, /fill="#ff9ab8"/g).length, Q.ans, ou + ' : l’aide colorie une part'); assert.ok(lv === 2 || m[1] === 'La moitié'); continue; }
    if (lv === 3) { const n = tous(Q.svg, /<path d="M120 120 L/g).length, c = tous(Q.svg, /fill="#ff9ab8"/g).length;
      if ((m = Q.txt.match(/^Part coloriée : \?\/(\d+)$/))) { assert.equal(n, +m[1], ou); assert.equal(Q.ans, c, ou); } else { m = Q.txt.match(/^Part coloriée : (\d+)\/\?$/); assert.ok(m, ou); assert.equal(c, +m[1], ou); assert.equal(Q.ans, n, ou); }
      assert.ok(c >= 1 && c < n, ou); continue; }
    if (lv === 4) { m = Q.txt.match(/^(\d+)\/(\d+) de (\d+) = \?$/); assert.ok(m, ou); const n = tous(Q.svg, /<rect x="[\d.]+" y="38"/g).length, c = tous(Q.svg, /y="38" width="[\d.]+" height="40" fill="#ff9ab8"/g).length;
      assert.equal(n, +m[2], ou); assert.equal(c, +m[1], ou); assert.ok(Q.svg.includes(`>${m[3]} en tout<`), ou); assert.equal(Q.ans, m[3] / m[2] * m[1], ou); assert.ok(Number.isInteger(m[3] / m[2]), ou);
      assert.deepEqual([...new Set(tous(Q.aide, /<text x="[\d.]+" y="58"[^>]*>(\d+)<\/text>/g).map(x => +x[1]))], [m[3] / m[2]], ou + ' : l’aide écrit ce que vaut une part'); continue; }
    const fl = +Q.svg.match(/<path d="M([\d.]+) 44 L/)[1], v = Math.round((fl - 18) / 150 * 10) / 10; assert.equal(Q.ans, v, `${ou} : la flèche montre ${v}`); assert.ok(v > 0 && v < 2 && !Number.isInteger(v), ou);
    if ((m = Q.txt.match(/^(\d+)\/(\d+) = \?$/))) assert.ok(proche(Q.ans, m[1] / m[2]), ou); else assert.equal(Q.txt, 'La flèche montre ?');
    assert.equal(tous(Q.aide, /stroke="#e0457b"/g).length, Math.round((v - Math.floor(v)) * 10), ou + ' : l’aide colorie les dixièmes à compter');
  }
});

test('les nouveaux instruments entrent dans la boîte comme les autres', () => {
  const { E, SAVE } = monde({ age: 9 });
  for (const id of ['compteur', 'diagramme', 'calendrier', 'partage']) { assert.equal(E.mesOuvre(id), true); const Q = E.mesQ(id); assert.equal(Q.mes, id); assert.equal(Q.lv, 3, 'à 9 ans (CM1), on commence une marche en dessous'); assert.equal(Q.cid, 'ext'); E.mesResult(Q, true); assert.equal(SAVE.mes.i[id].ok, 1); }
  assert.deepEqual([...E.mesOuverts()], ['compteur', 'diagramme', 'calendrier', 'partage']); assert.equal(E.mesQ('calendrier', 0).lv, 0);
});
