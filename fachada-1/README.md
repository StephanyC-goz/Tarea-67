# SENATI WORLD · rama jose

Proyecto educativo 3D con Three.js/Vite, PHP y MySQL. Esta guía corresponde únicamente a la rama `jose`.

## Ejecutar en Laragon (Windows)

### 1. Descargar el proyecto

Descarga el ZIP de la rama `jose`:

https://github.com/StephanyC-goz/Tarea-67/archive/refs/heads/jose.zip

Extrae el contenido y coloca la carpeta `fachada-1` dentro de:

```
C:\laragon\www\SENATI-JOSE\fachada-1
```

Comprueba que exista este archivo:

```
C:\laragon\www\SENATI-JOSE\fachada-1\index.php
```

También puedes clonar exclusivamente esta rama si ya tienes Git:

```powershell
cd C:\laragon\www
git clone --branch jose --single-branch https://github.com/StephanyC-goz/Tarea-67.git SENATI-JOSE
```

### 2. Iniciar Laragon

Abre Laragon y pulsa **Start All**. Deben quedar iniciados Apache y MySQL.

Se recomienda PHP 8.1 o superior y la extensión `pdo_mysql` habilitada.

### 3. Crear las bases de datos

1. Abre phpMyAdmin desde el menú de Laragon (o entra a `http://localhost/phpmyadmin`).
2. Selecciona **Importar**.
3. Elige el archivo `C:\laragon\www\SENATI-JOSE\fachada-1\database\INSTALAR_TODO.sql`.
4. Ejecuta la importación.

El script crea las bases `aula3d` y `senati_world), con sus tablas iniciales. Haz esto en una instalación nueva. Si ya tienes datos del proyecto, no borres las bases ni las tablas.

La conexión predeterminada usa MySQL en `127.0.0.1:3306), usuario `root` y contraseña vacía. Si tu Laragon usa otras credenciales, hay que ajustar la configuración PHP correspondiente.

### 4. Crear tu cuenta administradora

Abre:

```
http://localhost/SENATI-JOSE/fachada-1/registro.php
```

En una base nueva, **la primera cuenta registrada desde la misma computadora del servidor** recibe automáticamente el rol de administrador. Usa una contraseña de al menos 10 caracteres.

Las cuentas posteriores de alumno o visitante quedan pendientes de aprobación. No uses contraseñas de SINFO ni de otros servicios.

### 5. Abrir el proyecto

Con la carpeta anterior, estas son las direcciones:

- Registro: http://localhost/SENATI-JOSE/fachada-1/registro.php
- Inicio de sesión: http://localhost/SENATI-JOSE/fachada-1/login.php
- Editor 3D (administrador): http://localhost/SENATI-JOSE/fachada-1/index.php
- Recorrido individual como visitante: http://localhost/SENATI-JOSE/fachada-1/recorrer.php?guest=1
- Multijugador como visitante: http://localhost/SENATI-JOSE/fachada-1/multiplayer-valery.php?guest=1
- Simulador: http://localhost/SENATI-JOSE/fachada-1/simulador.php

Si Apache utiliza otro puerto, reemplaza `localhost` por `localhost:PUERTO`.

## ¿Necesito Node.js?

Para **ejecutar y jugar**, no. El repositorio ya incluye el frontend compilado en `public/assets/`.

Solo necesitas Node.js LTS si vas a modificar el código fuente de `src/` y volver a compilar. Desde la carpeta `fachada-1` ejecuta:

```powershell
npm ci
npm run build
```

Para correr las comprobaciones de JavaScript:

```powershell
npm run check
```

Si la página indica que faltan archivos compilados, verifica primero que se haya extraído toda la carpeta `fachada-1`. Si realmente faltan, instala Node.js LTS y ejecuta los comandos anteriores.

## Diagnóstico

Después de crear la cuenta administradora, abre:

http://localhost/SENATI-JOSE/fachada-1/diagnostico.php

Comprueba PHP, PDO MySQL, los archivos compilados y la conexión con las tablas.

## Controles del recorrido

- **WASD:** caminar.
- **Shift:** correr.
- **Espacio:** saltar.
- **C / Ctrl:** agacharse.
- **V:** cambiar cámara.
- **E:** interactuar.
- **H:** teléfono.
- **T:** chat.
- **B:** voz.
- **N:** efectos sonoros.
- **Q:** cerrar menú.

La maqueta es un proyecto académico y no representa un plano constructivo ni una ruta de evacuación certificada. No expongas la instalación local a Internet sin una revisión de seguridad.
