// La boîte à mesures (src/e1_mesures.js), sans navigateur : chaque instrument, chaque marche, des centaines de tirages.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
const lis = f => readFileSync(new URL('../src/' + f, import.meta.url), 'utf8');
const edu = lis('edu.js'), API = ';({MES,MES_GEN,MES_NOM,MES_NIV,M_LV,mesQ,mesOuvre,mesOuverts,mesAuto,mesResult,mesI,mesS,mesAge,mesMasses})';
function monde({ age = 8, graine = 1, jour = '2027-01-11' } = {}) {
  let x = graine; const R = Object.create(Math); R.random = () => { x = (x * 1664525 + 1013904223) % 4294967296; return x / 4294967296; };
  const SAVE = {}, toasts = []; let sauve = 0;
  const E = vm.runInNewContext(edu.slice(0, edu.indexOf('function mOptions')) + lis('e1_mesures.js') + API,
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
  assert.deepEqual([...E.MES], ['heure', 'thermo', 'regle', 'balance', 'pichet']);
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
        assert.ok(!/(?<![\d,])1(,\d)? (heures|degrés|kilos|litres|centimètres|minutes|masses)\b/.test(Q.say + ' ' + Q.full), `${ou} : accord au singulier (${Q.say} ${Q.full})`);
        svgOk(Q.svg, ou); if (Q.aide) { svgOk(Q.aide, ou + ' (aide)'); assert.notEqual(Q.aide, Q.svg, ou + ' : l’aide doit changer le dessin'); }
        if (Q.opts) for (const v of Q.opts) { assert.equal(typeof v, 'number', ou); assert.ok(Number.isFinite(v), ou); }
        vues.add(Q.txt + '=' + Q.ans);
      }
      assert.ok(vues.size >= (id === 'balance' && lv === 0 ? 5 : id === 'pichet' && lv === 0 ? 5 : 8), `${id} marche ${lv} : seulement ${vues.size} questions différentes`);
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
