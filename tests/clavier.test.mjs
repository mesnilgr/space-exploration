// Le clavier des mots : nom des lettres, salade de lettres, mot timide, mot boomerang. Sans navigateur.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
const lis = f => readFileSync(new URL('../src/' + f, import.meta.url), 'utf8');
const kb = lis('g3k_clavier.js'), ui = lis('g3_ui.js');
const bloc = kb.slice(kb.indexOf('const sansAcc='), kb.indexOf('/* ---------- Orthographe : les cases et le clavier'));
const K = () => new Function(bloc + 'return{saladeDeLettres,BOOM,boomTick,boomPrend,boomLance}')();
const S = K().saladeDeLettres, sal = (mis, but, ms) => S([...mis], [...but], ms);

test('taper partout au hasard est reconnu, jamais un vrai essai raté', () => {
  // au hasard : très vite et sans rapport, ou toujours la même touche
  assert.ok(sal('dfghj', 'lapin', 120)); assert.ok(sal('zzz', 'mur', 900)); assert.ok(sal('qqqqqq', 'bateau', 700)); assert.ok(sal('hjkwx', 'école', 200));
  // de vraies fautes d'enfant, même tapées vite
  for (const [m, b] of [['bato', 'bateau'], ['oto', 'auto'], ['lapun', 'lapin'], ['chta', 'chat'], ['ecole', 'école'], ['fam', 'femme'], ['meson', 'maison'], ['jarsin', 'jardin'], ['pulo', 'loup']])
    assert.ok(!sal(m.padEnd(b.length, b.at(-1)).slice(0, b.length), b, 200), `${m} pour ${b} est un vrai essai`);
  // tapé lentement, sans rapport mais varié : on laisse sa chance à l'enfant
  assert.ok(!sal('dfghj', 'lapin', 1200)); assert.ok(!sal('df', 'os', 100));
});

test('la salade ne compte pas comme un essai, et ne peut pas bloquer la question', () => {
  const check = kb.slice(kb.indexOf('const check=()=>'), kb.indexOf('const key=k=>', kb.indexOf('const check=()=>')));
  assert.match(check, /!S\.copy&&S\.salades<2&&saladeDeLettres/);
  assert.ok(check.indexOf('saladeDeLettres(') < check.indexOf('S.tries++'), 'la salade doit être vue avant de compter l’essai');
});

test('un mot recopié revient trois questions plus tard, une seule fois', () => {
  const k = K(), w = Object.assign(['lune', '🌙'], { m: { w: 'lune' }, flash: true });
  assert.ok(k.boomLance(w)); assert.ok(!k.boomLance(w), 'pas deux fois le même mot');
  k.boomTick(); k.boomTick(); assert.equal(k.boomPrend(), null, 'pas tout de suite');
  k.boomTick(); const b = k.boomPrend();
  assert.equal(b[0], 'lune'); assert.equal(b[1], '🌙'); assert.equal(b.m.w, 'lune'); assert.equal(b.flash, false, 'sans modèle'); assert.ok(b.boom);
  assert.ok(!k.boomLance(b), 'un boomerang ne repart pas'); assert.equal(k.boomPrend(), null);
});

test('chaque touche du clavier dit le son de sa lettre (« n » fait « neu », pas « ène »), ou son nom si les parents le veulent', () => {
  const T = new Function('SAVE', ui.match(/const SON_LETTRE=\{[^}]*\};/)[0] + ui.match(/const NOM_LETTRE=\{[^}]*\};/)[0] + ui.match(/const ACCENT_LETTRE=\{[^}]*\};/)[0]
    + ui.match(/const clavierVoix=.*\n/)[0] + ui.match(/const motLettre=.*\n/)[0] + 'return {SON_LETTRE,NOM_LETTRE,ACCENT_LETTRE,clavierVoix,motLettre}');
  const S = {}, { SON_LETTRE: SON, NOM_LETTRE: NOM, ACCENT_LETTRE: ACC, clavierVoix, motLettre } = T(S);
  const rows = JSON.parse(kb.match(/const KB_ROWS=(\[[^\]]*\])/)[1].replace(/'/g, '"')), lettres = [...rows.join('')].filter(c => /\p{L}/u.test(c));
  assert.ok(lettres.length >= 26 + 10, 'les 26 lettres et la rangée des accents');
  for (const c of lettres) {
    assert.ok(ACC[c] || SON[c] && NOM[c], `touche ${c} : il lui faut un son et un nom`);
    // rien que des mots simples : la voix de la tablette doit pouvoir les lire (ni lettre seule répétée, ni signe)
    for (const t of [motLettre(c, 'son'), motLettre(c, 'nom')]) assert.match(t, /^[a-zàâéèêëîïôùûçœ’ ,]+$/, `touche ${c} : « ${t} »`);
  }
  // le défaut : le son. Une consonne ne dit donc pas son nom (sauf h, w, x et y, qui n'ont pas de son à elles)
  assert.equal(clavierVoix(), 'son'); assert.equal(motLettre('n', clavierVoix()), 'nœud'); assert.equal(motLettre('m', 'son'), 'meuh'); assert.equal(motLettre('s', 'son'), 'ceux');
  for (const c of 'bcdfgjklmnpqrstvz') { assert.notEqual(SON[c], NOM[c], `la touche ${c} dirait son nom`); assert.match(SON[c], /(eu|eux|eue|œud|euh)$/, `le son de ${c} finit par « eu » : ${SON[c]}`); }
  for (const c of 'hwxy') assert.equal(SON[c], NOM[c]);
  for (const c of 'aeiou') assert.equal(SON[c], NOM[c], 'une voyelle : son nom est son son');
  // des pièges de lecture connus : « emme » se lit « amme », « ne » se lit « nord-est », « ve » « cinquième », « eu » se dit « u »
  for (const t of Object.values(SON).concat(Object.values(NOM))) assert.ok(!['emme', 'enne', 'ne', 've', 'we', 'eu', 'ème', 'ku'].includes(t), 'mot piège pour la voix : ' + t);
  // les parents choisissent : le nom, ou le silence ; une valeur inconnue revient au son
  S.clavier = 'nom'; assert.equal(clavierVoix(), 'nom'); assert.equal(motLettre('n', clavierVoix()), 'aine'); assert.equal(motLettre('é', 'nom'), 'et, accent aigu');
  S.clavier = 'non'; assert.equal(clavierVoix(), 'non'); S.clavier = 'autre'; assert.equal(clavierVoix(), 'son');
  assert.match(ui, /function direLettre\(c\)\{const v=clavierVoix\(\);if\(v==='non'\)return;speak\(''\);dire\(motLettre\(c,v\)\)\}/);
  assert.match(kb, /if\(!vite\)direLettre\(k\)/);
});

test('le mot timide ne concerne que les 7 ans et plus, et se revoit en le touchant', () => {
  assert.match(kb, /if\(on&&\(first\|\|AGE\(\)<=6\)\)return/);
  assert.match(kb, /\$a\('#aCopy'\)\.addEventListener\('pointerdown'/);
});

test('« C’est parti » : un appui dans la première seconde de la page compte, et le « click » qui suit le doigt ne relance pas la partie', () => {
  const ligne = ui.match(/let playGo=.*\n/)[0];
  let t = 300, parties = 0, reglages = 0; const S = { age: 8 };
  const E = vm.runInNewContext(ligne + ';({playStart,etat:s=>{state=s},pret:b=>{__boot.ready=b}})', { performance: { now: () => t }, state: 'menu', __boot: { ready: true }, SAVE: S, audioInit() { }, SFX: { tap() { } }, setup: () => { reglages++; }, startGame: () => { parties++; } });
  E.playStart({ preventDefault() { } }); assert.equal(parties, 1, 'un appui 300 ms après l’ouverture de la page doit lancer la partie');
  t = 350; E.playStart(); assert.equal(parties, 1, 'le « click » qui suit le doigt ne compte pas une deuxième fois');
  t = 2000; E.playStart(); assert.equal(parties, 2);
  t = 4000; E.etat('play'); E.playStart(); assert.equal(parties, 2, 'hors du menu, le bouton ne fait rien');
  t = 6000; E.etat('menu'); E.pret(false); E.playStart(); assert.equal(parties, 2, 'pendant le chargement non plus');
  t = 8000; E.pret(true); delete S.age; E.playStart(); assert.equal(parties, 2); assert.equal(reglages, 1, 'sans âge réglé : les réglages d’abord');
});

