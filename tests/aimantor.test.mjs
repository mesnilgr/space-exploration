// Jour 24 : Aimantor, le géant magnétique de Ganymède (nouveau lieu sur gabarit). Tests légers, sans navigateur.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const lis = f => readFileSync(new URL('../' + f, import.meta.url), 'utf8');
const src = lis('src/m24_aimantor.js'), lieu = lis('src/l05_ganymede.js');
const [haut, bas] = src.split(/^\/\/==== LIEU ganymede ====.*$/m);
const field = k => (haut.match(new RegExp(`\\b${k}:'([^']+)'`)) || [])[1];
const fn = (s, name) => { const i = s.indexOf(`function ${name}(`); assert.ok(i >= 0, name); let d = 0, j = s.indexOf('{', s.indexOf(')', i)); for (; j < s.length; j++) { if (s[j] === '{') d++; else if (s[j] === '}' && --d === 0) break; } return s.slice(i, j + 1); };
const ligne = (s, debut) => s.split('\n').find(l => l.startsWith(debut));
const OUTILS = `const rint=(a,b)=>a+Math.floor(Math.random()*(b-a+1));const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};`;
const G = new Function(OUTILS + ligne(bas, 'const AM_FER=') + ligne(bas, 'const AM_PAS=') + ligne(bas, 'const AM_POLES=') + fn(bas, 'amTire') + fn(bas, 'amManche') + fn(bas, 'amSuite') + fn(bas, 'amDir')
  + 'return{amManche,amSuite,amDir,AM_FER,AM_PAS,AM_POLES}')();

test('Aimantor vient le lendemain de Volcanix, sur le nouveau lieu Ganymède, et Bip peut l’appeler d’ailleurs', () => {
  assert.match(lis('build.sh'), /src\/m23_volcanix\.js src\/m24_aimantor\.js /);
  assert.match(lis('build.sh'), /src\/l04_io\.js src\/l05_ganymede\.js src\/g1_world\.js/);
  assert.match(haut, /addMonster\(\{id:'aimantor',day:24,planet:'ganymede',apres:'volcanix',appel:'/);
  assert.ok(!/\.ready=/.test(src), 'sur un lieu sur gabarit, « apres » remplace ready()');
  assert.match(lis('src/m23_volcanix.js'), /next:\{id:'aimantor'/);
  assert.match(lieu, /^lieuDef\('ganymede',\{/m); assert.match(lieu, /gal:\{n:'Ganymède'[^}]*avant:'Saturne'\}/); assert.match(lieu, /ouvre:'2027-01-01'/);
});

test('sa carte du Bestiaire est complète, avec le vrai fait sur le champ magnétique de Ganymède', () => {
  for (const k of ['n', 'e', 'where', 'fact', 'reward']) assert.ok(field(k), `champ ${k} manquant dans la fiche`);
  for (const k of ['why', 'factMore', 'story', 'fightT', 'wakeT']) assert.ok(new RegExp(`\\b${k}:'[^']+'`).test(bas), `champ ${k} manquant`);
  assert.equal(field('fact'), 'Ganymède, la plus grande lune du système solaire, est la seule lune connue qui a son propre champ magnétique.');
  assert.match(field('reward'), /gants aimants/);
  assert.match(haut, /next:\{id:'roulette'/, 'le teaser montre Roulette, le monstre du jour 25');
  assert.match(src, /science\.nasa\.gov\/jupiter\/jupiter-moons\/ganymede\/facts/); assert.match(lieu, /science\.nasa\.gov\/jupiter\/jupiter-moons\/ganymede\/facts/);
});

test('les gants aimants : dans la garde-robe sur tous les mondes, jamais mis d’office, et ils attirent les étoiles de loin', () => {
  assert.match(haut, /COSTUMES\.push\(\{id:'gantsaimants',slot:'gants',/);
  assert.match(haut, /cosParts\.gantsaimants=g/);
  assert.match(fn(bas, 'amRewardFilm'), /const prev=Q\.cos\.gants\|\|null;giveCostume\('gantsaimants'\);Q\.cos\.gants=prev;applyCostumes\(\);save\(\)/);
  assert.ok(!/\.(upd|fight|intro|start|daily)\s*=/.test(haut), 'rien de son jeu au-dessus de la ligne LIEU');
  // le pouvoir est dans le noyau (il marche partout) et n'agit que gants mis, à pied
  assert.match(haut, /AM\.always=dt=>\{\n if\(Q\.cos\.gants!=='gantsaimants'\|\|state!=='play'\|\|me\.car\|\|!pickups\.length\)return;/);
  // une étoile à 8 m glisse vers le chevalier ; une à 12 m ne bouge pas
  const code = haut.slice(haut.indexOf('const AM_ATTIRE'), haut.indexOf('jeuTest('));
  const monde = { Q: { cos: { gants: 'gantsaimants' } }, state: 'play', me: { car: false, p: { x: 0, y: 0, z: 0 } } };
  const pos = (x, z) => ({ m: { visible: true, position: { x, y: 1.2, z } } });
  const pickups = [pos(8, 0), pos(12, 0)], AM = {};
  new Function('AM', 'Q', 'state', 'me', 'pickups', code)(AM, monde.Q, monde.state, monde.me, pickups);
  for (let i = 0; i < 60; i++) AM.always(1 / 30);
  assert.ok(pickups[0].m.position.x < 1.5, 'l’étoile proche arrive dans les mains'); assert.equal(pickups[1].m.position.x, 12);
  monde.Q.cos.gants = null; const p2 = [pos(8, 0)]; const AM2 = {};
  new Function('AM', 'Q', 'state', 'me', 'pickups', code)(AM2, monde.Q, monde.state, monde.me, p2); AM2.always(1);
  assert.equal(p2[0].m.position.x, 8, 'sans les gants, rien ne bouge');
});

test('toutes ses questions s’écrivent au clavier et passent par askQ, au niveau normal de l’enfant', () => {
  assert.ok(!/openQuiz\(|openSpell\(|\bw:\[/.test(src), 'pas de choix ni de liste de mots à soi');
  const kinds = [...bas.matchAll(/\(\[('[a-z]+'(?:,'[a-z]+')+)\]\[(?:n|fight\.ph)\]/g)].flatMap(m => m[1].split(','));
  assert.ok(kinds.length >= 12, `${kinds.length} questions`); for (const k of kinds) assert.ok(["'m'", "'sp'"].includes(k), k);
  assert.match(fn(bas, 'amAsk'), /easy:false/);
  assert.match(bas, /AM\.busy=\(\)=>AMS\.asking\|\|\(AMP\.on&&performance\.now\(\)-AMP\.t0<30000\)\|\|/, 'occupé seulement pendant une question ou une manche de course (30 s au plus)');
  // deux épreuves qui ne sont pas des gabarits : la boussole folle et la course des pôles
  assert.match(bas, /function amBoussoleUpd\(/); assert.match(bas, /function amCourseUpd\(/); assert.match(bas, /gabEpreuve\(\{mode:'choisir'/);
});

test('les aimants qui collent : vraie science (le fer colle, le reste non), et chaque manche a du bon et du faux', () => {
  // ce qu'un aimant attire : des objets en fer ou en acier ; jamais de piège (pièce, canette, cuillère : ça dépend du métal)
  for (const o of G.AM_FER) assert.match(o, /vis|trombone|épingle|clé|tournevis|roue/);
  for (const o of [...G.AM_FER, ...G.AM_PAS]) assert.ok(!/pièce|canette|cuill|fourchette|caillou/.test(o), o);
  for (let lv = 0; lv < 3; lv++) for (let i = 0; i < 3; i++) for (let k = 0; k < 200; k++) {
    const M = G.amManche(lv, i), B = M.bornes;
    assert.equal(B.length, lv ? 5 : 4); const bons = B.filter(b => b.bon).length;
    assert.ok(bons >= 2 && bons <= B.length - 1, 'au moins deux à toucher et une à laisser');
    assert.equal(new Set(B.map(b => b.lab)).size, B.length, 'deux bornes pareilles');
    if (i === 1) for (const b of B) { assert.equal(M.test(b.v), b.bon, b.lab); assert.ok(Number.isInteger(b.v) && b.v !== 5); }
    else for (const b of B) assert.equal(G.AM_FER.includes(b.lab), b.bon);
    assert.ok(!/undefined|NaN/.test(M.consigne + M.court));
  }
});

test('la course des pôles : les directions changent à chaque appel, et le Nord est bien vers le haut de la carte', () => {
  for (let lv = 0; lv < 3; lv++) for (let k = 0; k < 300; k++) {
    const d = k % 4, s = G.amSuite(lv, d); assert.equal(s.length, lv ? 4 : 3); assert.notEqual(s[0], d, 'pas le drapeau où l’on est déjà');
    for (let j = 1; j < s.length; j++) assert.notEqual(s[j], s[j - 1]);
    for (const i of s) assert.ok(i >= 0 && i <= 3);
  }
  const P = Object.fromEntries(G.AM_POLES.map(p => [p.k, p]));
  assert.equal(P.N.dz, -1); assert.equal(P.S.dz, 1); assert.equal(P.E.dx, 1); assert.equal(P.O.dx, -1);
  assert.equal(G.amDir(0, -10), 'au Nord'); assert.equal(G.amDir(0, 10), 'au Sud'); assert.equal(G.amDir(10, 1), 'à l’Est'); assert.equal(G.amDir(-10, 1), 'à l’Ouest');
});

test('jamais de punition : trop lent, une casserole sur la tête et on recommence avec plus de temps ; les chutes font juste rebondir', () => {
  const c = fn(bas, 'amCourseUpd'); assert.ok(!/hearts|hurt|degat/.test(c)); assert.match(c, /AMP\.tard\+\+/); assert.match(fn(bas, 'amAppel'), /\(AMP\.tard\?3:0\)/);
  const ch = fn(bas, 'amChuteUpd'); assert.ok(!/hearts|hurt|degat/.test(ch)); assert.match(ch, /SFX\.boing\(\)/);
});

test('Ganymède : les faits de ses balises viennent de la page lue', () => {
  assert.match(lieu, /Ganymède est la plus grande lune de tout le système solaire\./);
  assert.match(lieu, /seule lune connue qui a son propre champ magnétique/);
  assert.match(lieu, /Galilée a découvert Ganymède le 7 janvier 1610\./);
});

test('deux petits attrapés coup sur coup : le deuxième attend, sinon le premier restait bloqué (bug trouvé le 1er janv. 2027)', () => {
  // la question arrive 1,2 s après l'attrape : « occupé » doit être vrai tout de suite, pour Aimantor comme pour les monstres d'avant
  const cas = { 'src/m20_grelon.js': ['grCatch', 'GRS'], 'src/m21_orage.js': ['orCatch', 'ORS'], 'src/m22_abyssou.js': ['abCatch', 'ABS'], 'src/m23_volcanix.js': ['vxCatch', 'VXS'], 'src/m24_aimantor.js': ['amCatch', 'AMS'] };
  for (const [f, [nom, S]] of Object.entries(cas)) {
    const c = fn(lis(f), nom); const garde = c.indexOf(`${S}.asking)return;`), pose = c.indexOf(`${S}.asking=true;`), delai = c.indexOf('setTimeout(');
    assert.ok(garde > 0 && pose > garde && pose < delai, `${f} : ${nom} doit mettre ${S}.asking avant d'attendre la question`);
  }
  // à la fin d'une manche (course des pôles, volcans qui grondent), la manche suivante ne repart pas avant la question
  assert.match(bas, /AMP\.on=false;AMS\.asking=true;SFX\.ok\(\)/);
  assert.match(lis('src/m23_volcanix.js'), /VXM\.on=false;VXS\.asking=true;SFX\.ok\(\)/);
});
