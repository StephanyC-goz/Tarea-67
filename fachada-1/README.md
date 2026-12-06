# SENATI WORLD · R11

Proyecto educativo con Three.js, Vite, PHP y MySQL. La rama `jose` es la rama de trabajo aislada para estas mejoras; las demás ramas se mantienen separadas. La versión incluye Pirámide V22, atrio R3, recorrido individual, multijugador, editor, simulador, arcade, interfaz educativa y tienda virtual.

## Abrir en Laragon

Clona la rama de trabajo:

```powershell
cd C:\laragon\www
git clone --branch jose --single-branch https://github.com/StephanyC-goz/Tarea-67.git SENATI-Jose
```

Inicia Apache y MySQL en Laragon. Abre:

- Editor: http://localhost/SENATI-Jose/fachada-1/
- Individual: http://localhost/SENATI-Jose/fachada-1/recorrer.php?guest=1
- Multijugador: http://localhost/SENATI-Jose/fachada-1/multiplayer-valery.php
- Exterior: http://localhost/SENATI-Jose/fachada-1/FACHADA_EXTERIOR.html
- [Visor de dimensiones](VISTA_DIMENSIONES.html): dimensiones orientativas.

En una instalación **nueva** importa `database/INSTALAR_TODO.sql` en MySQL. Si ya tienes la base de datos, conserva los usuarios y escenarios; no vuelvas a importar ni borres tablas. El primer usuario registrado desde localhost es administrador según el flujo de autenticación existente.

## Actualizar la instalación existente

```powershell
cd C:\laragon\www\SENATI-Jose
git pull --ff-only origin jose
```

Después de actualizar archivos fuente, recompila el frontend desde `fachada-1` para refrescar `public/assets/`. No uses `git reset --hard` para resolver cambios locales; revisa `git status` y conserva tus cambios antes de actualizar.

## Desarrollo y comprobaciones

Desde `fachada-1`:

```powershell
npm ci
npm run check
npm run build
```

`npm run check` ejecuta las pruebas de movimiento, gráficos, arquitectura, interacciones, hall, interfaz, educación y versiones R6–R11. GitHub Actions en la rama `jose` también valida la sintaxis de JavaScript y PHP, compila el frontend y ejecuta pruebas de navegador para WebGL, clima, perfiles gráficos, recorrido, HUD y asientos.

Los artefactos de CI son resultados de prueba; no se publican en otras ramas. Para jugar no es necesario Node.js cuando los recursos de `public/assets/` ya están compilados.

## Controles

WASD caminar, Shift correr, Espacio saltar/levantarse, C/Ctrl agacharse, V cambiar cámara, E interactuar. H teléfono, 1 carnet, 2 mochila, 3 tablet ETI, 4 foto (multijugador), 5 gestos (multijugador), T chat, B voz, N efectos sonoros, Q cerrar menú.

## Estructura

- `src/`: código fuente y biblioteca de modelos.
- `public/assets/`: frontend compilado, necesario para Laragon.
- `api/`, `config/`, páginas PHP y `database/`: aplicación y datos.
- `scripts/`: pruebas vigentes y verificaciones históricas útiles.
- `referencias/`: fotografías originales del campus y planos de referencia.
- `FASE_1_MOVIMIENTO.md`, `FASE_2_GRAFICOS.md`, `FASE_3_INTERACCIONES.md`, `FASE_4_INTERFAZ.md` y `FASE_06_NAVEGACION_VERTICAL.md`: documentación técnica de funciones integradas.

El progreso educativo se guarda localmente en el navegador por modo/perfil. Las recompensas, carnet y productos son virtuales. El modelo no es un plano constructivo ni una ruta de evacuación certificada. No expongas la instalación a Internet sin una revisión de seguridad.

Las copias de respaldo de fuentes originales se encuentran en `../_respaldo_jose/`; no son código activo. Las demás ramas no se modifican.

## Protección de arquitectura y auditoría

La línea base y las limitaciones verificadas están documentadas en [FASE_00_AUDITORIA.md](FASE_00_AUDITORIA.md). Los siete archivos arquitectónicos protegidos se comparan byte por byte con `../_respaldo_jose/fachada-1/src/` mediante `scripts/verificar-integridad-arquitectura.mjs`, incluido al inicio de `npm run check`. Si esta prueba falla, no se debe publicar la fase hasta revisar la diferencia.

## Editor 3D de avatar

En el recorrido individual o en el recorrido del editor, abre el HUD con K, entra en Personalización y pulsa A para abrir el editor 3D. Guarda la apariencia y vuelve al juego. El perfil local se conserva en el navegador; el perfil multijugador mantiene su almacenamiento independiente.

Consulta [FASE_02_AVATARES.md](FASE_02_AVATARES.md) para el alcance, las limitaciones y las pruebas de esta fase.

## Mando USB/Bluetooth

SENATI WORLD admite mandos compatibles con Gamepad API en el recorrido individual, el recorrido del editor y el multijugador. Conecta el mando por USB o Bluetooth y entra al juego.

- Stick izquierdo: movimiento.
- Stick derecho: cámara.
- A / Cruz: saltar o levantarse.
- B / Círculo: agacharse.
- X / Cuadrado: interactuar.
- Y / Triángulo: SENATI Phone / Tablet ETI.
- LB / L1: cambiar cámara.
- RB / R1: correr.
- Start / Options: menú.

Consulta [FASE_03_MOVIMIENTO.md](FASE_03_MOVIMIENTO.md) para los detalles y pruebas.

## Evolución

Consulta [EVOLUCION_R11.md](EVOLUCION_R11.md) y los documentos de fases para el alcance de las funciones existentes, incluida la corrección de navegación vertical de [Fase 6](FASE_06_NAVEGACION_VERTICAL.md).

## Pirámide SENATI: ocho plantas

La plantilla principal se crea con ocho pisos. El editor permite ajustar el edificio entre 3 y 8 plantas; los escenarios guardados conservan su cantidad configurada. El recorrido, el simulador y el multijugador respetan el mismo máximo. La distribución de las plantas superiores es conceptual y reutiliza el módulo de aulas; no sustituye planos arquitectónicos ni una validación estructural.

La integración y sus pruebas se documentan en [FASE_05_OCHO_PISOS.md](./FASE_05_OCHO_PISOS.md).
