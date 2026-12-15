# Las Abducciones Me Aterran… (mié 30 dic)

Casos (orden de escalada): Schirmer (Nebraska 1967) · Godfrey (Todmorden 1980) · Llanca (Argentina 1973) · Allagash (Maine 1976) · Andreasson (Massachusetts 1967).

## Intro (v1, 34 s)
- Voz: `voz/00_intro.mp3` (YT Hilo, eleven_v4, una toma). Tiempos por palabra en `motor/intro.html` (objeto `T`).
- Imágenes de Jorge en `img/` (las hojas P3 y P5 separadas por el alfa en P3_ser1-3 y P5_foto1-5).
- Técnica: capas PNG que se alejan cada una a su ritmo, golpe de desenfoque al entrar en cada escena, palabras que entran de golpe y suben al decirse, palabra clave en Montserrat 900 con borde rojo.
- Render: `cd motor && CHROME=/opt/pw-browsers/chromium PAGE=intro.html node rend.mjs 0 1020` y luego ffmpeg con la voz (loudnorm -16 LUFS).
