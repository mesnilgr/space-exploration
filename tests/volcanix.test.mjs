// Jour 23 : Volcanix, le cracheur de soufre d'Io (nouveau lieu sur gabarit). Tests légers, sans navigateur.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const lis = f => readFileSync(new URL('../' + f, import.meta.url), 'utf8');
const src = lis('src/m23_volcanix.js'), lieu = lis('src/l04_io.js');
const [haut, bas] = src.split(/^\/\/==== LIEU io ====.*$/m);
const field = k => (haut.match(new RegExp(`\\b${k}:'([^']+)'`)) || [])[1];
const fn = (s, name) => { const i = s.indexOf(`function ${name}(`); assert.ok(i >= 0, name); let d = 0, j = s.indexOf('{', s.indexOf(')', i)); for (; j < s.length; j++) { if (s[j] === '{') d++; else if (s[j] === '}' && --d === 0) break; } return s.slice(i, j + 1); };
const OUTILS = `const rint=(a,b)=>a+Math.floor(Math.random()*(b-a+1));const vxNb=n=>String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g,' ');`;
const G = new Function(OUTILS + fn(bas, 'vxSuite') + 'return{vxSuite}')();

test('Volcanix vient le lendemain d’Abyssou, sur le nouveau lieu Io, et Bip peut l’appeler d’ailleurs', () => {
  assert.match(lis('build.sh'), /src\/m22_abyssou\.js src\/m23_volcanix\.js /);
  assert.match(lis('build.sh'), /src\/l03_europe\.js src\/l04_io\.js /);
  assert.match(haut, /addMonster\(\{id:'volcanix',day:23,planet:'io',apres:'abyssou',appel:'/);
  assert.ok(!/\.ready=/.test(src), 'sur un lieu sur gabarit, « apres » remplace ready()');
  assert.match(lis('src/m22_abyssou.js'), /next:\{id:'volcanix'/);
  assert.match(lieu, /^lieuDef\('io',\{/m); assert.match(lieu, /gal:\{n:'Io'[^}]*avant:'Saturne'\}/); assert.match(lieu, /ouvre:'2026-12-31'/);
});

test('sa carte du Bestiaire est complète, avec le vrai fait sur les volcans d’Io', () => {
  for (const k of ['n', 'e', 'where', 'fact', 'reward']) assert.ok(field(k), `champ ${k} manquant dans la fiche`);
  for (const k of ['why', 'factMore', 'story', 'fightT', 'wakeT']) assert.ok(new RegExp(`\\b${k}:'[^']+'`).test(bas), `champ ${k} manquant`);
  assert.match(field('fact'), /Io est le monde le plus volcanique du système solaire : elle a des centaines de volcans\./);
  assert.match(bas, /factMore:'Certains volcans d’Io lancent des fontaines de lave à des dizaines de kilomètres de haut\./);
  assert.match(field('reward'), /combinaison anti-chaleur/);
  assert.match(haut, /next:\{id:'aimantor'/, 'le teaser montre Aimantor, le monstre du jour 24');
  assert.match(haut, /Ganymède/);
});

test('la combinaison anti-chaleur : dans la garde-robe sur tous les mondes, jamais mise d’office', () => {
  assert.match(haut, /COSTUMES\.push\(\{id:'antichaleur',slot:'suit',/);
  assert.match(haut, /cosParts\.antichaleur=g/);
  assert.match(fn(bas, 'vxRewardFilm'), /const prev=Q\.cos\.suit\|\|null;giveCostume\('antichaleur'\);Q\.cos\.suit=prev;applyCostumes\(\);save\(\)/);
  assert.ok(!/\.(upd|fight|intro|start|daily)\s*=/.test(haut), 'rien de son jeu au-dessus de la ligne LIEU');
});

test('toutes ses questions s’écrivent au clavier et passent par askQ, au niveau normal de l’enfant', () => {
  assert.ok(!/openQuiz\(|openSpell\(|\bw:\[/.test(src), 'pas de choix ni de liste de mots à soi');
  const kinds = [...bas.matchAll(/\(\[('[a-z]+'(?:,'[a-z]+')+)\]\[(?:n|fight\.ph|VXT\.p)\]/g)].flatMap(m => m[1].split(','));
  assert.ok(kinds.length >= 12, `${kinds.length} questions`); for (const k of kinds) assert.ok(["'m'", "'sp'"].includes(k), k);
  assert.match(fn(bas, 'vxAsk'), /easy:false/);
  assert.match(bas, /VX\.busy=\(\)=>VXS\.asking\|\|VXS\.ecoute\|\|\(VXM\.on&&performance\.now\(\)-VXM\.t0<25000\)\|\|/, 'occupé seulement pendant une question ou une courte manche de mémoire (25 s au plus)');
  // deux épreuves qui ne sont pas des gabarits : la plaine de lave et la mémoire des volcans
  assert.match(bas, /function vxLaveUpd\(/); assert.match(bas, /function vxMemFrappe\(/); assert.match(bas, /gabEpreuve\(\{mode:'ordre'/);
});

test('les suites de nombres : le nombre demandé n’est sur aucune pierre, se tape au pavé et suit le même pas', () => {
  for (let lv = 0; lv < 3; lv++) for (let i = 0; i < 3; i++) for (let k = 0; k < 300; k++) {
    const S = G.vxSuite(lv, i), t = S.termes, M = S.M;
    assert.equal(t.length, lv ? 5 : 4);
    for (let j = 1; j < t.length; j++) assert.equal(t[j] - t[j - 1], S.pas);
    assert.equal(M.ans, t[t.length - 1] + S.pas); assert.ok(!t.includes(M.ans), 'la réponse n’est pas sur une pierre');
    assert.ok(Number.isInteger(M.ans) && M.ans > 0 && String(M.ans).length <= 6, String(M.ans));
    assert.equal(new Set(t.map(String)).size, t.length, 'deux pierres pareilles');
    assert.ok(M.full.includes(String(M.ans)) && M.cid === 'ext' && !/undefined|NaN/.test(M.txt + M.say + M.full));
    if (lv === 0) assert.ok(M.ans <= 60, 'à 5-6 ans, des petits nombres');
    if (lv === 2) assert.ok(M.ans < 1000, 'des nombres qu’on sait lire');
  }
});

test('la lave ne fait jamais mal, et elle n’est chaude que pendant l’épreuve (les cristaux du jour restent faciles)', () => {
  assert.match(bas, /const vxLaveChaude=\(\)=>vxTrial\(\)===1;/);
  const r = fn(bas, 'vxRebond'); assert.ok(!/hearts|hurt|degat/.test(r), 'pas de cœur perdu'); assert.match(r, /fesses qui fument/);
  assert.match(fn(bas, 'vxLaveUpd'), /if\(!vxLaveChaude\(\)\|\|me\.car\|\|film\.on\|\|VXS\.asking\)return;/);
});

test('Io : les faits de ses balises viennent des pages lues, et le jeu dit que sa lave est pour rire', () => {
  assert.match(lieu, /Io est le monde le plus volcanique de tout le système solaire\./);
  assert.match(lieu, /science\.nasa\.gov\/jupiter\/jupiter-moons\/io\/facts/);
  assert.match(lieu, /Dans le jeu, la lave ne fait pas mal : on rebondit\./);
});

test('les trois pierres dorées faites : le rayon ne cherche plus de pierre (bug trouvé le 31 déc. 2026, le cristal ne venait pas)', () => {
  // VX.target était appelé par setObjective dans monGiveCrystal : sans pierre dorée restante, il plantait et le cristal n'arrivait jamais
  const t = bas.slice(bas.indexOf('VX.target=()=>'), bas.indexOf('VX.target2='));
  assert.match(t, /const s=VXW\.stones\.find\(x=>x\.gold===VXT\.p\);if\(!s\)return null;/);
  assert.match(bas, /const s=VXW\.stones\.find\(x=>x\.gold===VXT\.p\);if\(s\)c\.fillText/);
});

test('les volcans qui grondent : on ne peut pas frapper avant d’avoir vu la suite (bug trouvé le 31 déc. 2026)', () => {
  assert.match(fn(bas, 'vxMemManche'), /VXM\.on=true;VXM\.joue=true;/);
  assert.match(fn(bas, 'vxMemFrappe'), /if\(!VXM\.on\|\|VXM\.joue\|\|VXS\.asking\)return;/);
  assert.match(fn(bas, 'vxMemFrappe'), /VXM\.k=0;VXM\.joue=true;/);
});

test('le pluriel de « cristal » est « cristaux » (Bip disait « Encore 2 cristalx », vu le 31 déc. 2026)', () => {
  for (const f of ['src/g2_play.js', 'src/m00_monstres.js']) { const s = lis(f); assert.ok(!/cristal\$\{[^}]*'x'/.test(s), f); assert.match(s, /'cristaux':'cristal'/); }
});
