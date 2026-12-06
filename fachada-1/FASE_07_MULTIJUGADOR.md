# SENATI WORLD — Fase 7: sincronización visual y visibilidad por planta

## Objetivo

Mejorar la representación de jugadores remotos durante el movimiento multijugador y evitar que las etiquetas de nombre atraviesen losas o aparezcan desde plantas distintas.

## Cambios

- Se añade `peerVisibleOnFloor` al módulo independiente `src/valery-sync.js`.
- La visibilidad de las etiquetas considera la planta sincronizada y la separación vertical real.
- Se conserva una tolerancia de movimiento para que dos jugadores puedan verse al transitar por el mismo núcleo de escaleras.
- `samplePeer` interpola las magnitudes continuas de velocidad, progreso del salto, altura del salto y nivel de voz entre snapshots.
- Los estados discretos, como animación activa, postura, planta y estado social, conservan el valor del snapshot más reciente.
- Se amplían las pruebas para cubrir la interpolación visual, la visibilidad por planta, la transición por escaleras y datos inválidos.
- Se mantiene intacta la interpolación de posición y rotación, el movimiento local, los ascensores, la arquitectura y el protocolo de presencia.

## Validación

Ejecutar desde `fachada-1`:

```powershell
node scripts/verificar-valery.mjs
npm run check
npm run build
```

Las pruebas automatizadas verifican el comportamiento numérico de la interpolación y las reglas de visibilidad. La revisión visual final requiere dos sesiones multijugador en Laragon para comparar marcha, carrera, saltos, voz y etiquetas desde plantas contiguas.

## Alcance

Los cambios afectan únicamente a la interpolación visual de los avatares remotos y a las etiquetas de identidad. No cambian la física, la lógica de movimiento local, la distribución arquitectónica ni los datos persistidos.
