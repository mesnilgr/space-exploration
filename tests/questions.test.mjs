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

test('jamais plus de 70 s de jeu sans question : à pied, sur un véhicule et en vol sur Saturne', () => {
  const q = read('g2q_quetes.js'), bloc = q.slice(q.indexOf('const FLASH_EVERY='), q.indexOf('function misspell')) + q.slice(q.indexOf('function updFlash'), q.indexOf('/* ================= NOUVELLE QUÊTE'));
  const busy = read('m15_anneaurex.js').match(/^AX\.busy=.*$/m)[0];
  const joue = (sit = {}) => {
    const c = { state: 'play', cut: false, race: { on: false }, boss: { on: false }, cine: { on: false }, me: { car: false }, car: { air: false }, AXV: { on: false, turbo: 0 }, AXS: { asking: false }, AX: {}, BMB: { on: false },
      parle: false, voixParle: () => c.parle, monBusy: () => c.AX.busy(), say() {}, pick: a => a[0], posees: [] };
    vm.runInNewContext(bloc + busy + '\n;function flashQuestion(s,f,k){flashT=0;posees.push([T,k])};var T=0;this.temps=n=>{for(let i=0;i<n*10;i++){T+=.1;updFlash(.1)}}', Object.assign(c, sit));
    return c;
  };
  const secondes = c => c.posees.map(p => Math.round(p[0]));
  let c = joue(); c.temps(125); assert.deepEqual(secondes(c), [60, 120]);
  // en vol : autant de questions, et ce sont des mots
  c = joue({ AXV: { on: true, turbo: 0 } }); c.temps(125); assert.deepEqual(secondes(c), [60, 120]); assert.ok(c.posees.every(p => p[1] === 'sp'));
  c = joue({ me: { car: true } }); c.temps(125); assert.deepEqual(secondes(c), [60, 120]); assert.ok(c.posees.every(p => p[1] === 'sp'));
  // on laisse finir Bip, un saut ou un turbo, mais 10 s au plus
  c = joue({ AXV: { on: true, turbo: 1 } }); c.temps(75); assert.deepEqual(secondes(c), [70]);
  c = joue({ parle: true }); c.temps(75); assert.deepEqual(secondes(c), [70]);
  // jamais pendant une course ni quand une épreuve pose déjà sa question
  c = joue({ race: { on: true } }); c.temps(100); assert.equal(c.posees.length, 0);
  c = joue({ AXV: { on: true, turbo: 0 }, AXS: { asking: true } }); c.temps(100); assert.equal(c.posees.length, 0);
});
