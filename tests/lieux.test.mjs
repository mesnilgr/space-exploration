// Les lieux sur gabarit (src/l00_lieux.js, src/lNN_*.js) : la fiche de chaque lieu, son paquet, et qui appelle d'où. Sans navigateur.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
const lis = f => readFileSync(new URL('../' + f, import.meta.url), 'utf8');
const build = lis('build.sh'), liste = build.match(/src\/[a-z0-9_]+\.js/g), html = lis('index.html');
const fiches = liste.filter(f => /\/l(0[1-9]|[1-9]\d)_/.test(f));
const paquets = JSON.parse(html.match(/const LIEUX_PAQUETS=(\{[^;]*\});/)[1]);
const coupe = f => { const s = lis(f), m = /^\/\/==== LIEU ([a-z0-9]+) ====.*$/m.exec(s); return { haut: s.slice(0, m.index), bas: s.slice(m.index + m[0].length), lieu: m[1] }; };
const registre = () => vm.runInNewContext(lis('src/l00_lieux.js') + ';({LIEUX_DEF,LIEU_DEFAUT,lieuDef,lieuxListe})', { Object, Error });
const couleur = c => typeof c === 'number' ? c >= 0 && c <= 0xffffff : /^#[0-9a-f]{6}$/i.test(c);
// les morceaux que le jeu sait jouer (TRACKS, dans src/g3_ui.js) : la liste d'un lieu ne peut citer que ceux-là
const MORCEAUX = (g => Object.keys(new Function(g.slice(g.indexOf('const TRACKS={'), g.indexOf('const NOTE_I')) + 'return TRACKS')()))(lis('src/g3_ui.js'));
const PLANETES = [...lis('src/edu.js').matchAll(/\{n:'([^']+)',c:'#/g)].map(m => m[1]);
const MIN = { nom: 'le rocher', titre: 'Rocher', sur: 'sur le rocher', de: 'du rocher', cap: 'Cap sur le rocher !', mission: 'Mission Rocher', ouvre: '2027-02-01', charge: ['Arrivée…', 'linear-gradient(#000,#111)'], gal: { n: 'Rocher' } };

test('le registre : une fiche incomplète, mal nommée ou avec un champ inconnu est refusée tout de suite', () => {
  const R = registre();
  const L = R.lieuDef('rocher', { ...MIN, grav: 15 });
  assert.equal(R.LIEUX_DEF.rocher, L); assert.equal(L.id, 'rocher'); assert.equal(L.grav, 15); assert.equal(L.nf, 8); assert.deepEqual([...L.faits], []); assert.deepEqual([...L.bienvenue], ['', '']);
  assert.throws(() => R.lieuDef('rocher', MIN), /déjà pris/);
  for (const id of ['mars', 'lune', 'terre', 'saturne']) assert.throws(() => R.lieuDef(id, MIN), /déjà pris/, id);
  for (const id of ['Lune2', 'a', 'un-lieu', '2pac', 'été', 'constructor0123456'.slice(0, 13)]) assert.throws(() => R.lieuDef(id, MIN), /n'est pas un nom de lieu \(2 à 12 lettres/, id);
  // deux lettres suffisent : Io, la lune de Jupiter
  assert.equal(R.lieuDef('io', { ...MIN, gal: { n: 'Io' } }).id, 'io');
  // une bille par lieu : ni celle d'un monde d'origine, ni celle d'un autre lieu
  for (const n of ['Mars', 'Lune', 'Terre', 'Saturne', 'Rocher', 'Io', '']) assert.throws(() => R.lieuDef('doublon', { ...MIN, gal: { n } }), /la bille « .* » est déjà prise/, n);
  for (const k of Object.keys(MIN)) { const f = { ...MIN }; delete f[k]; assert.throws(() => R.lieuDef('autre', f), new RegExp('il manque « ' + k + ' »')); }
  assert.throws(() => R.lieuDef('autre', { ...MIN, gravite: 3 }), /« gravite » n'existe pas/);
  assert.throws(() => R.lieuDef('autre', { ...MIN, ouvre: '11/01/2027' }), /AAAA-MM-JJ/);
  // pas de piège avec les noms hérités des objets
  assert.equal(R.LIEUX_DEF.constructor, undefined); assert.equal(R.LIEUX_DEF.toString, undefined);
  // deux fiches ne partagent pas leurs listes
  const M = R.lieuDef('autre', { ...MIN, gal: { n: 'Autre' } }); M.faits.push(1); assert.equal(L.faits.length, 0);
  R.lieuDef('avant', { ...MIN, ouvre: '2027-01-15', gal: { n: 'Avant' } }); assert.deepEqual([...R.lieuxListe()].map(x => x.id), ['avant', 'rocher', 'io', 'autre'], 'rangés par date d’ouverture');
});

test('chaque lieu : une fiche complète, un décor qui tient dans le terrain, des textes pour chaque usage', () => {
  assert.ok(fiches.length >= 1);
  const R = registre(), vus = new Set();
  for (const f of fiches) {
    const { haut, lieu } = coupe(f);
    vm.runInNewContext(haut, { lieuDef: R.lieuDef });
    const L = R.LIEUX_DEF[lieu], ou = f + ' : ';
    assert.ok(L, ou + 'la fiche lieuDef porte le même nom que la ligne LIEU (' + lieu + ')');
    assert.ok(!vus.has(lieu)); vus.add(lieu);
    assert.ok(liste.indexOf(f) > liste.indexOf('src/l00_lieux.js') && liste.indexOf(f) < liste.indexOf('src/g1_world.js'), ou + 'la fiche se lit avant la construction du monde');
    // les textes
    assert.match(L.nom, /^(la |le |les |l’)?[\p{L}]/u, ou + 'nom'); assert.match(L.titre, /^\p{Lu}/u, ou + 'titre'); assert.match(L.sur, /^(sur|dans|près|au|aux|à|en) /, ou + 'sur');
    assert.match(L.de, /^(de |du |des |d’)/, ou + 'de'); assert.match(L.cap, /[.!]$/, ou + 'cap'); assert.ok(L.mission.length > 12 && L.mission.length <= 60, ou + 'mission (sous-titre du menu)');
    assert.ok(L.ouvre >= '2026-12-09' && L.ouvre <= '2027-06-27', ou + 'date d’ouverture dans le plan (les jours 2 à 30 du premier plan s’ouvrent le jour de leur release, en décembre 2026)'); assert.equal(new Date(L.ouvre + 'T12:00:00Z').toISOString().slice(0, 10), L.ouvre);
    assert.match(L.charge[0], /…$/, ou + 'écran d’arrivée'); assert.match(L.charge[1], /^linear-gradient\(#[0-9a-f]{3,6},#[0-9a-f]{3,6}\)$/);
    assert.ok(L.gal.n && (PLANETES.includes(L.gal.n) || couleur(L.gal.c) && L.gal.s >= 20 && L.gal.s <= 90), ou + 'bille de la galaxie');
    if (L.gal.avant) assert.ok(PLANETES.includes(L.gal.avant), ou + 'gal.avant est une planète de la galaxie');
    for (const t of [L.nom, L.titre, L.sur, L.de, L.cap, L.mission]) assert.ok(!/'|undefined|\$\{/.test(t), ou + 'apostrophe droite ou texte raté : ' + t);
    // le décor
    assert.ok(L.ciel.length === 2 && L.ciel.every(couleur)); assert.ok(couleur(L.brume[0]) && L.brume[1] >= 40 && L.brume[1] < L.brume[2] && L.brume[2] <= 1500, ou + 'brume');
    assert.ok(couleur(L.hemi[0]) && couleur(L.hemi[1]) && L.hemi[2] > .2 && L.hemi[2] <= 2.2, ou + 'lumière du ciel'); assert.ok(couleur(L.soleil[0]) && L.soleil[1] > .5 && L.soleil[1] <= 3.2, ou + 'lumière du Soleil');
    assert.ok(L.disque[0] >= 0 && L.disque[0] <= 60 && couleur(L.disque[1])); assert.equal(typeof L.etoiles, 'boolean');
    assert.ok(L.sol.length === 4 && L.sol.every(couleur) && couleur(L.carte)); assert.ok(L.roches[0] >= 1 && L.roches[0] <= 400 && couleur(L.roches[1]));
    if (L.blocs) assert.ok(L.blocs[0] >= 1 && L.blocs[0] <= 80 && couleur(L.blocs[1]));
    assert.ok(L.relief >= 0 && L.relief <= 2 && L.bord >= 10 && L.bord <= 60 && L.grav >= 3 && L.grav <= 30 && typeof L.glisse === 'boolean');
    for (const a of L.astres) { const d = Math.hypot(...a.pos); assert.ok(a.r > 0 && a.pos.length === 3 && d >= 600 && d <= 1100 && a.pos[1] > 0, ou + 'un astre est trop près, trop loin ou sous l’horizon');
      assert.ok(Array.isArray(a.c) ? a.c.length >= 2 && a.c.every(couleur) : couleur(a.c)); if (a.halo) assert.ok(couleur(a.halo)); if (a.anneau) assert.ok(a.anneau[0] > a.r && a.anneau[1] > a.anneau[0] && couleur(a.anneau[2])); }
    // les zones plates : dans le terrain, sans toucher celle du vaisseau ni celle du Capitaine, ni se chevaucher
    const fixes = [[0, 0, 24], [36, 40, 14]];
    L.plats.forEach(([x, z, r], i) => { assert.ok(Math.hypot(x, z) + r <= 165 && r >= 8 && r <= 40, ou + `zone plate ${i} hors du terrain`);
      for (const [a, b, q] of [...fixes, ...L.plats.slice(0, i)]) assert.ok(Math.hypot(x - a, z - b) >= r + q, ou + `la zone plate ${i} en touche une autre`); });
    for (const [x, z, r] of [...L.crateres, ...L.sansRoche]) assert.ok(Math.hypot(x, z) <= 200 && r > 0 && r <= 60);
    assert.ok(Number.isInteger(L.nf) && L.nf >= 1 && L.nf <= 8); if (L.balises) assert.ok(L.balises.length >= L.nf && L.balises.every(([x, z]) => Math.hypot(x, z) <= 190));
    if (L.robots) assert.ok(L.robots.every(([x, z]) => Math.hypot(x, z) <= 190)); if (L.musique) { assert.ok(L.musique.length >= 2); for (const id of L.musique) assert.ok(MORCEAUX.includes(id), `${L.id} : le morceau « ${id} » n'existe pas (il n'y aurait plus de musique sur ce lieu)`); }
  }
});

test('chaque lieu : son paquet apporte autant de faits que de balises, une histoire et deux phrases de bienvenue', () => {
  const R = registre();
  assert.deepEqual(Object.keys(paquets).filter(k => !['mars', 'lune', 'saturne'].includes(k)).sort(), fiches.map(f => coupe(f).lieu).sort(), 'un paquet par fiche');
  for (const f of fiches) {
    const { haut, bas, lieu } = coupe(f), ou = f + ' : '; vm.runInNewContext(haut, { lieuDef: R.lieuDef }); const L = R.LIEUX_DEF[lieu];
    for (const nom of ['', 'Zoé']) {
      let o = null; vm.runInNewContext(bas, { lieuRaconte: x => { assert.equal(o, null, ou + 'un seul lieuRaconte'); o = x; }, SAVE: { name: nom } });
      assert.ok(o, ou + 'le paquet appelle lieuRaconte');
      assert.equal(o.faits.length, L.nf, ou + `${L.nf} balises, donc ${L.nf} faits`);
      for (const F of o.faits) { assert.deepEqual(Object.keys(F).sort(), ['e', 'm', 's', 't']); assert.ok(F.t.length >= 4 && F.t.length <= 30, ou + 'titre de balise : ' + F.t);
        assert.ok(F.s.length >= 30 && F.s.length <= 150 && /[.!]$/.test(F.s), ou + F.s); assert.ok(F.m.length >= 20 && F.m.length <= 200 && /[.!]$/.test(F.m), ou + F.m); assert.ok(F.e.length >= 1 && F.e.length <= 8);
        for (const ph of (F.s + ' ' + F.m).split(/(?<=[.!?:]) /)) assert.ok(ph.split(' ').length <= 26, ou + 'phrase trop longue pour un enfant : ' + ph); }
      assert.equal(new Set(o.faits.map(F => F.t)).size, L.nf, ou + 'deux balises ont le même titre');
      assert.ok(o.histoire.length >= 40 && o.histoire.length <= 260, ou + 'histoire');
      assert.ok(o.bienvenue.length === 2 && o.bienvenue.every(b => b.length >= 40 && b.length <= 280), ou + 'bienvenue');
      assert.equal(o.bienvenue[0].includes('Zoé'), nom === 'Zoé', ou + 'Bip dit le prénom quand il le connaît');
      assert.ok(!/undefined|null|NaN|'/.test(JSON.stringify(o).replace(/\\"/g, '')), ou + 'texte raté ou apostrophe droite');
    }
    // le paquet construit contient bien ces textes, et la première page ne les contient pas
    const t = lis(paquets[lieu]); assert.ok(t.includes('lieuRaconte({') && !html.includes('lieuRaconte({'), ou + 'les faits sont dans le paquet, pas dans index.html');
    assert.ok(html.includes(`lieuDef('${lieu}',`), ou + 'la fiche est dans index.html');
  }
});

// des morceaux du jeu, pris dans les sources et exécutés avec de faux voisins
const prends = (f, re) => { const m = re.exec(lis(f)); assert.ok(m, f + ' : ' + re); return m[0]; };
test('qui attend où : un monstre qui dit « apres » se passe de ready(), et le noyau sait s’il est prêt', () => {
  const src = prends('src/m00_monstres.js', /const MONS=\[\];[\s\S]*?const monFriends=/).replace(/const monFriends=$/, '') ;
  const monde = (jour = '2027-01-11') => { const ctx = { SAVE: { mon: {} }, WORLD: 'mars', today: () => jour, Object };
    return { E: vm.runInNewContext(src + ';({MONS,addMonster,monPret,monAttend,monParId,monAfter,monCur})', ctx), ctx, demain: j => { jour = j; } }; };
  const w = monde(), { E } = w;
  const vieux = E.addMonster({ id: 'vieux', planet: 'saturne', ready: () => true });                       // un monstre d'avant : il écrit son ready()
  const a = E.addMonster({ id: 'tachou', planet: 'soleil', apres: 'vieux', n: 'Tachou', e: '🕶️' });
  const b = E.addMonster({ id: 'coronette', planet: 'soleil', apres: 'tachou' });
  const c = E.addMonster({ id: 'premier', planet: 'autre', apres: null });
  assert.equal(typeof a.ready, 'function'); assert.equal(vieux.ready(), true);
  assert.equal(a.ready(), false, 'le monstre d’avant n’est pas encore ami'); assert.equal(E.monAttend('soleil'), null);
  assert.equal(c.ready(), true, 'apres:null : le tout premier, prêt tout de suite'); assert.equal(E.monAttend('autre'), c);
  assert.equal(E.monAttend('saturne'), null, 'un monstre sans « apres » : le noyau ne sait pas, il ne dit rien');
  vieux.s.friend = true; vieux.s.date = '2027-01-11';
  assert.equal(a.ready(), false, 'ami d’aujourd’hui : le suivant attend demain'); w.demain('2027-01-12');
  assert.equal(a.ready(), true); assert.equal(E.monAttend('soleil'), a); assert.equal(b.ready(), false);
  a.s.friend = true; a.s.date = '2027-01-12'; assert.equal(E.monAttend('soleil'), null, 'le suivant attend demain'); w.demain('2027-01-13'); assert.equal(E.monAttend('soleil'), b);
  b.s.friend = true; b.s.date = '2027-01-13'; w.demain('2027-01-20'); assert.equal(E.monAttend('soleil'), null, 'tous amis : plus personne n’attend');
  assert.equal(E.monPret(a), false, 'un ami n’attend plus');
});

test('la galaxie : une bille par lieu une fois sa date venue, à la bonne place', () => {
  const src = prends('src/g3_ui.js', /const GAL_ZONE=.*\n/) + prends('src/g3_ui.js', /function galaxieBilles\(\)\{[\s\S]*?\n\}/);
  const L = [{ id: 'soleil', ouvre: '2027-01-11', gal: { n: 'Soleil', c: '#ffc531', s: 74, avant: 'Mercure' } }, { id: 'mercure', ouvre: '2027-01-18', gal: { n: 'Mercure' } }, { id: 'kuiper', ouvre: '2027-02-01', gal: { n: 'Kuiper', c: '#99aacc', s: 30 } }];
  const P = [{ n: 'Mercure', c: '#b9a99a', s: 30 }, { n: 'Terre', c: '#4f9be0', s: 42 }, { n: 'Mars', c: '#d2622f', s: 36 }, { n: 'Saturne', c: '#e6cf8e', s: 60, ring: 1 }];
  const B = jour => vm.runInNewContext(src + ';galaxieBilles()', { PLANETS: P, lieuxListe: () => L, today: () => jour }).map(b => b.n + (b.go ? '→' + b.go : ''));
  assert.deepEqual(B('2027-01-10'), ['Mercure', 'Terre→terre', 'Mars→mars', 'Saturne→saturne'], 'avant sa date, un lieu ne se montre pas');
  assert.deepEqual(B('2027-01-11'), ['Soleil→soleil', 'Mercure', 'Terre→terre', 'Mars→mars', 'Saturne→saturne'], 'une nouvelle bille, avant Mercure');
  assert.deepEqual(B('2027-01-18'), ['Soleil→soleil', 'Mercure→mercure', 'Terre→terre', 'Mars→mars', 'Saturne→saturne'], 'une planète déjà dessinée devient un lieu');
  assert.deepEqual(B('2027-02-01').slice(-1), ['Kuiper→kuiper'], 'sans « avant », la bille se range au bout');
  assert.equal(P.length, 4, 'la liste des planètes n’est pas modifiée');
});

test('la galaxie par chapitres : chaque bille a le sien, on ouvre celui qui appelle, et la bille visée arrive au milieu', () => {
  const src = prends('src/g3_ui.js', /const GAL_ZONE=[\s\S]*?\n(?=function showGalaxy)/) + prends('src/g3_ui.js', /const galaxieGlisse=.*\n/);
  const L = [{ id: 'soleil', ouvre: '2027-01-11', gal: { n: 'Soleil', avant: 'Mercure' } }, { id: 'jupiter', ouvre: '2027-01-12', gal: { n: 'Jupiter' } },
    { id: 'proxima', ouvre: '2027-02-08', gal: { n: 'Proxima', zone: 'Les étoiles voisines' } }, { id: 'orion', ouvre: '2027-02-15', gal: { n: 'Orion', zone: 'Les étoiles voisines', avant: 'Proxima' } },
    { id: 'mammouths', ouvre: '2027-05-03', gal: { n: 'La Terre des mammouths', zone: 'Le voyage dans le temps' } }];
  const P = [{ n: 'Mercure' }, { n: 'Terre' }, { n: 'Mars' }, { n: 'Jupiter' }, { n: 'Saturne' }];
  const G = jour => vm.runInNewContext(src + ';({B:galaxieBilles(),galaxieZones,galaxieChoix,galaxieVise,galaxieGlisse,GAL_ZONE})', { PLANETS: P, lieuxListe: () => L, today: () => jour, Set });
  let g = G('2027-01-12');
  assert.deepEqual([...g.galaxieZones(g.B)], ['Le système solaire'], 'un seul chapitre : pas d’onglets');
  assert.deepEqual(g.B.map(b => b.n + (b.go ? '→' + b.go : '')), ['Soleil→soleil', 'Mercure', 'Terre→terre', 'Mars→mars', 'Jupiter→jupiter', 'Saturne→saturne'], 'Jupiter, déjà dessinée, devient un lieu');
  assert.ok(g.B.every(b => b.zone === g.GAL_ZONE));
  g = G('2027-05-03');
  assert.deepEqual([...g.galaxieZones(g.B)], ['Le système solaire', 'Les étoiles voisines', 'Le voyage dans le temps'], 'les chapitres, dans l’ordre où ils s’ouvrent');
  assert.deepEqual(g.B.filter(b => b.zone === 'Les étoiles voisines').map(b => b.n), ['Orion', 'Proxima'], '« avant » range aussi dans un chapitre');
  const bille = n => g.B.find(b => b.n === n), appelle = (...noms) => b => noms.includes(b.n);
  assert.equal(g.galaxieChoix(g.B, undefined, bille('Orion'), 'Mars'), 'Les étoiles voisines', 'le chapitre où un monstre appelle');
  assert.equal(g.galaxieChoix(g.B, undefined, undefined, 'La Terre des mammouths'), 'Le voyage dans le temps', 'sinon celui où l’on est');
  assert.equal(g.galaxieChoix(g.B, 'Le système solaire', bille('Orion'), 'Mars'), 'Le système solaire', 'l’onglet touché passe avant tout');
  assert.equal(g.galaxieChoix(g.B, 'Un chapitre inconnu', undefined, 'Mars'), 'Le système solaire');
  assert.equal(g.galaxieChoix(g.B, undefined, undefined, 'Nulle part'), 'Le système solaire', 'jamais sans chapitre');
  // la bille mise au milieu : celle que Bip annonce, sinon une autre qui appelle dans ce chapitre, sinon « Tu es ici »
  const sol = g.B.filter(b => b.zone === g.GAL_ZONE), noms = i => i < 0 ? null : sol[i].n;
  assert.equal(noms(g.galaxieVise(sol, bille('Jupiter'), appelle('Saturne', 'Jupiter'), 'Mars')), 'Jupiter', 'celle que Bip annonce passe avant Saturne');
  assert.equal(noms(g.galaxieVise(sol, bille('Orion'), appelle('Saturne', 'Orion'), 'Mars')), 'Saturne', 'l’annonce est dans un autre chapitre : ici, c’est Saturne qui appelle');
  assert.equal(noms(g.galaxieVise(sol, undefined, () => false, 'Mars')), 'Mars', 'personne n’appelle : « Tu es ici »');
  assert.equal(g.galaxieVise(g.B.filter(b => b.zone === 'Les étoiles voisines'), undefined, () => false, 'Mars'), -1, 'ni appel ni « Tu es ici » dans ce chapitre : la bande reste au début');
  // la bille visée arrive au milieu : 900 px visibles, une bille de 100 px placée à 1 200 px dans la bande
  assert.equal(g.galaxieGlisse(900, 1200, 100), 800);
  assert.equal(g.galaxieGlisse(900, 400, 100), 0, 'déjà au milieu : on ne bouge pas');
  assert.equal(g.galaxieGlisse(900, 20, 100), 0, 'une bille du début : la bande reste au début');
});

test('la galaxie : aucune classe d’une bille n’est aussi celle d’un autre bouton (une règle « .go » écrasait la planète)', () => {
  const page = lis('src/head.html'), css = page.slice(page.indexOf('<style>'), page.indexOf('</style>'));
  const bille = prends('src/g3_ui.js', /<\$\{can\(p\)\?'button':'div'\} class="pl[^"]*"/);
  const classes = ['pl', ...[...bille.matchAll(/' ([a-z]+)'/g)].map(m => m[1])];
  assert.deepEqual(classes, ['pl', 'done', 'play', 'ring', 'va', 'appel', 'ici'], 'les classes d’une bille (mets cette liste à jour si tu en ajoutes une)');
  // une règle « nue » : un sélecteur fait de cette seule classe (« .go{ », « .go:active{ », « .a,.go{ »), qui toucherait donc aussi la bille
  for (const c of classes.slice(1)) for (const m of css.matchAll(/(^|[},\n])\s*\.([a-zA-Z0-9_-]+)(?::[a-z-]+)?\s*(?=[,{])/g)) assert.notEqual(m[2], c, `la classe « ${c} » d’une bille a aussi une règle à elle seule dans la page`);
  assert.ok(/\.pl\.va\{/.test(css) && !/\.pl\.go\b/.test(css));
});

test('l’appel d’un lieu : le rayon ramène à la Comète et Bip le dit une fois, seulement quand rien ne presse ici', () => {
  const src = prends('src/g2l_lieux.js', /function lieuTarget\(\)\{[\s\S]*?\n(?=jeuTest)/);
  const soleil = { id: 'soleil', sur: 'sur la station Parasol', de: 'de la station Parasol', titre: 'Station Parasol', gal: { n: 'Soleil' } };
  const fais = (o = {}) => { const dits = []; const ctx = Object.assign({ WORLD: 'mars', IS_SAT: false, WS: { boss: true, facts: [] }, WFACTS: [1, 2], ICI: null, P: { ship: [0, 0] }, boss: { on: false, p: { x: 5, z: 6 } }, tour: { on: false }, fight: { on: false }, race: { on: false },
      state: 'play', cut: false, beacons: [{ i: 0, g: { position: { x: 7, z: 8 } } }], monCur: () => null, lieuxListe: () => [soleil], lieuOuvert: () => true, monAttend: () => ({ n: 'Tachou', e: '🕶️', appel: '« Atchoum ! »' }),
      voixParle: () => false, say: t => dits.push(t), setObjective() { }, $: () => ({ classList: { contains: () => true } }) }, o);
    return { E: vm.runInNewContext(src + ';({lieuTarget,lieuAppel,lieuShipHint,lieuAnnonce,LIEU_ANN})', ctx), dits }; };
  let w = fais();
  assert.equal(w.E.lieuAppel().m.n, 'Tachou'); assert.deepEqual([...w.E.lieuShipHint()], [0, 0, '🕶️ Tachou t’attend sur la station Parasol : monte dans la Comète !']);
  w.E.lieuAnnonce(6); assert.equal(w.dits.length, 0, 'pas avant dix secondes de calme'); w.E.lieuAnnonce(6);
  assert.deepEqual(w.dits, ['Bip bip ! Un message de la station Parasol : « Atchoum ! » Monte dans la Comète et touche Soleil dans ta galaxie.']);
  w = fais({ monAttend: () => ({ n: 'Tachou', e: '🕶️' }), lieuxListe: () => [{ ...soleil, gal: { n: 'Soleil', le: 'le Soleil' } }] }); w.E.lieuAnnonce(11);
  assert.deepEqual(w.dits, ['Bip bip ! Un message de la station Parasol : Tachou t’attend ! Monte dans la Comète et touche le Soleil dans ta galaxie.']);
  w.E.lieuAnnonce(60); assert.equal(w.dits.length, 1, 'une seule fois par partie');
  // rien ne presse ailleurs… sauf si : un monstre en cours ici, la planète pas encore libérée, un combat, le lieu fermé, ou personne n'attend
  for (const o of [{ monCur: () => ({}) }, { WS: { boss: false, facts: [] } }, { fight: { on: true } }, { tour: { on: true } }, { lieuOuvert: () => false }, { monAttend: () => null }, { WORLD: 'soleil' }]) {
    w = fais(o); assert.equal(w.E.lieuShipHint(), null, JSON.stringify(Object.keys(o))); w.E.lieuAnnonce(30); w.E.lieuAnnonce(30); assert.equal(w.dits.length, 0); }
  // sur un monde de l'espace (Saturne, un autre lieu), pas besoin de boss vaincu
  w = fais({ IS_SAT: true, WS: { boss: false, facts: [] } }); assert.ok(w.E.lieuShipHint());
  // sur le lieu lui-même, hors monstre : les balises, puis la Comète
  w = fais({ ICI: soleil, WORLD: 'soleil', IS_SAT: true });
  assert.deepEqual([...w.E.lieuTarget()], [7, 8, 'Station Parasol : trouve les balises bleues (0/2)']);
  w = fais({ ICI: soleil, WORLD: 'soleil', IS_SAT: true, WS: { boss: false, facts: [0] } }); assert.deepEqual([...w.E.lieuTarget()], [0, 0, 'Monte dans la Comète pour voir ta galaxie']);
});

test('les quatre mondes d’origine ne changent pas : ICI vaut null, et les contenus propres à Saturne demandent SAT', () => {
  const g1 = lis('src/g1_world.js');
  assert.match(g1, /const ICI=typeof LIEU_ID==='string'&&LIEUX_DEF\[LIEU_ID\]\|\|null;/);
  assert.match(g1, /const WORLD=ICI\?LIEU_ID:\(w=>w==='lune'\|\|w==='terre'\|\|w==='saturne'\?w:'mars'\)\(LIEU_ID\);/);
  assert.match(g1, /const SAT=WORLD==='saturne';/); assert.match(g1, /IS_SAT=SAT\|\|!!ICI;/);
  assert.match(g1, /else if\(ICI\)lieuCiel\(skyGroup,ICI\);\n else if\(SAT\)\{/, 'Saturne et ses anneaux ne sont dans le ciel que sur Saturne');
  assert.match(g1, /if\(ICI\)\{h=h\*\.75\*ICI\.relief\+[^}]*return h\}/, 'pas de colline de la luge sur un lieu sur gabarit');
  // dans la partie « noyau » des monstres de Saturne, « être sur Saturne » se dit SAT
  for (const f of liste.filter(f => /\/m1[4-9]_/.test(f))) assert.ok(!/\bIS_SAT\b/.test(coupe(f).haut), f + ' : IS_SAT dans la partie chargée partout (écris SAT)');
  // la sauvegarde d'un lieu, et les statistiques de mesures jamais effacées
  const g2 = lis('src/g2_play.js');
  assert.match(g2, /const WS=ICI\?SAVE\.lieux\[WORLD\]:WV\(SAVE,SAVE\.lune,SAVE\.terre,SAVE\.saturne\);/);
  assert.match(g2, /const STAT_KEYS=\['sp','m','r','p','mes','fra'\];/);
  assert.match(lis('outils/construire.mjs'), /hasOwnProperty\.call\(N,w\)\?N\[w\]:w==='terre'\?null:N\.mars/, 'le paquet préchargé est celui du monde sauvegardé');
});
