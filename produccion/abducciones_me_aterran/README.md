# Las Abducciones Me Aterran… (mié 30 dic)

Casos (orden de escalada): Schirmer (Nebraska 1967) · Godfrey (Todmorden 1980) · Llanca (Argentina 1973) · Allagash (Maine 1976) · Andreasson (Massachusetts 1967).

## Intro v2 (aprobada para revisión, 34 s)
- Guion del fenómeno en el mundo: mapa mundial (motor/mapmundi.js, Natural Earth vía world-atlas) con Brasil, EE. UU., Argentina, Inglaterra y Australia, y luego tus PNG con el estilo de Rusia.
- Página: `motor/intro_v2.html` + `motor/sc_intro.js` sobre core.js/piezas.js/estilo.js de Rusia.
- Render: `cd motor && CHROME=/opt/pw-browsers/chromium PAGE=intro_v2.html node rend.mjs 0 1030`.
- `voz/00_intro.mp3` es ya la voz v2 (la v1 se descartó).

## Intro v1 (descartada, 34 s)
- Voz: `voz/00_intro.mp3` (YT Hilo, eleven_v4, una toma). Tiempos por palabra en `motor/intro.html` (objeto `T`).
- Imágenes de Jorge en `img/` (las hojas P3 y P5 separadas por el alfa en P3_ser1-3 y P5_foto1-5).
- Técnica: capas PNG que se alejan cada una a su ritmo, golpe de desenfoque al entrar en cada escena, palabras que entran de golpe y suben al decirse, palabra clave en Montserrat 900 con borde rojo.
- Render: `cd motor && CHROME=/opt/pw-browsers/chromium PAGE=intro.html node rend.mjs 0 1020` y luego ffmpeg con la voz (loudnorm -16 LUFS).
