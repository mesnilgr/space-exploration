// La banque de mots « un son par semaine » (src/edu_mots.js) : chaque mot se tape, a sa phrase, son son, sa place.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
const read = f => readFileSync(new URL('../src/' + f, import.meta.url), 'utf8');
const B = vm.runInNewContext(read('edu_mots.js') + ';({SONS,MOTS,SON_MOTS,SON_BY})', {});
const MOTS = [...B.MOTS.values()], get = w => B.MOTS.get(w);
const KB = JSON.parse(read('g3k_clavier.js').match(/const KB_ROWS=(\[[^\]]*\])/)[1].replace(/'/g, '"'));
const ALL = new Set(KB.join('')), FIXED = new Set([' ', "'", '-']);
const L = 'a-zàâäçéèêëîïôöùûüœ';

test('32 sons, plus de 2400 mots, chaque mot une seule fois', () => {
  assert.equal(B.SONS.length, 32);
  assert.ok(MOTS.length >= 2400, `seulement ${MOTS.length} mots`);
  for (const s of B.SONS) assert.ok(B.SON_MOTS[s.id].length >= 10, `son ${s.id} : trop peu de mots`);
  assert.equal(new Set(MOTS.map(m => m.w)).size, MOTS.length);
  for (const m of MOTS) assert.ok(m.d >= 1 && m.d <= 5, `${m.w} : difficulté ${m.d}`);
});

test('chaque mot de la banque se tape avec le clavier du jeu (œ, ë, ï compris)', () => {
  for (const m of MOTS) {
    const bad = [...m.w].filter(c => !FIXED.has(c) && !ALL.has(c));
    assert.deepEqual(bad, [], `« ${m.w} » contient une lettre absente du clavier`);
  }
});

test('chaque mot a une phrase d’exemple courte qui le contient', () => {
  for (const m of MOTS) {
    assert.ok(m.ph, `${m.w} : pas de phrase`);
    const re = new RegExp(`(^|[^${L}])${m.w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![${L}])`, 'i');
    assert.match(m.ph, re, `la phrase de « ${m.w} » ne contient pas le mot : ${m.ph}`);
    assert.match(m.ph, /^[A-ZÀÂÉÈÊÎÔÛÇŒ].*[.!?]$/, `phrase mal formée pour « ${m.w} » : ${m.ph}`);
    assert.ok(m.ph.split(/\s+/).length <= 12, `phrase trop longue pour « ${m.w} »`);
  }
});

test('le son à colorier est bien dans le mot', () => {
  for (const m of MOTS) {
    if (m.son === 'base') continue;
    assert.ok(m.hl && m.hl[0] >= 0 && m.hl[1] > 0 && m.hl[0] + m.hl[1] <= m.w.length, `${m.w} : son à colorier invalide`);
  }
  const hl = w => { const m = get(w); return m.w.slice(m.hl[0], m.hl[0] + m.hl[1]); };
  assert.deepEqual(['chat', 'bateau', 'petit', 'pomme', 'chien', 'montagne', 'fille', 'rose', 'attention'].map(hl), ['ch', 'eau', 't', 'mm', 'ien', 'gn', 'ill', 's', 'tion']);
});

test('un mot attend la semaine de son dernier son (chat avec ch, chanson après an, cochon avec on)', () => {
  const son = w => get(w).son;
  assert.deepEqual(['chat', 'vache', 'mouche', 'chanson', 'cochon', 'bateau', 'moto', 'le', 'petit'].map(son), ['ch', 'ch', 'ch', 'an', 'on', 'au', 'base', 'base', 'muet']);
  const i = id => B.SON_BY[id].i;
  assert.ok(i('ou') < i('ch') && i('ch') < i('on') && i('on') < i('an') && i('an') < i('au'));
});

test('dans chaque son, les mots simples et fréquents arrivent d’abord', () => {
  for (const s of B.SONS) {
    const tete = B.SON_MOTS[s.id].slice(0, 8);
    assert.ok(tete.slice(0, 5).every(m => m.d <= 3), `son ${s.id} : un mot très difficile dans les 5 premiers (${tete.map(m => m.w + m.d)})`);
    // « ph » et « tion » n'ont presque que des mots longs : on n'exige des débuts faciles que pour les autres sons
    if (!['ph', 'tion'].includes(s.id)) assert.ok(tete.every(m => m.d <= 2), `son ${s.id} : un mot difficile dans les 8 premiers (${tete.map(m => m.w + m.d)})`);
  }
  assert.equal(B.SON_MOTS.ch[0].w, 'chat');
});

test('tous les mots dictés dans les évaluations nationales sont là, marqués « e »', () => {
  const evals = `libre mardi barbe riche toile jeudi avril larme tarte tache poudre lundi
   demain comme enfant rien malade visage fille mouton chaud oiseau
   moto midi uni samedi tour lavabo
   baratin chaton naviguer mirliton clignotant topinambour combien pourquoi longtemps toujours
   baladin chavirer pivotant grogner troubadour cabestan avec plus alors aussi
   petit lapin herbe étoile ciel regarder avancer belle bon dessert attirer dans cuisine parent poser joli table
   pendant encore souvent après bidon glace cagoule promenade chaussure chausson chaussette chauffage chauffer`.split(/\s+/).filter(Boolean);
  for (const w of evals) { assert.ok(get(w), `« ${w} » (évaluation nationale) manque`); assert.ok(get(w).fl.includes('e'), `« ${w} » n’est pas marqué e`); assert.ok(get(w).d <= 4, `« ${w} » est classé trop difficile`); }
});

test('assez de mots simples avec une image pour les plus jeunes (première lettre, syllabes)', () => {
  const ok = m => m.d === 1 && m.e && /^[a-zéèêàâîôûç]+$/.test(m.w) && m.w.length <= 8;
  const base = B.SON_MOTS.base;
  assert.ok(base.filter(ok).length >= 60);
  const syl = base.filter(m => ok(m) && m.syl);
  assert.ok(syl.length >= 40);
  for (const m of base) if (m.syl) assert.equal(m.syl.replace(/\./g, ''), m.w, `syllabes de ${m.w}`);
});

test('aucun mot laissé de côté : toute la liste de fréquence d’Éduscol et les syllabes de l’évaluation de CE1', () => {
  // la liste « les mots les plus fréquents » d'Éduscol (É. Brunet), référence des programmes pour l'orthographe
  const edu = readFileSync(new URL('../outils/mots/donnees/eduscol_frequence.txt', import.meta.url), 'utf8').split('\n').map(x => x.trim()).filter(Boolean);
  assert.ok(edu.length > 1300);
  const absents = edu.filter(w => !get(w));
  assert.deepEqual(absents, [], 'mots d’Éduscol absents de la banque');
  // les douze syllabes dictées de l'évaluation nationale de début de CE1
  for (const w of ['vu', 'moi', 'che', 'tra', 'pli', 'clou', 'pal', 'bol', 'miam', 'dual', 'plaf', 'vroum']) { assert.ok(get(w) && get(w).fl.includes('e') && get(w).d === 1, w); }
  for (const w of ['che', 'tra', 'pal', 'dual']) assert.ok(get(w).fl.includes('s'), w + ' est une syllabe, pas un mot');
  // les mots qui font partie des listes d'orthographe classiques restent : lettres muettes, pronoms…
  for (const w of ['fusil', 'tabac', 'mort', 'mourir', 'celle', 'ceux', 'quelle', 'pré']) assert.ok(get(w), w);
});
