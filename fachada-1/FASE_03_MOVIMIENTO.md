# SENATI WORLD — Fase 3: movimiento, física y cámara

## Alcance implementado
- Se conserva intacto src/movement-core.js, incluido su hash de integridad.
- Un adaptador independiente gamepadMovementVector combina teclado y entrada analógica sin exceder la velocidad diagonal.
- gamepad-controls.js detecta mandos compatibles con Gamepad API y admite conexión/desconexión en caliente.
- Zona muerta para evitar drift y suavizado del stick derecho para mirar.
- Integración en recorrido individual, recorrido del editor y multijugador.
- Teclado, ratón y controles táctiles continúan funcionando.
- No se modifican gravedad, cápsulas, velocidades físicas base, dimensiones del campus ni posiciones de asientos.

## Mapeo estándar
- Stick izquierdo: movimiento analógico.
- Stick derecho: cámara.
- A / Cruz: saltar o levantarse.
- B / Círculo: agacharse.
- X / Cuadrado: interactuar.
- Y / Triángulo: SENATI Phone / Tablet ETI.
- LB / L1: cambiar cámara.
- RB / R1: correr mientras se mantiene pulsado.
- Start / Options: menú de pausa.

## Validación
- scripts/verificar-gamepad.mjs prueba zona muerta, ejes, botones, flancos, desconexión y combinación teclado/mando.
- npm run check y npm run build.
- La comprobación física final debe realizarse con un mando USB o Bluetooth conectado.
