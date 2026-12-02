# SENATI WORLD · Continuación de las fases 16–29

Este documento registra el alcance real de los cambios realizados en la rama `apoyo`. No declara terminadas funciones que todavía no se han implementado o probado.

## Cambios incorporados

### 16. Minimapa y navegación — primera implementación
- Se añadió `src/world-map.js`, que obtiene puntos desde objetos del escenario con coordenadas X/Z y planta.
- El recorrido individual alimenta el mapa con puntos de orientación, mobiliario interactivo, estaciones de PC, puertas, ascensores y escaleras cuando el escenario dispone de esos datos.
- Se muestra la posición del jugador y su orientación, con filtro por planta.
- Se puede ampliar el minimapa y seleccionar un punto para consultar sus coordenadas.
- El mapa es deliberadamente esquemático: no dibuja paredes, pasillos ni rutas no descritas por la geometría; tampoco es un plano oficial ni una ruta de evacuación.
- Pendiente: marcadores de otros jugadores en multijugador, símbolos/leyenda más completa y pruebas interactivas de todos los escenarios.

### 18. Tienda virtual — catálogo inicial integrado
- El catálogo de bebidas y snacks se centralizó en `game-ui.js` para que las máquinas expendedoras y la tienda compartan los mismos productos.
- El teléfono incluye una tienda con vista previa descriptiva, confirmación antes de comprar y consulta del historial.
- La compra valida el producto permitido, el saldo y el límite de 200 objetos; el descuento y la entrega se ejecutan juntos en una sola operación local.
- El historial conserva hasta 30 compras en el progreso local del perfil.
- Solo se utilizan créditos virtuales. No hay pagos reales ni apuestas.
- Pendiente: catálogo de ropa/accesorios desbloqueables, vista previa tridimensional y validación de economía compartida desde servidor. No se presenta la economía local como segura para transacciones entre jugadores.

## Funciones existentes que se preservan
- El editor, el recorrido individual, el multijugador, el simulador, el visor exterior y el visor de dimensiones permanecen en sus páginas existentes.
- No se modificaron geometrías arquitectónicas, rutas de circulación, tablas MySQL ni scripts de instalación.
- Los cambios se realizan sobre fuentes de `src/`; los archivos compilados se regeneran mediante el workflow de la rama.

## Pruebas añadidas
- `scripts/verificar-minimapa.mjs`: filtra puntos por planta, descarta coordenadas incompletas y comprueba la proyección.
- `scripts/verificar-tienda.mjs`: comprueba catálogo permitido, saldo, inventario, historial y rechazo de compras no autorizadas.
- Ambas pruebas se incorporan a `npm run check`.

## Pendiente antes de considerar el proyecto culminado
1. Ejecutar `npm ci`, `npm run check` y `npm run build` en el entorno CI y revisar sus resultados reales.
2. Probar con navegador y WebGL el minimapa, las interacciones y la tienda en recorrido individual y multijugador.
3. Completar personalización por categorías y vista previa 3D sin sustituir el avatar actual.
4. Completar los menús de carga/pausa y verificar los seis modos y páginas preservadas.
5. Revisar seguridad PHP/MySQL, sesiones, permisos, XSS/CSRF y cualquier extensión de persistencia.
6. Medir FPS, memoria y sincronización en equipos reales; no asumir 60 FPS sin medición.
7. Documentar cualquier prueba manual pendiente y mantener intactos los datos de la instalación existente.

## Reversión
Los cambios están aislados en la rama `apoyo`. Para descartar esta continuación, vuelve a la rama estable que utilizabas antes; no es necesario borrar ramas ni hacer force push. No ejecutes instalaciones SQL destructivas sobre una base de datos existente.

## Estado de compilación de esta revisión
La compilación publicada por GitHub Actions que ya está presente en la rama corresponde a la integración del minimapa. Después se añadieron los cambios de tienda e historial; no hay una ejecución de CI posterior visible para confirmar que esos últimos cambios hayan pasado `npm run check` y `npm run build`. Por tanto, la tienda está incorporada en las fuentes y pruebas, pero no se debe asumir que `public/assets/` ya contiene esa última actualización. Antes de usarla en Laragon, ejecuta `npm ci`, `npm run check` y `npm run build` desde `fachada-1`.
