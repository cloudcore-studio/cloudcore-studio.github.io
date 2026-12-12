# CloudCore

Sitio del estudio independiente CloudCore: eventos de Minecraft, desarrollo de plugins, mecánicas y soporte técnico. Incluye servicios, equipo, galería y contacto por Discord.

Dirección de publicación: [CloudCore](https://mqwtzzx.github.io/Page-CloudCore/). Repositorio: [mqwtzzx/Page-CloudCore](https://github.com/mqwtzzx/Page-CloudCore).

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

La fuente de Pages es **Deploy from a branch → gh-pages → / (root)**. Esa rama contiene únicamente la exportación pública. La rama principal conserva el código en `Pagina CloudCore/` y el historial previo del repositorio.

Para publicar una actualización, instala GitHub CLI y autentica la cuenta con acceso al repositorio. Desde esta carpeta ejecuta:

```powershell
gh auth login
.\.venv\Scripts\python.exe scripts/publish_pages.py
```

El script genera `dist/`, actualiza los archivos del proyecto en la rama principal y publica la exportación en `gh-pages`. Reutiliza imágenes idénticas, no hace pushes forzados y no sube nuevos respaldos, entornos virtuales ni configuración privada. No requiere un workflow personalizado. Cada publicación debe comprobarse en **Settings → Pages** o **Actions** hasta que termine el despliegue.

Si en el futuro se añaden cuentas, formularios que almacenen datos u otras rutas dinámicas, esas funciones necesitarán un alojamiento que ejecute Flask; la exportación actual publica únicamente la página de presentación.

Referencia: [Configurar la fuente de publicación de GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).
