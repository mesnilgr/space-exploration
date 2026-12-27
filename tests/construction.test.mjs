// Le découpage du jeu : un noyau (index.html) et un paquet par lieu (lieux/*.js), voir outils/construire.mjs.
// Essais légers : l'analyse de portée, la construction sur de petits fichiers inventés (exécutés pour de vrai), puis le vrai jeu construit.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, writeFileSync, mkdtempSync, mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { createHash } from 'node:crypto';
import { parse, analyse, sansCommentaires, memeArbre } from '../outils/portee.mjs';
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
const monstres = liste.filter(f => /\/m(0[2-9]|[1-9]\d{1,2})_/.test(f));
// les lieux sur gabarit : un fichier src/lNN_<nom>.js par lieu, avec sa fiche lieuDef('<id>',…)
const fiches = liste.filter(f => /\/l(0[1-9]|[1-9]\d)_/.test(f));
const idsLieux = fiches.map(f => /^lieuDef\('([a-z0-9]+)',/m.exec(lis(f))[1]);
const paquets = JSON.parse(html.match(/const LIEUX_PAQUETS=(\{[^;]*\});/)[1]);

test('chaque monstre : la fiche et le cadeau en haut (noyau), tout le reste sous la ligne LIEU de son monde', () => {
  assert.ok(monstres.length >= 18);
  for (const f of monstres) {
    const s = lis(f), m = [...s.matchAll(/^\/\/==== LIEU ([a-z0-9]+) ====.*$/gm)];
    assert.equal(m.length, 1, f + ' : une seule ligne LIEU');
    const haut = s.slice(0, m[0].index), planete = /planet:'([a-z0-9]+)'/.exec(s)[1];
    assert.equal(m[0][1], planete, f + ' : le lieu est le monde du monstre');
    assert.match(haut, /addMonster\(\{/, f + ' : la fiche est dans le noyau');
    assert.ok(!/\.(upd|fight|intro|start|daily)=/.test(haut), f + ' : pas d’épreuve ni de combat dans le noyau');
    assert.ok(['mars', 'lune', 'saturne', ...idsLieux].includes(planete), f + ' : monde ou lieu inconnu : ' + planete);
    // le haut sert sur tous les mondes : il doit rester petit (fiche, bruitages, cadeau, annonce). On pèse ce qui est livré : sans les commentaires.
    const code = sansCommentaires(haut);
    assert.ok(Buffer.byteLength(code) < 6000, `${f} : la partie chargée partout pèse ${Buffer.byteLength(code)} octets sans ses commentaires (6 000 au plus ; vise 4 000 : les textes qui ne servent que sur le monde du monstre vont sous la ligne LIEU)`);
  }
});

test('les paquets construits : un fichier par lieu, au bon nom, et rien d’autre', () => {
  assert.deepEqual(Object.keys(paquets).sort(), ['lune', 'mars', 'saturne', ...idsLieux].sort(), 'un paquet par monde d’origine (sauf la Terre) et par lieu sur gabarit, rien d’autre');
  const presents = readdirSync(new URL('../lieux/', import.meta.url)).filter(f => f.endsWith('.js')).map(f => 'lieux/' + f).sort();
  assert.deepEqual(presents, Object.values(paquets).sort(), 'un vieux paquet traîne dans lieux/ (relance ./build.sh)');
  for (const [lieu, nom] of Object.entries(paquets)) {
    const t = lis(nom);
    assert.equal(nom, `lieux/${lieu}.${createHash('sha256').update(t).digest('hex').slice(0, 8)}.js`, 'le nom suit le contenu');
    assert.match(t, /^\/\/ Construit par outils\/construire\.mjs[^\n]*\nexport default async function\(NOYAU\)\{\nconst \{/);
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

// Sur un lieu sur gabarit, c'est « apres » qui dit au noyau qui attend où : une faute de frappe et le monstre n'arriverait jamais, sans aucun message.
function chaineDesMonstres(cartes, lieux) { // cartes : [{f, id, planete, apres}] dans l'ordre de build.sh ; apres : undefined (pas dit), null (le premier) ou un identifiant
  const dits = [], vus = new Set();
  for (const c of cartes) {
    if (vus.has(c.id)) dits.push(`${c.f} : l’identifiant « ${c.id} » est déjà pris`);
    if (lieux.includes(c.planete) && c.apres === undefined) dits.push(`${c.f} : un monstre d’un lieu sur gabarit dit « apres » (null pour le tout premier), sinon la galaxie et Bip ne savent pas qu’il attend`);
    if (typeof c.apres === 'string' && !vus.has(c.apres)) dits.push(`${c.f} : apres:'${c.apres}' ne nomme aucun monstre placé avant lui dans build.sh : il n’arriverait jamais`);
    vus.add(c.id);
  }
  return dits;
}
test('les monstres se suivent : chaque « apres » nomme un monstre qui existe, placé avant', () => {
  const C = (f, id, planete, apres) => ({ f, id, planete, apres });
  assert.deepEqual(chaineDesMonstres([C('a', 'glouglou', 'mars'), C('b', 'tachou', 'soleil', null), C('c', 'coronette', 'soleil', 'tachou'), C('d', 'chaudfroid', 'mercure', 'coronette')], ['soleil', 'mercure']), []);
  assert.match(chaineDesMonstres([C('b', 'tachou', 'soleil', null), C('c', 'coronette', 'soleil', 'tachu')], ['soleil'])[0], /^c : apres:'tachu' ne nomme aucun monstre/);
  assert.match(chaineDesMonstres([C('c', 'coronette', 'soleil', 'tachou'), C('b', 'tachou', 'soleil', null)], ['soleil'])[0], /placé avant lui/, 'l’ordre de build.sh est l’ordre des jours');
  assert.match(chaineDesMonstres([C('b', 'tachou', 'soleil')], ['soleil'])[0], /dit « apres »/); assert.match(chaineDesMonstres([C('a', 'x', 'mars'), C('b', 'x', 'lune')], [])[0], /déjà pris/);
  const cartes = monstres.map(f => { const haut = lis(f).split(/^\/\/==== LIEU /m)[0], carte = haut.slice(haut.indexOf('addMonster({')), ap = /[{,]apres:(null|'([a-z0-9]+)')/.exec(carte);
    return C(f, /[{,]id:'([a-z0-9]+)'/.exec(carte)[1], /planet:'([a-z0-9]+)'/.exec(carte)[1], ap ? (ap[2] || null) : undefined); });
  assert.deepEqual(chaineDesMonstres(cartes, idsLieux), []);
});

test('le chargement du lieu se fait une seule fois, après les fiches et avant la suite du noyau', () => {
  assert.equal(html.split('await chargerLieu(NOYAU);').length, 2);
  const i = html.indexOf('await chargerLieu(NOYAU);');
  assert.ok(i > html.lastIndexOf('addMonster({id:'), 'après la dernière fiche');
  const terre = html.indexOf(sansCommentaires(lis('src/g2t_terre.js')).trim().slice(0, 60));
  assert.ok(terre > 0 && i < terre, 'avant la Terre');
  assert.ok(liste.indexOf('src/g2l_lieux.js') < liste.indexOf('src/m00_monstres.js'));
  assert.match(lis('src/g2l_lieux.js'), /async function chargerLieu\(noyau\)\{[\s\S]*import\('\.\/'\+f\)[\s\S]*lieuPanne\(\)/);
});

test('budget de poids : la première page et chaque lieu restent légers', () => {
  const ko = t => Buffer.byteLength(t) / 1024;
  // 1 500 Ko : la promesse du plan sur 6 mois. Chaque monstre ajoute environ 4 Ko à la première page (sa fiche et son cadeau).
  assert.ok(ko(html) < 1500, `index.html pèse ${Math.round(ko(html))} Ko (1 500 au plus : sinon, descends du code sous une ligne LIEU)`);
  for (const [lieu, nom] of Object.entries(paquets)) assert.ok(ko(lis(nom)) < 1200, `le lieu ${lieu} pèse ${Math.round(ko(lis(nom)))} Ko (1 200 au plus : sinon, ouvre un nouveau lieu)`);
});

test('les commentaires ne sont pas livrés, et le programme reste exactement le même', () => {
  const cas = [
    ['a=1;// fin\nb=2;', 'a=1;\nb=2;'], ['// seul\na=1;', 'a=1;'], ['  /* bloc */  \na=1;', 'a=1;'], ['a=1/* x */+2;', 'a=1 +2;'],
    ['function f(){return/*x*/1}', 'function f(){return 1}'], ['const s="// pas un commentaire";/* si */', 'const s="// pas un commentaire";'],
    ['const t=`ligne\n\n// dedans ${a/*c*/+1}\nfin`;', 'const t=`ligne\n\n// dedans ${a +1}\nfin`;'], ['const r=/\\/\\/x/g;// y', 'const r=/\\/\\/x/g;'],
    ['a=1;/* sur\ndeux lignes */b=2;', 'a=1;\nb=2;'], ['x=a\n/* c */\n++b', 'x=a\n++b'], ["const u='http://x.y/z';//fin", "const u='http://x.y/z';"]];
  for (const [src, net] of cas) { assert.equal(sansCommentaires(src), net, src); assert.ok(memeArbre(parse(src), parse(net)), src); }
  // memeArbre voit la moindre différence de programme, et ne s'arrête pas aux positions
  assert.ok(memeArbre(parse('a = 1 ;'), parse('a=1;'))); assert.ok(!memeArbre(parse('a=1;'), parse('a=2;'))); assert.ok(!memeArbre(parse('x=a\n++b'), parse('x=a++\nb')));
  assert.ok(!memeArbre(parse('f(/a/g)'), parse('f(/a/i)'))); assert.ok(!memeArbre(parse('a;b'), parse('a')));
  // chaque fichier du jeu : même programme avec et sans commentaires (les deux moitiés d'un fichier coupé par une ligne LIEU, séparément)
  for (const f of liste) for (const part of lis(f).split(/^\/\/==== LIEU [a-z0-9]+ ====.*$/m)) { if (!part.trim()) continue; assert.ok(memeArbre(parse(part), parse(sansCommentaires(part))), f); }
  // dans ce qui est livré : aucun commentaire dans le module du jeu, une seule ligne d'en-tête dans un paquet
  const module = html.slice(html.indexOf('<script type="module">') + 22, html.lastIndexOf('</script>'));
  assert.equal(sansCommentaires(module), module, 'il reste des commentaires dans le module de index.html');
  for (const nom of Object.values(paquets)) { const t = lis(nom); assert.equal(sansCommentaires(t), t.slice(t.indexOf('\n') + 1), nom + ' : il reste des commentaires'); }
  assert.ok(Buffer.byteLength(module) < Buffer.byteLength(liste.map(lis).join('')) * .6, 'le module livré est bien plus léger que les sources');
});

// Un nom déclaré par const, let ou class n'existe pas avant sa ligne : s'en servir plus haut arrête le jeu au chargement, sur tous les mondes.
// On relit donc le module construit, instruction après instruction, sans entrer dans les fonctions (leur code tourne plus tard).
function nomsTropTot(code) {
  const prog = parse(code), bloc = prog.body.find(n => n.type === 'BlockStatement') || prog, corps = bloc.body, rang = new Map();
  const motif = (p, f) => { if (!p) return; if (p.type === 'Identifier') f(p.name); else if (p.type === 'ObjectPattern') p.properties.forEach(q => motif(q.value || q.argument, f)); else if (p.type === 'ArrayPattern') p.elements.forEach(q => motif(q, f)); else if (p.type === 'AssignmentPattern') motif(p.left, f); else if (p.type === 'RestElement') motif(p.argument, f); };
  corps.forEach((s, i) => { if (s.type === 'VariableDeclaration' && s.kind !== 'var') s.declarations.forEach(d => motif(d.id, n => rang.set(n, i))); if (s.type === 'ClassDeclaration') rang.set(s.id.name, i); });
  const fautes = [];
  const locaux = n => { const L = new Set(); const liste = n.type === 'BlockStatement' ? n.body : n.type === 'ForStatement' ? [n.init] : n.type === 'ForOfStatement' || n.type === 'ForInStatement' ? [n.left] : n.type === 'CatchClause' ? [] : [];
    for (const s of liste) { if (!s) continue; if (s.type === 'VariableDeclaration') s.declarations.forEach(d => motif(d.id, x => L.add(x))); if (s.type === 'FunctionDeclaration' || s.type === 'ClassDeclaration') L.add(s.id.name); }
    if (n.type === 'CatchClause') motif(n.param, x => L.add(x)); return L; };
  const marche = (n, i, caches, parent, cle) => {
    if (!n || typeof n.type !== 'string') return;
    if (n.type === 'FunctionDeclaration' || n.type === 'FunctionExpression' || n.type === 'ArrowFunctionExpression') {
      if (!(parent && parent.type === 'CallExpression' && cle === 'callee')) return;                    // seule une fonction appelée sur place tourne tout de suite
      const L = new Set(caches); n.params.forEach(p => motif(p, x => L.add(x))); if (n.body.type === 'BlockStatement') for (const x of locaux(n.body)) L.add(x); return marche(n.body, i, L, n, 'body'); }
    if (n.type === 'MethodDefinition' || n.type === 'Property' && (n.kind === 'get' || n.kind === 'set' || n.method)) return n.computed ? marche(n.key, i, caches, n, 'key') : undefined;
    if (n.type === 'Identifier') {
      const pasUnNom = parent && (parent.type === 'MemberExpression' && cle === 'property' && !parent.computed || parent.type === 'Property' && cle === 'key' && !parent.computed || parent.type === 'LabeledStatement' || parent.type === 'BreakStatement' || parent.type === 'ContinueStatement' || parent.type === 'VariableDeclarator' && cle === 'id' || parent.type === 'PropertyDefinition' && cle === 'key');
      if (!pasUnNom && !caches.has(n.name) && rang.has(n.name) && rang.get(n.name) > i) fautes.push(`${n.name} (ligne ${code.slice(0, n.start).split('\n').length} du module) est utilisé avant sa déclaration`);
      return; }
    let c2 = caches; const L = locaux(n); if (L.size) { c2 = new Set(caches); for (const x of L) c2.add(x); }
    if (n.type === 'VariableDeclarator') { marche(n.init, i, c2, n, 'init'); return; }
    for (const k in n) { if (k === 'type' || k === 'start' || k === 'end') continue; const v = n[k]; if (Array.isArray(v)) v.forEach(x => x && typeof x.type === 'string' && marche(x, i, c2, n, k)); else if (v && typeof v.type === 'string') marche(v, i, c2, n, k); }
  };
  corps.forEach((s, i) => marche(s, i, new Set(), null, null));
  return fautes;
}
test('le jeu démarre : aucune ligne du noyau ne se sert d’un nom avant sa déclaration', () => {
  // le détecteur voit bien la faute… et ne crie pas pour rien
  assert.deepEqual(nomsTropTot('{f({a});const a=1;}'), ['a (ligne 1 du module) est utilisé avant sa déclaration']);
  assert.equal(nomsTropTot('{const g=()=>a;const o={get a(){return a},m(){return a}};function h(){return a}\nconst a=1;g();}').length, 0, 'dans une fonction, c’est plus tard : pas de faute');
  assert.equal(nomsTropTot('{(()=>{b()})();const b=()=>1;}').length, 1, 'une fonction appelée sur place tourne tout de suite');
  assert.equal(nomsTropTot('{{const a=2;f(a)}const a=1;}').length, 0, 'un nom local du même nom ne compte pas');
  assert.equal(nomsTropTot('{o.a=1;x={a:1};const a=1;}').length, 0, 'une propriété n’est pas un nom');
  const module = html.slice(html.indexOf('<script type="module">') + 22, html.lastIndexOf('</script>'));
  assert.deepEqual(nomsTropTot(module), []);
  // et chaque paquet, pour ses propres noms
  for (const nom of Object.values(paquets)) { const t = lis(nom), d = t.indexOf('{', t.indexOf('export default async function')), corps = t.slice(d, t.lastIndexOf('}') + 1); assert.deepEqual(nomsTropTot(corps), [], nom); }
});
