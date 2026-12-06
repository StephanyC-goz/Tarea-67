# SENATI WORLD R10 — Arcade
Abre arcade.html desde Laragon, en la misma carpeta fachada-1. Usa la IP y el puerto de Apache para compartir la sala. No requiere otra compilación si los assets públicos existentes están presentes. Las cuatro experiencias se mantienen independientes del campus.
- Sky Obby: 9 plataformas, obstáculos móviles, checkpoints, caídas y tiempos de sala.
- Crystal Lab: 16 cristales renovables, recompensas, mejoras y misiones.
- Neon City: cuatro edificios accesibles con biblioteca, reto, cafetería, taller y paneles de reunión, ciudad low-poly, vehículo y chat LAN.
- Velocity Circuit: dos vueltas, seis puertas, salida sincronizada y clasificación LAN.
Los créditos y XP del arcade son locales, separados del campus. El servidor PHP usa un archivo temporal bloqueado por sala y caduca presencias; no modifica MySQL. La sincronización de posiciones es de demostración, no cuenta con antitrampas competitivo. El chat tiene filtro básico; no es un servicio público moderado. El modo offline permite práctica, no clasificación compartida.
Pruebas: npm run check incluye verificar-r10.mjs.