# Globo 3D realista · Tirando del Hilo

`real.html` + `shot_r.mjs`: Tierra con textura satélite (NASA Blue Marble), relieve, nubes, brillo atmosférico y estrellas, marcador rojo, tarjeta y coordenadas tecleadas. Sirve en 16:9 y 9:16. Se usa para situar el caso justo después del gancho y para los cambios de lugar.

## Preparar (una vez por sesión)
```
cd lib/globo3d
npm init -y >/dev/null; npm i three@0.160.0 playwright
mkdir -p real fonts
# texturas (GitHub raw):
#  real/earth-blue-marble.jpg   -> vasturiano/three-globe  example/img/earth-blue-marble.jpg
#  real/elev_bump_4k.jpg y real/fair_clouds_4k.png -> turban/webgl-earth  images/
#  real/earth_specular_2048.jpg -> mrdoob/three.js r160  examples/textures/planets/
# fuentes: npm pack @fontsource/poppins y copia poppins-latin-600/800-normal.woff2 a fonts/
```

## Render
- Config: copia `cfg_ejemplo.json`. Campos: W/H, dur (3,5-6 s), start (lat/lon de salida; para encadenar viajes, start = target del anterior), target, region (texto grande del país), kicker, title, coords, endAlt (0.38; más cerca se pixela), tilt (4).
- El servidor http se cae a veces: arráncalo dentro del script (`python3 -m http.server 8765 & SRV=$!` … `kill $SRV`).
- Prueba: `PAGE=real.html CFG=cfg_x.json node shot_r.mjs test 1,3,5`
- Completo: `PAGE=real.html CFG=cfg_x.json node shot_r.mjs full 0 75 gl_x & … full 75 150 gl_x &`. Comprueba al final que salen todos los fotogramas.
- En el motor canvas: `SEQ={x:[N,'gl_x/f',4]}` y `seqDraw(g,'x',t,a,b)` estira la secuencia a la duración de la frase.
- Sonido: whoosh suave al girar y golpe grave al caer el marcador. Nada de risers.
