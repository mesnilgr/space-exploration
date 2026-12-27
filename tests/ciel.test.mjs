// Le vrai ciel (src/c1_etoiles.js, src/c2_ciel.js), sans navigateur : les figures, les calculs, les phrases du soir.
// Les valeurs de référence viennent d'une éphéméride précise (astronomy-engine 2.1) et du calendrier astronomique 2027 de Star Walk.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import { fabrique } from '../outils/ciel/construire.mjs';
const lis = f => readFileSync(new URL('../' + f, import.meta.url), 'utf8');
const API = ';({ETOILES,ETOILE_NOM,CIEL_FIG,CIEL_TACHE,CIEL_TXT,CIEL_SEM,CIEL_RDV,CIEL_VILLES,CIEL_FUSEAU,CIEL_PHASE,cielJJ,cielSoleil,cielLune,cielPlanete,cielAltAz,cielPhase,cielCoucher,cielSoir,cielCeSoir,cielPhrases,cielFigDuJour,cielRdv,cielOrdre,cielFigEtoiles,cielVille,cielPanorama,cielVignette,cielCadre,cielLuneSVG,cielHeure})';
const monde = (SAVE = {}, fuseau = 'Europe/Paris') => vm.runInNewContext(lis('src/c1_etoiles.js') + lis('src/c2_ciel.js') + API,
  { Math, Date, console, SAVE, Intl: { DateTimeFormat: () => ({ resolvedOptions: () => ({ timeZone: fuseau }) }) }, $: () => ({ addEventListener() { } }), jeuTest() { } });
const E = monde();
const ecart = (a1, d1, a2, d2) => { const r = Math.PI / 180, c = Math.sin(d1 * r) * Math.sin(d2 * r) + Math.cos(d1 * r) * Math.cos(d2 * r) * Math.cos((a1 - a2) * r); return Math.acos(Math.min(1, c)) / r; };
const T = iso => E.cielJJ(Date.parse(iso));
const ville = id => E.CIEL_VILLES.find(v => v[0] === id);

test('le fichier des étoiles est bien celui que fabrique outils/ciel/construire.mjs', () => {
  assert.equal(lis('src/c1_etoiles.js'), fabrique(), 'relancer : node outils/ciel/construire.mjs');
});

test('les étoiles : des nombres plausibles, les plus brillantes d’abord, Sirius en tête', () => {
  assert.ok(E.ETOILES.length >= 300 && E.ETOILES.length <= 420);
  E.ETOILES.forEach((e, i) => {
    assert.ok(e.length === 4 && e[0] >= 0 && e[0] < 3600 && e[1] >= -900 && e[1] <= 900 && e[3] >= 0 && e[3] <= 4, 'étoile ' + i);
    if (i) assert.ok(e[2] >= E.ETOILES[i - 1][2], 'ordre des magnitudes');
  });
  assert.equal(E.ETOILE_NOM[0], 'Sirius');
  assert.ok(ecart(E.ETOILES[0][0] / 10, E.ETOILES[0][1] / 10, 101.29, -16.72) < .1);
  const polaire = +Object.keys(E.ETOILE_NOM).find(i => E.ETOILE_NOM[i] === 'l’étoile Polaire');
  assert.ok(E.ETOILES[polaire][1] > 890, 'la Polaire est à moins d’un degré du pôle');
});

test('les figures : 25, toutes d’un seul tenant, avec leur texte et leur dimanche', () => {
  const ids = Object.keys(E.CIEL_FIG);
  assert.equal(ids.length, 25);
  for (const id of ids) {
    const F = E.CIEL_FIG[id], vus = new Set(), faits = new Set();
    F.l.forEach(([a, b], i) => {
      assert.ok(E.ETOILES[a] && E.ETOILES[b] && a !== b, id);
      const k = [a, b].sort((x, y) => x - y).join('-'); assert.ok(!faits.has(k), id + ' : trait en double'); faits.add(k);
      if (i) assert.ok(vus.has(a) || vus.has(b), `${id} : le trait ${i + 1} ne touche pas le dessin déjà tracé`);
      vus.add(a); vus.add(b);
    });
    const ordre = E.cielOrdre(id);
    assert.deepEqual([...ordre].sort((x, y) => x - y), [...E.cielFigEtoiles(id)], id + ' : on touche chaque étoile une fois');
    assert.ok(E.CIEL_TXT[id] && E.CIEL_TXT[id].length === 2 && E.CIEL_TXT[id].every(t => t.length > 15 && t.length < 130 && /[.!]$/.test(t)), id + ' : deux phrases courtes');
    assert.ok(id === 'triangle-hiver' || E.CIEL_SEM.some(s => s[1] === id), id + ' a son dimanche');
    // une figure tient dans son cadre
    const K = E.cielCadre(id, 720, 440, 70);
    for (const i of K.E) { const p = K.pos(E.ETOILES[i][0] / 10, E.ETOILES[i][1] / 10); assert.ok(p && p[0] >= 60 && p[0] <= 660 && p[1] >= 60 && p[1] <= 380, id + ' : étoile hors du cadre'); }
  }
  // ce que le plan annonce
  const n = id => E.cielFigEtoiles(id).length;
  assert.deepEqual([n('orion'), n('grande-ourse'), n('cassiopee'), n('couronne'), n('chevelure'), n('chiens'), n('cygne'), n('hexagone'), n('cocher')], [7, 7, 5, 7, 3, 2, 5, 6, 5]);
  const nom = (id, k) => E.ETOILE_NOM[E.cielOrdre(id)[k]];
  assert.equal(nom('orion', 0), 'Bételgeuse'); assert.equal(nom('orion', 6), 'Rigel');
  assert.deepEqual([...E.cielOrdre('orion')].slice(2, 5).map(i => E.ETOILE_NOM[i]), ['Mintaka', 'Alnilam', 'Alnitak'], 'la ceinture d’Orion se trace d’affilée');
  assert.deepEqual([...E.cielFigEtoiles('triangle-ete')].map(i => E.ETOILE_NOM[i]).sort(), ['Altaïr', 'Deneb', 'Véga']);
});

test('une figure par dimanche, du 10 janvier au 20 juin 2027', () => {
  assert.equal(E.CIEL_SEM.length, 24);
  E.CIEL_SEM.forEach(([d, id], i) => {
    assert.equal(new Date(d + 'T12:00:00Z').getUTCDay(), 0, d + ' est un dimanche');
    if (i) assert.equal((Date.parse(d) - Date.parse(E.CIEL_SEM[i - 1][0])) / 864e5, 7);
    assert.ok(E.CIEL_FIG[id], id);
  });
  assert.equal(E.CIEL_SEM[0][0], '2027-01-10'); assert.equal(E.CIEL_SEM[23][0], '2027-06-20');
  assert.equal(E.cielFigDuJour('2026-12-27'), 'triangle-hiver');
  assert.equal(E.cielFigDuJour('2027-01-10'), 'orion'); assert.equal(E.cielFigDuJour('2027-01-16'), 'orion'); assert.equal(E.cielFigDuJour('2027-02-21'), 'lion');
  assert.equal(E.cielFigDuJour('2027-09-01'), 'triangle-ete');
});

test('le Soleil, la Lune et les planètes sont au bon endroit (référence : éphéméride précise)', () => {
  const d = T('2027-02-11T21:00:00Z');
  for (const [p, ad, dec] of [['venus', 279.84, -21.26], ['mars', 157.01, 14.40], ['jupiter', 144.27, 15.32], ['saturne', 10.91, 2.18]]) {
    const e = E.cielPlanete(p, d).eq; assert.ok(ecart(e[0], e[1], ad, dec) < .3, `${p} : ${ecart(e[0], e[1], ad, dec).toFixed(2)}°`);
  }
  // Jupiter et Mars sont bien dans le Lion, près de Régulus, en février 2027
  const reg = +Object.keys(E.ETOILE_NOM).find(i => E.ETOILE_NOM[i] === 'Régulus'), R = E.ETOILES[reg];
  for (const p of ['jupiter', 'mars']) { const e = E.cielPlanete(p, d).eq; assert.ok(ecart(e[0], e[1], R[0] / 10, R[1] / 10) < 12, p + ' près de Régulus'); }
  // équinoxe du 20 mars 2027 à 20 h 25 TU, solstice du 21 juin à 14 h 11 TU
  assert.ok(Math.min(E.cielSoleil(T('2027-03-20T20:24:43Z')).l, 360 - E.cielSoleil(T('2027-03-20T20:24:43Z')).l) < .03);
  assert.ok(Math.abs(E.cielSoleil(T('2027-06-21T14:10:34Z')).l - 90) < .03);
  // pleines et nouvelles lunes de 2027, à moins d'une heure près
  for (const [iso, e] of [['2027-04-06T23:51:45Z', 0], ['2027-04-20T22:27:45Z', 180], ['2027-05-06T10:59:11Z', 0], ['2027-05-20T10:59:39Z', 180], ['2027-06-04T19:40:51Z', 0], ['2027-06-19T00:45:01Z', 180]]) {
    const x = E.cielPhase(T(iso)).e, dx = Math.abs(((x - e + 540) % 360) - 180); assert.ok(dx < .55, `${iso} : ${dx.toFixed(2)}°`);
  }
  assert.equal(E.cielPhase(T('2027-01-22T20:00:00Z')).i, 4, 'pleine Lune le 22 janvier');
  assert.equal(E.cielPhase(T('2027-05-06T20:00:00Z')).i, 0, 'nouvelle Lune le 6 mai');
  assert.ok(E.cielPhase(T('2027-01-15T20:00:00Z')).part > .4 && E.cielPhase(T('2027-01-15T20:00:00Z')).part < .75 && E.cielPhase(T('2027-01-15T20:00:00Z')).e < 180, 'premier quartier vers le 15 janvier');
});

test('hauteur, direction et coucher du Soleil (référence : éphéméride précise)', () => {
  const a = E.cielAltAz(101.287, -16.716, T('2027-01-10T20:00:00Z'), 48.86, 2.35);
  assert.ok(Math.abs(a[0] - 11.44) < .2 && Math.abs(a[1] - 132.66) < .2, 'Sirius vue de Paris');
  for (const [v, a2, m, j, iso] of [['paris', 2027, 1, 10, '2027-01-10T16:14:30Z'], ['paris', 2027, 6, 21, '2027-06-21T19:57:48Z'], ['casablanca', 2027, 1, 10, '2027-01-10T17:40:25Z'], ['casablanca', 2027, 6, 21, '2027-06-21T19:43:36Z']]) {
    const V = ville(v), c = E.cielCoucher(a2, m, j, V[2], V[3]); assert.ok(Math.abs(c - Date.parse(iso)) < 2 * 6e4, `${v} ${iso}`);
    const s = E.cielSoir(a2, m, j, V[2], V[3]); assert.ok(s - c > 65 * 6e4 && s - c < 75 * 6e4 && s % 3e5 === 0, 'la nuit noire, arrondie à 5 minutes');
  }
  // l'étoile Polaire est toujours au nord, à la hauteur de la latitude
  const pol = E.cielAltAz(37.95, 89.26, T('2027-04-01T21:00:00Z'), 48.86, 2.35); assert.ok(Math.abs(pol[0] - 48.86) < 1 && (pol[1] < 2 || pol[1] > 358));
});

test('les phrases du soir : justes, complètes, pour chaque jour et chaque ville', () => {
  // le dimanche du Lion : Jupiter et Mars sont de la partie, et le Lion se voit
  const C = E.cielCeSoir('2027-02-21', ville('paris')), ph = E.cielPhrases(C).join(' ');
  assert.equal(C.id, 'lion'); assert.ok(C.fig.haut >= 7); assert.match(ph, /Trois planètes ce soir : Jupiter vers l’est, [^;]+ ; Mars vers l’est, [^;]+ ; Saturne vers l’ouest/); assert.match(ph, /ne scintille pas/); assert.match(ph, /Le Lion : /); assert.match(ph, /point d’interrogation/);
  // la super Lune du 22 janvier
  const L = E.cielCeSoir('2027-01-22', ville('paris')); assert.equal(L.ph.i, 4); assert.equal(L.rdv.dans, 0); assert.match(E.cielPhrases(L).join(' '), /La Lune est pleine\..*Aujourd’hui : Super Lune\./);
  assert.match(E.cielPhrases(L).join(' '), /Vénus, elle, brille le matin/, 'Vénus est une étoile du matin en janvier 2027');
  assert.doesNotMatch(E.cielPhrases(E.cielCeSoir('2027-08-20', ville('paris'))).join(' '), /brille le matin/);
  assert.doesNotMatch(E.cielPhrases(E.cielCeSoir('2027-05-23', ville('paris'))).join(' '), /tout près de l’horizon, à \d poing/);
  assert.equal(E.cielRdv('2027-01-19').dans, 3); assert.equal(E.cielRdv('2027-01-10'), null);
  assert.match(E.cielPhrases(E.cielCeSoir('2027-05-06', ville('paris')))[0], /La Lune est nouvelle/);
  assert.match(E.cielPhrases(E.cielCeSoir('2027-05-23', ville('paris'))).join(' '), /Dans 5 jours : Mercure le soir\./);
  assert.equal(E.cielHeure(new Date(2027, 4, 24, 0, 0).getTime()), 'minuit'); assert.equal(E.cielHeure(new Date(2027, 4, 23, 21, 5).getTime()), '21 h 05'); assert.equal(E.cielHeure(new Date(2027, 4, 23, 19, 0).getTime()), '19 h');
  // le Scorpion : en partie caché depuis Paris, entier depuis Casablanca
  assert.equal(E.cielCeSoir('2027-05-23', ville('paris')).cache, true); assert.equal(E.cielCeSoir('2027-05-23', ville('casablanca')).cache, false);
  // tous les jours du plan, quatre villes (dont une au sud de l'équateur) : jamais de trou dans une phrase
  for (const v of ['paris', 'casablanca', 'montreal', 'saint-denis']) for (let t = Date.UTC(2026, 11, 27); t <= Date.UTC(2027, 8, 30); t += 864e5) {
    const jour = new Date(t).toISOString().slice(0, 10), X = E.cielCeSoir(jour, ville(v)), P = E.cielPhrases(X);
    assert.ok(P.length >= 2 && P.length <= 6, jour);
    for (const p of P) assert.ok(p.length > 20 && p.length < 330 && !/undefined|NaN|null|\[object/.test(p), `${v} ${jour} : ${p}`);
    assert.ok(X.soir > t + 10 * 36e5 - X.lon * 24e4 && X.soir < t + 26 * 36e5 - X.lon * 24e4, 'le soir est bien le soir');
    assert.ok(Number.isFinite(X.fig.alt) && Number.isFinite(X.fig.az) && X.fig.t >= X.soir);
    const svg = E.cielPanorama(X, ['orion', 'lion']); assert.ok(svg.startsWith('<svg') && svg.endsWith('</svg>') && !/NaN|undefined/.test(svg), `${v} ${jour} : dessin`);
  }
});

test('la ville : devinée d’après l’heure de la tablette, gardée si on la choisit', () => {
  assert.equal(monde({}, 'Africa/Casablanca').cielVille()[0], 'casablanca');
  assert.equal(monde({}, 'Europe/Paris').cielVille()[0], 'paris');
  assert.equal(monde({}, 'Asia/Tokyo').cielVille()[0], 'paris');
  assert.equal(monde({ ciel: { v: 'lyon' } }, 'Africa/Casablanca').cielVille()[0], 'lyon');
  const ids = E.CIEL_VILLES.map(v => v[0]); assert.equal(new Set(ids).size, ids.length);
  for (const v of E.CIEL_VILLES) assert.ok(Math.abs(v[2]) <= 60 && Math.abs(v[3]) <= 180 && v[1].length > 2);
  for (const k in E.CIEL_FUSEAU) assert.ok(ids.includes(E.CIEL_FUSEAU[k]), k);
});

test('les rendez-vous de 2027 : dans l’ordre, datés, et la consigne de sécurité pour l’éclipse', () => {
  E.CIEL_RDV.forEach((r, i) => { assert.match(r[0], /^2027-\d\d-\d\d$/); if (i) assert.ok(r[0] > E.CIEL_RDV[i - 1][0]); assert.ok(r[1].length > 5 && r[2].length > 30 && /[.!]$/.test(r[2])); });
  assert.match(E.CIEL_RDV.find(r => r[0] === '2027-08-02')[2], /jamais le Soleil sans lunettes/);
});

test('la Lune dessinée : un croissant fin, une Lune pleine, et retournée au sud de l’équateur', () => {
  const nord = E.cielLuneSVG(0, 0, 10, 40, false), sud = E.cielLuneSVG(0, 0, 10, 40, true);
  assert.match(nord, /A10 10 0 0 1 0 10A/); assert.match(sud, /A10 10 0 0 0 0 10A/);
  assert.ok(!/NaN/.test(E.cielLuneSVG(5, 5, 13, 180, false) + E.cielLuneSVG(5, 5, 13, 0, false) + E.cielLuneSVG(5, 5, 13, 270, false)));
  assert.match(E.cielVignette('orion', true), /<line/); assert.doesNotMatch(E.cielVignette('orion', false), /<line/);
});

test('tracer une figure finit par une question, et ne demande jamais la position de la tablette', () => {
  const src = lis('src/c2_ciel.js'), trace = src.slice(src.indexOf('function cielTracer('), src.indexOf('/* ---------- 8.'));
  assert.match(trace, /if\(o\.sansQuestion\)return suite\(\);\s*askQ\(\{kind:'m'/, 'la question vient juste après le tracé, sauf si le monstre du dimanche pose la sienne');
  assert.doesNotMatch(src, /geolocation|getCurrentPosition/);
  // la carte du soir se ferme proprement : elle rend la main au menu
  assert.match(src, /const cielFerme=\(\)=>\{SFX\.tap\(\);closeModal\(\);if\(state==='menu'\)showMenu\(\)\}/);
});
