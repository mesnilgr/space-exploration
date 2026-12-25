// Tableau des parents : phrases d'exemple et règle « acquis ». `node --test`, sans navigateur.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import vm from 'node:vm';

const SRC = new URL('../src/', import.meta.url);
const read = f => readFileSync(new URL(f, SRC), 'utf8');
const par = read('g3p_parents.js');
const { PHRASES, P_ACQ } = vm.runInNewContext(
  par.match(/const PHRASES=\{[\s\S]*?\n\};/)[0] + par.match(/const P_ACQ=[^\n]*/)[0] + ';({PHRASES,P_ACQ})');
const edu = vm.runInNewContext(read('edu.js') + ';({SPELL_LV})', { Math });

test('chaque phrase contient son mot, commence par une majuscule et finit par un point', () => {
  for (const [w, p] of Object.entries(PHRASES)) {
    assert.ok(p.toLowerCase().includes(w), `la phrase de « ${w} » ne contient pas le mot : ${p}`);
    assert.match(p, /^[A-ZÀÂÉÈÊÎÔÙÛÇ]/, `« ${p} » doit commencer par une majuscule`);
    assert.match(p, /[.!?]$/, `« ${p} » doit finir par un point`);
    assert.ok(p.split(' ').length <= 12, `« ${p} » est trop longue pour un jeune lecteur`);
  }
});

test('chaque mot des niveaux d’orthographe a une phrase d’exemple', () => {
  for (const L of edu.SPELL_LV) for (const w of L.words) assert.ok(PHRASES[w[0]], `pas de phrase pour « ${w[0]} » (niveau ${L.name})`);
});

test('chaque mot des monstres et des mondes a une phrase d’exemple', () => {
  // listes ['mot','emoji',…] dont la 2e valeur est un emoji (les identifiants internes comme 'lum' ou 'up' sont ignorés)
  const re = /\['([a-zàâäéèêëîïôöùûüç' -]{2,})','(\p{Extended_Pictographic})/gu;
  for (const f of readdirSync(SRC).filter(f => /^m\d|^g2t/.test(f))) for (const m of read(f).matchAll(re)) {
    if (['bon', 'tele', 'lum', 'eau', 'chal', 'chau'].includes(m[1])) continue; // choix de la serre, pas des mots à écrire
    assert.ok(PHRASES[m[1]], `pas de phrase pour « ${m[1]} » (${f})`);
  }
});

test('règle « acquis » : au moins 2 réussites du premier coup, au plus une erreur pour deux réussites', () => {
  assert.equal(P_ACQ(1, 0), false);
  assert.equal(P_ACQ(2, 0), true);
  assert.equal(P_ACQ(2, 1), true);
  assert.equal(P_ACQ(2, 2), false);
  assert.equal(P_ACQ(5, 3), false);
});
