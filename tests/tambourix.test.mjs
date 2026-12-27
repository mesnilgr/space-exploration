// Jour 18 : Tambourix, le monstre-tambour (Saturne). Tests légers, sans navigateur.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const lis = f => readFileSync(new URL('../' + f, import.meta.url), 'utf8');
const src = lis('src/m18_tambourix.js'), boucle = lis('src/g4_loop.js'), bruits = lis('src/g3b_bruits.js'), ui = lis('src/g3_ui.js');
const field = k => (src.match(new RegExp(`\\b${k}:'([^']+)'`)) || [])[1];
const fn = name => { const i = src.indexOf(`function ${name}(`); assert.ok(i >= 0, name); let d = 0, j = src.indexOf('{', i); for (; j < src.length; j++) { if (src[j] === '{') d++; else if (src[j] === '}' && --d === 0) break; } return src.slice(i, j + 1); };
const OUTILS = `const clamp=(v,a,b)=>v<a?a:v>b?b:v,rint=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),pick=a=>a[Math.floor(Math.random()*a.length)],shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=rint(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};`;

test('Tambourix est assemblé après Brumax et arrive le lendemain, sur les anneaux', () => {
  assert.match(lis('build.sh'), /src\/m17_brumax\.js src\/m18_tambourix\.js /);
  assert.match(src, /TB\.ready=\(\)=>IS_SAT&&[^;]*monAfter\(BM\)&&!onTitan\(\)/);
  assert.match(src, /planet:'saturne'/);
});

test('sa carte du Bestiaire est complète, avec un vrai fait (Cassini) et l’ombre de Geysor', () => {
  for (const k of ['n', 'e', 'where', 'why', 'fact', 'factMore', 'reward', 'story', 'fightT']) assert.ok(field(k), `champ ${k} manquant`);
  assert.match(field('fact'), /ondes radio/); assert.match(field('fact'), /Cassini/);
  assert.match(field('factMore'), /pas d’air/); assert.match(field('factMore'), /2004 à 2017/);
  assert.match(field('reward'), /danse de victoire/); assert.match(field('reward'), /coup Tambour/);
  assert.match(src, /next:\{id:'geysor'/);
});

test('toutes ses questions s’écrivent au clavier (askQ), jamais à choisir, au niveau normal', () => {
  assert.ok(!/openQuiz\(|openSpell\(|opts:/.test(src));
  const kinds = [...src.matchAll(/kind:\[([^\]]+)\]/g)].flatMap(m => m[1].split(','));
  assert.ok(kinds.length >= 12, `${kinds.length} questions`); for (const k of kinds) assert.ok(["'m'", "'sp'"].includes(k));
  assert.match(fn('tbAsk'), /askQ\(Object\.assign\(\{easy:false\}/);
  // aucun mot écrit à la main : c’est le moteur d’orthographe qui choisit
  assert.ok(!/\bw:\[/.test(src));
});

test('compter les coups : la réponse est juste, se tape au pavé, et se compte en écoutant', () => {
  const Q = new Function(OUTILS + fn('tbCountQ') + 'return tbCountQ')();
  for (let lv = 0; lv < 3; lv++) for (let n = 0; n < 3; n++) for (let k = 0; k < 200; k++) {
    const { seq, M } = Q(lv, n);
    assert.equal(M.ans, seq.length, `${M.txt} : ${M.ans} ≠ ${seq.length} coups joués`);
    assert.match(String(M.ans), /^\d{1,2}$/); assert.ok(M.ans >= 3 && M.ans <= 16, `${M.ans}`);
    assert.ok(M.txt.includes('?') && M.say && M.full && M.full.includes(String(M.ans)));
    assert.ok(seq.every(c => c === 0 || c === 1));
    const m = M.txt.match(/(\d+) mesures de (\d+) temps/); if (m) assert.equal(M.ans, m[1] * m[2]);
    if (lv === 0) assert.ok(M.ans <= 6, 'à 5-6 ans, on compte jusqu’à 6');
  }
});

test('les motifs : des couleurs de tambour, au moins deux, plus longs pour les grands', () => {
  const Mo = new Function(OUTILS + fn('tbMotif') + 'return tbMotif')();
  for (let lv = 0; lv < 3; lv++) for (let n = 0; n < 3; n++) for (let k = 0; k < 50; k++) {
    const u = Mo(lv, n); assert.ok(u.length >= 2 && u.length <= 5);
    assert.ok(u.every(c => [0, 1, 2].includes(c))); assert.ok(new Set(u).size >= 2);
    if (lv === 0) assert.ok(!u.includes(2), 'deux couleurs seulement pour les petits');
  }
  // la partition a assez de cases pour le motif le plus long (5 notes × 3)
  assert.match(fn('makeBoardT'), /for\(let i=0;i<15;i\+\+\)/);
});

test('le minuteur des questions n’est figé que pendant une question ou quelques secondes de musique', () => {
  assert.match(src, /TB\.busy=\(\)=>!!\(TBS\.asking\|\|TBS\.play\)/);
  // le motif ne bloque pas les questions tant qu’on n’est pas devant la partition
  assert.ok(!/TBS\.play=true/.test(fn('tb3New')));
  assert.match(fn('tb3Upd'), /if\(!TBS\.ann\|\|TBS\.asking\|\|state!=='play'\)return;TBS\.play=true/);
});

test('entre le dernier tambour et le cristal, on ne lit pas un 4e tambour qui n’existe pas', () => {
  // (une erreur à chaque image pendant une seconde, vue dans le navigateur)
  assert.match(fn('tb1Upd'), /TBT\.ry>=3\)return;/); assert.match(fn('tb1Hit'), /TBT\.ry>=3\)return;/);
});

test('le coup Tambour, la danse et les anciennes sauvegardes', () => {
  assert.match(src, /MOVES\.push\(\{id:'tambour'/); assert.match(src, /if\(TB\.s\.friend&&!SAVE\.moves\.includes\('tambour'\)\)SAVE\.moves\.push\('tambour'\)/);
  assert.match(src, /unlockMove\('tambour',true\)/);
  assert.match(src, /TB\.s\.tr=Object\.assign\(\{ry:0,ct:0,mo:0,kid:\[false,false,false\]\},TB\.s\.tr\|\|\{\}\)/);
  assert.match(src, /TB\.start=\(\)=>\{\n if\(!IS_SAT\)return;/); assert.match(src, /TB\.upd=\(dt,t\)=>\{\n if\(!IS_SAT\)return;/);
  assert.match(ui, /tbHush\(\)\?\.2:1/);
});

test('« Boum, boum, tac ! » joue de vrais bruits, et « tic-tac » reste dit par la voix', () => {
  const d = new Function(bruits.slice(bruits.indexOf('const BR_MOTS'), bruits.indexOf('function bruit(')) + 'return decoupeBruits')();
  const k = t => d(t).map(x => x.b ? `${x.b}${x.n}` : x.v).join('|');
  assert.equal(k('« Boum, boum, tac ! » Qui arrive ?'), 'boum2|tac1|Qui arrive ?');
  assert.equal(k('Écoute le tic-tac.'), 'Écoute le tic-tac.');
});

test('tout ce que l’outil d’essai expose existe vraiment', () => {
  const noms = boucle.match(/window\.__game=\{([^\n]*)/)[1].match(/\btb[A-Z0-9]\w*/g);
  for (const n of new Set(noms)) assert.ok(new RegExp(`(function ${n}\\(|const ${n}=)`).test(src), `${n} n’existe pas`);
});
