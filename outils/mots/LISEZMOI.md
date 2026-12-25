# La banque de mots « un son par semaine »

Ce dossier fabrique `src/edu_mots.js`. Le jeu n'en a pas besoin pour tourner : on n'y revient que pour ajouter
ou corriger des mots.

## Ce qu'on veut

Tous les mots qu'un enfant doit savoir écrire en CP, CE1 et début de CE2, rangés pour être appris
**un son par semaine**, les mots simples et fréquents d'abord. Aucun mot des sources n'est écarté.

## D'où viennent les mots

| Source | Ce qu'on en prend | Dans le dépôt ? |
| --- | --- | --- |
| Évaluations nationales (guides du maître, Éduscol) : Repères CP (point d'étape), CE1, CE2 ; évaluations des acquis de CE1 de 2009 à 2012 ; fiche « écrire des mots dictés » de début de CE2 | tous les mots dictés, et les douze syllabes dictées en CE1 | oui, dans `cand.py` (`EVAL`, `SYLLABES`) |
| Liste de fréquence lexicale d'Éduscol (É. Brunet), licence ouverte | toutes les entrées, sauf un prénom et « etc. » | oui, `donnees/eduscol_frequence.txt` |
| Échelle d'orthographe Dubois-Buyse | les mots jusqu'à l'échelon 15 (CP à CE2), et l'échelon pour régler la difficulté | non (`ext/`) |
| Manulex (Lété, Sprenger-Charolles, Colé) : fréquence des mots dans les manuels de lecture | les mots à 50 occurrences par million ou plus en CP ou CE1, et la fréquence pour l'ordre | non (`ext/`) |
| Lexique 3.83 (New, Pallier) | la prononciation de chaque mot, pour trouver ses sons | non (`ext/`) |
| Le jeu et Spelling Empire | leurs mots et leurs phrases | oui, `donnees/` |

Tests d'orthophonie (BALE, ODEDYS…) : leurs listes ne sont pas recopiées ici. Leur licence l'interdit, et
s'entraîner sur les mots exacts d'un bilan le fausserait. La banque couvre les mêmes types de mots.

## Les règles

- **Son d'un mot** : `align.py` découpe le mot en graphèmes d'après sa prononciation (Lexique), `plan.py` le range
  dans la semaine du **dernier** son qu'il demande (ordre `ORDER`). « chat » → ch ; « chanson » → an ; « cochon » → on.
  Les petits mots outils (`TOOLS`) et les mots sans son difficile vont dans « base ».
- **Difficulté 1 à 5** : nombre de difficultés (graphèmes complexes, lettre muette, lettre double, accent, irrégularité,
  longueur, groupes de consonnes). Un mot très fréquent descend d'un cran ; un mot que l'échelle Dubois-Buyse place tard
  monte ; un mot piège (`PIEGE`) vaut au moins 3 ; un mot des évaluations nationales ne dépasse pas 4.
- **Ordre dans un son** : difficulté, puis fréquence dans les manuels, les mots des évaluations un peu avant.
- **Drapeaux** : `e` évaluation nationale, `p` piège, `h` homophone, `i` mot invariable, `s` syllabe (pas un mot).
- **Phrase** : une phrase simple par mot, écrite à la main dans `phr/*.txt` (`mot|Phrase.|image`). Le mot doit y figurer
  tel quel ; douze mots au plus.

## Refaire la banque

```sh
cd outils/mots
# 1. une seule fois : les données de référence dans ext/ (elles ne sont pas dans le dépôt)
pip download pylexique --no-deps -d /tmp/px && unzip -q /tmp/px/pylexique-*.whl -d ext/pylexique
git clone https://github.com/JonathanBonnaud/manulex_stats ext/mx/r
git clone https://github.com/pieralonso/dubois-buyse-api ext/db2/r
python3 prepare.py      # lex.pkl, manulex_lem.pkl, emoji_plus.json

# 2. à chaque changement
python3 tag.py          # sons et difficultés bruts de chaque mot      → tagged.json
python3 plan.py         # semaine, difficulté, drapeaux                → plan.json
python3 need.py ou ch   # (au besoin) les mots de ces sons qui n'ont pas encore de phrase
python3 check.py        # vérifie les phrases                          → phr.json
python3 gen.py ../../src/edu_mots.js
cd ../.. && ./build.sh  # les tests vérifient la banque
```

Refait à l'identique le 25 décembre 2026 : 2 504 mots, 2 192 phrases écrites ici (les autres viennent du jeu et de
Spelling Empire).

- **Ajouter un mot** : l'ajouter à une liste de `cand.py` (ou à `donnees/eduscol_frequence.txt`), écrire sa phrase dans
  `phr/`, relancer l'étape 2.
- **Un mot sans prononciation dans Lexique** (syllabe, mot composé) : l'ajouter à `MANUAL` dans `tag.py`.
- **Changer l'ordre des semaines** : `SONS` et `ORDER` dans `plan.py`, puis `META` dans `gen.py`.

## Comparer deux réglages

`node outils/mots/simule.mjs 8 28 10` fait jouer un enfant simulé (8 ans, 28 jours, 10 mots par jour) avec l'ancien choix
des mots et avec le nouveau : mots différents montrés, part de mots faciles, moyens et défis, mots acquis.
