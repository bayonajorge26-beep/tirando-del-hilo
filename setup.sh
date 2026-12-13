#!/bin/bash
# Prepara el entorno de producción. Idempotente: se puede ejecutar al empezar cada sesión.
set -e
cd "$(dirname "$0")"

command -v ffmpeg >/dev/null || (sudo apt-get update -qq && sudo apt-get install -y -qq ffmpeg) || echo "!! instala ffmpeg"
python3 -c "import numpy, PIL, cv2" 2>/dev/null || pip install -q numpy pillow opencv-python-headless --break-system-packages || pip install -q numpy pillow opencv-python-headless

# Node: playwright + chromium (render fotograma a fotograma)
[ -f package.json ] || npm init -y >/dev/null
# Si el sistema ya trae Playwright con su Chromium (entorno en la nube), se enlaza en vez de reinstalarlo
# (npm i va antes del enlace: npm borra los enlaces que no conoce)
[ -d node_modules/topojson-client ] || npm i -s --no-save topojson-client d3-geo world-atlas
G=$(npm root -g 2>/dev/null)
if [ ! -e node_modules/playwright ] && [ -d "$G/playwright" ]; then ln -s "$G/playwright" node_modules/playwright; fi
if [ ! -e node_modules/playwright ]; then
  npm i -s --no-save playwright@1
  npx -y playwright install chromium >/dev/null 2>&1 || npx -y playwright install --with-deps chromium
fi

# Globo 3D: three.js, texturas y Poppins (no se suben al repo)
GL=lib/globo3d
if [ -d $GL ]; then
  [ -f $GL/package.json ] || (cd $GL && npm init -y >/dev/null)
  [ -d $GL/node_modules/three ] || (cd $GL && npm i -s --no-save three@0.160.0 >/dev/null)
  mkdir -p $GL/real $GL/fonts; R=https://raw.githubusercontent.com
  [ -f $GL/real/earth-blue-marble.jpg ] || curl -sfL -o $GL/real/earth-blue-marble.jpg $R/vasturiano/three-globe/master/example/img/earth-blue-marble.jpg
  [ -f $GL/real/elev_bump_4k.jpg ] || curl -sfL -o $GL/real/elev_bump_4k.jpg $R/turban/webgl-earth/master/images/elev_bump_4k.jpg
  [ -f $GL/real/fair_clouds_4k.png ] || curl -sfL -o $GL/real/fair_clouds_4k.png $R/turban/webgl-earth/master/images/fair_clouds_4k.png
  [ -f $GL/real/earth_specular_2048.jpg ] || curl -sfL -o $GL/real/earth_specular_2048.jpg $R/mrdoob/three.js/r160/examples/textures/planets/earth_specular_2048.jpg
  if [ ! -f $GL/fonts/poppins-latin-800-normal.woff2 ]; then
    T=$(mktemp -d); (cd $T && npm pack -s @fontsource/poppins >/dev/null && tar xzf *.tgz)
    cp $T/package/files/poppins-latin-600-normal.woff2 $T/package/files/poppins-latin-800-normal.woff2 $GL/fonts/; rm -rf $T
  fi
fi

# Fuentes en cada carpeta de trabajo: usa assets/fuentes (enlázala como fonts/)
for d in shorts/plantilla_papercut lib/vox-canvas; do [ -e "$d/fonts" ] || ln -s ../../assets/fuentes "$d/fonts"; done
[ -e shorts/plantilla_papercut/snd ] || ln -s ../../assets/sonidos shorts/plantilla_papercut/snd
[ -e shorts/plantilla_papercut/node_modules ] || ln -s ../../node_modules shorts/plantilla_papercut/node_modules

# HyperFrames (gratis, Apache 2.0, render local)
if [ ! -d .agents/skills/hyperframes ]; then npx -y skills add heygen-com/hyperframes --full-depth --yes >/dev/null 2>&1 || echo "!! no se pudo instalar HyperFrames"; fi

echo "OK · entorno listo"
