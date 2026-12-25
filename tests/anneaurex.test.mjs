// Jour 15 : Anneaurex, le serpent qui avale les portes (Saturne). Tests légers, sans navigateur.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const src = readFileSync(new URL('../src/m15_anneaurex.js', import.meta.url), 'utf8');
const build = readFileSync(new URL('../build.sh', import.meta.url), 'utf8');
const field = k => (src.match(new RegExp(`\\b${k}:'([^']+)'`)) || [])[1];

test('Anneaurex est assemblé juste après Glissouille', () => {
  assert.match(build, /src\/m14_glissouille\.js src\/m15_anneaurex\.js /);
});

test('Anneaurex arrive le lendemain de Glissouille (ou juste après lui en « Rejouer la mission »)', () => {
  assert.match(src, /AX\.ready=\(\)=>IS_SAT&&[^;]*monAfter\(GS\)/);
  assert.match(src, /planet:'saturne'/);
});

test('sa carte du Bestiaire est complète, avec le vrai fait de Saturne', () => {
  for (const k of ['n', 'e', 'where', 'why', 'fact', 'factMore', 'reward', 'story', 'fightT']) assert.ok(field(k), `champ ${k} manquant`);
  assert.match(field('fact'), /flotterait/);
  assert.match(field('fact'), /moins dense que l’eau/);
  assert.match(field('factMore'), /95 fois/);
  assert.match(field('reward'), /turbo/);
  assert.match(src, /next:\{id:'pixelor'/);
});

test('toutes ses questions s’écrivent au clavier (askQ), jamais à choisir', () => {
  assert.ok(!/openQuiz\(|openSpell\(|opts:/.test(src), 'une question à choisir traîne dans m15');
  const kinds = [...src.matchAll(/kind:\[([^\]]+)\]/g)].flatMap(m => m[1].split(',').map(x => x.trim()));
  assert.ok(kinds.length >= 15, `seulement ${kinds.length} questions trouvées`);
  for (const k of kinds) assert.ok(k === "'m'" || k === "'sp'", `type de question inconnu : ${k}`);
  // les épreuves du monstre gardent le niveau normal de l’enfant
  assert.match(src, /function axAsk\(o,done\)\{askQ\(Object\.assign\(\{easy:false\}/);
});

test('les anciennes sauvegardes reçoivent des valeurs par défaut', () => {
  assert.match(src, /AX\.s\.tr=Object\.assign\(\{g:0,lp:0,hd:\[false,false,false\],kid:\[false,false,false\]\},AX\.s\.tr\|\|\{\}\)/);
});

test('le décor et la mise à jour restent sur Saturne (Mars, la Lune et la Terre ne bougent pas)', () => {
  assert.match(src, /\nif\(IS_SAT\)\{\n AXM=makeSnake\(\)/);
  assert.match(src, /AX\.upd=\(dt,t\)=>\{\n if\(!IS_SAT\)return;/);
  assert.match(src, /AX\.start=\(\)=>\{\n if\(!IS_SAT\)return;/);
});
