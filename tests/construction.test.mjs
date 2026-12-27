// Le découpage du jeu : un noyau (index.html) et un paquet par lieu (lieux/*.js), voir outils/construire.mjs.
// Essais légers : l'analyse de portée, la construction sur de petits fichiers inventés (exécutés pour de vrai), puis le vrai jeu construit.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, writeFileSync, mkdtempSync, mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { createHash } from 'node:crypto';
import { parse, analyse } from '../outils/portee.mjs';
import { construire } from '../outils/construire.mjs';

const lis = f => readFileSync(new URL('../' + f, import.meta.url), 'utf8');
const libres = s => [...analyse(parse(s)).free.keys()].sort().join(',');

test('portée : les noms libres sont trouvés, les noms locaux ne le sont pas', () => {
  assert.equal(libres('const a=1;function f(b){return a+b+c}'), 'c');
  assert.equal(libres('for(const k of ks){k.t+=dt}'), 'dt,ks');
  assert.equal(libres('const f=({a,b=c},[d,...e])=>a+b+d+e.length+g'), 'c,g');
  assert.equal(libres('try{x()}catch(e){y(e)}'), 'x,y');
  assert.equal(libres('const o={a,b:c,[d]:1,e(){return f},get g(){return h}}'), 'a,c,d,f,h');
  assert.equal(libres('o.a.b=c;o[d]=e'), 'c,d,e,o');
  assert.equal(libres('class K extends B{m(){return K+x}static s=y}'), 'B,x,y');
  assert.equal(libres('function f(){var v=1;{var w=2}return v+w+u}'), 'u');
  assert.equal(libres('switch(a){case 1:{let b=2;c(b)}break;default:let d=3;e(d)}'), 'a,c,e');
  assert.equal(libres('const f=function g(){return g()+h()}'), 'h');
  assert.equal(libres('({a,b:c.d,e=f}=g)'), 'a,c,e,f,g');
  assert.equal(libres('if(a){function g(){} g()} g2()'), 'a,g2');
  // une variable locale du même nom qu'un nom du noyau n'est pas « libre »
  assert.equal(libres('function f(){const cut=1;return cut} function g(cut){return cut} const h=cut=>cut;'), '');
  assert.equal(libres('{let N=1;N++} N.x=1'), 'N');
});

test('portée : écritures, propriétés abrégées et genres des déclarations', () => {
  const r = analyse(parse('let n=0;function f(){n++;m=2;[p,q.r]=s}'));
  assert.deepEqual([...r.topWrites], ['n']);
  assert.equal(r.free.get('m').w, true); assert.equal(r.free.get('p').w, true); assert.equal(r.free.get('q').w, false);
  const p = analyse(parse('function slam(){} slam=function(){};'));
  assert.deepEqual([...p.topWrites], ['slam']); assert.equal(p.top.get('slam'), 'function');
  const a = analyse(parse('f({cut,a:1});({state}=o);({cut=3}=o)'));
  assert.equal(a.free.get('cut').occ.filter(o => o.sh).length, 2); assert.equal(a.free.get('state').w, true);
  const g = analyse(parse('const a=1,{b,c:[d]}=o;let e;var f;function g(){}class H{}'));
  assert.deepEqual([...g.top], [['a', 'const'], ['b', 'const'], ['d', 'const'], ['e', 'let'], ['g', 'function'], ['H', 'class'], ['f', 'var']]);
});

/* ---------- Un tout petit jeu inventé, construit puis exécuté ---------- */
const ENTETE = 'const THREE={};const rest=async()=>{globalThis.__repos=(globalThis.__repos||0)+1};let menuStill=0;\n';
const PETIT = [
  { f: 'src/a.js', src: `const WORLD=globalThis.__monde;const R=globalThis.__res={};
let compteur=0;const fixe=7;function double(x){return x*2}
function patch(){return 'avant'}
async function chargerLieu(n){const f=LIEUX_PAQUETS[WORLD];if(!f)return;const m=await import(globalThis.__base+f);await m.default(n)}
` },
  { f: 'src/m1.js', src: `const M1={nom:'un'};R.haut1=fixe;
//==== LIEU alpha ==== la suite n'est chargée que sur alpha
const local1=double(fixe);
compteur++;compteur+=10;
R.alpha={local1,compteur,tard:()=>tard,plusTard:()=>fnTard()};
const o={compteur};R.sh=o.compteur;
patch=function(){return 'après'};
function aide(){const compteur=100;return local1+1+compteur-100}
` },
  { f: 'src/m2.js', src: `const M2={nom:'deux'};
//==== LIEU alpha ====
R.alpha2=aide()+M1.nom.length+M2.nom.length;
//==== LIEU beta ====
R.beta=fixe*100;[compteur]=[5];
` },
  { f: 'src/z.js', src: `const tard=compteur*2;function fnTard(){return 'tard:'+tard}
R.fin={compteur,patch:patch(),tard};
` },
];
const petit = construire({ fichiers: PETIT, entete: ENTETE, repos: /m1/ });

test('construction : deux paquets, un noyau, et les bons noms prêtés', () => {
  assert.equal(petit.erreurs, undefined);
  assert.deepEqual(Object.keys(petit.paquets), ['alpha', 'beta']);
  for (const p of Object.values(petit.paquets)) assert.match(p.nom, /^lieux\/[a-z]+\.[0-9a-f]{8}\.js$/);
  // vivants : une variable let, une fonction remplacée, une constante déclarée après le point de chargement
  assert.deepEqual(petit.vivants.sort(), ['compteur', 'patch', 'tard']);
  assert.ok(petit.prete.includes('fnTard') && petit.prete.includes('double') && petit.prete.includes('M1'));
  const a = petit.paquets.alpha.texte;
  assert.match(a, /NOYAU\.compteur\+\+;NOYAU\.compteur\+=10;/);
  assert.match(a, /\{local1,compteur:NOYAU\.compteur,/, 'une propriété abrégée garde son nom');
  assert.match(a, /const compteur=100;return local1\+1\+compteur-100/, 'une variable locale du même nom n’est pas touchée');
  assert.match(a, /await rest\(\);/);
  // le noyau ne contient pas le code des lieux, et le chargement vient après le dernier fichier à ligne LIEU
  assert.ok(!petit.js.includes('local1') && !petit.js.includes('R.beta'));
  assert.ok(petit.js.indexOf('await chargerLieu(NOYAU)') > petit.js.indexOf('const M2') && petit.js.indexOf('await chargerLieu(NOYAU)') < petit.js.indexOf('const tard'));
  assert.match(petit.js, /get compteur\(\)\{return compteur\},set compteur\(v\)\{compteur=v\}/);
});

test('construction : le petit jeu tourne, monde par monde (le paquet voit et modifie les variables du noyau)', async () => {
  const dir = mkdtempSync(join(tmpdir(), 'etoiles-'));
  mkdirSync(join(dir, 'lieux'));
  writeFileSync(join(dir, 'noyau.mjs'), petit.js);
  for (const p of Object.values(petit.paquets)) writeFileSync(join(dir, p.nom), p.texte);
  globalThis.__base = pathToFileURL(dir).href + '/';
  const joue = async monde => { globalThis.__monde = monde; globalThis.__repos = 0; await import(pathToFileURL(join(dir, 'noyau.mjs')).href + '?monde=' + monde); return globalThis.__res; };
  const A = await joue('alpha');
  assert.equal(A.haut1, 7); assert.equal(A.alpha.local1, 14); assert.equal(A.alpha.compteur, 11); assert.equal(A.sh, 11);
  assert.equal(A.alpha2, 15 + 2 + 4); assert.equal(A.beta, undefined);
  assert.deepEqual(A.fin, { compteur: 11, patch: 'après', tard: 22 }, 'le noyau voit ce que le lieu a changé');
  assert.equal(A.alpha.tard(), 22, 'une constante déclarée plus bas est lue au bon moment'); assert.equal(A.alpha.plusTard(), 'tard:22');
  assert.equal(globalThis.__repos, 2, 'une pause dans le noyau et une dans le paquet');
  const B = await joue('beta');
  assert.equal(B.alpha, undefined); assert.equal(B.beta, 700); assert.deepEqual(B.fin, { compteur: 5, patch: 'avant', tard: 10 });
  const C = await joue('ailleurs');
  assert.equal(C.alpha, undefined); assert.equal(C.beta, undefined); assert.deepEqual(C.fin, { compteur: 0, patch: 'avant', tard: 0 });
});

test('construction : les erreurs sont refusées avec un message clair', () => {
  const avec = (f, src) => construire({ fichiers: [...PETIT.slice(0, 3), { f, src }, PETIT[3]], entete: ENTETE }).erreurs || [];
  assert.match(avec('src/x.js', 'R.x=local1;').join('\n'), /le noyau utilise « local1 », qui n’existe que dans le lieu « alpha »/);
  assert.match(avec('src/x.js', '//==== LIEU beta ====\nR.x=local1;').join('\n'), /le lieu « beta » utilise « local1 », qui n’existe que dans le lieu « alpha »/);
  assert.match(avec('src/x.js', 'R.x=fautedefrappe;').join('\n'), /src\/x\.js:1 : « fautedefrappe » n’est déclaré nulle part/);
  assert.match(avec('src/x.js', '//==== LIEU beta ====\nconst fixe=1;').join('\n'), /« fixe » est déjà déclaré/);
  assert.match(avec('src/x.js', '//==== LIEU beta ====\nfixe=8;').join('\n'), /un lieu modifie « fixe », qui est une constante du noyau/);
  assert.match(avec('src/x.js', 'const NOYAU=1;').join('\n'), /le nom NOYAU est réservé/);
  assert.match(avec('src/x.js', 'const = ;').join('\n'), /^src\/x\.js : /);
});

/* ---------- Le vrai jeu, tel qu'il vient d'être construit ---------- */
const html = lis('index.html'), build = lis('build.sh');
const liste = build.match(/src\/[a-z0-9_]+\.js/g);
const monstres = liste.filter(f => /\/m(0[2-9]|[1-9]\d)_/.test(f));
const paquets = JSON.parse(html.match(/const LIEUX_PAQUETS=(\{[^;]*\});/)[1]);

test('chaque monstre : la fiche et le cadeau en haut (noyau), tout le reste sous la ligne LIEU de son monde', () => {
  assert.ok(monstres.length >= 18);
  for (const f of monstres) {
    const s = lis(f), m = [...s.matchAll(/^\/\/==== LIEU ([a-z0-9]+) ====.*$/gm)];
    assert.equal(m.length, 1, f + ' : une seule ligne LIEU');
    const haut = s.slice(0, m[0].index), planete = /planet:'([a-z]+)'/.exec(s)[1];
    assert.equal(m[0][1], planete, f + ' : le lieu est le monde du monstre');
    assert.match(haut, /addMonster\(\{/, f + ' : la fiche est dans le noyau');
    assert.ok(!/\.(upd|fight|intro|start|daily)=/.test(haut), f + ' : pas d’épreuve ni de combat dans le noyau');
    // le haut sert sur tous les mondes : il doit rester petit (fiche, bruitages, cadeau, annonce)
    const code = haut.replace(/^\s*\/\*[\s\S]*?\*\//, '');
    assert.ok(Buffer.byteLength(code) < 9000, `${f} : la partie chargée partout pèse ${Buffer.byteLength(code)} octets (9 000 au plus)`);
  }
});

test('les paquets construits : un fichier par lieu, au bon nom, et rien d’autre', () => {
  assert.deepEqual(Object.keys(paquets).sort(), ['lune', 'mars', 'saturne']);
  const presents = readdirSync(new URL('../lieux/', import.meta.url)).filter(f => f.endsWith('.js')).map(f => 'lieux/' + f).sort();
  assert.deepEqual(presents, Object.values(paquets).sort(), 'un vieux paquet traîne dans lieux/ (relance ./build.sh)');
  for (const [lieu, nom] of Object.entries(paquets)) {
    const t = lis(nom);
    assert.equal(nom, `lieux/${lieu}.${createHash('sha256').update(t).digest('hex').slice(0, 8)}.js`, 'le nom suit le contenu');
    assert.match(t, /^\/\/ Fichier construit[^\n]*\n[^\n]*\nexport default async function\(NOYAU\)\{\nconst \{/);
    assert.doesNotThrow(() => parse(t));
  }
  assert.ok(html.includes(`modulepreload`) && html.includes(JSON.stringify(paquets)));
});

test('le code d’un monde n’est que dans son paquet', () => {
  const dans = { mars: lis(paquets.mars), lune: lis(paquets.lune), saturne: lis(paquets.saturne) };
  for (const [fn, lieu] of [['function makeGeysor(', 'saturne'], ['function makeSeal(', 'saturne'], ['GL.upd=', 'mars'], ['CU.upd=', 'lune'], ['EC.fight=', 'lune'], ['MR.fight=', 'mars']]) {
    assert.ok(!html.includes(fn), fn + ' ne doit pas être dans index.html');
    for (const l of Object.keys(dans)) assert.equal(dans[l].includes(fn), l === lieu, `${fn} : seulement dans ${lieu}`);
  }
  // les cadeaux qui servent partout restent dans le noyau
  for (const s of ['function gyBoost(', "id:'bottesgeyser'", "id:'tornade'", "id:'rebond'", "id:'tambour'", 'bip.add(bipGog)', 'PXSAT=makeSat(', 'function ecShowAlbum(', 'cosParts.arrosoir', 'cosParts.lampelune', 'cosParts.raquette'])
    assert.ok(html.includes(s), s + ' doit rester dans index.html');
  // les 18 fiches du Bestiaire aussi
  assert.ok((html.match(/addMonster\(\{id:/g) || []).length >= 18);
});

test('le chargement du lieu se fait une seule fois, après les fiches et avant la suite du noyau', () => {
  assert.equal(html.split('await chargerLieu(NOYAU);').length, 2);
  const i = html.indexOf('await chargerLieu(NOYAU);');
  assert.ok(i > html.lastIndexOf('addMonster({id:'), 'après la dernière fiche');
  assert.ok(i < html.indexOf(lis('src/g2t_terre.js').slice(0, 60)), 'avant la Terre');
  assert.ok(liste.indexOf('src/g2l_lieux.js') < liste.indexOf('src/m00_monstres.js'));
  assert.match(lis('src/g2l_lieux.js'), /async function chargerLieu\(noyau\)\{[\s\S]*import\('\.\/'\+f\)[\s\S]*lieuPanne\(\)/);
});

test('budget de poids : la première page et chaque lieu restent légers', () => {
  const ko = t => Buffer.byteLength(t) / 1024;
  assert.ok(ko(html) < 800, `index.html pèse ${Math.round(ko(html))} Ko (800 au plus : sinon, descends du code sous une ligne LIEU)`);
  for (const [lieu, nom] of Object.entries(paquets)) assert.ok(ko(lis(nom)) < 1200, `le lieu ${lieu} pèse ${Math.round(ko(lis(nom)))} Ko (1 200 au plus : sinon, ouvre un nouveau lieu)`);
});
