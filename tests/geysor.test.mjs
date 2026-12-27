// Jour 19 : Geysor, le monstre des geysers (Encelade). Tests légers, sans navigateur.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const lis = f => readFileSync(new URL('../' + f, import.meta.url), 'utf8');
const src = lis('src/m19_geysor.js'), monde = lis('src/g1_world.js'), boucle = lis('src/g4_loop.js'), heros = lis('src/g2_play.js');
const field = k => (src.match(new RegExp(`\\b${k}:'([^']+)'`)) || [])[1];
const fn = (s, name) => { const i = s.indexOf(`function ${name}(`); assert.ok(i >= 0, name); let d = 0, j = s.indexOf('{', s.indexOf(')', i)); for (; j < s.length; j++) { if (s[j] === '{') d++; else if (s[j] === '}' && --d === 0) break; } return s.slice(i, j + 1); };
const OUTILS = `const clamp=(v,a,b)=>v<a?a:v>b?b:v,rint=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=rint(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};function smoothE(t){return t*t*(3-2*t)}`;
const E = new Function(OUTILS + monde.match(/const ENCE=.*;/)[0] + monde.match(/const enC=.*;/)[0] + fn(monde, 'encH') + 'return{encH,enC,EN_R,EN_CR,EN_CW}')();
const W = new Function('return ' + src.match(/const GYW=(\{[\s\S]*?\});/)[1])();
const M = new Function(src.match(/const GY_POSTS=.*;/)[0] + src.match(/const GY_SOL=.*;/)[0] + fn(src, 'gyBeam') + 'return{gyBeam,GY_POSTS,GY_LAMP,GY_BLOC,GY_SOL}')();

test('Geysor est assemblé après Tambourix et arrive le lendemain', () => {
  assert.match(lis('build.sh'), /src\/m18_tambourix\.js src\/m19_geysor\.js /);
  assert.match(src, /GY\.ready=\(\)=>IS_SAT&&[^;]*monAfter\(TB\)&&!onTitan\(\)/);
});

test('sa carte du Bestiaire est complète, avec les vrais faits sur Encelade', () => {
  for (const k of ['n', 'e', 'where', 'why', 'fact', 'factMore', 'reward', 'story', 'fightT']) assert.ok(field(k), `champ ${k} manquant`);
  assert.match(field('fact'), /eau gelée/); assert.match(field('fact'), /océan d’eau salée/);
  assert.match(field('factMore'), /Cassini/); assert.match(field('factMore'), /2005/); assert.match(field('factMore'), /anneau E/);
  assert.match(field('reward'), /bottes-geyser/); assert.match(src, /next:\{id:'grelon'/);
});

test('toutes ses questions s’écrivent au clavier, au niveau de l’enfant', () => {
  assert.ok(!/openQuiz\(|openSpell\(|opts:|\bw:\[/.test(src));
  const kinds = [...src.matchAll(/kind:\[([^\]]+)\]/g)].flatMap(m => m[1].split(','));
  assert.ok(kinds.length >= 15, `${kinds.length} questions`); for (const k of kinds) assert.ok(["'m'", "'sp'"].includes(k));
  assert.match(fn(src, 'gyAsk'), /easy:false/);
  assert.match(src, /GY\.busy=\(\)=>GYS\.asking;/);
});

test('les flocons : le calcul est juste, porte sur ce qu’on a attrapé et se tape au pavé', () => {
  const Q = new Function(OUTILS + fn(src, 'gyFlocQ') + 'return gyFlocQ')();
  for (let lv = 0; lv < 3; lv++) for (let n = 0; n < 3; n++) for (let k = 0; k < 200; k++) {
    const { a, b, M: q } = Q(lv, n), N = a + b; assert.ok(a >= 1 && b >= 1 && a <= 7 && b <= 7 && N >= 3 && N <= 7);
    assert.match(String(q.ans), /^\d{1,2}$/); assert.ok(q.say && q.full.includes(String(q.ans)));
    const e = q.txt.replace('?', q.ans).replace('×', '*').replace('=', '==='); assert.ok(eval(e), q.txt + ' ' + q.ans);
    if (lv === 0) assert.ok(q.ans <= 5);
  }
});

test('les bouchons : des nombres tous différents, à la portée de l’âge', () => {
  const O = new Function(OUTILS + fn(src, 'gyOrdre') + 'return gyOrdre')();
  for (let lv = 0; lv < 3; lv++) for (const k of [3, 4]) for (let i = 0; i < 100; i++) { const s = O(lv, k); assert.equal(new Set(s).size, k); assert.ok(s.every(n => n >= 1 && n <= [10, 99, 999][lv])); }
});

test('les miroirs : chaque énigme a bien une solution, et jamais résolue d’avance par la bonne réponse des autres', () => {
  const q = Math.PI / 2;
  for (let n = 0; n < 3; n++) {
    assert.ok(M.gyBeam(M.GY_SOL[n].map(k => k * q), M.GY_BLOC[n]).hit, `énigme ${n + 1} sans solution`);
    // un seul miroir mal tourné, et le rayon rate le bloc (quarts et huitièmes de tour)
    M.GY_SOL[n].forEach((s, i) => { for (let k = 0; k < 8; k++) { if (k === s * 2) continue; const d = M.GY_SOL[n].map(x => x * q); d[i] = k * q / 2; assert.ok(!M.gyBeam(d, M.GY_BLOC[n]).hit, `énigme ${n + 1}, miroir ${i + 1}, position ${k}`); } });
  }
});

test('Encelade : le sol existe partout, les fissures sont creuses, rien d’important n’est dedans', () => {
  for (let u = -100; u <= 100; u += 4) for (let v = -100; v <= 100; v += 4) { const h = E.encH(u, v); assert.ok(Number.isFinite(h) && h > -3 && h < 14, `${u},${v} : ${h}`); }
  for (let i = 0; i < 3; i++) assert.ok(E.encH(0, E.enC(i, 0)) < -2);
  const sec = ([u, v]) => [0, 1, 2].every(i => Math.abs(v - E.enC(i, u)) > E.EN_CW + .3) && Math.hypot(u, v) < E.EN_R;
  for (const p of [W.LAND, W.T2, W.T3, W.AR, ...W.KC, ...M.GY_POSTS, M.GY_LAMP, ...M.GY_BLOC]) assert.ok(sec(p), `${p}`);
  W.GU.forEach((u, i) => { const c = E.enC(i, u); assert.ok(sec([u, c - E.EN_CW - 2.6]), 'le geyser est dans une fissure'); assert.ok(sec([u, c + E.EN_CW + 2.6]), 'on atterrit dans une fissure'); });
});

test('Titan et Encelade ne se mélangent pas', () => {
  assert.match(monde, /onTitan=\(\)=>IS_SAT&&me\.p\.x>600&&me\.p\.z>0;/); assert.match(monde, /onEnc=\(\)=>IS_SAT&&me\.p\.x>600&&me\.p\.z<0;/);
  assert.match(monde, /if\(x>600\)return z>0\?titanH\(.*:encH\(/);
  assert.match(fn(heros, 'objTarget'), /onEnc\(\)&&!\(o\[0\]>600&&o\[1\]<0\)/);
  assert.match(src, /GY\.start=\(\)=>\{\n if\(!IS_SAT\)return;/); assert.match(src, /GY\.upd=\(dt,t\)=>\{\n if\(!IS_SAT\)return;/);
});

test('les bottes-geyser : dans la garde-robe, super saut seulement quand on les porte, anciennes parties gardées', () => {
  assert.match(src, /COSTUMES\.push\(\{id:'bottesgeyser',slot:'feet'/); assert.match(heros, /\*gyBoost\(\)/);
  const B = cos => new Function('Q', 'MSFX', 'burst', 'floatText', 'me', 'gyV', fn(src, 'gyBoost') + 'return gyBoost()')({ cos }, { gyPetit() {} }, () => {}, () => {}, { p: { clone: () => ({ add: x => x }) } }, () => ({}));
  assert.equal(B({}), 1); assert.equal(B({ feet: null }), 1); assert.ok(Math.abs(B({ feet: 'bottesgeyser' }) ** 2 - 2) < 1e-9);
  assert.match(src, /GY\.s\.tr=Object\.assign\(\{h:0,m:0,f:0,kid:\[false,false,false\]\},GY\.s\.tr\|\|\{\}\)/);
});

test('tout ce que l’outil d’essai expose existe vraiment', () => {
  const noms = boucle.match(/window\.__game=\{([^\n]*)/)[1].match(/\bgy[A-Z]\w*/g);
  for (const n of new Set(noms)) assert.ok(new RegExp(`(function ${n}\\(|const ${n}=)`).test(src), `${n} n’existe pas`);
});
