# SENATI WORLD — Fase 5: coherencia de ocho plantas

## Objetivo

Alinear la cantidad de pisos que muestran y aceptan el editor, el simulador, el recorrido individual y el multijugador. La plantilla principal de la Pirámide SENATI queda configurada en ocho plantas.

## Cambios

- Límite compartido en JavaScript: mínimo de 3 y máximo de 8 plantas.
- La plantilla nueva del editor crea 8 plantas y permite agregar o retirar niveles sin exceder el máximo.
- Los escenarios guardados conservan la cantidad que ya tenían; los escenarios antiguos de 6 plantas no se convierten silenciosamente en 8.
- El recorrido individual y el simulador usan la cantidad guardada, con 8 como valor predeterminado.
- El servidor multijugador acepta pisos 1–8, valida asientos por planta y permite solicitar ascensores hasta el octavo piso.
- La pantalla de multijugador muestra los ocho pisos.
- La navegación vertical del multijugador también admite los ocho pisos; la regresión del antiguo límite de seis se documenta en la Fase 6.
- Se añadió `scripts/verificar-ocho-pisos.mjs` a `npm run check`.

## Arquitectura conservada

No se modificaron los módulos arquitectónicos protegidos por la auditoría. El generador existente ya recibe el número de plantas como parámetro: crea una planta y sus muros por cada nivel, conecta las dos escaleras y los dos ascensores entre niveles, y conserva el hueco central del atrio en las losas superiores.

Las plantas superiores reutilizan la distribución modular de aulas disponible. La maqueta sigue siendo conceptual: una altura de referencia de 3.8 m por planta produce 30.4 m para ocho plantas, pero no representa cotas oficiales ni certifica estructura, evacuación o accesibilidad.

## Validación

- `node scripts/verificar-ocho-pisos.mjs`
- `npm run check`
- `npm run build`
- Prueba manual en Laragon: recorrer los pisos 1 y 8, usar ambos ascensores, subir por las dos escaleras y comprobar la continuidad del atrio.
- Prueba LAN: comprobar que un segundo jugador puede entrar y verse en el piso 8.

La prueba automatizada comprueba los límites y la construcción de ocho plantas con dos escaleras y dos ascensores. La validación visual y la prueba LAN real siguen requiriendo ejecutar el proyecto en Laragon.
