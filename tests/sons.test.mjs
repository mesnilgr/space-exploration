// Le moteur « un son par semaine » (src/edu_sons.js), sans navigateur : on fait jouer un enfant simulé pendant des semaines.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
const read = f => readFileSync(new URL('../src/' + f, import.meta.url), 'utf8');
const API = ';({SONS,MOTS,SON_MOTS,SON_BY,spInit,sonTick,sonCur,sonSet,spCeil,spCap,spPick,spNote,spPickJeune,spNoteJeune,sonStats,spAVenir,spActivite,spAttend,wEtat,wSt,dayIdx,spRecent})';
// un monde de test : une sauvegarde, un âge, une date qu'on fait avancer, d'autres jeux éventuels
function monde({ age = 8, sp = { lv: -1, ok: {}, err: {} }, autres = [], seed = 1 } = {}) {
  let jour = Date.UTC(2026, 11, 25) / 864e5, x = seed;
  const rnd = () => { x = (x * 1664525 + 1013904223) % 4294967296; return x / 4294967296; };
  const M = Object.create(Math); M.random = rnd;
  const ctx = { SAVE: { sp }, AGE: () => age, today: () => new Date(jour * 864e5).toISOString().slice(0, 10), otherGames: () => autres, Math: M, Date, console };
  const E = vm.runInNewContext(read('edu_mots.js') + read('edu_sons.js') + API, ctx);
  return { E, ctx, rnd, demain: () => { jour++; }, jourN: () => jour };
}
// l'enfant simulé : réussit plus souvent les mots simples, et les mots qu'il vient de voir ou qu'il connaît déjà
const P = [0, .95, .86, .74, .5, .35];
function jouer(w, { jours, parJour }) {
  const { E, ctx, rnd } = w, log = [], S = E.spInit();
  for (let d = 0; d < jours; d++) {
    let neufs = 0;
    for (let q = 0; q < parJour; q++) {
      const easy = rnd() < .35, ceil = E.spCeil(), p = E.spPick(easy), st = E.wSt(p.m.w);
      const ok = rnd() < Math.min(.98, (p.flash ? .92 : P[p.m.d]) + (st ? st[0] * .04 : 0));
      if (p.isNew) neufs++;
      log.push({ d, w: p.m.w, D: p.m.d, ceil, why: p.why, flash: p.flash, isNew: p.isNew, ok, easy, son: p.m.son, i: S.w.i });
      E.spNote(p.m.w, ok, p.flash);
    }
    log.push({ d, fin: true, neufs, cap: E.spCap() });
    w.demain();
  }
  return log;
}

test('une ancienne partie garde toutes ses statistiques et passe au son de la semaine', () => {
  const sp = { lv: 6, v: 2, ok: { chat: 3, lune: 2, soleil: 1 }, err: { soleil: 2, atmosphère: 4, lune: 1 } };
  const { E } = monde({ sp });
  const S = E.spInit();
  assert.equal(S.lv, 2); assert.equal(S.v, 3);
  assert.deepEqual(S.ok, { chat: 3, lune: 2, soleil: 1 }); assert.deepEqual(S.err, { soleil: 2, atmosphère: 4, lune: 1 });
  assert.equal(E.wEtat('chat'), 'acquis'); assert.equal(E.wEtat('soleil'), 'revoir'); assert.equal(E.wEtat('atmosphère'), 'revoir'); assert.equal(E.wEtat('vache'), 'nouveau');
  assert.equal(E.sonCur().id, 'ou');
});

test('enfant de 8 ans, 4 semaines : on explore, jamais trop dur, un son par semaine', () => {
  const w = monde({ age: 8 }), log = jouer(w, { jours: 28, parJour: 24 }), Q = log.filter(x => !x.fin), S = w.E.spInit();
  // exploration : beaucoup de mots différents
  const mots = new Set(Q.map(x => x.w));
  assert.ok(mots.size >= 250, `seulement ${mots.size} mots différents en 4 semaines`);
  // jamais au-dessus de la difficulté du moment, et presque pas de « défis » les deux premières semaines
  for (const x of Q) assert.ok(x.D <= x.ceil, `« ${x.w} » (difficulté ${x.D}) montré alors que la limite était ${x.ceil}`);
  const debut = Q.filter(x => x.d < 14);
  assert.ok(debut.filter(x => x.D >= 4).length / debut.length <= .05, 'trop de mots « défi » au début');
  assert.ok(debut.filter(x => x.D <= 2).length / debut.length >= .7, 'pas assez de mots faciles au début');
  // un son par semaine : ou, ch, on, oi
  assert.equal(S.w.i, 3);
  assert.deepEqual([0, 7, 14, 21].map(d => Q.find(x => x.d === d).i), [0, 1, 2, 3]);
  // les mots nouveaux viennent d'abord du son de la semaine (« ou » a 88 mots : il occupe toute la semaine)
  const neufs = Q.filter(x => x.d < 7 && x.isNew && !x.easy);
  assert.ok(neufs.filter(x => x.son === 'ou').length / neufs.length >= .8, 'semaine « ou » : trop peu de mots nouveaux de ce son');
  // un petit son (« ch », 36 mots) est vu en entier pendant sa semaine ; ensuite on explore les mots en retard et les mots de base
  const chVus = new Set(Q.filter(x => x.d >= 7 && x.d < 14).map(x => x.w));
  for (const m of w.E.SON_MOTS.ch) if (m.d <= 2) assert.ok(chVus.has(m.w), `« ${m.w} » (son ch) n’a pas été montré pendant la semaine ch`);
  // pas plus de mots nouveaux par jour que prévu
  for (const f of log.filter(x => x.fin)) assert.ok(f.neufs <= f.cap, `jour ${f.d} : ${f.neufs} mots nouveaux pour une limite de ${f.cap}`);
  // un même mot ne revient pas tout de suite
  const dernier = {};
  Q.forEach((x, k) => { if (dernier[x.w] != null) assert.ok(k - dernier[x.w] > 5, `« ${x.w} » est revenu trop vite`); dernier[x.w] = k; });
  // on révise : des mots finissent acquis (écrits de mémoire deux jours différents)
  const acquis = [...mots].filter(k => w.E.wEtat(k) === 'acquis').length;
  assert.ok(acquis >= 120, `seulement ${acquis} mots acquis`);
  assert.ok(Q.filter(x => x.why === 'rev').length / Q.length >= .25, 'pas assez de révisions');
  // la copie flash ne sert que pour un mot qui a une difficulté (nouveau, ou jamais su et pas revu depuis une semaine)
  for (const x of Q) if (x.flash) assert.ok(x.D >= 2 || w.E.MOTS.get(x.w).fl.includes('p'), `copie flash inattendue pour ${x.w}`);
  assert.ok(Q.filter(x => x.flash && !x.isNew).length < Q.filter(x => x.flash).length / 4, 'la copie flash sert surtout aux mots nouveaux');
  // le suivi : 28 jours d'activité
  assert.equal(w.E.spActivite(28).filter(a => a[1] === 24).length, 27);
});

test('les mots durs d’une ancienne partie attendent : au-dessus de la difficulté du moment, ou jusqu’à la semaine de leur son', () => {
  const sp = { lv: 6, v: 2, ok: { abeille: 3, chaise: 2, tortue: 3, volcan: 2 }, err: { atmosphère: 5, scaphandre: 3, explorateur: 2, laboratoire: 2, température: 4, chat: 1, citron: 1 } };
  const w = monde({ age: 8, sp }), S = w.E.spInit();
  // rien n'est effacé, et les révisions des mots déjà sus sont étalées
  assert.deepEqual(S.err, sp.err); assert.equal(Object.keys(S.b).length, 11);
  const dus = ['abeille', 'chaise', 'tortue', 'volcan'].map(k => S.b[k][1] - w.E.dayIdx());
  assert.ok(dus.every(d => d >= 1 && d <= 10) && new Set(dus).size > 1, 'les mots sus ne doivent pas tous revenir le premier jour');
  assert.equal(w.E.spAttend('température').id, 'en'); assert.equal(w.E.spAttend('laboratoire').id, 'oi');
  assert.equal(w.E.spAttend('chat'), null); assert.equal(w.E.spAttend('citron'), null); assert.equal(w.E.spAttend('chaise'), null);
  const log = jouer(w, { jours: 6, parJour: 30 }).filter(x => !x.fin);
  for (const k of ['atmosphère', 'scaphandre', 'explorateur', 'température', 'laboratoire']) assert.ok(!log.some(x => x.w === k), `${k} est revenu trop tôt`);
  assert.ok(log.some(x => x.w === 'chat') && log.some(x => x.w === 'citron'), 'un mot simple raté doit revenir');
  // la semaine du son « oi » : laboratoire revient, montré d'abord (copie flash), puisqu'il n'a jamais été su
  w.E.sonSet(w.E.SON_BY.oi.i); assert.equal(w.E.spAttend('laboratoire'), null);
  let vu = null; for (let k = 0; k < 60 && !vu; k++) { const p = w.E.spPick(false); if (p.m.w === 'laboratoire') vu = p; else w.E.spNote(p.m.w, true, p.flash); }
  assert.ok(vu && vu.flash && !vu.isNew, 'laboratoire doit revenir avec une copie flash');
});

test('un mot déjà su dans Spelling Empire n’est pas montré d’abord, et compte comme connu s’il est réussi', () => {
  const autres = [['spelling-empire', { nom: 'Spelling Empire', mots: { 'fr:chapeau': { mot: 'chapeau', lang: 'fr', ok: 4, rate: 0 }, 'fr:plein': { mot: 'plein', lang: 'fr', ok: 0, rate: 5 } } }]];
  const { E } = monde({ autres });
  E.sonSet(E.SON_BY.au.i);
  let vu = null; for (let k = 0; k < 400 && !vu; k++) { const p = E.spPick(false); if (p.m.w === 'chapeau') vu = p; else E.spNote(p.m.w, true, p.flash); }
  assert.ok(vu, 'chapeau devrait arriver pendant la semaine au/eau'); assert.equal(vu.flash, false);
  E.spNote('chapeau', true, false); assert.ok(E.wSt('chapeau')[0] >= 4);
  // « plein », raté cinq fois dans Spelling Empire : une réussite ici ne suffit pas, il revient le lendemain
  E.spNote('plein', true, false); assert.equal(E.wEtat('plein'), 'cours'); assert.equal(E.wSt('plein')[1], E.dayIdx() + 1);
});

test('le niveau suit l’enfant : il monte quand les mots de son niveau sont réussis, redescend quand ils sont ratés', () => {
  const partie = bon => { const w = monde({ age: 8 }); w.E.spInit(); const vus = [];
    for (let d = 0; d < 14; d++) { for (let k = 0; k < 24; k++) { const p = w.E.spPick(false); vus.push({ d, D: p.m.d, why: p.why, isNew: p.isNew }); w.E.spNote(p.m.w, bon(p.m), p.flash); } w.demain(); }
    return { w, vus }; };
  const a = partie(() => true); assert.ok(a.w.E.spCeil() >= 4, 'tout réussi : des mots plus difficiles arrivent');
  const b = partie(m => m.d < 3); assert.ok(b.w.E.spCeil() <= 2, 'les mots de son niveau ratés : on redescend');
  // les deux premiers jours d'un son, on le découvre avec des mots simples : aucun mot nouveau du niveau maximal
  assert.ok(!a.vus.some(x => x.d < 2 && x.isNew && x.why === 'son' && x.D >= 3));
  assert.ok(a.vus.some(x => x.d >= 2 && x.d < 7 && x.isNew && x.D >= 3), 'ensuite, des mots de son niveau arrivent');
});

test('une erreur ramène le mot vite, sans effacer ce qui est acquis ailleurs', () => {
  const { E } = monde(); E.spInit();
  E.spNote('vache', true, false); assert.equal(E.wEtat('vache'), 'acquis');
  E.spNote('vache', false, false); assert.equal(E.wEtat('vache'), 'revoir'); assert.equal(E.wSt('vache')[1], E.dayIdx());
  E.spNote('mouche', true, true); assert.equal(E.wEtat('mouche'), 'cours'); // copie flash : pas encore acquis
  assert.equal(E.spInit().ok.mouche, undefined);
});

test('le son attend l’enfant : peu joué → une semaine de plus, pas davantage ; les plus jeunes ne font pas avancer les semaines', () => {
  const w = monde({ age: 8 }), S = w.E.spInit();
  for (let k = 0; k < 3; k++) { const p = w.E.spPick(false); w.E.spNote(p.m.w, true, p.flash); }   // trois mots seulement dans la semaine
  for (let d = 0; d < 8; d++) w.demain();
  assert.equal(w.E.sonCur().id, 'ou', 'après 8 jours et trois mots vus, on reste sur « ou »');
  for (let d = 0; d < 6; d++) w.demain();
  assert.equal(w.E.sonCur().id, 'ch', 'après 14 jours, on passe quand même au son suivant');
  for (let d = 0; d < 30; d++) w.demain();
  assert.equal(w.E.sonCur().id, 'on', 'après une longue pause : un seul son de plus');
  const j = monde({ age: 5, sp: { lv: 0, ok: {}, err: {} } }); j.E.spInit();
  for (let d = 0; d < 40; d++) { j.E.spNoteJeune('first', j.E.spPickJeune('first').w, true); j.demain(); }
  assert.equal(j.E.sonCur().id, 'ou', 'à « première lettre », la première semaine n’a pas commencé');
});

test('médailles du son, « à venir » et réglage par les parents', () => {
  const { E } = monde(); const S = E.spInit();
  let ev = {}; for (const m of E.SON_MOTS.ou.slice(0, 10)) ev = E.spNote(m.w, true, false);
  assert.deepEqual([...ev.med], ['ou', 1]); assert.equal(S.med.ou, 1);
  const av = E.spAVenir(20); assert.equal(av.length, 20); assert.ok(av.slice(0, 10).every(x => x.m.son === 'ou' && E.wEtat(x.m.w) === 'nouveau'));
  E.sonSet(5); assert.equal(E.sonCur().id, E.SONS[5].id); E.sonSet(-3); assert.equal(S.w.i, 0); E.sonSet(99); assert.equal(S.w.i, E.SONS.length - 1);
});

test('les plus jeunes : première lettre et syllabes sur des mots simples avec image, comptés à part', () => {
  const { E } = monde({ age: 5 }); const S = E.spInit(), vus = new Set();
  for (let k = 0; k < 60; k++) { const m = E.spPickJeune('first'); assert.ok(m.e && m.d === 1 && m.son === 'base'); vus.add(m.w); E.spNoteJeune('first', m.w, true); }
  assert.ok(vus.size >= 40, 'on explore aussi chez les petits');
  const m = E.spPickJeune('syl'); assert.ok(m.syl);
  assert.deepEqual(S.ok, {}); assert.ok(Object.keys(S.pl).length >= 40);
});
