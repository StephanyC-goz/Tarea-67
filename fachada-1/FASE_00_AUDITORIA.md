# SENATI WORLD — Fase 0: auditoría y línea base

**Rama de trabajo:** `jose`  
**Repositorio:** `StephanyC-goz/Tarea-67`  
**Fecha de auditoría:** 2026-12-06  
**Commit de referencia al iniciar la auditoría:** `d13b174e6ab7412cb39c3e35d69f3ba8354f12f6`

## 1. Alcance y restricciones

Esta auditoría prepara las siguientes fases de evolución. No reconstruye la aplicación, no modifica el modelo físico del campus y no migra la arquitectura tecnológica.

Se mantiene el stack existente:

- Three.js 0.180.0.
- Vite 6.4.1.
- JavaScript con módulos ES.
- PHP y MySQL para las páginas y servicios existentes.
- Laragon como entorno local de ejecución.

El trabajo se realiza únicamente en la rama `jose`. No se hacen escrituras en `main`, `keniber`, `prueba` ni otras ramas.

## 2. Respaldo e integridad arquitectónica

El repositorio contiene 106 entradas bajo `_respaldo_jose/`: 105 archivos respaldados y el README del respaldo.

Los siete archivos arquitectónicos protegidos existen tanto en el proyecto activo como en el respaldo. En el commit de referencia, sus Git blob SHA coinciden exactamente:

| Archivo protegido | Git blob SHA | Estado |
|---|---|---|
| `src/piramide-senati.js` | `0538774471a96562bc42061b5fe360f557b78509` | Idéntico |
| `src/senati-atrio.js` | `57477fd7f6bca9c95e4e812fcbfcfb6faa9e1345` | Idéntico |
| `src/exterior-campus.js` | `86f8d5d7d63bcc95b5046ae79b610fe062191d1f` | Idéntico |
| `src/ev52-layout.js` | `b9fc2fcb0fe7ae91abaf834f2e38732b106a5146` | Idéntico |
| `src/navigation.js` | `0e90e061395b329c7f896f3124002fe3adb3713a` | Idéntico |
| `src/exterior-navigation.js` | `da8572809daaf9a04f8aa4221a3ee92dae471732` | Idéntico |
| `src/scene-models.js` | `ff1010ef2f7f82a1c995778c3edf35eb97c9b283` | Idéntico |

Se incorpora `scripts/verificar-integridad-arquitectura.mjs`, que compara byte por byte estos siete archivos con sus copias en `_respaldo_jose/`. La comprobación se integra en `npm run check` para detectar cualquier modificación accidental antes de aprobar una fase.

## 3. Sistemas existentes identificados

| Sistema | Implementación existente | Observación |
|---|---|---|
| Movimiento | `src/movement-core.js`, `src/recorrer.js` | Gravedad, salto, movimiento relativo a cámara, subpasos y controles |
| Gráficos | `src/graphics-core.js`, `campus-lighting.js`, `campus-pipeline.js`, `surface-pbr.js`, `v20-visual-adapter.js` | Perfiles de calidad, iluminación, materiales y renderizado adaptativo |
| Interacciones | `src/interaction-core.js` | ProximityPrompt, puertas, ascensores, computadoras y asientos |
| HUD y progreso | `src/game-ui.js`, `src/hud-apps.js` | Paneles, XP, créditos virtuales, mochila, teléfono y herramientas |
| Educación | `src/campus-education.js` | Retos, actividades, orientación y recompensas virtuales |
| Tienda | `src/world-shop.js` | Catálogo, adquisición y equipamiento local |
| Multijugador | `src/multiplayer-three.js`, `src/valery-sync.js` | Sincronización y avatares remotos existentes |
| Audio y ambiente | `src/game-ambience.js`, `src/game-sky.js` | Ambiente y efectos existentes |
| Arcade | `src/arcade.js`, `src/arcade-rules.js` | Experiencias arcade existentes |

Las fases posteriores deben ampliar estos sistemas y reutilizar sus contratos, no duplicarlos.

## 4. Línea base de validación

La ejecución de GitHub Actions `47607010474`, asociada al commit `d13b174e6ab7412cb39c3e35d69f3ba8354f12f6`, terminó con conclusión `success`.

Comprobaciones que finalizaron correctamente:

- `npm run check`.
- Sintaxis JavaScript principal.
- Sintaxis PHP.
- `npm run build`.
- Renderizado WebGL y perfiles gráficos en Chromium.
- Compilación de prueba de interacciones.
- Recorrido, HUD y asientos en navegador.
- Generación de capturas de prueba.

## 5. Limitaciones conocidas que no deben ocultarse

Las siguientes limitaciones aparecen en la documentación y el código existentes; no deben presentarse como funciones ya resueltas:

- El progreso, inventario y créditos virtuales del HUD se guardan localmente por modo/perfil; no son una economía compartida respaldada por MySQL.
- Las puertas del recorrido multijugador son locales.
- La ocupación de asientos multijugador se comprueba con jugadores conocidos localmente; no es una reserva atómica del servidor.
- La documentación gráfica no certifica 60 FPS en hardware real. La prueba WebGL confirma renderizado y funcionamiento automatizado, no rendimiento en la GPU del usuario.
- Las pruebas LAN manuales siguen siendo necesarias para certificar sesiones en equipos diferentes.
- La aproximación de oclusión de contacto no equivale a SSAO físicamente exacta y el piso no dispone de reflejos planares exactos.

Estas limitaciones deben resolverse en las fases correspondientes sin inventar resultados ni eliminar comportamientos actuales.

## 6. Procedimiento obligatorio por fase

1. Inspeccionar el sistema real y sus dependencias.
2. Identificar módulos reutilizables y archivos protegidos.
3. Implementar cambios incrementales fuera de la arquitectura protegida.
4. Ejecutar `npm run check`.
5. Ejecutar `npm run build`.
6. Ejecutar pruebas de navegador o pruebas manuales según el sistema afectado.
7. Verificar los siete archivos protegidos mediante el nuevo test.
8. Documentar resultados, fallos y limitaciones.
9. Crear un commit descriptivo en `jose` solo si las comprobaciones requeridas pasan.

## 7. Resultado de la auditoría

**Línea base de software y pruebas:** estable en el commit de referencia.  
**Integridad de los siete archivos arquitectónicos:** verificada contra sus respaldos.  
**Respaldo:** disponible en `_respaldo_jose/`.  
**Rendimiento en hardware real:** pendiente de medición.  
**Pruebas multijugador entre equipos físicos:** pendientes de validación manual.

Esta auditoría no declara terminadas las fases de evolución visual, avatar, movimiento, HUD, interacciones, multijugador ni experiencias. Solo fija el estado de partida y los controles para proteger lo existente.
