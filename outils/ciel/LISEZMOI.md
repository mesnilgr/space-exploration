# Le vrai ciel : d'où viennent les étoiles

`src/c1_etoiles.js` est un fichier **généré**. Pour le refaire :

```sh
node outils/ciel/construire.mjs
```

`tests/ciel.test.mjs` échoue si le fichier du dépôt n'est pas celui que fabrique cet outil.

| Fichier | Rôle |
| --- | --- |
| `etoiles.mjs` | Le catalogue : environ 2 000 étoiles jusqu'à la magnitude 5,2 (numéro HR, constellation, lettre grecque, position J2000, magnitude, température de couleur) |
| `figures.mjs` | Écrit à la main : les 25 figures (traits dans l'ordre du tracé), les noms français des étoiles, les amas et nébuleuses |
| `construire.mjs` | Choisit les étoiles du jeu (toutes celles de magnitude 3,6 ou moins, plus celles des figures), les range de la plus brillante à la plus faible, vérifie que chaque figure se trace d'un seul tenant |

## Source des données

Le catalogue est le *Yale Bright Star Catalogue*, 5e édition révisée (Hoffleit et Warren, 1991), qui est dans le domaine public. Il a été réduit une fois pour toutes à partir de sa version JSON publiée dans le dépôt GitHub `brettonw/YaleBrightStarCatalog` (fichier `bsc5-short.json`, sous licence MIT).

Deux étoiles collées (une étoile double) ne font qu'un point dans le jeu. Alpha de la Chevelure de Bérénice, faite de deux étoiles de magnitude 5, est notée 4,3 : c'est ainsi qu'on la voit à l'œil nu.

## Ajouter une figure

1. L'écrire dans `figures.mjs` : ses traits, dans l'ordre où l'enfant les trace. Chaque trait après le premier doit toucher le dessin déjà tracé.
2. Relancer `node outils/ciel/construire.mjs`.
3. Ajouter ses deux phrases dans `CIEL_TXT` (`src/c2_ciel.js`) et, si elle a son dimanche, sa date dans `CIEL_SEM`.
4. Regarder sa forme : le nord est en haut, l'est à gauche, comme dans le ciel.

## Les calculs

Les positions du Soleil, de la Lune et des planètes sont calculées dans `src/c2_ciel.js` avec des formules courtes (Soleil et Lune : *Astronomical Almanac* ; planètes : éléments moyens du JPL, valables de 1800 à 2050). Comparées à une éphéméride précise sur toute l'année 2027, elles s'en écartent de moins de 0,3 degré pour la Lune et de moins de 0,1 degré pour le reste. Les valeurs de référence sont dans `tests/ciel.test.mjs`.
