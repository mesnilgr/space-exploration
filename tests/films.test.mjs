// Les films d'annonce peuvent être passés à tout moment (bouton « Passer ») sans laisser une minuterie taper dans le vide.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const lis = f => readFileSync(new URL('../src/' + f, import.meta.url), 'utf8');

test('Chut : passer le film pendant que le rire de Bip est aspiré ne casse rien', () => {
  const s = lis('m08_chut.js');
  // la fin du film retire la bulle du rire…
  assert.match(s, /if\(cuLaughB\)\{scene\.remove\(cuLaughB\);cuLaughB=null\}/);
  // …donc la minuterie lancée 0,9 s plus tôt vérifie qu'elle existe encore avant de s'en servir
  const m = s.match(/setTimeout\(\(\)=>\{([^}]*)cuLaughB\.visible=true/);
  assert.ok(m, 'la minuterie de l’aspiration');
  assert.match(m[1], /if\(!cuLaughB\)return;/);
});
