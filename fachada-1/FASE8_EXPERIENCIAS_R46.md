# Fase 8 · Arcade R46

Se amplía el Arcade R10 existente. Entrada desde F2 o Tablet ETI → Experiencias y minijuegos (M). La página es independiente y regresa al acceso habitual del modo de origen, no a la posición exacta en el campus. Conserva las escenas originales del campus, física, reserva, perfiles y red R45; salir del campus usa sus manejadores pagehide existentes.

- Sky Obby: 9 checkpoints ordenados, 3 dificultades, obstáculos móviles, salto, caídas y retorno a checkpoint, clasificación local/sala. En sala espera confirmación del checkpoint para el siguiente salto; el servidor valida muestras y secuencia, no simula toda la física. 
- Crystal Lab: cristales renovables, capacidad 5 + 3 por mejora, intercambio, 5 mejoras, cristales especiales desbloqueables, misión de 12 vendidos y herramienta >=1, progreso local guardado.
- Neon City: ciudad independiente de R10, 4 edificios, vehículo, guía NPC con orientación, actividades de biblioteca/taller, visita y resultado; chat general y otros jugadores en sala. No hay inventario ni voz R45 compartidos con Arcade.
- Velocity Circuit: dos vueltas, salida sincronizada, puertas ordenadas, clasificación por tiempo y puertas, práctica individual, circuito bloqueado en cliente; servidor valida corredor, segmentos, velocidad, salida y discontinuidades. No es física autoritativa ni antitrampas infalible.
- Tech Quest: seis tareas de entrada libre verificadas localmente (algoritmo, SELECT Oracle, HTML, FCFS, IPv4 y depuración); entorno terminal simulado sin ejecución de código. 
- Resultados, reinicio por nueva sesión, salir al selector y volver al campus, cancelación de polling y liberación de recursos 3D. Recompensas locales separadas del saldo de campus. En competitivo sólo se otorga al recibir resultado/recibo del servidor; deduplicación local no equivale a economía segura frente a manipulación de localStorage. La sala mantiene el mecanismo HTTP con archivo bloqueado de R10; las clasificaciones caducan y no son un torneo persistente. Los nombres son nombres de Arcade, no identidad autenticada de R45.
- Pruebas JS/PHP de reglas y compilación; comprobaciones reales adicionales se documentan en el workflow. No se afirma prueba en equipos LAN físicos ni partida completa WebGL si no existe evidencia.

## Ensayos reproducibles
Workflow arcade-r46.yml: PHP valida reglas; prueba de dos clientes HTTP recorriendo dos vueltas por muestras, tercero inválido, OBBY por muestras, chat social; Chromium comprueba entrada y salida de cuatro escenarios, interacción de recogida/intercambio y guía, y las seis soluciones de Tech Quest mediante la UI. Los artefactos contienen evidencia sólo si se generan. El script no controla todo el ciclo visual de OBBY, simulador, ciudad ni carrera: las reglas y ciclos completos de esos modos requieren ensayo manual de jugabilidad.

Corrección de cierre: la ronda conserva resultados al menos 20 segundos después del último participante que termine o sea invalidado. Se comprueba estabilidad del recibo en una consulta posterior. La primera prueba HTTP encontró un reinicio prematuro de ronda; la prueba WebGL anterior pasó los cinco accesos/salidas y Tech Quest completo.
