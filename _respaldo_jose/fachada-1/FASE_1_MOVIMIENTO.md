# SENATI WORLD · Fase 1

Cambios exclusivos del recorrido y avatar; la arquitectura, interiores, dimensiones y modelo de la pirámide se mantienen intactos respecto a la rama prueba.

- Individual: WASD, Shift, Espacio (salto con gravedad), C/Ctrl (agacharse), V (primera/tercera persona), rueda (distancia), E/F (interacciones existentes).
- Multijugador: se conserva el avatar personalizado, se mejora la integración del salto y las colisiones mediante subpasos y se añade Ctrl como alternativa a C. Los controles y gestos previos se conservan.
- La cámara de tercera persona del recorrido individual no modifica la posición lógica del jugador y se acerca cuando encuentra un obstáculo. El salto no permite pasar a través de muros ni superar la altura del techo.
- Pruebas: `node scripts/verificar-movimiento.mjs`, `npm run build`. Probar ambas cámaras, saltos, esquinas, ascensor, sentarse, cambios de piso y LAN manualmente.

La rama prueba de GitHub parte del ZIP V4 original; no contiene las actualizaciones arquitectónicas distribuidas localmente como ZIP V17–V20. No se sustituyen esos modelos en esta fase.

## Recorrido integrado del editor

La opción Recorrer del editor usa también salto con gravedad, agachado, cambio de cámara V, avatar animado, zoom con rueda y subpasos de colisión. El avatar temporal no forma parte del escenario guardado. Esc restaura la vista de construcción. Validar visualmente el recorrido y los otros dos modos después de compilar.

## Corrección de controles

Se usa una entrada física compartida, movimiento relativo a la cámara, aceleración en coordenadas mundiales, colisión independiente por eje en editor, selección de escaleras/ascensores por planta y limpieza de teclas al perder foco. Pruebas de regresión en scripts/verificar-movimiento.mjs. La comprobación interactiva WebGL sigue siendo necesaria.
