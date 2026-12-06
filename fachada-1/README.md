# SENATI WORLD · R6 (primera entrega incremental)

Proyecto educativo Three.js / Vite + PHP / MySQL. La rama `prueba` contiene la versión activa: Pirámide V22 (pasillo en zigzag y salida corregida), atrio R3 y mejoras de movimiento, materiales, interacciones, interfaz y actividades educativas.

## Abrir en Laragon

Clona una sola vez, si aún no tienes el proyecto:

```powershell
cd C:\laragon\www
git clone --branch prueba --single-branch https://github.com/StephanyC-goz/Tarea-67.git SENATI-Prueba
```

Inicia Apache y MySQL en Laragon. Abre:

- Editor: http://localhost/SENATI-Prueba/fachada-1/
- Individual: http://localhost/SENATI-Prueba/fachada-1/recorrer.php?guest=1
- Multijugador: http://localhost/SENATI-Prueba/fachada-1/multiplayer-valery.php
- Exterior: http://localhost/SENATI-Prueba/fachada-1/FACHADA_EXTERIOR.html
- [Visor de dimensiones](VISTA_DIMENSIONES.html): dimensiones orientativas.

En una instalación **nueva** importa `database/INSTALAR_TODO.sql` en MySQL. Si ya tienes la base de datos, conserva los usuarios y escenarios; no vuelvas a importar ni borres tablas. El primer usuario registrado desde localhost es administrador según el flujo de autenticación existente.

## Actualizar la instalación existente

```powershell
cd C:\laragon\www\SENATI-Prueba
git pull --ff-only origin prueba
```

Los recursos de `public/assets/` se publican compilados desde GitHub Actions. No es necesario recompilar para jugar. Recarga con Ctrl+F5. Si Git informa cambios locales, revisa `git status` y guarda tus modificaciones con `git stash` antes de actualizar; no utilices un reset destructivo.

## Desarrollo y comprobaciones

Desde `fachada-1`:

```powershell
npm ci
npm run check
npm run build
```

`npm run check` ejecuta las pruebas actuales de movimiento, materiales, arquitectura, interacciones, hall, interfaz y educación. `npm run check:historico` conserva las verificaciones previas de planta y exterior, que contienen supuestos de versiones anteriores y pueden detectar divergencias preexistentes. Las pruebas WebGL se ejecutan mediante los workflows correspondientes. Para jugar no es necesario Node.js.

## Controles

WASD caminar, Shift correr, Espacio saltar/levantarse, C/Ctrl agacharse, V cambiar cámara, E interactuar. H teléfono, 1 carnet, 2 mochila, 3 tablet ETI, 4 foto (multijugador), 5 gestos (multijugador), T chat, B voz, N efectos sonoros, Q cerrar menú.

## Estructura

- `src/`: código fuente y biblioteca de modelos.
- `public/assets/`: frontend compilado, necesario para Laragon.
- `api/`, `config/`, páginas PHP y `database/`: aplicación y datos.
- `scripts/`: pruebas vigentes y verificaciones históricas útiles.
- `referencias/`: fotografías originales del campus y planos de referencia.
- `FASE_1_MOVIMIENTO.md`, `FASE_2_GRAFICOS.md`, `FASE_3_INTERACCIONES.md`, `FASE_4_INTERFAZ.md`, `WORLD_R5.md`: documentación técnica de las funciones integradas.

El progreso educativo se guarda localmente en el navegador por modo/perfil. Las recompensas, carnet y productos son virtuales. El modelo no es un plano constructivo ni una ruta de evacuación certificada. No expongas la instalación a Internet sin una revisión de seguridad.

Las copias obsoletas de visores, instrucciones y scripts de versiones retiradas se conservan en el historial Git, no en el árbol activo. Las demás ramas no se modifican.

## Evolución R6
Consulta [EVOLUCION_R6.md](EVOLUCION_R6.md) para alcance, protección y pendientes. H → A abre aplicaciones adicionales.
