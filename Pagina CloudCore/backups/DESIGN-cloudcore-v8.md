# CloudCore — Hielo, código y Navidad, revisión 8

Fecha: 11 de diciembre de 2026.
Estado: implementado, documentado y comprobado en el servidor local.

La revisión mantiene la identidad turquesa, las capturas originales a color y los visores de skins. Refina la tipografía, añade superficies translúcidas, brillos y nieve discreta, limpia el contenido público y coloca al equipo antes del archivo visual.

Respaldos: `backups/index-cloudcore-v7.html` y `backups/DESIGN-cloudcore-v7.md`. La implementación se prepara con `backups/build-cloudcore-v8.py`; el archivo entregado sigue siendo `templates/index.html`, autocontenido en HTML, CSS y JavaScript.

## 1. Contenido público y posicionamiento

CloudCore es un estudio independiente que crea eventos propios de Minecraft y colabora con otros estudios. Ofrece plugins, configuración de servidores, mecánicas y soporte técnico. El contacto se realiza directamente por Discord.

El usuario confirmó experiencia en Permadeath SMP, survival y eventos de retos inspirados en Dedsafíos. Esa referencia describe un formato; no acredita participación, afiliación ni un proyecto oficial. Ambos owners tienen amplio conocimiento de plugins y nivel experto en comandos de Minecraft.

Icelay es el owner principal, responsable general de programación y diseño. Mqwtzz dirige logística, administración y comunicación del estudio. No se inventan clientes, testimonios, métricas, precios, plazos ni acreditaciones.

Se eliminan todos los marcadores de contenido pendiente, la ficha de intervención sin datos y las notas internas de validación. La FAQ ofrece respuestas concretas sobre compatibilidad, información necesaria, presupuesto, cobertura y cambios, sin compromisos comerciales no confirmados.

Las capturas se presentan como «Archivo visual», no como casos de clientes ni como prueba de autoría de mapas. Los títulos describen las escenas.

## 2. Color y legibilidad

Las muestras originales permanecen en `:root`. Se aclara el texto secundario y se añaden acentos ligados al hielo y los matices del logo:

| Variable | Color | Uso |
| --- | --- | --- |
| `--bg` | `#1B2A2F` | Fondo y texto sobre superficies claras |
| `--surface` | `#0A3D45` | Superficie turquesa |
| `--surface-raised` | `#243954` | Azul de paneles |
| `--ink` | `#F2F5F4` | Lectura principal |
| `--muted` | `#B1C9CB` | Lectura secundaria con mayor claridad |
| `--sage` | `#8FB8B0` | Muestra original de salvia |
| `--line` | `#365670` | Bordes y estructura |
| `--accent-secondary` | `#7CBAC4` | Indicadores |
| `--accent` | `#BAFCF7` | Acciones y foco |
| `--teal` | `#005F66` | Atmósfera turquesa |
| `--seafoam` | `#9ADEE0` | Hielo acuático |
| `--steel` | `#6297A8` | Apoyo estructural |
| `--blue` | `#4B758C` | Apoyo azul |
| `--ice-blue` | `#B2D5FF` | Titulares, iconos y partículas |
| `--lilac` | `#B5B4F1` | Detalles y brillos de hielo |
| `--warm` | `#F3D5A0` | Detalle navideño cálido |

El `theme-color` sigue siendo `#1B2A2F`. Los colores de imágenes, skins y Menace no se alteran. Los acentos claros llevan texto oscuro; el texto de lectura conserva superficies oscuras detrás.

## 3. Tipografía, iconos y composición

Space Grotesk sustituye a Anton en titulares y marca, con pesos 500–700, caja natural, interlineados cómodos y tamaños fluidos. Inter se utiliza para lectura, navegación y acciones. JetBrains Mono queda reservado a índices, etiquetas y notas breves. Las fuentes se cargan desde Google Fonts con `display=swap` y alternativas del sistema.

Se retiran el código de barras, las miras de registro y el marco técnico de líneas detrás de las skins. Los iconos SVG representan código, servidores, bloques, coordinación, equipo y archivo visual. Acompañan al texto, llevan `aria-hidden` y no reemplazan nombres accesibles.

La navegación recibe un panel translúcido con estado activo y foco visibles. Los títulos dejan de depender de mayúsculas monumentales; el contenido usa vocabulario de Minecraft sin simular telemetría ni fragmentos de programación.

## 4. Orden de lectura y backend

Orden de las secciones y navegación: Inicio, Servicios, Proceso, El estudio, Equipo, Galería, Preguntas y Contacto. «Galería» sigue apuntando a `#proyectos`; el equipo aparece antes de las seis capturas.

Se conservan `#inicio`, `#servicios`, `#proceso`, `#estudio`, `#equipo`, `#proyectos`, `#preguntas`, `#contacto` y el salto a `#contenido`. El nuevo canvas decorativo usa `#ambient-snow`.

`app.py`, la ruta `/`, las etiquetas Jinja, variables, bloques lógicos, atributos de formularios y rutas existentes deben permanecer intactos. Los seis `data-title` de galería se conservan. No se añaden endpoints ni bibliotecas JavaScript pesadas.

El panel Score / Alcance continúa eliminado por petición previa del usuario. Esta revisión no lo sustituye por otra calculadora ni modifica las cuentas de Minecraft o Discord.

## 5. Transparencia, desenfoque y Navidad

La navegación, servicios, proceso, estudio, equipo, contacto y FAQ utilizan fondos semitransparentes con bordes suaves. El sistema emplea `backdrop-filter` entre 16 y 22 px en paneles y etiquetas, con colores de fondo que mantienen la lectura cuando el filtro no está disponible.

Tres masas de color desenfocadas viven detrás del contenido, en un contenedor fijo recortado y sin eventos de puntero. Su blur es de 100 px en escritorio y 60 px en móvil. En el equipo, el brillo se dibuja con pseudoelementos; la geometría 3D de las skins no recibe filtros.

El tratamiento navideño es decorativo: insignia «Edición de Navidad», copo SVG, dorado suave y nieve fina. No anuncia un evento, una promoción ni una fecha comercial. El logo conserva la nube y el hielo existentes.

Los botones incluyen un brillo breve al pasar el mouse. Las fotografías y el texto en reposo permanecen nítidos. El fondo de la vista ampliada recibe blur de 18 px, sin aplicarlo a la imagen.

## 6. Servicios y proceso

Las cuatro filas desplegables mantienen los IDs, botones, `aria-expanded`, `aria-controls` y contenido fuera del foco cuando están cerradas. Puede existir una fila abierta o ninguna. Sin JavaScript, las fichas siguen disponibles.

Los terminales con pseudocódigo se sustituyen por fichas de definición del encargo:

| Servicio | Detalles tratados |
| --- | --- |
| Plugins | Funciones, integración, ajustes y entrega |
| Servidores | Entorno, plugins, accesos y preparación |
| Mecánicas y comandos | Partida, reglas, control y pruebas |
| Soporte | Cobertura, coordinación, incidencias y seguimiento |

Estos detalles describen qué se acuerda por proyecto; no representan entregas pasadas ni contratos existentes. Se conservan problema, trabajo incluido y objetivo del servicio. No se muestran porcentajes de rendimiento ni indicadores vacíos.

El proceso se presenta en cuatro paneles: diseño de la partida, preparación del servidor, pruebas y coordinación del evento. Se adapta de cuatro a dos y una columna según el ancho disponible.

## 7. Equipo y recursos originales

Los visores de Icelay y Mqwtzz siguen usando modelos CSS 3D `slim`, brazos de tres píxeles, overlays y texturas locales de 64 × 64. La capa Menace de 64 × 32 se aplica a ambos únicamente en la presentación de la web.

Se mantienen seguimiento del ratón, giro por arrastre, inclinación limitada, captura y cancelación del puntero. El gesto vertical táctil conserva el scroll nativo mediante `touch-action: pan-y`. Las flechas, Home y los botones «Ver capa» / «Ver frente» permiten control alternativo. Pausa y reducción de movimiento desactivan el seguimiento decorativo sin bloquear el giro manual.

Los archivos originales están en `static/images/team/`. `sources.json` registra UUID, perfil, modelo, URL, dimensiones, SHA-256 y consulta. Son copias de las texturas públicas de Mojang, no una sincronización automática. Los perfiles son [iCelaay](https://es.namemc.com/profile/iCelaay.1) y [mqwtzz](https://es.namemc.com/profile/mqwtzz.1).

La identidad de Menace se contrastó con [Minecraft Wiki](https://minecraft.wiki/w/Menace_Cape) y [MCProfiles](https://mcprofiles.me/capes/official/menace). Mostrarla no acredita propiedad de la capa ni cambia la capa equipada en ninguna cuenta. Si falla una textura, siguen disponibles nombre y enlace del perfil.

## 8. Archivo visual

Las seis capturas mantienen color, resolución original y relación de aspecto. Los recursos son `galeria-vitrales.png`, `sala-prismarina.png`, `escena-personajes.png`, `fortaleza-exterior.png`, `caverna-cian.png` y `arena-interior.png`.

La primera y última imagen ocupan el ancho completo; las intermedias forman dos columnas en escritorio y una en móvil. Las dimensiones originales van de 1149 × 641 a 1920 × 1080. La vista ampliada conserva ajuste `contain`, navegación, Escape y retorno del foco.

## 9. Movimiento y partículas

La estela `#cursor-trail` interpola cada cuatro píxeles: hasta 144 partículas, 24 puntos pendientes y 64 emisiones por cuadro, con hasta 60 dibujos por segundo y DPR máximo de 1.5. Conserva el cursor y se limpia con arrastre, teclado, scroll, pérdida de foco, salida o pestaña oculta. Solo funciona con ratón y puntero fino; termina al desaparecer las partículas.

`#ambient-snow` contiene 32 partículas en escritorio y 16 por debajo de 700 px. Se dibuja hasta 30 veces por segundo, con partículas pequeñas y cruces ocasionales, opacidad baja y sin filtros de canvas. Se detiene al pausar, perder foco u ocultar la pestaña y se reanuda al volver cuando corresponde.

Ambos canvases son decorativos, con `aria-hidden` y `pointer-events: none`. El control global y `prefers-reduced-motion` gobiernan nieve, estela y animaciones decorativas. Una pausa manual se respeta.

Las entradas de sección se disparan una vez por `IntersectionObserver`. Los titulares tienen una entrada breve de desplazamiento y blur de 2 px que termina en cero. Sin JavaScript el contenido permanece visible. Las animaciones de fondo y entradas se desactivan con reducción de movimiento o pausa.

## 10. Contacto y validación

Destinos confirmados: [Discord del estudio](https://discord.gg/vZCk9dtVU), [Mqwtzz](https://discord.com/users/823903743342542889) e [Icelay](https://discord.com/users/1286861972205207584). Los enlaces externos conservan `noopener noreferrer`.

Comprobaciones de esta revisión realizadas el 11 de diciembre de 2026:

- Flask responde HTTP 200 en `/` y los diez recursos de imagen. `app.py` conserva el SHA-256 `ea144b52274a9a81b4e4d5e585b3568022c9d5a75312dcbaeaefc4e3ee211543`.
- Se conservan los 41 IDs previos y se añade `ambient-snow`: 42 IDs únicos. Referencias ARIA, anclajes, seis `data-title` y etiquetas Jinja comprobados. El orden del DOM y la navegación sitúan el equipo antes de la galería.
- Sin marcadores de contenido pendiente, pseudocódigo, códigos de barras, fichas de proyectos sin datos ni calculadora. Hay cuatro fichas de detalles del encargo y un único H1.
- Los tres scripts integrados pasan el análisis de sintaxis; el navegador no registró errores de JavaScript durante las comprobaciones.
- Inspeccionadas portada, fuentes, fichas y skins en escritorio; vistas de 320 y 768 píxeles sin desbordamiento horizontal. El `backdrop-filter` de navegación y tarjetas es de 22 px; las seis capturas mantienen `filter: none` y ajuste `contain`.
- Acordeón probado con clic y teclado. FAQ de presupuesto abre el texto público. Galería abre el original de 1366 px y cierra con Escape.
- Arrastre real del visor de Icelay: de −27° a 141°, con capa Menace y estado posterior correcto. Los dos modelos mantienen 78 caras texturizadas.
- Pausa global verificada: ambos canvases ocultos y animación del fondo detenida; el control permite reanudar. La nieve decorativa se observó en pantalla.
- Las pruebas aisladas del movimiento verifican cantidades, límites, pausa, visibilidad, limpieza al arrastrar e inactividad. No se realizó una medición de FPS en dispositivos de gama baja ni una auditoría completa de accesibilidad; los casos táctiles y de reducción de movimiento se cubren mediante pruebas aisladas, no hardware físico.
