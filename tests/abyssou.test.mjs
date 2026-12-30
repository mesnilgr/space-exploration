// Jour 22 : Abyssou, le gentil monstre sous la glace d'Europe (nouveau lieu sur gabarit). Tests légers, sans navigateur.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const lis = f => readFileSync(new URL('../' + f, import.meta.url), 'utf8');
const src = lis('src/m22_abyssou.js'), lieu = lis('src/l03_europe.js');
const [haut, bas] = src.split(/^\/\/==== LIEU europe ====.*$/m);
const field = k => (haut.match(new RegExp(`\\b${k}:'([^']+)'`)) || [])[1];
const fn = (s, name) => { const i = s.indexOf(`function ${name}(`); assert.ok(i >= 0, name); let d = 0, j = s.indexOf('{', s.indexOf(')', i)); for (; j < s.length; j++) { if (s[j] === '{') d++; else if (s[j] === '}' && --d === 0) break; } return s.slice(i, j + 1); };
const OUTILS = `const rint=(a,b)=>a+Math.floor(Math.random()*(b-a+1));const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};const abDe=${/const abDe=(.*?return r\});/.exec(bas)[1]};`;
const G = new Function(OUTILS + fn(bas, 'abCalc') + fn(bas, 'abSonar') + fn(bas, 'abTire') + fn(bas, 'abMeduses') + 'return{abCalc,abSonar,abMeduses}')();
// la valeur d'une étiquette de méduse : « 3+7 », « 4×6 », « 30−6 » ou un nombre
const val = l => /[+×−]/.test(l) ? (l.includes('+') ? l.split('+').reduce((a, b) => +a + +b, 0) : l.includes('×') ? l.split('×').reduce((a, b) => a * b, 1) : l.split('−').reduce((a, b) => a - b)) : +l;

test('Abyssou vient le lendemain du Grand Orage, sur le nouveau lieu Europe, et Bip peut l’appeler d’ailleurs', () => {
  assert.match(lis('build.sh'), /src\/m21_orage\.js src\/m22_abyssou\.js /);
  assert.match(lis('build.sh'), /src\/l02_jupiter\.js src\/l03_europe\.js /);
  assert.match(haut, /addMonster\(\{id:'abyssou',day:22,planet:'europe',apres:'orage',appel:'/);
  assert.ok(!/\.ready=/.test(src), 'sur un lieu sur gabarit, « apres » remplace ready()');
  assert.match(lis('src/m21_orage.js'), /next:\{id:'abyssou'/);
  assert.match(lieu, /^lieuDef\('europe',\{/m); assert.match(lieu, /gal:\{n:'Europe'[^}]*avant:'Saturne'\}/); assert.match(lieu, /ouvre:'2026-12-30'/);
  assert.match(lieu, /plats:\[\[0,-46,12\],\[0,112,40\]\]/, 'la foreuse et le fond de l’océan sont des zones plates');
});

test('sa carte du Bestiaire est complète, avec le vrai fait sur l’océan d’Europe', () => {
  for (const k of ['n', 'e', 'where', 'fact', 'reward']) assert.ok(field(k), `champ ${k} manquant dans la fiche`);
  for (const k of ['why', 'factMore', 'story', 'fightT', 'wakeT']) assert.ok(new RegExp(`\\b${k}:'[^']+'`).test(bas), `champ ${k} manquant`);
  assert.match(field('fact'), /Europe cache sans doute un océan d’eau salée/);
  assert.match(bas, /factMore:'Les savants pensent que la glace est épaisse de 15 à 25 kilomètres\. Cet océan contiendrait peut-être deux fois plus d’eau/);
  assert.match(field('reward'), /sous-marin bulle/);
  assert.match(haut, /next:\{id:'volcanix'/, 'le teaser montre Volcanix, le monstre du jour 23');
  assert.match(bas, /Personne ne l’a jamais vu pour de vrai : ici, dans le jeu, on l’imagine/, 'Bip dit que l’océan du jeu est imaginé');
});

test('toutes ses questions s’écrivent au clavier et passent par askQ, au niveau normal de l’enfant', () => {
  assert.ok(!/openQuiz\(|openSpell\(|\bw:\[/.test(src), 'pas de choix ni de liste de mots à soi');
  const kinds = [...bas.matchAll(/\(\[('[a-z]+'(?:,'[a-z]+')+)\]\[(?:n|fight\.ph)\]/g)].flatMap(m => m[1].split(','));
  assert.ok(kinds.length >= 9, `${kinds.length} questions`); for (const k of kinds) assert.ok(["'m'", "'sp'", "'c'"].includes(k), k);
  assert.match(fn(bas, 'abAsk'), /easy:false/);
  assert.match(bas, /AB\.busy=\(\)=>ABS\.asking\|\|ABS\.ecoute\|\|/, 'occupé seulement pendant une question ou l’écoute d’une bouée');
  // deux épreuves qui ne sont pas des gabarits : le forage et les bouées sonar
  assert.match(bas, /function abDrillHit\(/); assert.match(bas, /function abEcoute\(/); assert.match(bas, /gabEpreuve\(\{mode:'choisir'/);
});

test('les calculs du forage : une réponse entière qu’on tape au pavé, et la phrase complète la redit', () => {
  for (let lv = 0; lv < 3; lv++) for (let i = 0; i < 3; i++) for (let k = 0; k < 300; k++) {
    const M = G.abCalc(lv, i);
    assert.ok(Number.isInteger(M.ans) && M.ans >= 0, `${M.txt} → ${M.ans}`);
    assert.ok(String(M.ans).length <= 6, 'trop long pour le pavé : ' + M.ans);
    assert.ok(M.txt.endsWith(' = ?') && M.say && M.full.includes(String(M.ans)) && M.cid === 'ext', JSON.stringify(M));
    assert.ok(!/undefined|NaN/.test(M.txt + M.say + M.full));
    assert.equal(val(M.txt.replace(/ = \?$/, '').replace(/(\d) (\d{3})/g, '$1$2').replace(/ /g, '')), M.ans, M.txt);
    if (lv === 0) assert.ok(M.ans <= 10, 'à 5-6 ans, des nombres jusqu’à 10');
  }
});

test('les bouées sonar : des sons à compter, jamais trop, et la bonne réponse', () => {
  for (let lv = 0; lv < 3; lv++) for (let k = 0; k < 300; k++) {
    const S = G.abSonar(lv), tot = S.g.reduce((a, b) => a + b, 0);
    assert.equal(S.M.ans, tot); assert.ok(tot >= 3 && tot <= [7, 15, 20][lv], `${tot} sons à ${lv}`);
    assert.ok(S.M.txt.includes('?') && S.M.full.includes(String(tot)) && S.M.cid === 'ext');
    if (lv === 2) assert.ok(S.g.every(n => n === S.g[0]) && S.M.full.includes('fois'), 'des groupes pareils : une multiplication');
  }
});

test('les méduses : au moins deux bonnes et une fausse, des étiquettes courtes, et la règle est juste', () => {
  const regle = [[v => v > 5, v => v < 5, v => v > 5], [v => v % 2 === 0, v => v === 10, v => v > 50], [v => v === 24, v => v % 5 === 0, v => v > 100 && v < 200]];
  for (let lv = 0; lv < 3; lv++) for (let i = 0; i < 3; i++) for (let k = 0; k < 300; k++) {
    const M = G.abMeduses(lv, i), B = M.bornes;
    assert.equal(B.length, lv ? 5 : 4); assert.ok(B.filter(b => b.bon).length >= 2 && B.some(b => !b.bon));
    assert.equal(new Set(B.map(b => b.lab)).size, B.length, 'deux méduses pareilles');
    for (const b of B) { assert.ok(b.lab.length <= 7); assert.equal(regle[lv][i](val(b.lab)), b.bon, `${lv}/${i} : ${b.lab}`); }
    assert.ok(M.consigne.includes('seulement') && M.court && !/undefined/.test(M.consigne + M.court));
  }
});

test('le bruit « Blub ! » existe, et son cri n’est pas épelé', () => {
  const b = lis('src/g3b_bruits.js');
  assert.match(b, /\n blub:\(t,k\)=>/); assert.match(b, /blub:2\.4/); assert.match(b, /\['blub','blu\+b'\]/);
  assert.match(field('appel'), /« Blub, blub, bloup ! »/);
});

test('passer le film de la descente arrive quand même sous l’eau (bug trouvé le 30 déc. 2026)', () => {
  const f = fn(bas, 'abPlonge');
  // la fin du film (appelée aussi par « Passer ») allume l'océan si le deuxième plan n'a pas eu le temps de le faire
  assert.match(f.slice(f.lastIndexOf('],()=>{')), /^\],\(\)=>\{if\(!EU\.sous\)abSous\(true\);/);
  // et la fin du film de la récompense ramène toujours sur la glace
  const r = fn(bas, 'abRewardFilm'); assert.match(r.slice(r.lastIndexOf('],()=>{')), /AB\.start\(\)/); assert.match(fn(bas, 'abSous').replace(/\s/g, ''), /EU\.sous=on/);
  assert.match(bas, /AB\.start=\(\)=>\{\n[^\n]*abSous\(false\)/);
});
