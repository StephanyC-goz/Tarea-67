# SENATI WORLD · V22

La rama principal `main` contiene el proyecto actualizado de `prueba`: arquitectura V22, salida corregida, mejoras gráficas, interacciones, actividades educativas y multijugador. El proyecto está en [fachada-1/](fachada-1/).

## Abrir en Laragon

Si no tienes una copia de main:

```cmd
cd C:\laragon\www
git clone -b main https://github.com/StephanyC-goz/Tarea-67.git Tarea-67
```

Inicia Apache y MySQL. Abre:
- http://localhost/Tarea-67/ — acceso principal a SENATI WORLD (inicio de sesión).
- http://localhost/Tarea-67/fachada-1/FACHADA_EXTERIOR.html — visor exterior independiente.
- http://localhost/Tarea-67/fachada-1/login.php — inicio de sesión.
- http://localhost/Tarea-67/fachada-1/recorrer.php?guest=1 — recorrido individual.
- http://localhost/Tarea-67/fachada-1/multiplayer-valery.php — multijugador.
- http://localhost/Tarea-67/fachada-1/VISTA_DIMENSIONES.html — visor de dimensiones.

Para instalaciones nuevas, importa `fachada-1/database/INSTALAR_TODO.sql`. Si ya existe la base `aula3d`, conserva tus cuentas y escenarios; no la borres ni reimportes. Los recursos 3D están compilados.

## Actualizar una copia de main

```cmd
cd C:\laragon\www\Tarea-67
git pull --ff-only origin main
```

Recarga con Ctrl+F5. Si instalaste el proyecto en otra carpeta, adapta las rutas. Consulta [la documentación técnica](fachada-1/README.md) (sus ejemplos de desarrollo corresponden a la rama prueba).

Las ramas de Keniber y prueba se conservan. La arquitectura es una reconstrucción educativa, no un plano constructivo ni de evacuación certificado.
