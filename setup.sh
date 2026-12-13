#!/bin/bash
# Prepara el entorno de producción. Idempotente: se puede ejecutar al empezar cada sesión.
set -e
cd "$(dirname "$0")"

command -v ffmpeg >/dev/null || (sudo apt-get update -qq && sudo apt-get install -y -qq ffmpeg) || echo "!! instala ffmpeg"
python3 -c "import numpy, PIL, cv2" 2>/dev/null || pip install -q numpy pillow opencv-python-headless --break-system-packages || pip install -q numpy pillow opencv-python-headless

# Node: playwright + chromium (render fotograma a fotograma)
[ -f package.json ] || npm init -y >/dev/null
[ -d node_modules/playwright ] || npm i -s playwright@1 topojson-client d3-geo world-atlas
npx -y playwright install chromium >/dev/null 2>&1 || npx -y playwright install --with-deps chromium

# Fuentes en cada carpeta de trabajo: usa assets/fuentes (enlázala como fonts/)
for d in shorts/plantilla_papercut; do [ -e "$d/fonts" ] || ln -s ../../assets/fuentes "$d/fonts"; done
[ -e shorts/plantilla_papercut/snd ] || ln -s ../../assets/sonidos shorts/plantilla_papercut/snd
[ -e shorts/plantilla_papercut/node_modules ] || ln -s ../../node_modules shorts/plantilla_papercut/node_modules

# HyperFrames (gratis, Apache 2.0, render local)
if [ ! -d .agents/skills/hyperframes ]; then npx -y skills add heygen-com/hyperframes --full-depth --yes >/dev/null 2>&1 || echo "!! no se pudo instalar HyperFrames"; fi

echo "OK · entorno listo"
