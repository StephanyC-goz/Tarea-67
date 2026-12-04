# SENATI WORLD · Estado de implementación de las fases 16–29

Este documento describe lo que está incorporado en la rama `apoyo` y separa la implementación de las pruebas que todavía necesitan ejecutarse en un navegador o en Laragon. No se declara el proyecto certificado mientras no existan resultados reales de CI y pruebas manuales.

## 16. Minimapa y navegación

- `src/world-map.js` construye el minimapa con puntos que ya tienen coordenadas X/Z y planta en el escenario.
- Muestra posición y orientación del jugador, filtra por planta, permite ampliar el mapa y seleccionar puntos para consultar sus coordenadas.
- El origen de los marcadores incluye aulas/PC, mobiliario interactivo, recepción, puertas, ascensores, escaleras, actividades y objetivos del tour cuando existen en los datos del escenario.
- Se añadió una leyenda visual. El minimapa multijugador existente continúa mostrando a los demás jugadores en la planta actual.
- No inventa pasillos, paredes, salidas ni rutas. No es un plano oficial ni una ruta de evacuación.

## 17. Personalización del jugador

- En recorrido individual se pueden previsualizar camiseta, pantalón, tono de piel, cabello, calzado, color de ojos, accesorios, mochila y gesto favorito.
- La vista previa rota el modelo real en tercera persona. Los cambios son temporales hasta pulsar **Guardar apariencia**; **Cancelar** o cerrar el panel sin confirmar restaura el aspecto anterior.
- El editor multijugador conserva el modelo 3D completo, sus controles de rostro, peinados, uniforme SENATI/ropa casual, calzado y animaciones. Se añadieron modelos visibles para gafas, auriculares, mochila e insignia, además de controles para estos accesorios.
- Los cambios de apariencia del multijugador se incorporan al perfil existente y el servidor filtra los valores permitidos antes de almacenarlos.
- Las opciones adicionales se desbloquean desde la tienda virtual. Se conservan estilos antiguos válidos al restaurar perfiles existentes.

## 18. Tienda virtual

- Se conserva el catálogo de bebidas y snacks de las máquinas expendedoras.
- La tienda del teléfono incluye consumibles y artículos desbloqueables para ropa, cabello, tonos de piel, ojos, calzado, accesorios, mochilas y gestos/animaciones.
- Los artículos de personalización tienen vista previa tridimensional temporal, confirmación y cancelación. El artículo queda desbloqueado al confirmar y luego puede equiparse en Personalización 3D.
- Las compras de desbloqueos no se duplican. Se valida el catálogo, el saldo y el límite de inventario para consumibles; no se permiten saldos negativos.
- Se conservan hasta 30 transacciones en el historial y el saldo se muestra en el HUD.
- La economía es local al perfil del juego. No hay pagos reales, apuestas ni una economía compartida autoritativa entre jugadores; esa última extensión queda pendiente.

## 19. Pantallas de carga y menú de juego

- El recorrido incorpora una pantalla de carga accesible con indicador animado, nombre del escenario, mensajes diferentes para escenarios locales y recuperados del servidor, y consejos de controles.
- Los errores de carga se reflejan en el estado de la página y el indicador se oculta al finalizar la operación.
- El menú de pausa se abre con **P** o desde el HUD. Permite continuar, abrir ajustes y ayuda, seleccionar otro escenario o salir de la sesión mediante el formulario de cierre existente.
- No se sustituyeron las páginas principales ni se creó una plataforma independiente.

## 20. Compatibilidad con los modos existentes

Se conservan las rutas y páginas existentes: editor, recorrido integrado, recorrido individual, multijugador, simulador, visor exterior, visor de dimensiones, autenticación y administración. Los cambios de esta revisión se concentran en las fuentes del recorrido individual, el HUD compartido y el editor multijugador. No se modificaron `index.php`, `recorrer.php`, `simulador.php`, `admin.php`, `login.php`, `registro.php`, `logout.php`, `FACHADA_EXTERIOR.html` ni `VISTA_DIMENSIONES.html`.

## 21. Arquitectura del software

- Se mantiene Three.js 0.180.0, Vite 6.4.1, JavaScript modular, PHP, MySQL y la estructura actual.
- No se añadieron dependencias de producción.
- Se trabajó en fuentes de `src/` y en el PHP del modo multijugador; los recursos compilados deben regenerarse mediante el workflow de `apoyo`.

## 22. Base de datos y persistencia

- No se eliminaron ni alteraron tablas MySQL, registros, usuarios ni escenarios.
- No se ejecutaron scripts de instalación o migración destructivos.
- El progreso individual mantiene su persistencia local. El perfil multijugador utiliza la tabla/perfil JSON ya existente y valida en servidor los nuevos campos cosméticos permitidos.
- No se añadió una tabla de economía compartida. Las compras locales no deben interpretarse como saldo seguro entre jugadores.

## 23. Optimización y rendimiento

- Se conserva el sistema gráfico existente: perfiles de calidad, ajuste adaptativo de resolución, gestión de sombras y pipeline opcional de efectos.
- El código existente incluye reutilización de recursos e instanciación donde corresponde. La actualización del minimapa limita la frecuencia de redibujado.
- No se han medido FPS ni memoria en equipos reales en esta sesión. El objetivo de 60 FPS no se afirma como resultado.

## 24. Seguridad y estabilidad

- Se añadieron comprobaciones estáticas para sesiones, cookies, CSRF, hash de contraseñas, permisos administrativos, protección del último administrador, consultas preparadas y saneamiento del chat/perfil multijugador.
- El endpoint multijugador aplica listas permitidas a los campos de apariencia, incluido el gesto favorito y los accesorios.
- Estas comprobaciones estáticas no sustituyen pruebas de penetración, pruebas concurrentes ni validación manual en Laragon. La economía compartida entre jugadores sigue sin implementarse.

## 25. Implementación por fases

Los cambios se realizaron de forma incremental sobre la rama `apoyo`, conservando la geometría arquitectónica y las páginas existentes. Los cambios nuevos se limitan a las funciones descritas arriba; no se hizo una refactorización masiva.

## 26. Pruebas obligatorias

El comando `npm run check` incluye las pruebas históricas y las nuevas verificaciones de minimapa, tienda, avatar y seguridad. Se amplió la prueba WebGL de asientos para comprobar la personalización, la reversión de cambios, la pausa y los gestos. Los workflows de WebGL y asientos ahora contemplan la rama `apoyo`.

**Comprobaciones realizadas durante esta edición:**
- Se analizó la sintaxis de los módulos JavaScript modificados y del bloque JavaScript embebido en `multiplayer-valery.php); no se detectaron errores de sintaxis en esa revisión.
- Se ejecutó una comprobación funcional sobre las funciones reales de tienda/avatar: compras, desbloqueos, equipamiento, duplicados, persistencia y rechazo de valores inválidos.
- Se ejecutó una comprobación funcional sobre `world-map.js`: filtro por planta, coordenadas y proyección.
- Se comprobaron 24 condiciones estáticas de seguridad del proyecto.

**Correcciones de integración añadidas después de revisar los registros de CI:**
- `src/interaction-core.js` vuelve a exportar `VIRTUAL_PRODUCTS` y `purchaseVirtual`, que el verificador del atrio importa desde ese módulo.
- `scripts/verificar-asientos-webgl.mjs` abre el menú de pausa desde el control visible del HUD para evitar que la prueba dependa del foco del teclado cuando Chromium libera Pointer Lock.

**Pendiente de ejecutar en un entorno completo:**
- `npm ci`, `npm run check` y `npm run build`.
- `scripts/verificar-webgl.mjs` y `scripts/verificar-asientos-webgl.mjs` con Chromium/SwiftShader.
- Pruebas manuales de todos los recorridos, ascensores, escaleras, puertas, asientos, computadoras, máquinas expendedoras, autenticación, guardado de escenarios, chat, conexión LAN y varios jugadores.
- Pruebas en distintos navegadores, medición de FPS/memoria y pruebas de carga/concurrencia.

No se debe declarar que estas pruebas pendientes han pasado sin resultados verificables. A fecha de esta revisión no hay una ejecución de GitHub Actions visible asociada a los últimos commits de `apoyo`.

## 27. Compilación y control de versiones

- El workflow `.github/workflows/compilar-apoyo.yml` se amplió para instalar dependencias bloqueadas, ejecutar `npm run check`, comprobar sintaxis JS, revisar sintaxis de todos los PHP y compilar con Vite. Si la ejecución se activa y pasa, publica `public/assets` en `apoyo`.
- Los workflows de WebGL y asientos incluyen la rama `apoyo`.
- Los cambios están aislados en `apoyo`; `main` no se modificó. Los registros previos mostraron fallos en la exportación del catálogo virtual y en la prueba automatizada del menú de pausa; ambos puntos se corrigieron en los commits posteriores. Aún falta una nueva ejecución de CI sobre esos commits, por lo que no se afirma que `public/assets/` ya contenga la última compilación. Debe generarse antes de probar el proyecto en Laragon.

## 28. Criterios de calidad

Los botones añadidos están conectados a acciones reales: vista previa, confirmación, reversión, pausa, reanudación, navegación, selección de escenario y cierre de sesión. Las funciones que dependen de servidor o de navegador real permanecen pendientes de las pruebas indicadas arriba; no se presentan como verificadas.

## 29. Entrega y actualización en Laragon

### Archivos modificados

- `fachada-1/src/game-ui.js`
- `fachada-1/src/interaction-core.js`
- `fachada-1/src/recorrer.js`
- `fachada-1/src/world-map.js`
- `fachada-1/multiplayer-valery.php`
- `fachada-1/package.json`
- `fachada-1/scripts/verificar-avatar.mjs`
- `fachada-1/scripts/verificar-hall.mjs`
- `fachada-1/scripts/verificar-asientos-webgl.mjs`
- `fachada-1/scripts/verificar-tienda.mjs`
- `fachada-1/scripts/verificar-seguridad.mjs`
- `fachada-1/scripts/verificar-asientos-webgl.mjs`
- `.github/workflows/compilar-apoyo.yml`
- `.github/workflows/asientos-prueba.yml`
- `.github/workflows/webgl-prueba.yml`
- `fachada-1/FASES_16_29_IMPLEMENTACION.md`

### Archivos y datos protegidos

No se modificaron las tablas ni los scripts de instalación MySQL, la configuración privada de conexión, ni las páginas principales y visores enumerados en la sección 20. Tampoco se alteraron las geometrías arquitectónicas protegidas del campus.

### Actualización segura

Desde una copia de trabajo del repositorio:

```bash
git fetch origin
git switch apoyo
git pull --ff-only origin apoyo
cd fachada-1
npm ci
npm run check
npm run build
```

En Windows/Laragon, ejecuta los comandos desde la carpeta `fachada-1` de tu copia del repositorio. Antes de reemplazar archivos en una instalación existente, realiza una copia de seguridad de la carpeta y de la base de datos. No ejecutes instalaciones SQL completas sobre una base ya existente.

### Reversión

Los cambios están aislados en `apoyo`. Para volver a la versión anterior, conserva la rama y usa un commit estable anterior o revierte los commits correspondientes con `git revert`. No uses `git reset --hard`, no borres ramas y no hagas force push.

### Limitaciones pendientes

La revisión de código y las pruebas funcionales aisladas no equivalen a una compilación completa ni a una sesión de juego real. La confirmación final requiere ejecutar los comandos y pruebas WebGL indicados, verificar el resultado de GitHub Actions y hacer las pruebas manuales de red, colisiones, guardado y rendimiento.