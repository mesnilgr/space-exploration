// Tests légers, sans navigateur : `node --test tests/` (moins d'une seconde).
// Ils vérifient que chaque question du jeu peut être répondue avec les claviers du jeu.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import vm from 'node:vm';

const SRC = new URL('../src/', import.meta.url);
const read = f => readFileSync(new URL(f, SRC), 'utf8');

// edu.js ne dépend ni du navigateur ni de three.js : on le charge tel quel.
const edu = vm.runInNewContext(read('edu.js') + ';({SPELL_LV,M_CONCEPTS,FACTS,FACTS_LUNE,FACTS_TERRE})', { Math, String, Number, Array, Object, JSON });
// Le clavier AZERTY du jeu (3 rangées de lettres + 1 rangée d'accents), lu dans g3k_clavier.js.
const kbSrc = read('g3k_clavier.js');
const KB_ROWS = JSON.parse(kbSrc.match(/const KB_ROWS=(\[[^\]]*\])/)[1].replace(/'/g, '"'));
const BASE = new Set(KB_ROWS.slice(0, 3).join(''));
const ALL = new Set(KB_ROWS.join(''));
const FIXED = new Set([' ', "'", '’', '-']); // déjà écrits dans les cases
const noAcc = c => c.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const untypable = (w, keys) => [...w.toLowerCase().replace(/’/g, "'")].filter(c => !FIXED.has(c) && !keys.has(c));

test('le clavier a bien les lettres de base et la rangée des accents', () => {
  assert.equal(KB_ROWS.length, 4);
  for (const c of 'abcdefghijklmnopqrstuvwxyz') assert.ok(BASE.has(c), `lettre ${c} absente`);
});

test('chaque mot des niveaux d’orthographe se tape avec le clavier', () => {
  for (const L of edu.SPELL_LV) for (const w of L.words) {
    assert.deepEqual(untypable(w[0], ALL), [], `« ${w[0]} » (niveau ${L.name}) contient une lettre absente du clavier`);
  }
});

test('« première lettre » : la lettre attendue est sur le clavier sans accents (île → i)', () => {
  for (const L of edu.SPELL_LV) if (L.mode === 'first') for (const w of L.words) {
    const first = noAcc(w[0].toLowerCase()[0]);
    assert.ok(BASE.has(first), `première lettre de « ${w[0]} » : « ${first} » absente des rangées sans accents`);
  }
  // et le code des questions attend bien la lettre sans accent
  assert.match(kbSrc, /const target=first\?noAcc\(word\[0\]\):word;/);
});

test('les mots propres aux monstres et aux mondes (ex. légumes de Glouglou) se tapent aussi', () => {
  const re = /\['([a-zàâäéèêëîïôöùûüçœæ' -]{2,})','[^a-zA-Z]/g;
  for (const f of readdirSync(SRC).filter(f => f.endsWith('.js'))) {
    for (const m of read(f).matchAll(re)) {
      assert.deepEqual(untypable(m[1], ALL), [], `« ${m[1]} » dans ${f} contient une lettre absente du clavier`);
    }
  }
});

test('un mot raté dans un autre jeu ne revient que s’il est dans la banque (donc tapable)', () => {
  assert.match(read('g3_ui.js'), /extWords\(\)\.filter\(e=>\{const m=MOTS\.get\(e\.w\);return m&&/);
});

test('chaque calcul a une réponse qu’on peut taper sur le pavé (chiffres, virgule, 6 caractères max)', () => {
  for (const c of edu.M_CONCEPTS) for (let i = 0; i < 300; i++) {
    const Q = c.gen();
    assert.ok(Number.isFinite(Q.ans) && Q.ans >= 0, `${c.id} : réponse invalide ${Q.ans} pour « ${Q.txt} »`);
    const typed = String(Q.ans).replace('.', ',');
    assert.match(typed, /^\d+(,\d+)?$/, `${c.id} : « ${typed} » ne se tape pas sur le pavé`);
    assert.ok(typed.length <= 6, `${c.id} : « ${typed} » est trop long pour le pavé`);
  }
});

test('chaque fiche de science a un titre et une phrase', () => {
  for (const F of [edu.FACTS, edu.FACTS_LUNE, edu.FACTS_TERRE]) for (const f of F) {
    assert.ok(f.t && f.s, `fiche incomplète : ${JSON.stringify(f).slice(0, 60)}`);
  }
});
