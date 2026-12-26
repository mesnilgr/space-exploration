// Jour 16 : Pixelor, le lutin qui casse les satellites (Saturne). Tests légers, sans navigateur.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const src = readFileSync(new URL('../src/m16_pixelor.js', import.meta.url), 'utf8');
const build = readFileSync(new URL('../build.sh', import.meta.url), 'utf8');
const bruits = readFileSync(new URL('../src/g3b_bruits.js', import.meta.url), 'utf8');
const field = k => (src.match(new RegExp(`\\b${k}:'([^']+)'`)) || [])[1];
const fn = name => { const i = src.indexOf(`function ${name}(`); assert.ok(i >= 0, name); let d = 0, j = src.indexOf('{', i);
  for (; j < src.length; j++) { if (src[j] === '{') d++; else if (src[j] === '}' && --d === 0) break; } return src.slice(i, j + 1); };

test('Pixelor est assemblé juste après Anneaurex', () => {
  assert.match(build, /src\/m15_anneaurex\.js src\/m16_pixelor\.js /);
});

test('Pixelor arrive le lendemain d’Anneaurex (ou juste après lui en « Rejouer la mission »)', () => {
  assert.match(src, /PX\.ready=\(\)=>IS_SAT&&[^;]*monAfter\(AX\)/);
  assert.match(src, /planet:'saturne'/);
});

test('sa carte du Bestiaire est complète, avec un vrai fait sur les satellites', () => {
  for (const k of ['n', 'e', 'where', 'why', 'fact', 'factMore', 'reward', 'story', 'fightT']) assert.ok(field(k), `champ ${k} manquant`);
  assert.match(field('fact'), /une heure et demie/);
  assert.match(field('factMore'), /270/);
  assert.match(field('factMore'), /2004 à 2017/);
  assert.match(field('reward'), /feu d’artifice de pixels/);
  assert.match(field('reward'), /mini-satellite/);
  assert.match(src, /next:\{id:'brumax'/);
});

test('toutes ses questions s’écrivent au clavier (askQ), jamais à choisir, au niveau normal', () => {
  assert.ok(!/openQuiz\(|openSpell\(|opts:/.test(src), 'une question à choisir traîne dans m16');
  const kinds = [...src.matchAll(/kind:\[([^\]]+)\]/g)].flatMap(m => m[1].split(',').map(x => x.trim()));
  assert.ok(kinds.length >= 12, `seulement ${kinds.length} questions trouvées`);
  for (const k of kinds) assert.ok(["'m'", "'sp'", "'g'"].includes(k), `type de question inconnu : ${k}`);
  assert.match(fn('pxAsk'), /askQ\(Object\.assign\(\{easy:false\}/);
  // les questions de formes passent par le pavé numérique
  assert.match(fn('pxAsk'), /kind:'m',M:o\.M\|\|pxGeo/);
});

// les questions de formes : des nombres entiers qu’on peut taper au pavé, une phrase complète lue après la réponse
const geo = new Function('cuLv', 'rint', 'clamp', fn('pxGeo') + fn('pxSymQ') + 'return {pxGeo,pxSymQ}');
test('les questions de formes et du miroir se tapent au pavé numérique, à tous les niveaux', () => {
  for (let lv = 0; lv <= 5; lv++) {
    const G = geo(() => lv, (a, b) => a + Math.floor(Math.random() * (b - a + 1)), (x, a, b) => Math.max(a, Math.min(b, x)));
    for (let k = 0; k < 40; k++) {
      const qs = [G.pxGeo(k % 3), G.pxSymQ(2 + (k % 4), 2 + (k % 2), 3 + (k % 2))];
      for (const Q of qs) {
        assert.ok(Number.isInteger(Q.ans) && Q.ans >= 0 && String(Q.ans).length <= 6, `réponse non tapable : ${Q.ans}`);
        assert.ok(Q.txt.includes('?') || /[+×−]/.test(Q.txt), `question sans trou : ${Q.txt}`);
        assert.ok(Q.say && Q.say.length < 160, 'question trop longue');
        assert.ok(Q.full && Q.full.includes(String(Q.ans)), `phrase complète sans la réponse : ${Q.full}`);
        assert.equal(Q.cid, 'ext');
      }
    }
  }
});

test('chaque âge a trois formes à poser, toutes dessinables', () => {
  const shapes = new Function(src.match(/const PX_SHAPES=.*;/)[0] + 'return PX_SHAPES')();
  const sets = new Function(src.match(/const pxSet=.*;/)[0].replace('pxAgeK()', 'k').replace('const pxSet=()', 'const pxSet=(k)') + 'return [0,1,2].map(pxSet)')();
  for (const set of sets) {
    assert.equal(set.length, 5);
    assert.equal(new Set(set).size, 5, 'deux pièces pareilles');
    for (const s of set) assert.ok(s in shapes, `forme inconnue : ${s}`);
  }
  assert.match(fn('pxShapeTip'), /triangle:'Un triangle a 3 côtés\.'/);
});

test('les anciennes sauvegardes reçoivent des valeurs par défaut', () => {
  assert.match(src, /PX\.s\.tr=Object\.assign\(\{sh:0,sy:0,co:0,wall:\[false,false,false\]\},PX\.s\.tr\|\|\{\}\)/);
});

test('le décor et la mise à jour restent sur Saturne ; le compagnon marche partout', () => {
  assert.match(src, /\nif\(IS_SAT\)\{\n \{const inZ=/);
  assert.match(src, /PX\.upd=\(dt,t\)=>\{\n if\(!IS_SAT\)return;/);
  assert.match(src, /PX\.start=\(\)=>\{\n if\(!IS_SAT\)return;/);
  assert.match(src, /PX\.strike=R=>\{\n if\(!IS_SAT/);
  // le mini-satellite suit le héros sur toutes les planètes, mais seulement quand Pixelor est ami
  assert.match(src, /if\(PX\.s\.friend&&!film\.on\)\{PXSAT\.g\.visible=/);
});

test('« Bloup-bloup ! » est un vrai bruit, pas une épellation', () => {
  const d = new Function(bruits.slice(bruits.indexOf('const BR_MOTS'), bruits.indexOf('function bruit(')) + 'return decoupeBruits')();
  const k = t => d(t).map(x => x.b ? `${x.b}${x.n}` : x.v).join('|');
  assert.equal(k('« Bloup-bloup ! » Qui sautille ?'), 'bloup2|Qui sautille ?');
  assert.equal(k('Pixelor : « Bloup ! Tu m’as eu ! »'), 'Pixelor :|bloup1|Tu m’as eu !');
});

// bugs trouvés pendant les essais du jour 16
test('en arrivant sur une grille du miroir, la case où l’on se tient ne compte pas comme une faute', () => {
  const setup = src.slice(src.indexOf('Y.setup=('), src.indexOf('Y.step='));
  assert.match(setup, /const k=Y\.cellOf\(me\.p\);Y\.last=k\?k\.join\(','\):null/);
});
test('Pixelor caché sous la neige ne bloque pas le chevalier (sinon on devine sa case en butant contre lui)', () => {
  assert.match(src, /rad:\(\)=>fight\.mode==='stun'\|\|fight\.mode==='q'\?1\.6:PXF\.st==='hide'/);
});
test('les panneaux des colonnes et des lignes se lisent dans les deux sens (pas de lettres à l’envers)', () => {
  assert.ok(!/pxLabel[^\n]*DoubleSide/.test(src.slice(src.indexOf('function pxLabel'), src.indexOf('// les formes'))));
  assert.match(src, /L2=L\.clone\(\);L2\.rotation\.y=-Math\.PI\/2/);
});
