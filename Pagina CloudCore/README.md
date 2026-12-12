# CloudCore

Sitio del estudio independiente CloudCore: eventos de Minecraft, desarrollo de plugins, mecánicas y soporte técnico. Incluye servicios, equipo, galería y contacto por Discord.

## Desarrollo local

Requiere Python 3.10 o posterior. En PowerShell, desde la carpeta del proyecto:

```powershell
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install Flask==3.1.3
.\.venv\Scripts\python.exe -m flask --app app run --debug
```

Abre [CloudCore local](http://127.0.0.1:5000/). La interfaz está en `templates/index.html`; `DESIGN.md` documenta el diseño. Los recursos públicos están en `static/images/`.

## Publicación con GitHub Pages

La web actual no necesita procesar formularios ni guardar datos en el servidor: el contacto se realiza mediante enlaces a Discord. GitHub Pages puede servir una exportación estática de esta interfaz. Flask sigue funcionando sin cambios para el desarrollo local; no se ejecuta un servidor Python en Pages.

El script de exportación renderiza la ruta `/` con Flask, convierte las rutas `/static/` en rutas relativas y copia únicamente los recursos públicos utilizados. Esto permite alojar el sitio en la raíz o en el subdirectorio de un repositorio sin perder imágenes ni skins. No incluye `.venv`, configuración privada, respaldos ni el código del backend en el artefacto publicado.

Para generar y revisar la versión estática:

```powershell
.\.venv\Scripts\python.exe scripts/export_static.py
.\.venv\Scripts\python.exe -m http.server 8000 --bind 127.0.0.1 --directory dist
```

Abre [la vista estática local](http://127.0.0.1:8000/). `dist/` es una carpeta generada y no se debe añadir al repositorio. Si contiene archivos ajenos a la exportación, el script se detiene para evitar publicarlos por accidente.

En el repositorio de GitHub, selecciona **Settings → Pages → Build and deployment → Source → GitHub Actions**. El flujo `Publish CloudCore` exporta y publica la web al subir cambios a la rama predeterminada `main` o `master`. También puede ejecutarse desde **Actions → Publish CloudCore → Run workflow**. La dirección pública aparecerá al completar el despliegue.

Si en el futuro se añaden cuentas, formularios que almacenen datos u otras rutas dinámicas, esas funciones necesitarán un alojamiento que ejecute Flask; la exportación actual publica únicamente la página de presentación.

Referencia: [GitHub Pages con flujos de trabajo personalizados](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages).
