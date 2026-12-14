# Tirando del Hilo · Claude Code

Canal de YouTube de Jorge (@tirandodelhilo-esp): misterios, ahora centrado en **aliens, ovnis y encuentros creepy**. Este repo es el taller de producción: aquí se escriben guiones, se genera la voz, se montan los vídeos largos (16:9) y los Shorts (9:16) por código y se renderizan.

Responde siempre en **castellano, informal y directo**. Si Jorge se equivoca, díselo. Nada de números romanos.

## Al empezar CADA sesión
1. `bash setup.sh` (fuentes, Playwright/Chromium, HyperFrames). Es idempotente.
2. Lee `docs/roadmap.md` para saber en qué vídeo estamos.
3. Lee `lib/README.md`: el motor real de la serie está en `lib/espana_me_aterra/` (cópialo a `produccion/<video>/` para cada vídeo nuevo). Si falta alguna pieza antigua (tablero de corcho, shorts-lib…), pídesela a Jorge.
4. Guiones y mega prompts anteriores en `docs/guiones/` como referencia de estilo y estructura.

## Estructura
- `lib/` motores: `espana_me_aterra/` (motor real de la serie, con imágenes y voces), `vox-canvas/` (motor San Javier + herramientas de render), `globo3d/`, `miniaturas_mapas/`.
- `shorts/plantilla_papercut/` **plantilla aprobada de Shorts** (Valentich v2): recortes de papel con borde blanco tipo pegatina, decorados completos, personajes que actúan, subtítulos pequeños en caja azul con palabra clave amarilla, contadores de «motivo», transición de franjas, SÍGUENOS → ¡GRACIAS! y COMPÁRTELO.
- `cta/` CTA de suscripción v7 (sin música). Va justo después del caso 1 en los vídeos largos.
- `assets/sonidos/` whooshes y efectos REALES de Jorge. `assets/musica/` música aprobada. `assets/fuentes/`. `assets/miniaturas_referencia/` las miniaturas que funcionan.
- `produccion/<video>/` una carpeta por vídeo (guion, voz, img, fr/, mp4). Los fotogramas `fr/` y los mp4 grandes NO se suben (ver .gitignore).
- `docs/` roadmap, fórmula de miniaturas y títulos, estrategia.

## Reglas del canal (no negociables)
- **Sin gore.** Sin caras generadas por IA de personas reales (foto real, silueta o personaje inventado con la cara tapada). Menores: nunca salen ni se dan sus edades; **Emanuela Orlandi nunca aparece**.
- **Todo lo no probado se atribuye** («según los testigos», sellos SEGÚN LOS TESTIGOS / SIN CONFIRMAR / DESCLASIFICADO). Verifica los datos con búsqueda web antes de escribir.
- **No marques nada como IA en el vídeo**: Jorge lo hace en CapCut. En YouTube sí se marca «contenido alterado o sintético».
- **No recortes imágenes**: Jorge pasa PNG con fondo transparente. Si un PNG viene en hoja con varios objetos, sepáralos por componentes del alfa sin tocar el borde.
- **Herramientas de pago**: di herramienta, modelo y coste y espera su OK (vidIQ analytics ≈ 5 créditos por llamada; HeyGen; Higgsfield).
- **ElevenLabs solo para Tirando del Hilo.** Voz «YT Hilo» `8PixTgLDQzLX6ILnZvkZ`, modelo eleven_v4, una sola toma, etiqueta única `[calm, steady documentary narration]`, números y años con letras. No regeneres para «probar». La transcripción Scribe también cuesta créditos: úsala solo para los tiempos por palabra.
- **Sonido**: los efectos son un acompañante muy bajo, solo los whooshes reales de Jorge; nada sintético, **nunca el riser**. Vídeos largos (desde Rusia, dic 2026): música de fondo y ambientes muy bajos que solo acompañen (música ≈ -28 dB con ducking bajo la voz, ambientes más bajos aún), con créditos en la descripción; ver `produccion/rusia_me_aterra/motor/mezcla.py`. En Shorts, música aprobada flojita (≈ -30 LUFS, ducking bajo la voz). Master -14 LUFS en Shorts, -16 en largos.
- **Prompts de imagen**: en inglés, un único bloque de código por prompt y con «Avoid:» dentro del mismo bloque.
- **Vídeo IA**: no. Todo son imágenes fijas animadas por código.

## Formato de los vídeos largos (serie «X Me Aterra…»)
- 10-12 min, 1920x1080, 30 fps. Intro con gancho ≈20 s que cumple la promesa de la miniatura en los primeros 10 s y termina en «Vamos a tirar del hilo».
- Tres expedientes (1/3, 2/3, 3/3) con escalada; 4 revelaciones por caso, analogías, momento de honestidad (explicación oficial/escéptica), un «a día de hoy…», frases puente y loops de retención.
- CTA v7 tras el caso 1 (el guion no lleva frase de suscripción). Cierre: recap en el mapa + «Tú decides.» con logo.
- Motor: `lib/espana_me_aterra` (base) + piezas de `lib/vox-canvas/motor_srbes_fusion.html`. Transiciones deslizadas L/U/Z, cámara siempre viva, máximo dos textos a la vez, sin subtítulo continuo, sin texto 3D extruido.
- Sin el límite de 25 MB: aquí se renderiza el vídeo entero en un archivo (libx264, crf 19-20).
- Descripción con 5 capítulos-gancho (sin decir el caso tal cual), etiquetas y fuentes.

## Shorts
- 9:16, 1080x1920, 30 fps, 60-90 s. Estructura del Short de referencia: paradoja que empieza por el final → contexto con cifras → «Primer motivo / Segundo motivo, y es el más… / Tercer motivo» → «Pero ojo:» → «Y llega el giro» → vuelta a la imagen inicial «Para unos… Para otros…» → cierre «Si quieres más casos así… pincha aquí abajo» con la miniatura del largo y flecha al vídeo relacionado.
- Frases de 2-6 palabras; algo cambia cada 1,5-2 s; zona segura y=230-1500.
- Estética: `shorts/plantilla_papercut`. Assets que pide Jorge: fondos 9:16 y PNG transparentes en el mismo estilo (ver prompts de `docs/`).
- Publicar en días sin vídeo largo, 19:00; vídeo relacionado = el largo.

## Miniaturas y títulos (ver docs/miniaturas.md)
Fórmula que funciona: **criatura enorme mirando a cámara con ojos brillantes, de noche, en exterior cotidiano, objeto reconocible del país en primer plano a la izquierda, luz al fondo, casi monocromo frío, formato VHS o foto vieja rota, sin texto.** Títulos cortos y creepy con puntos suspensivos y la fórmula «X Me Aterra…»; no hace falta «alien/ovni» en el título (sí en descripción y etiquetas). El título debe cubrir los 3 casos, no solo uno.

## HyperFrames
Instalado por `setup.sh` (gratis, render local). Úsalo como complemento: catálogo de transiciones/cámara/mapas y `/reverse-any-video` para clavar vídeos de referencia. Nada que gaste créditos de HeyGen sin OK.

## Git
Commit al terminar cada pieza (guion aprobado, plantilla nueva, vídeo entregado). No subas fotogramas, renders intermedios ni secretos.
