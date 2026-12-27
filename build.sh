#!/bin/sh
cd "$(dirname "$0")"

{ cat src/head.html
  echo "<script type=\"module\">"
  echo "import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.min.js';"
  # rest() rend la main au navigateur entre deux morceaux : le menu s'affiche et les appuis passent pendant la construction
  echo "const rest=()=>new Promise(r=>{let ok=0;const f=()=>{if(!ok){ok=1;r()}};requestAnimationFrame(()=>setTimeout(f,0));setTimeout(f,120)});let menuStill=3;await rest();"
  echo "{"
  for f in src/edu.js src/edu_mots.js src/edu_sons.js src/g1_world.js src/g2_play.js src/g2b_moves.js src/g2c_shared.js src/g2e_fichier.js src/g2m_lune.js src/g2s_survie.js src/g2q_quetes.js src/g2d_jour.js src/m00_monstres.js src/m02_glouglou.js src/m03_bourrasque.js src/m04_croquevis.js src/m05_magmatou.js src/m06_ronflor.js src/m07_megaronchon.js src/m08_chut.js src/m09_cratator.js src/m10_phasou.js src/m11_poussieron.js src/m12_meteorix.js src/m13_echo.js src/m14_glissouille.js src/m15_anneaurex.js src/m16_pixelor.js src/m17_brumax.js src/m18_tambourix.js src/m19_geysor.js src/g2t_terre.js src/g3b_bruits.js src/g3_ui.js src/g3k_clavier.js src/g4_loop.js; do cat $f; case $f in *g1_world*|*g2m_lune*|*m00_*|*m08_*|*g2t_*) echo "await rest();";; esac; done
  echo "}"
  echo "</script></body></html>"
} > index.html
# tests légers (sans navigateur, moins d'une seconde) : la construction échoue si un test échoue
( cd "$(dirname "$0")" && node --test ) >/tmp/tests-etoiles.txt 2>&1 || { grep -E '^not ok|absente|invalide|trop long' /tmp/tests-etoiles.txt; echo 'TESTS EN ÉCHEC'; exit 1; }
echo "tests : $(grep -c '^ok' /tmp/tests-etoiles.txt) ok"
