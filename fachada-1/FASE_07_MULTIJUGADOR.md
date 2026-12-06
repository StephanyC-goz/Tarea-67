# SENATI WORLD — Fase 7: sincronización visual y visibilidad por planta

## Objetivo

Mejorar la representación de jugadores remotos durante el movimiento multijugador y evitar que las etiquetas de nombre atraviesen losas o aparezcan desde plantas distintas.

## Cambios

- El módulo base `src/valery-sync.js` se conserva sin modificaciones.
- Se incorpora el adaptador independiente `src/valery-motion-sync.js` para extender la representación visual de jugadores remotos.
- El adaptador interpola velocidad, progreso del salto, altura del salto y nivel de voz entre snapshots.
- Los estados discretos, como animación activa, postura, planta y estado social, conservan el valor del snapshot más reciente.
- La visibilidad de las etiquetas considera la planta sincronizada y la separación vertical real, con una tolerancia durante el tránsito por escaleras.
- Se amplían las pruebas para cubrir interpolación visual, visibilidad por planta, transición por escaleras y datos inválidos.
- Se mantiene intacta la física, el movimiento local, los ascensores, la arquitectura y el protocolo de presencia.

## Validación

Ejecutar desde `fachada-1`:

```powershell
node scripts/verificar-valery.mjs
npm run check
npm run build
```

Las pruebas automatizadas verifican el comportamiento numérico de la interpolación y las reglas de visibilidad. La revisión visual final requiere dos sesiones multijugador en Laragon para comparar marcha, carrera, saltos, voz y etiquetas desde plantas contiguas.

## Alcance

Los cambios afectan únicamente a la interpolación visual de avatares remotos y a las etiquetas de identidad. No cambian la física, la lógica de movimiento local, la distribución arquitectónica ni los datos persistidos.
