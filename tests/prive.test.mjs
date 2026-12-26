// Vie privée : le dépôt est public, aucun commit ne doit contenir d'information personnelle ni de statistique d'un enfant.
// Ce test ne connaît (et ne doit écrire) aucun vrai prénom ni aucune vraie adresse : il reconnaît des formes.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const RACINE = fileURLToPath(new URL('..', import.meta.url));
const git = (...a) => { try { return execFileSync('git', a, { cwd: RACINE, encoding: 'utf8', maxBuffer: 1 << 26, stdio: ['ignore', 'pipe', 'ignore'] }); } catch { return null; } };
const ANONYME = /^(noreply@(github|anthropic)\.com|[^@\s]+@users\.noreply\.github\.com)$/i;
const adresses = t => (t.match(/[\w.%+-]+@[\w-]+(?:\.[\w-]+)*\.[a-z]{2,}\b/gi) || []).filter(a => !ANONYME.test(a));
const FORMES = {
  'un bilan exporté': /bilan de \p{Lu}\p{Ll}+/u,
  'un prénom suivi d’un âge': /\p{Lu}\p{Ll}+ \(\d{1,2} ans\)/u,
  'les compteurs d’un bilan': /(MOTS|CALCULS) (ACQUIS|EN COURS|À REVOIR) \(\d+\)/,
  'une sauvegarde recopiée': /["'](etoiles\.(save|stats)|mesnil\.progres)["']\s*[:,]\s*["'`]\{/,
};
const soupcons = t => [...adresses(t).map(() => 'une adresse e-mail'), ...Object.keys(FORMES).filter(k => FORMES[k].test(t))];

test('les formes surveillées sont bien reconnues', () => {
  assert.deepEqual(soupcons('écrire à quelqu.un' + '@' + 'exemple.fr'), ['une adresse e-mail']);
  assert.deepEqual(soupcons('Co-Authored-By: Claude <noreply@anthropic.com>, 1+x@users.noreply.github.com, three@0.170.0'), []);
  assert.deepEqual(soupcons('bilan de ' + 'Testeur'), ['un bilan exporté']);
  assert.deepEqual(soupcons('Testeur' + ' (7 ans)'), ['un prénom suivi d’un âge']);
  assert.deepEqual(soupcons('MOTS ACQUIS' + ' (12)'), ['les compteurs d’un bilan']);
});

test('aucun fichier ne contient d’information personnelle ni de bilan', t => {
  const l = git('ls-files', '-co', '--exclude-standard', '-z'); if (l === null) return t.skip('pas de dépôt git ici');
  const fichiers = l.split('\0').filter(f => f && existsSync(RACINE + f));
  // ni photo ni capture : le jeu dessine tout lui-même
  assert.deepEqual(fichiers.filter(f => /\.(jpe?g|png|heic|webp|gif|mov|mp4|pdf|csv|xlsx)$/i.test(f)), [], 'photo, capture ou export dans le dépôt');
  for (const f of fichiers) if (!/\.mp3$/.test(f)) assert.deepEqual(soupcons(readFileSync(RACINE + f, 'utf8')), [], f);
});

test('les commits pas encore envoyés sont signés avec une adresse anonyme et ne disent rien de personnel', t => {
  const l = git('log', 'HEAD', '--not', '--remotes', '--format=%h%x1f%ae%x1f%ce%x1f%B%x1e'); if (l === null) return t.skip('pas de dépôt git ici');
  for (const c of l.split('\x1e').map(x => x.trim()).filter(Boolean)) {
    const [h, auteur, validation, message] = c.split('\x1f');
    assert.ok(ANONYME.test(auteur) && ANONYME.test(validation), `${h} : signer avec l'adresse …@users.noreply.github.com`);
    assert.deepEqual(soupcons(message || ''), [], `message de ${h}`);
  }
});
