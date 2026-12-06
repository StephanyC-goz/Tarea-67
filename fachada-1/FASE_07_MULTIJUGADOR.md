# SENATI WORLD — Fase 7: visibilidad social por planta

## Objetivo

Evitar que las etiquetas de nombre de jugadores remotos atraviesen losas o aparezcan desde plantas distintas durante la exploración multijugador.

## Cambios

- Se añade `peerVisibleOnFloor` al módulo independiente `src/valery-sync.js`.
- La visibilidad de las etiquetas considera la planta sincronizada y la separación vertical real.
- Se conserva una tolerancia de movimiento para que los jugadores puedan verse al transitar por el mismo núcleo de escaleras.
- Se mantiene intacta la interpolación de posición, el movimiento, los ascensores, la arquitectura y la sincronización de presencia.
- Se añaden pruebas para misma planta, transición por escaleras, planta diferente y datos inválidos.

## Validación

Ejecutar desde `fachada-1`:

```powershell
node scripts/verificar-valery.mjs
npm run check
npm run build
```

La prueba automatizada verifica la regla de visibilidad. La revisión visual final requiere dos sesiones multijugador en Laragon y comprobar etiquetas desde plantas contiguas y durante el uso de escaleras y ascensores.

## Alcance

Este cambio afecta únicamente a las etiquetas flotantes de identidad de jugadores remotos. No oculta ni modifica los modelos de avatar ni cambia la lógica de movimiento o de sincronización.
