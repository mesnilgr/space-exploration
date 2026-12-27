// Copie de secours par fichier : on ne perd jamais une statistique, et un mauvais fichier est refusé. (Données inventées.)
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const lis = f => readFileSync(new URL('../' + f, import.meta.url), 'utf8');
const src = lis('src/g2e_fichier.js'), jeu = lis('src/g2_play.js');
const LS = (plein = false) => { const m = new Map(); return { m, plein, getItem: k => m.has(k) ? m.get(k) : null, setItem(k, v) { if (this.plein && k === 'etoiles.save') throw Error('quota'); m.set(k, String(v)) } } };
const charge = (SAVE, ls = LS()) => new Function('SAVE', 'localStorage', `const SELF_ID='chevaliers-des-etoiles',SHARED_KEY='mesnil.progres',today=()=>'2027-01-01';
 const store={get(k,d){const v=localStorage.getItem('etoiles.'+k);return v==null?d:JSON.parse(v)},set(k,v){try{localStorage.setItem('etoiles.'+k,JSON.stringify(v))}catch(e){}}};
 const readShared=()=>JSON.parse(localStorage.getItem(SHARED_KEY)||'{}');
 ${jeu.match(/const STAT_KEYS=.*;/)[0]}${jeu.match(/const statWeight=.*/)[0]}
 let SAVE_GEL=false;const save=()=>{if(SAVE_GEL)return;store.set('save',SAVE)};
 ${src}
 return{fichierTexte,fichierLire,fichierPlan,fichierEcrire,fichierAnnuler,fichierNom,fichierReunir,statWeight,store,ls:localStorage,gel:()=>SAVE_GEL}`)(SAVE, ls);
const A = () => ({ name: 'Testeur', age: 8, stars: 40, mon: { chut: { friend: true } }, sp: { lv: 2, ok: { fourmi: 2, moteur: 1 }, err: { robe: 1 }, b: { fourmi: [2, 9, 3, 5], robe: [0, 5, 1, 5] } }, m: { idx: 4, ok: { '3 + 4 = ?': 2 }, err: {} } });
const B = () => ({ name: 'Testeur', age: 8, stars: 5, mon: {}, sp: { lv: 2, ok: { fourmi: 1, lapin: 3 }, err: { robe: 4 }, b: { fourmi: [1, 6, 1, 4], lapin: [3, 12, 4, 6] } }, m: { idx: 2, ok: { '6 + 2 = ?': 1 }, err: { '3 + 4 = ?': 2 } } });

test('aller-retour : une tablette vide retrouve exactement la partie', () => {
  const x = charge(A()), t = x.fichierTexte(), y = charge({ name: '', sp: { ok: {}, err: {} }, m: { ok: {}, err: {} } }), R = y.fichierLire(t); assert.ok(R.ok);
  assert.ok(y.fichierEcrire(y.fichierPlan(R.F, { name: '', sp: {}, m: {} }, null), R.F.partage));
  assert.deepEqual(y.store.get('save'), A()); assert.equal(y.gel(), true);
});
test('même enfant : aucun mot, aucun calcul, aucune erreur ne se perd', () => {
  const x = charge(B()), P = x.fichierPlan({ save: A() }, B(), null);
  assert.equal(P.save.stars, 40); assert.deepEqual(P.save.sp.ok, { fourmi: 2, moteur: 1, lapin: 3 }); assert.deepEqual(P.save.sp.err, { robe: 4 });
  assert.deepEqual(P.save.sp.b, { fourmi: [2, 9, 3, 5], robe: [0, 5, 1, 5], lapin: [3, 12, 4, 6] });
  assert.deepEqual(P.save.m.ok, { '3 + 4 = ?': 2, '6 + 2 = ?': 1 }); assert.deepEqual(P.save.m.err, { '3 + 4 = ?': 2 });
  assert.equal(x.statWeight(P.stats), x.statWeight(P.save));
});
test('un autre prénom : on ne mélange pas deux enfants', () => {
  const P = charge(B()).fichierPlan({ save: A() }, { ...B(), name: 'Autre' }, null); assert.deepEqual(P.save.sp.ok, A().sp.ok);
});
test('la copie des statistiques, plus complète que la partie, est reprise', () => {
  const s = A(); s.sp.ok = {}; const P = charge(B()).fichierPlan({ save: s, stats: { sp: A().sp, m: A().m } }, { name: '' }, null); assert.equal(P.save.sp.ok.fourmi, 2);
});
test('on peut annuler une restauration, et la refaire', () => {
  const ls = LS(), x = charge(B(), ls); x.fichierEcrire(x.fichierPlan({ save: A() }, B(), null), null);
  const y = charge(x.store.get('save'), ls); assert.ok(y.fichierAnnuler()); assert.deepEqual(y.store.get('save'), B()); assert.equal(y.store.get('avant').save.stars, 40);
});
test('mémoire pleine : rien n’est changé', () => {
  const ls = LS(), x = charge(B(), ls); x.store.set('save', B()); ls.plein = true;
  assert.equal(x.fichierEcrire(x.fichierPlan({ save: A() }, B(), null), null), false); assert.deepEqual(x.store.get('save'), B()); assert.equal(x.gel(), false);
});
test('les autres jeux de la tablette ne sont jamais écrasés', () => {
  const ls = LS(), x = charge(B(), ls); ls.setItem('mesnil.progres', JSON.stringify({ jeux: { 'spelling-empire': { maj: 2 } } }));
  x.fichierEcrire(x.fichierPlan({ save: A() }, B(), null), { jeux: { 'spelling-empire': { maj: 1 }, 'course-des-dragons': { maj: 1 } } });
  const j = JSON.parse(ls.getItem('mesnil.progres')).jeux; assert.equal(j['spelling-empire'].maj, 2); assert.equal(j['course-des-dragons'].maj, 1);
});
test('les mauvais fichiers sont refusés avec une phrase claire', () => {
  const x = charge(A()), ok = JSON.parse(x.fichierTexte()), f = o => x.fichierLire(JSON.stringify({ ...ok, ...o }));
  for (const t of ['', 'bonjour', '[]', '{}', 'null', '{"jeu":"autre","v":1,"save":{}}']) assert.ok(x.fichierLire(t).err, t);
  assert.ok(f({ save: null }).err); assert.ok(f({ v: 9 }).err); assert.ok(f({ save: { ...A(), name: '<img src=x>' } }).err); assert.ok(f({ save: { ...A(), stars: 'x' } }).err); assert.ok(f({ save: { ...A(), sp: 3 } }).err); assert.ok(f({}).ok);
});
test('pendant une restauration, le jeu n’écrit plus par-dessus ; le nom du fichier est propre', () => {
  assert.match(jeu, /function save\(\)\{if\(SAVE_GEL\)return;/); assert.equal(charge({ ...A(), name: 'Te/st:eur' }).fichierNom(), 'Chevaliers Testeur 2027-01-01.json'); assert.equal(charge({ ...A(), name: '' }).fichierNom(), 'Chevaliers 2027-01-01.json');
});
