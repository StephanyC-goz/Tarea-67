# SENATI WORLD — Fase 2: avatares y animaciones

## Alcance implementado

- Nuevo rig procedural compartido para el recorrido individual y el recorrido del editor.
- Cabeza con ojos, iris, pupilas, cejas, nariz y expresiones.
- Peinados corto, degradado, militar, puntas, largo y coleta.
- Personalización de tono de piel, cabello, ojos, ropa, pantalón, calzado y altura.
- Animaciones de reposo, caminar, correr, salto, saludo, aplauso y baile.
- El rig conserva los cuatro pivotes de extremidades y el adaptador de piernas sentadas existente.
- Nuevo editor 3D con rotación mediante arrastre, zoom con rueda, vista previa de animaciones, guardar, restablecer y volver al juego.
- Perfil guardado localmente en el navegador mediante la clave senati-avatar-profile-v1.
- El multijugador conserva su editor de avatar avanzado y su persistencia de perfil MySQL; no se reemplaza ni se migra.

## Acceso

En recorrido individual o en el recorrido del editor: abrir el HUD con K, entrar en Personalización y pulsar A para abrir el Editor 3D de avatar. Guardar los cambios y volver al juego.

## Integridad y compatibilidad

El avatar es una capa visual independiente. No modifica cápsulas de colisión, altura de cámara, gravedad, velocidades, posiciones de asientos, muebles, dimensiones ni archivos arquitectónicos protegidos.

Los accesorios comprados siguen utilizando el módulo de tienda existente y se añaden al cuerpo del avatar. El editor 3D local no modifica el perfil de multijugador ni escribe en MySQL.

## Validación

- scripts/verificar-avatar.mjs: normalización de perfiles, rig, materiales y animaciones.
- scripts/verificar-avatar-webgl.mjs: editor WebGL, guardado local y carga del perfil en recorrido individual.
- npm run check y npm run build.
- Pruebas de regresión de movimiento, interacción, asientos, gráficos y archivos arquitectónicos protegidos.
