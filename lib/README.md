# lib · motores de montaje

Todos funcionan igual: una página HTML con un `<canvas>` y una función pura `render(t)`. Playwright la renderiza fotograma a fotograma (30 fps) y ffmpeg une los fotogramas. Los tiempos van anclados a la voz con `words.js` (`WD=[[palabra,inicio,fin],…]`, y `T(i)` es el inicio de la palabra i).

## espana_me_aterra/ ← EL MOTOR REAL DE LA SERIE (partir de aquí)
Son los casos 2 y 3 de «España Me Aterra…» (Talavera la Real 1976 y Canarias 1976), tal como se publicaron, con sus imágenes (`img/`), voces, tiempos por palabra, mapas y efectos.
- `talavera.html` / `canarias.html` son las páginas; las escenas están en `sc_talavera.js` / `sc_canarias.js` y las piezas comunes en `extra.js`. Mapas en `mapdata.js` / `mapcan.js`.
- Render: `renderall.sh` (3 procesos por caso). Para cada caso usa `PAGE=talavera.html FR=frT node rend.mjs F0 F1`.
- Efectos: `sfx3.py` (solo whooshes reales, muy bajos). Hoja de contactos: `sheet.py`.
- **Un vídeo nuevo**: copia la carpeta a `produccion/<video>/`, sustituye el guion, la voz, `words_*.js`, las imágenes y las escenas, y mantén las piezas y transiciones.

## vox-canvas/
- `motor_srbes_fusion.html`: el motor del caso 1 de España (San Javier) con todas las piezas: ordenador del investigador con ventanas, expedientes, muñecos con bocadillos, mapas con chinchetas e hilo rojo, fechas grandes, sellos, radar, callouts y etiquetas `[ ]`. Las escenas son de ejemplo y no traen imágenes.
- `rend.mjs` (`node rend.mjs pagina.html DUR carpeta F0 F1`), `prev.mjs` (capturas sueltas), `sheet16.py` (hoja de contactos con zona segura), `mezcla_sin.sh` (voz + efectos, sin música, -16 LUFS) y `cut_v3.py` (recorte sobre blanco, solo si no hay PNG transparente).
- Transiciones: `tr:'L'` empuje horizontal, `'U'` vertical, `'Z'` zoom a través. Sin `tr` corta en seco.

## globo3d/
Globo terráqueo realista para situar el caso. Instrucciones en su README.

## miniaturas_mapas/
Generador de mapas para miniaturas antiguas (España, EEUU, México, Rusia). Ya no es el estilo que funciona (ver `docs/miniaturas.md`), pero sirve para mapas.

## Lo que sigue solo en el proyecto de claude.ai
`motor_bloque_aum.html` (tablero de corcho, polaroids, calendario, ECG…), la librería antigua de Shorts (`shorts-lib`), `motion-lib` y las plantillas de miniatura antiguas. Si hacen falta, Jorge las exporta desde el proyecto «🧵 Tirando del Hilo».
