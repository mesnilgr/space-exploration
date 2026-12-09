# Chevaliers des Étoiles : Mission Mars

Jeu d'aventure 3D pour enfants de 5 à 11 ans, qui tourne dans le navigateur (three.js). Un jeune chevalier des étoiles explore Mars, fait disparaître des robots rigolos en pluie d'étoiles avec son épée de lumière, pilote un glisseur et récupère trois cristaux en épelant des mots, en programmant un droïde et en résolvant des calculs. La difficulté s'adapte à l'âge.

- Vue à la troisième personne, sans violence ni arme à feu
- Orthographe (7 niveaux), calcul (GS à CM2), programmation (4 niveaux)
- 6 coups d'épée à débloquer, 4 pouvoirs temporaires
- Faits réels sur Mars, espace parents protégé
- Tactile (joystick + gros boutons) et clavier (ZQSD/WASD, Espace, F, R, E)

## Jouer

En ligne : https://mesnilgr.github.io/space-exploration/ (avec GitHub Pages activé sur la branche `main`, dossier racine).

En local : ouvrir `index.html` dans un navigateur récent. Le fichier est autonome : three.js et les polices viennent d'un CDN.

## Construire

Le jeu est écrit en plusieurs fichiers dans `src/`, assemblés en un seul `index.html` à la racine (servi tel quel par GitHub Pages) :

```sh
./build.sh
```

| Fichier | Contenu |
| --- | --- |
| `src/head.html` | Styles et structure de la page |
| `src/edu.js` | Contenu pédagogique : mots, calculs, puzzles du droïde, faits sur Mars |
| `src/g1_world.js` | Rendu, terrain, modèles 3D, effets |
| `src/g2_play.js` | Lieux, robots, boss, course, héros, mission |
| `src/g2b_moves.js` | Coups d'épée, pouvoirs, boomerang, traînée |
| `src/g3_ui.js` | Sons, voix, épreuves, menus, espace parents |
| `src/g4_loop.js` | Caméra, mini-carte, boucle de jeu, démarrage |

La progression est sauvegardée dans le `localStorage` du navigateur (clé `etoiles.save`).
