# SENATI WORLD · Fase 2 — gráficos

El modelo arquitectónico, las dimensiones, materiales base, distribuciones, rutas y colisiones permanecen intactos. Las mejoras se aplican en el renderizado: editor y su recorrido, recorrido individual, multijugador, simulador y visor exterior.

- Iluminación diurna equilibrada, sombras con cobertura del campus (multijugador tenía frustum de avatar), mapas de 2048–4096 según GPU.
- Reflejos ambientales PMREM procedurales, sin archivos externos; fallback si no se pueden generar.
- Filtrado anisotrópico y microrrelieve procedural del concreto existente; no se desplazan vértices.
- Cuatro perfiles compartidos, preferencia local, resolución adaptativa opcional, límites de píxeles y presupuesto de sombras. No afecta las físicas.
- Editor y simulador conservan ajustes guardados de iluminación y sombras; el selector de calidad puede sobrescribirlos por decisión del usuario.
- Pruebas matemáticas y compilación CI. Validar visualmente sombras, reflejos, FPS, avatares y recorridos en navegador; no se ha medido FPS real ni implementado ray tracing, SSAO o texturas externas.

## Revisión Fase 2+

Normales y rugosidad procedurales de concreto, baldosas y ropa; albedo original intacto. Avatares de recorrido redondeados, escritorio con radio de cantos corregido. Oclusión de contacto aproximada opcional basada en profundidad, no SSAO físicamente exacta. Se desactiva en Bajo o con escala adaptativa inferior al 79%. En Bajo no se genera el entorno de reflejos; se revisan solo materiales visibles cada 3,5 s y se deduplican texturas. Sesgo de sombras ajustado. Sin prometer FPS ni coincidencia fotográfica.

## Technical art — Campus PBR

Implementación sobre el modelo esquemático de 56 × 38 m de la rama prueba. Se conservan implantación, medidas y colisiones. Materiales arquitectónicos etiquetados con normales, roughness y AO; vidrio físico y paneles pintados; pavimento y acero; franja de ventanas retranqueada 0,18 m entre centros, rejillas y soportes A/C; vidrio en barandas existentes; vehículos redondeados y tarjetas de follaje alfa recortado. Instancias espaciales solo de elementos estáticos, respetando los grupos de fachada y sin puertas. Domo Sky, IBL HDR generado localmente 512×256 + PMREM, sol 50°/35°, niebla exponencial y frustum principal 34×28. Modo cinematográfico opcional: EffectComposer MSAA hasta 4x, GTAO a media resolución, bloom de umbral 0,92/0,15 y OutputPass. Bloom es por luminancia, no una máscara exclusiva del letrero. Letreros conservan mapas de texto, no se extruyeron caracteres. No hay HDRI fotográfico, archivos KTX2 ni CSM; se usan mapas procedurales de 256² con mipmaps y caché. No se garantiza 60 FPS: medir en GPU real, especialmente con GTAO. No se ha cambiado el modelo V4 por V20.

Ajuste final: objetivo de 60 FPS con reducción gradual por debajo de 54 FPS y recuperación a partir de 59 FPS; indicador de FPS/resolución y reducción de frecuencia de sombras bajo carga. Isotipo corporativo extruido a partir del contorno ya usado en el letrero; las letras siguen usando la rotulación original en textura.

Batching final: las geometrías modificadas se agrupan por identidad (no por parámetros heredados), las mallas estáticas pequeñas restantes se fusionan con mergeGeometries por material y celda, y las pruebas comparan dimensiones antes/después. Las colisiones se calculan antes de la optimización.

## Fusión con el ZIP fachada-1 (V20)

La arquitectura V20 del ZIP suministrado tiene prioridad absoluta. Los tres módulos piramide-senati.js, exterior-campus.js y senati-atrio.js se restauraron con identidad exacta de Git SHA-1. El adaptador v20-visual-adapter.js aplica materiales a las mallas existentes en tiempo de render: no modifica geometrías, posiciones, colores base, dimensiones, jerarquía ni colisiones. Se mantienen movimiento, ajustes gráficos, IBL, cielo, sombras, GTAO, bloom y resolución adaptativa. Se descartan los cambios anteriores de geometría incompatibles con V20 (retranqueos añadidos, geometrías de autos y árboles, barandas añadidas y batching de fachada); V20 conserva su propio instancing. Sus documentos y herramientas históricas se preservan tal como se recibieron; el antiguo ensamblador V17 fue retirado; recuperar del historial únicamente para reproducir V17. Se recompila por Vite, no se sube node_modules. La nueva prueba verificar-v20-fusion.mjs verifica hashes y geometría del ZIP en cuatro tamaños, incluyendo los mapas de render sin mover objetos.
