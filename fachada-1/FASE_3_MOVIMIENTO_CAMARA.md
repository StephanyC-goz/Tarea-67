# Fase 3 — movimiento y cámara
Respaldo íntegro: commit 64b88609885433e365f66b0614dceccfe3ab1428 de fase-2-avatares. Todos los originales permanecen recuperables. Comparar en fase con git diff 64b88609885433e365f66b0614dceccfe3ab1428 HEAD. Restaurar un archivo en fase: git restore --source=64b88609885433e365f66b0614dceccfe3ab1428 -- ruta. No usar force-push.

- No se cambian GRAVITY, advanceJump, sweepAxes, movementVector, velocidades, límites ni contratos físicos.
- V conserva las cámaras anteriores; O activa órbita; P activa/sale de foto y recupera la orientación. Zoom progresivo, sensibilidad, mezcla visual de marcha/carrera y aterrizaje.
- Mando estándar opcional: stick izquierdo/cruceta movimiento; derecho mirar; LB correr; A saltar; B agacharse; X interactuar; Y cámara. Debe soltarse tras menú o desconexión.
- Táctil: joystick y botones originales, añadidos agachar, órbita y foto.
- Multijugador importa fuentes; individual requiere npm run build en fachada-1 para regenerar public/assets/recorrer.js (npm install solo si faltan dependencias).
- Pruebas: npm run check:fase3 y npm run check. Pendiente validación manual Laragon: escaleras interiores/exteriores, ascensores, puertas, asientos/PC, dos clientes LAN, paredes/techos, V/O/P, movimiento al abrir menús, mando y táctil reales.
