// Compare l'ancien choix des mots (5 listes fixes, jusqu'à la version du 25 décembre 2026) et « un son par semaine ».
// Un enfant simulé répond pendant N jours. Usage : node outils/mots/simule.mjs [âge] [jours] [questions par jour]
import { readFileSync } from 'node:fs';
import { execSync } from 'node:child_process';
import vm from 'node:vm';
const [age = 8, jours = 28, parJour = 10] = process.argv.slice(2).map(Number);
const src = f => readFileSync(new URL('../../src/' + f, import.meta.url), 'utf8');
const P = [0, .95, .86, .74, .5, .35]; // chance de réussir du premier coup, selon la difficulté du mot
function rng(seed) { let x = seed; return () => { x = (x * 1664525 + 1013904223) % 4294967296; return x / 4294967296; }; }
const BANK = vm.runInNewContext(src('edu_mots.js') + ';({MOTS})', {}).MOTS;
const D = w => BANK.get(w) ? BANK.get(w).d : 5;

function nouveau(seed) {
  let jour = Date.UTC(2026, 11, 25) / 864e5; const rnd = rng(seed), M = Object.create(Math); M.random = rnd;
  const ctx = { SAVE: { sp: { lv: -1, ok: {}, err: {} } }, AGE: () => age, today: () => new Date(jour * 864e5).toISOString().slice(0, 10), otherGames: () => [], Math: M, Date };
  const E = vm.runInNewContext(src('edu_mots.js') + src('edu_sons.js') + ';({spInit,spPick,spNote,wSt,wEtat})', ctx), log = [];
  E.spInit();
  for (let d = 0; d < jours; d++, jour++) for (let q = 0; q < parJour; q++) {
    const p = E.spPick(rnd() < .35), st = E.wSt(p.m.w), ok = rnd() < Math.min(.98, (p.flash ? .92 : P[p.m.d]) + (st ? st[0] * .04 : 0));
    log.push({ w: p.m.w, D: p.m.d, ok, d }); E.spNote(p.m.w, ok, p.flash);
  }
  return { log, acquis: [...new Set(log.map(x => x.w))].filter(w => E.wEtat(w) === 'acquis').length };
}
function ancien(seed) {
  // les listes d'avant, telles qu'elles étaient dans src/edu.js
  const old = execSync('git show 418ef04:src/edu.js', { cwd: new URL('../..', import.meta.url), encoding: 'utf8' });
  const { SPELL_LV, SPELL_START } = vm.runInNewContext(old.replace(/^import .*$/gm, '') + ';({SPELL_LV,SPELL_START})', { Math });
  const rnd = rng(seed), pick = a => a[Math.floor(rnd() * a.length)], S = { lv: Math.max(2, (SPELL_START[age] ?? 1) - 1), ok: {}, err: {}, last: [] }, recent = [], log = [], seen = {};
  for (let d = 0; d < jours; d++) for (let q = 0; q < parJour; q++) {
    const easy = rnd() < .35, lv = easy ? Math.max(0, S.lv - 1) : S.lv, L = SPELL_LV[lv], maxL = age <= 7 ? 6 : 8;
    const ws0 = L.words, ws = easy ? (ws0.filter(w => w[0].length <= maxL).length >= 4 ? ws0.filter(w => w[0].length <= maxL) : ws0) : ws0;
    const cand = ws.filter(w => !recent.includes(w[0])), weak = cand.filter(w => (S.err[w[0]] || 0) > (S.ok[w[0]] || 0)), fresh = cand.filter(w => !S.ok[w[0]]);
    const w = (weak.length && rnd() < .4) ? pick(weak) : fresh.length ? pick(fresh) : pick(cand.length ? cand : ws), k = w[0];
    recent.push(k); if (recent.length > 5) recent.shift();
    if (L.mode !== 'letters') { q--; S.lv = 2; continue; }
    const ok = rnd() < Math.min(.98, P[D(k)] + (seen[k] || 0) * .04); seen[k] = (seen[k] || 0) + 1; log.push({ w: k, D: D(k), ok, d });
    if (ok) S.ok[k] = (S.ok[k] || 0) + 1; else S.err[k] = (S.err[k] || 0) + 1;
    S.last = S.last.concat(ok ? 1 : 0).slice(-5);
    if (S.last.filter(x => !x).length >= 3 && S.lv > 2) { S.lv--; S.last = []; }
    const got = SPELL_LV[S.lv].words.filter(x => S.ok[x[0]]).length;
    if (got >= Math.ceil(SPELL_LV[S.lv].words.length * .8) && S.lv < SPELL_LV.length - 1) S.lv++;
  }
  return { log, acquis: Object.keys(S.ok).filter(k => S.ok[k] >= 2 && (S.err[k] || 0) * 2 <= S.ok[k]).length };
}
const moy = a => a.reduce((x, y) => x + y, 0) / a.length;
function bilan(nom, f) {
  const R = [1, 2, 3, 4, 5].map(f), pct = (r, t) => Math.round(r.log.filter(t).length / r.log.length * 100);
  const m = g => Math.round(moy(R.map(g)));
  console.log(`${nom.padEnd(22)} ${String(m(r => new Set(r.log.map(x => x.w)).size)).padStart(4)} mots différents · ${m(r => pct(r, x => x.D <= 2))} % faciles · ${m(r => pct(r, x => x.D === 3))} % moyens · ${m(r => pct(r, x => x.D >= 4))} % défis · ${m(r => pct(r, x => x.ok))} % réussis du premier coup · ${m(r => r.acquis)} mots acquis`);
}
console.log(`Enfant de ${age} ans, ${jours} jours, ${parJour} mots par jour (moyenne de 5 parties simulées)`);
bilan('Avant (listes fixes)', ancien); bilan('Un son par semaine', nouveau);
