// Les épreuves sur gabarit (src/g2x_gabarits.js) : la règle des bornes, sans navigateur.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
const src = readFileSync(new URL('../src/g2x_gabarits.js', import.meta.url), 'utf8');
const regle = vm.runInNewContext(/function gabRegle\(mode,bornes,sens\)\{[\s\S]*?\n\}/.exec(src)[0] + ';gabRegle', { Set, Math });
const V = (...v) => v.map(v => ({ v }));

test('ordre : du plus petit au plus grand, les égaux dans l’ordre qu’on veut, et l’inverse avec sens:-1', () => {
  const R = regle('ordre', V(7, 3, 12, 3));
  assert.deepEqual([...R.bonnes()], [1, 3]); assert.equal(R.touche(0), 'erreur'); assert.equal(R.touche(3), 'bonne'); assert.equal(R.touche(3), 'deja');
  assert.deepEqual([...R.bonnes()], [1]); assert.equal(R.touche(2), 'erreur'); assert.equal(R.touche(1), 'bonne'); assert.equal(R.touche(0), 'bonne'); assert.equal(R.finie(), false);
  assert.equal(R.touche(2), 'bonne'); assert.equal(R.finie(), true); assert.deepEqual([...R.bonnes()], []);
  const D = regle('ordre', V(7, 3, 12), -1); assert.deepEqual([...D.bonnes()], [2]); assert.equal(D.touche(0), 'erreur'); assert.equal(D.touche(2), 'bonne'); assert.equal(D.touche(0), 'bonne'); assert.equal(D.touche(1), 'bonne'); assert.ok(D.finie());
});

test('jamais de punition : deux erreurs de suite allument l’aide, une bonne réponse l’éteint', () => {
  const R = regle('ordre', V(5, 1, 9));
  assert.equal(R.aide, false); R.touche(0); assert.equal(R.aide, false); R.touche(2); assert.equal(R.aide, true, 'deux erreurs : la bonne borne brille');
  assert.deepEqual([...R.bonnes()], [1]); R.touche(1); assert.equal(R.aide, false); assert.equal(R.erreurs, 0);
  R.touche(2); assert.equal(R.aide, false, 'une seule erreur après une réussite : pas encore d’aide');
  // on peut se tromper autant qu'on veut : la manche se finit toujours
  for (let i = 0; i < 20; i++) R.touche(2); assert.equal(R.finie(), false); R.touche(0); R.touche(2); assert.ok(R.finie());
});

test('choisir : seulement les bornes qui suivent la règle ; compter : toutes', () => {
  const C = regle('choisir', [{ bon: true }, { bon: false }, { bon: true }, { bon: false }]);
  assert.deepEqual([...C.bonnes()], [0, 2]); assert.equal(C.touche(1), 'erreur'); assert.equal(C.touche(2), 'bonne'); assert.equal(C.finie(), false);
  assert.equal(C.touche(3), 'erreur'); assert.equal(C.aide, false, 'une bonne réponse entre deux erreurs'); assert.equal(C.touche(1), 'erreur'); assert.equal(C.aide, true);
  assert.equal(C.touche(0), 'bonne'); assert.ok(C.finie(), 'les mauvaises bornes restent : la manche est finie quand toutes les bonnes sont touchées'); assert.equal(C.faites.size, 2);
  const K = regle('compter', [{}, {}, {}]); assert.deepEqual([...K.bonnes()], [0, 1, 2]); for (const k of [2, 0, 1]) assert.equal(K.touche(k), 'bonne'); assert.ok(K.finie()); assert.equal(K.faites.size, 3);
  assert.ok(regle('choisir', [{ bon: false }]).finie(), 'rien à toucher : déjà fini (au monstre de proposer au moins une bonne borne)');
});

// ---------- Le gabarit entier, dans un faux monde : rien n'est dessiné, tout est compté ----------
function monde() {
  const V3 = class { constructor(x = 0, y = 0, z = 0) { this.x = x; this.y = y; this.z = z } set(x, y, z) { this.x = x; this.y = y; this.z = z; return this } clone() { return new V3(this.x, this.y, this.z) }
    length() { return Math.hypot(this.x, this.y, this.z) } normalize() { const l = this.length() || 1; this.x /= l; this.y /= l; this.z /= l; return this } dot(o) { return this.x * o.x + this.y * o.y + this.z * o.z } };
  const objet = () => ({ position: new V3(), rotation: { x: 0, z: 0 }, scale: { set() {}, setScalar(v) { this.v = v } }, userData: {}, visible: true, enfants: [], add(o) { this.enfants.push(o) } });
  const c = { Math, Set, String, Number, Array, Object, JSON, console, rendues: 0, scene: { dedans: new Set(), add(g) { this.dedans.add(g) }, remove(g) { this.dedans.delete(g) } },
    THREE: { Vector3: V3, Group: function () { return objet() }, Mesh: function (g, m) { return Object.assign(objet(), { material: m }) }, Sprite: function (m) { return Object.assign(objet(), { material: m }) },
      SpriteMaterial: function (o) { return { map: o.map, dispose() { c.rendues++ } } }, CanvasTexture: function () { return { dispose() { c.rendues++ } } },
      SphereGeometry: function () { c.formes++ }, CylinderGeometry: function () { c.formes++ }, BoxGeometry: function () { c.formes++ } }, formes: 0,
    document: { createElement: () => ({ getContext: () => new Proxy({}, { get: () => () => {} }) }) },
    H: () => 0, mesh: (g, m, x, y, z, par) => { const o = Object.assign(objet(), { material: m }); par && par.add(o); return o }, lam: () => ({}), glowM: () => ({ dispose() { c.rendues++ } }),
    dit: [], say: t => c.dit.push(t), objectifs: 0, setObjective: () => c.objectifs++, SFX: { ok() { c.sons.push('ok') }, no() { c.sons.push('non') } }, sons: [], burst() {}, flotte: [], floatText: t => c.flotte.push(t),
    posees: [], askQ: o => c.posees.push(o), SAVE: { stars: 0 }, updHUD() {}, gardes: 0, save: () => c.gardes++, me: { p: new V3(), yaw: 0, monHit: false, car: false }, camera: { position: new V3(900, 9, 900) }, ITEMS: [], addCol() {},
    plusTard: [], setTimeout: f => c.plusTard.push(f), passe: () => { while (c.plusTard.length) c.plusTard.shift()() }, jeuTest: o => Object.assign(c, o) };
  vm.createContext(c); vm.runInContext(src, c); return c;
}
const repond = (c, first = true) => { const q = c.posees.shift(); q.done(first); return q };

test('une épreuve à bornes : la consigne, l’ordre, l’aide, une question par manche, l’avancée notée, le cristal à la fin', () => {
  const c = monde(), notes = []; let fait = 0, fin = 0;
  const E = c.gabEpreuve({ mode: 'ordre', centre: [10, 20], n: 2, nom: 'Épreuve 2 · les taches', icone: '🔆', fait: () => fait, note: i => { fait = i + 1; notes.push(i) }, fin: () => fin++,
    manche: i => ({ bornes: i ? [{ lab: '40', v: 40 }, { lab: '25', v: 25 }] : [{ lab: '12', v: 12 }, { lab: '5', v: 5 }, { lab: '30', v: 30 }], consigne: 'De la plus petite à la plus grande !', court: 'de la plus petite à la plus grande' }) });
  assert.equal(E.cible(), null, 'fermée : pas de rayon'); assert.equal(E.touche(0), null); E.ouvre(); c.passe();
  assert.equal(E.B.length, 3); assert.equal(c.scene.dedans.size, 3); assert.deepEqual(c.dit, ['De la plus petite à la plus grande !']);
  assert.deepEqual([...E.cible()], [10, 20, 'Épreuve 2 · les taches : de la plus petite à la plus grande (1/2)'], 'le rayon montre le milieu de l’épreuve');
  // deux erreurs : jamais de punition, mais le rayon mène à la bonne borne
  assert.equal(E.touche(2), 'erreur'); assert.equal(E.touche(0), 'erreur'); assert.deepEqual(c.sons, ['non', 'non']); assert.equal(c.flotte.at(-1), 'Plus petit d’abord !');
  assert.deepEqual([...E.cible()].slice(0, 2), [E.B[1].x, E.B[1].z], 'après deux erreurs, le rayon montre la bonne borne'); assert.equal(E.occupe(), false);
  assert.equal(E.touche(1), 'bonne'); assert.equal(E.touche(1), 'deja'); assert.equal(E.touche(0), 'bonne'); assert.equal(c.posees.length, 0); assert.equal(E.touche(2), 'bonne');
  // la dernière borne : l'épreuve est « occupée » jusqu'à la réponse, et plus rien ne se touche
  assert.equal(E.occupe(), true); assert.equal(E.cible(), null); assert.equal(E.touche(0), null); c.passe(); assert.equal(c.posees.length, 1, 'une question à la fin de la manche');
  assert.equal(c.posees[0].title, '🔆 Épreuve 2 · les taches'); assert.deepEqual([...c.posees[0].prog], [0, 2]); assert.equal(c.posees[0].kind, undefined, 'sans question de manche : une question de Bip, au hasard');
  repond(c); c.passe(); assert.deepEqual(notes, [0]); assert.equal(c.SAVE.stars, 3); assert.equal(c.gardes, 1); assert.equal(E.occupe(), false); assert.equal(E.i, 1); assert.equal(E.B.length, 2); assert.equal(c.scene.dedans.size, 2, 'les bornes de la manche 1 sont parties');
  assert.equal(c.dit.length, 2, 'la consigne est redite à chaque manche');
  E.touche(1); E.touche(0); c.passe(); repond(c, false); c.passe();
  assert.deepEqual(notes, [0, 1]); assert.equal(fin, 1, 'le monstre donne son cristal'); assert.equal(c.SAVE.stars, 4, 'une étoile seulement quand il a fallu s’y reprendre'); assert.equal(E.actif, false); assert.equal(c.scene.dedans.size, 0);
  E.ouvre(); assert.equal(E.actif, false, 'une épreuve réussie ne se rouvre pas');
  assert.equal(c.formes, 3, 'les formes des bornes ne sont faites qu’une fois'); assert.ok(c.rendues >= 5 * 4, 'étiquettes et matières lumineuses sont rendues : ' + c.rendues);
});

test('reprise au milieu, coup d’épée et marche : on reprend à la bonne manche, un seul coup par geste, on touche en marchant', () => {
  const c = monde(); let fait = 1;
  const E = c.gabEpreuve({ mode: 'compter', centre: [0, 0], rayon: 6, n: 3, fait: () => fait, note: i => { fait = i + 1 }, manche: i => ({ bornes: [{ lab: '🔆' }, { lab: '🔆' }], question: { kind: 'm', M: { txt: 'Combien de taches ?', ans: 2 } } }) });
  E.ouvre(); c.passe(); assert.equal(E.i, 1, 'la manche 1 était déjà faite');
  // l'épée : la borne devant le chevalier, à portée ; un seul coup par geste
  const b = E.B[0]; c.me.p.set(b.x, 0, b.z - 1.3); c.me.yaw = 0; assert.equal(E.frappe(2), true); assert.equal(c.me.monHit, true); assert.equal(E.frappe(2), false, 'même geste : rien');
  assert.equal(c.flotte.at(-1), '1', 'en mode compter, la borne dit son rang'); c.me.monHit = false; c.me.p.set(500, 0, 500); assert.equal(E.frappe(2), false, 'trop loin');
  c.me.p.set(E.B[1].x, 0, E.B[1].z - 1.3); assert.equal(E.frappe(2), true); c.passe(); const q = repond(c); assert.equal(q.kind, 'm'); assert.equal(q.M.ans, 2, 'la question de la manche est posée telle quelle');
  // en marchant : on touche une borne en arrivant dessus, une seule fois
  const m = monde(), M = m.gabEpreuve({ mode: 'choisir', marche: true, centre: [0, 0], n: 1, manche: () => ({ bornes: [{ lab: '☀️', bon: true }, { lab: '🌙', bon: false }] }) });
  M.ouvre(); m.passe(); m.me.p.set(M.B[1].x, 0, M.B[1].z); M.upd(.05, 1); M.upd(.05, 1.05); assert.equal(M.R.erreurs, 1, 'rester dessus ne compte qu’une fois'); assert.equal(m.flotte.at(-1), 'Pas celle-là !');
  // une borne qui apparaît sous les pieds ne compte pas comme une erreur : il faut en sortir, puis y revenir
  const s = monde(); s.me.p.set(3, 0, 4); const S = s.gabEpreuve({ mode: 'choisir', marche: true, centre: [0, 0], n: 1, manche: () => ({ bornes: [{ lab: '🌙', bon: false, pos: [3, 4] }, { lab: '☀️', bon: true, pos: [30, 40] }] }) });
  S.ouvre(); s.passe(); S.upd(.05, 1); S.upd(.05, 1.05); assert.equal(S.R.erreurs, 0, 'pas de punition à l’apparition'); s.me.p.set(10, 0, 10); S.upd(.05, 1.1); s.me.p.set(3, 0, 4); S.upd(.05, 1.15); assert.equal(S.R.erreurs, 1);
  // une borne collée à la caméra s'efface : son étiquette ne cache jamais le jeu
  assert.equal(M.B[0].lab.material.opacity, 1); m.camera.position.set(M.B[0].x + 1, 5, M.B[0].z); M.upd(.05, 1.07); assert.equal(M.B[0].lab.material.opacity, 0); assert.equal(M.B[0].halo.material.opacity, 0);
  m.camera.position.set(M.B[0].x + 6, 5, M.B[0].z); M.upd(.05, 1.08); assert.ok(Math.abs(M.B[0].lab.material.opacity - .5) < 1e-6, 'à mi-distance, à moitié effacée');// (les bornes sont posées au hasard : jamais d’égalité exacte sur un calcul)
  m.me.p.set(M.B[0].x, 0, M.B[0].z); M.upd(.05, 1.1); assert.equal(M.occupe(), true); m.passe(); assert.equal(m.posees.length, 1);
});

test('le pupitre : n questions à un endroit, occupé pendant la question, fermé ensuite', () => {
  const c = monde(); let fait = 0, fin = 0;
  const P = c.gabPupitre({ pos: [5, 6], icone: '🌡️', label: 'Lire', n: 2, question: i => ({ kind: 'm', M: { txt: 'Combien de degrés ?', ans: 10 + i } }), fait: () => fait, note: i => { fait = i + 1 }, fin: () => fin++ });
  const it = c.ITEMS[0]; assert.equal(c.ITEMS.length, 1); assert.equal(it.label, 'Lire'); assert.equal(it.cond(), true); assert.deepEqual([...P.cible('Épreuve 3 : lis le thermomètre')], [5, 6, 'Épreuve 3 : lis le thermomètre (0/2)']);
  it.act(); assert.equal(P.occupe(), true); assert.equal(it.cond(), false, 'pas deux questions à la fois'); assert.deepEqual([...c.posees[0].prog], [0, 2]); repond(c); assert.equal(P.occupe(), false); assert.equal(fin, 0);
  c.me.car = true; assert.equal(it.cond(), false, 'pas depuis un véhicule'); c.me.car = false; it.act(); assert.equal(c.posees[0].M.ans, 11); repond(c); assert.equal(fin, 1); assert.equal(it.cond(), false); assert.equal(P.cible('x'), null);
});

test('jamais plus de 70 s sans question pendant une épreuve sur gabarit : Bip garde sa question éclair tant que l’enfant cherche', () => {
  const q = readFileSync(new URL('../src/g2q_quetes.js', import.meta.url), 'utf8'), bloc = q.slice(q.indexOf('const FLASH_EVERY='), q.indexOf('function flashQuestion')) + q.slice(q.indexOf('function updFlash'), q.indexOf('/* ================= NOUVELLE QUÊTE'));
  const c = monde(); Object.assign(c, { state: 'play', cut: false, race: { on: false }, boss: { on: false }, cine: { on: false }, car: { air: false }, AXV: { on: false, turbo: 0 }, BMB: { on: false }, voixParle: () => false, pick: a => a[0], eclairs: [] });
  const E = c.gabEpreuve({ mode: 'ordre', centre: [0, 0], n: 1, manche: () => ({ bornes: [{ lab: '1', v: 1 }, { lab: '2', v: 2 }] }) });
  const P = c.gabPupitre({ pos: [9, 9], n: 1, question: () => ({ kind: 'm', M: { txt: '?', ans: 1 } }) });
  c.E = E; c.P = P;
  vm.runInContext(bloc + '\n;function monBusy(){return E.occupe()||P.occupe()};function flashQuestion(s,f,k){flashT=0;eclairs.push(Math.round(T))};var T=0;function temps(n){for(let i=0;i<n*10;i++){T+=.1;updFlash(.1);E.upd(.1,T)}}', c);
  E.ouvre(); c.passe(); c.temps(125); assert.deepEqual([...c.eclairs], [60, 120], 'l’enfant cherche sans rien toucher : la question éclair arrive quand même');
  // la dernière borne est touchée : la question de la manche arrive, Bip se tait
  E.touche(0); E.touche(1); assert.equal(E.occupe(), true); c.temps(100); assert.deepEqual([...c.eclairs], [60, 120], 'pas de question éclair par-dessus celle de la manche');
  c.passe(); repond(c); c.passe(); assert.equal(E.actif, false); c.temps(61); assert.equal(c.eclairs.length, 3, 'épreuve finie : la minuterie tourne de nouveau');
  // pendant la question du pupitre non plus
  c.ITEMS[0].act(); c.temps(100); assert.equal(c.eclairs.length, 3); repond(c);
});
