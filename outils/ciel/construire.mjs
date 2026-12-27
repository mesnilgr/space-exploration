// Fabrique src/c1_etoiles.js : les étoiles du vrai ciel et les figures à tracer.
//   node outils/ciel/construire.mjs
// Entrées : etoiles.mjs (catalogue Yale réduit, domaine public) et figures.mjs (écrit à la main). Voir LISEZMOI.md.
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { CATALOGUE } from './etoiles.mjs';
import { FIGURES, NOMS, TACHES } from './figures.mjs';

// le texte de src/c1_etoiles.js (tests/ciel.test.mjs vérifie que le fichier du dépôt est bien celui-là)
export function fabrique() {
const MAG_MAX = 3.6;                       // toutes les étoiles au moins aussi brillantes sont dans le jeu (environ 300)
const lignes = CATALOGUE.trim().split('\n');
const cat = lignes.map(l => { const [hr, con, bayer, ad, dec, mag, temp] = l.split(','); return { hr, con, bayer, ad: +ad, dec: +dec, mag: +mag, temp: +temp || 6000 }; });
const parHR = new Map(cat.map(s => [s.hr, s]));
parHR.get('4968').mag = 4.3;               // alpha de la Chevelure : deux étoiles collées, vues comme une seule de magnitude 4,3

// « Tau:β » ou « β » (dans la constellation de la figure) ou « HR4968 » → l'étoile du catalogue
function trouve(cle, con) {
  if (cle.startsWith('HR')) { const s = parHR.get(cle.slice(2)); if (!s) throw Error('étoile absente : ' + cle); return s; }
  const [c, b] = cle.includes(':') ? cle.split(':') : [con, cle];
  const nu = x => x.replace(/[¹²³]/g, '');     // « β » trouve aussi « β¹ » : la plus brillante des deux
  const r = cat.filter(s => s.con === c && (s.bayer === b || nu(s.bayer) === b)).sort((x, y) => (y.bayer === b) - (x.bayer === b) || x.mag - y.mag);
  if (!r.length) throw Error(`étoile absente du catalogue : ${c}:${b}`);
  return r[0];
}

// 1. quelles étoiles entrent dans le jeu
const garde = new Set(cat.filter(s => s.mag <= MAG_MAX));
const fig = {};
for (const [id, F] of Object.entries(FIGURES)) {
  const traits = F.traits.split(' ').map(t => { const k = t.split('-'); if (k.length !== 2) throw Error(`trait mal écrit dans ${id} : ${t}`); return k.map(x => trouve(x, F.con)); });
  const plus = (F.plus || '').split(' ').filter(Boolean).map(x => trouve(x, F.con));
  traits.flat().concat(plus).forEach(s => garde.add(s));
  fig[id] = { n: F.n, traits, plus };
}
const noms = new Map(Object.entries(NOMS).map(([k, n]) => { const s = trouve(k); garde.add(s); return [s, n]; }));

// 2. les plus brillantes d'abord : l'indice d'une étoile est son rang. Deux étoiles collées (une double) n'en font qu'une : on garde celle des figures, sinon la plus brillante.
const utiles = new Set([...Object.values(fig).flatMap(F => F.traits.flat().concat(F.plus)), ...noms.keys()]);
const tri = [...garde].sort((a, b) => utiles.has(b) - utiles.has(a) || a.mag - b.mag || a.hr - b.hr), seules = [];
for (const s of tri) if (utiles.has(s) || !seules.some(o => Math.abs(o.dec - s.dec) < .04 && Math.abs(o.ad - s.ad) * Math.cos(s.dec * Math.PI / 180) < .04)) seules.push(s);
const jeu = seules.sort((a, b) => a.mag - b.mag || a.hr - b.hr);
const rang = new Map(jeu.map((s, i) => [s, i]));
const couleur = t => t >= 10000 ? 0 : t >= 7000 ? 1 : t >= 5200 ? 2 : t >= 3900 ? 3 : 4;   // bleu, blanc, jaune, orange, rouge
const r10 = x => Math.round(x * 10);

// 3. vérifications : une figure se trace d'un seul tenant, sans trait en double
for (const [id, F] of Object.entries(fig)) {
  const vus = new Set(), faits = new Set();
  F.traits.forEach(([a, b], i) => {
    if (a === b) throw Error(`${id} : un trait relie une étoile à elle-même`);
    const k = [rang.get(a), rang.get(b)].sort().join('-'); if (faits.has(k)) throw Error(`${id} : trait en double`); faits.add(k);
    if (i && !vus.has(a) && !vus.has(b)) throw Error(`${id} : le trait ${i + 1} ne touche pas le dessin déjà tracé`);
    vus.add(a); vus.add(b);
  });
}

const sortie = `// FICHIER GÉNÉRÉ par outils/ciel/construire.mjs : ne pas le modifier à la main (voir outils/ciel/LISEZMOI.md).
// Le vrai ciel : ${jeu.length} étoiles du catalogue Yale (domaine public), les plus brillantes d'abord.
// Une étoile = [ascension droite × 10, déclinaison × 10 (degrés, J2000), magnitude × 10, couleur de 0 (bleu) à 4 (rouge)].
const ETOILES=${JSON.stringify(jeu.map(s => [r10(s.ad), r10(s.dec), r10(s.mag), couleur(s.temp)]))};
const ETOILE_NOM=${JSON.stringify(Object.fromEntries([...noms].map(([s, n]) => [rang.get(s), n]).sort((a, b) => a[0] - b[0])))};
// Les figures : n = le nom, l = les traits dans l'ordre du tracé (rangs de deux étoiles), p = étoiles montrées en plus.
const CIEL_FIG=${JSON.stringify(Object.fromEntries(Object.entries(fig).map(([id, F]) => [id, { n: F.n, l: F.traits.map(t => t.map(s => rang.get(s))), ...(F.plus.length ? { p: F.plus.map(s => rang.get(s)) } : {}) }])))};
// Amas et nébuleuses : a et d = ascension droite et déclinaison × 10.
const CIEL_TACHE=${JSON.stringify(Object.fromEntries(Object.entries(TACHES).map(([id, T]) => [id, { n: T.n, a: r10(T.ad), d: r10(T.dec) }])))};
`;
return sortie;
}
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const sortie = fabrique();
  writeFileSync(new URL('../../src/c1_etoiles.js', import.meta.url), sortie);
  console.log(`src/c1_etoiles.js : ${sortie.length} caractères`);
}
