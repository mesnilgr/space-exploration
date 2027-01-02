#!/bin/sh
cd "$(dirname "$0")"

# Le jeu est construit en un noyau (index.html) et un paquet par lieu (lieux/*.js), chargé seulement sur ce monde.
# L'ordre de cette liste est l'ordre d'exécution. Dans un fichier, tout ce qui suit « //==== LIEU <lieu> ==== » part dans le paquet du lieu.
node outils/construire.mjs src/edu.js src/edu_mots.js src/edu_sons.js src/l00_lieux.js src/l01_soleil.js src/l02_jupiter.js src/l03_europe.js src/l04_io.js src/l05_ganymede.js src/g1_world.js src/g2_play.js src/g2b_moves.js src/g2c_shared.js src/g2e_fichier.js src/g2m_lune.js src/g2s_survie.js src/g2q_quetes.js src/g2d_jour.js src/g2l_lieux.js src/g2x_gabarits.js src/m00_monstres.js src/m02_glouglou.js src/m03_bourrasque.js src/m04_croquevis.js src/m05_magmatou.js src/m06_ronflor.js src/m07_megaronchon.js src/m08_chut.js src/m09_cratator.js src/m10_phasou.js src/m11_poussieron.js src/m12_meteorix.js src/m13_echo.js src/m14_glissouille.js src/m15_anneaurex.js src/m16_pixelor.js src/m17_brumax.js src/m18_tambourix.js src/m19_geysor.js src/m20_grelon.js src/m21_orage.js src/m22_abyssou.js src/m23_volcanix.js src/m24_aimantor.js src/m25_roulette.js src/g2t_terre.js src/g3b_bruits.js src/g3_ui.js src/g3k_clavier.js src/f0_lettres.js src/f1_francais.js src/c1_etoiles.js src/c2_ciel.js src/s1_sablier.js src/e1_mesures.js src/e2_instruments.js src/g4_loop.js || { echo 'CONSTRUCTION EN ÉCHEC'; exit 1; }
# tests légers (sans navigateur, moins d'une seconde) : la construction échoue si un test échoue
( cd "$(dirname "$0")" && node --test ) >/tmp/tests-etoiles.txt 2>&1 || { grep -E '^not ok|absente|invalide|trop long' /tmp/tests-etoiles.txt; echo 'TESTS EN ÉCHEC'; exit 1; }
echo "tests : $(grep -c '^ok' /tmp/tests-etoiles.txt) ok"
