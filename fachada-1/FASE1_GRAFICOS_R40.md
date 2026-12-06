# Fase 1 — transformación gráfica R40

Base exacta: 6cd269a7b47e8e16f6491f86c9d5a89adccf0398 (atrio original, cafetería R33, escalinata R35). Sólo se modifica la capa visual y pruebas. No se cambia ninguna geometría, posición, dimensión, colisión, control o interacción; no se invocan nuevas fusiones ni instancias sobre la arquitectura.

- Iluminación solar y ambiental reequilibrada, interior cálido con menor sol directo, cielo y niebla, IBL moderado.
- ACES + corrección cromática suave en composer, antialiasing existente y MSAA por perfil. GTAO optimizado y ContactPost como alternativa cuando disminuye la resolución; no se acumulan ambos efectos. Bajo restaura los mapas authored al volver a un perfil superior, sin modificar su rugosidad original.
- PBR con microrelieve reducido, cristales menos reflectantes, metal y paneles con acabado moderado, follaje sin brillo artificial. Se reutilizan las funciones actuales de clima, lluvia, partículas y foto; la exposición fotográfica ahora es un multiplicador temporal.
- Bajo/Medio/Alto/Ultra conservan los ajustes independientes en vivo. Medio usa sombra 1024, Alto 2048, Ultra 4096; se mantiene la resolución adaptativa y se añade p95 de fotograma y ruta de render al indicador.

## Validación
El workflow de comparación R40 usa el commit base exacto (no una versión antigua con otra geometría), Chromium WebGL real en SwiftShader, mismo perfil Alto y resolución, encuadres exterior y cafetería, capturas PNG, muestras rAF y mediciones JSON con GPU, resolución, p95 y FPS. No equivalen al rendimiento en la GPU de un jugador. Se comprueban hashes de archivos arquitectónicos, físicos y de interacción, y firma geométrica del modelo. Los resultados se publican como artefactos del workflow, no se fabrican cifras ni imágenes. La aceptación visual y el rendimiento en el equipo del usuario deben comprobarse por separado.
