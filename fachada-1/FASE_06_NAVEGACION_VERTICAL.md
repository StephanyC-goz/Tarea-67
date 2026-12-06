# SENATI WORLD — Fase 6: navegación vertical completa

## Hallazgo

La configuración ya admitía ocho plantas y ambos ascensores llegaban hasta la octava. Sin embargo, la transición por escaleras del multijugador todavía llamaba a `stairBase(..., 6)`, un límite heredado de la versión de seis plantas. Por eso las escaleras podían dejar de conectar los últimos niveles aunque la geometría y el indicador mostraran ocho.

## Corrección

- La navegación de escaleras usa ahora `WORLD_PYRAMID_FLOORS`, la misma constante que controla la construcción y el servidor multijugador.
- Se mantiene el comportamiento de subida y bajada por ambos núcleos de escaleras.
- El límite continúa siendo de ocho plantas; no se permite iniciar un tramo por encima de la última planta.
- No se alteraron geometrías, distribuciones, colisiones ni los siete archivos de arquitectura protegidos.

## Pruebas

`scripts/verificar-valery.mjs` ahora comprueba el paso de la planta 7 a la 8, el regreso de la 8 a la 7 y el rechazo de un ascenso por encima del octavo piso. También verifica que el multijugador utilice la constante compartida y no vuelva a introducir el número fijo 6.

Ejecutar desde `fachada-1`:

```powershell
node scripts/verificar-valery.mjs
npm run check
npm run build
```

La prueba automatizada cubre la lógica. La comprobación de ambos tramos físicos, los dos ascensores y la sincronización de jugadores sigue requiriendo una prueba manual en Laragon con dos navegadores conectados a la misma base de datos.

## Alcance

Esta corrección no convierte la maqueta en un plano arquitectónico oficial ni certifica accesibilidad, estructura o evacuación.
