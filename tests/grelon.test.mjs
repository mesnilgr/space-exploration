// Jour 20 : Madame Grêlon et le Capitaine Grisaille en surf d'anneaux (Saturne). Tests légers, sans navigateur.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const lis = f => readFileSync(new URL('../' + f, import.meta.url), 'utf8');
const src = lis('src/m20_grelon.js'), glis = lis('src/m14_glissouille.js'), monde = lis('src/g1_world.js');
const [haut, bas] = src.split(/^\/\/==== LIEU saturne ====.*$/m);
const field = k => (src.match(new RegExp(`\\b${k}:'([^']+)'`)) || [])[1];
const fn = (s, name) => { const i = s.indexOf(`function ${name}(`); assert.ok(i >= 0, name); let d = 0, j = s.indexOf('{', s.indexOf(')', i)); for (; j < s.length; j++) { if (s[j] === '{') d++; else if (s[j] === '}' && --d === 0) break; } return s.slice(i, j + 1); };
const OUTILS = `const rint=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=rint(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};`;
const G = new Function(OUTILS + fn(src, 'grNombres') + fn(src, 'grOrdre') + fn(src, 'grChoix') + fn(src, 'grCompte') + 'return{grOrdre,grChoix,grCompte}')();
const calc = s => { const m = /^(\d+)([+×])(\d+)$/.exec(s); assert.ok(m, 'étiquette ' + s); return m[2] === '+' ? +m[1] + +m[3] : m[1] * m[3]; };

test('Madame Grêlon est assemblée après Geysor et arrive le lendemain, sur les anneaux', () => {
  assert.match(lis('build.sh'), /src\/m19_geysor\.js src\/m20_grelon\.js /);
  assert.match(src, /GR\.ready=\(\)=>SAT&&WS\.intro&&monAfter\(GY\)&&!onTitan\(\)&&!onEnc\(\)/);
  assert.match(lis('src/m19_geysor.js'), /next:\{id:'grelon'/);
});

test('sa carte du Bestiaire est complète, avec le vrai fait sur les lunes de Saturne', () => {
  for (const k of ['n', 'e', 'where', 'fact', 'reward']) assert.ok(field(k), `champ ${k} manquant dans la fiche`);
  for (const k of ['why', 'factMore', 'story', 'fightT', 'wakeT']) assert.ok(new RegExp(`\\b${k}:'[^']+'`).test(bas), `champ ${k} manquant`);
  assert.match(field('fact'), /plus de 270 lunes connues/);
  assert.match(bas, /128 nouvelles petites lunes/); assert.match(bas, /274 lunes connues/); assert.match(bas, /Pan et Daphnis/);
  assert.match(field('reward'), /Anneau tournoyant/); assert.match(src, /next:\{id:'orage'/);
});

test('toutes ses questions s’écrivent au clavier, au niveau de l’enfant, et reprennent d’abord ce qui a été raté', () => {
  assert.ok(!/openQuiz\(|openSpell\(|\bw:\[/.test(src), 'pas de choix ni de liste de mots à soi');
  const kinds = [...src.matchAll(/\(\[([^\]]+)\]\[(?:i|n|fight\.ph)\]/g)].flatMap(m => m[1].split(','));
  assert.ok(kinds.length >= 12, `${kinds.length} questions`); for (const k of kinds) assert.ok(["'m'", "'sp'"].includes(k), k);
  assert.match(fn(src, 'grQ'), /easy:false/);
  assert.match(fn(src, 'grRevSp'), /spDefi\(/); assert.match(fn(src, 'grRevM'), /mRevS\(\)/);
  // jamais un calcul raté par un plus grand sur une tablette partagée
  assert.match(fn(src, 'grRevM'), /!\(x\[5\]>a\)/);
  assert.match(src, /GR\.busy=\(\)=>GRS\.asking\|\|/);
});

test('les balises gelées : des nombres tous différents, à la portée de l’âge, dans l’ordre puis à l’envers', () => {
  for (let lv = 0; lv < 3; lv++) for (let i = 0; i < 3; i++) for (let k = 0; k < 200; k++) {
    const M = G.grOrdre(lv, i), v = M.bornes.map(b => b.v);
    assert.equal(new Set(v).size, v.length); assert.ok(v.length >= 3 && v.length <= 5);
    assert.ok(v.every(n => n >= [1, 10, 100][lv] && n <= [10, 99, 999][lv]));
    assert.ok(M.bornes.every(b => b.lab === String(b.v))); assert.equal(M.sens, i === 1 ? -1 : 1); assert.ok(M.consigne && M.court);
  }
});

test('les grêlons du calcul : au moins deux bons et deux pas bons, et la règle est juste', () => {
  const regle = (lv, i) => lv === 0 ? [v => +v > 5, v => +v < 4, v => calc(v) === 5][i] : v => calc(v) === (lv === 1 ? [10, 8, 12] : [24, 36, 48])[i];
  for (let lv = 0; lv < 3; lv++) for (let i = 0; i < 3; i++) for (let k = 0; k < 300; k++) {
    const M = G.grChoix(lv, i), b = M.bornes;
    assert.ok(b.filter(x => x.bon).length >= 2 && b.filter(x => !x.bon).length >= 2, 'deux bons, deux pas bons');
    assert.equal(new Set(b.map(x => x.lab)).size, b.length, 'pas deux fois la même étiquette');
    for (const x of b) { assert.equal(regle(lv, i)(x.lab), x.bon, `${lv}/${i} : ${x.lab}`); assert.ok(x.lab.length <= 5); }
    assert.ok(M.consigne && M.court);
  }
});

test('le compte des grêlons : la réponse est juste, porte sur ce qu’on a touché et se tape au pavé', () => {
  for (let lv = 0; lv < 3; lv++) for (let i = 0; i < 3; i++) for (let k = 0; k < 300; k++) {
    const { bornes, M } = G.grCompte(lv, i);
    assert.match(String(M.ans), /^\d{1,2}$/); assert.ok(M.say && M.full.includes(String(M.ans)) && M.txt.includes('?'));
    if (lv === 0) { assert.equal(M.ans, bornes.length); assert.ok(M.ans <= 6); }
    if (lv === 1) assert.equal(M.ans, bornes.reduce((a, b) => a + +b.lab, 0));
    if (lv === 2) assert.equal(M.ans, bornes.length * +bornes[0].lab);
    assert.equal(M.cid, 'ext', 'un calcul d’épreuve ne revient pas dans le Défi du Sablier');
  }
});

test('les étiquettes et les questions ne demandent que des touches du clavier et du pavé', () => {
  for (let lv = 0; lv < 3; lv++) for (let i = 0; i < 3; i++) for (let k = 0; k < 50; k++) {
    assert.ok(G.grCompte(lv, i).M.ans >= 0);
    for (const b of G.grOrdre(lv, i).bornes) assert.match(b.lab, /^\d+$/);
  }
});

test('le coup Anneau tournoyant : dans le noyau, rangé avec les coups, gardé pour les anciennes parties', () => {
  assert.match(haut, /MOVES\.push\(\{id:'anneau',n:'Anneau tournoyant'/);
  assert.match(haut, /if\(GR\.s\.friend&&!SAVE\.moves\.includes\('anneau'\)\)SAVE\.moves\.push\('anneau'\)/);
  assert.match(haut, /startSaber=function\(\)\{grSaber0\(\);/);
  assert.match(haut, /function grRingUpd\(/); assert.match(haut, /GR\.always=dt=>\{\n grRingUpd\(dt\);/);
  assert.match(src, /GR\.s\.tr=Object\.assign\(\{e1:0,e2:0,e3:0,kid:\[false,false,false\]\},GR\.s\.tr\|\|\{\}\)/);
});

test('phase 3 : on reste sur la luge pour rattraper Grisaille (et Glissouille garde la sienne)', () => {
  assert.match(glis, /function gsLockCar\(\)\{return SAT&&fight\.on&&\(fight\.m===GS\|\|!!\(fight\.m\.lugeLock&&fight\.m\.lugeLock\(\)\)\)\}/);
  assert.match(src, /GR\.lugeLock=\(\)=>fight\.ph===2;/);
  assert.match(fn(src, 'grLugeGo'), /mount\(true\)/);
  assert.match(src, /win\(done\)\{[\s\S]{0,200}if\(me\.car\)mount\(false\)/);
});

test('l’arène et les épreuves sont sur la glace des anneaux, loin des autres monstres', () => {
  const W = new Function('return ' + src.match(/const GRW=(\{[\s\S]*?\});/)[1])();
  const pts = [W.T1, W.T2, W.T3, W.AR, W.LR, ...W.KC];
  for (const [x, z] of pts) assert.ok(Math.hypot(x, z) < 190, `${x},${z} trop près du bord`);
  // les autres monstres de Saturne : leur grotte et leurs épreuves
  const autres = [[-30, 120], [40, 90], [-118, 70], [-128, 2], [-124, 124], [-101, 124], [36, 40], [12, 14], [-1, 21], [-14, 12], ...JSON.parse(monde.match(/const SAT_SLIDE=(\[.*?\]);/)[1])];
  for (const p of pts) for (const q of autres) assert.ok(Math.hypot(p[0] - q[0], p[1] - q[1]) > 18, `${p} trop près de ${q}`);
  assert.match(monde, /\[134,82,13\],\[154,98,9\]\]/);
});

test('tout ce que l’outil d’essai expose existe vraiment', () => {
  const j = [...src.matchAll(/^jeuTest\(\{(.*)\}\);$/gm)].map(m => m[1]).join(',');
  for (const n of j.split(',').map(s => s.trim()).filter(s => s && !s.startsWith('get '))) assert.ok(new RegExp(`\\b(?:const|let|function) ${n}\\b|\\b${n}=`).test(src), n);
});

test('la pluie de glaçons finit toujours : elle recharge après son dernier grêlon, à tous les âges', () => {
  const P = new Function(fn(src, 'grPluie') + 'return grPluie')();
  for (let lv = 0; lv < 3; lv++) for (const chute of [.5, 1.1, 2]) {
    const R = { n: 0, t: 0 }, tombent = []; let lances = 0, fin = false;
    for (let k = 0; k < 30 * 60 && !fin; k++) { const dt = 1 / 30;
      for (let i = tombent.length - 1; i >= 0; i--) if ((tombent[i] -= dt) <= 0) tombent.splice(i, 1);
      const q = P(R, dt, lv, tombent.length > 0);
      if (q === 'grele') { lances++; tombent.push(chute); } else if (q === 'recharge') fin = true; }
    assert.ok(fin, `âge ${lv}, chute ${chute} s : elle ne recharge jamais`); assert.equal(lances, [5, 6, 7][lv]);
  }
});
