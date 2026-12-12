# CloudCore — Hielo, código y Navidad, revisión 15

Fecha: 12 de diciembre de 2026.
Estado: implementado, publicado y verificado en https://mqwtzzx.github.io/Page-CloudCore/.

La revisión unifica las transiciones de Servicios, Equipo y Preguntas frecuentes. Conserva el contenido, los modelos, los efectos y el backend; añade una exportación estática y un flujo de publicación para GitHub Pages.

Respaldos previos a esta revisión: `backups/index-cloudcore-v14.html` y `backups/DESIGN-cloudcore-v14.md`. La implementación vigente es `templates/index.html`, autocontenida en HTML, CSS y JavaScript. Los scripts de versiones anteriores en `backups/` son históricos y no se publican.

## 1. Contenido público y posicionamiento

CloudCore es un estudio independiente que crea eventos propios de Minecraft y colabora con otros estudios. Ofrece plugins, configuración de servidores, mecánicas y soporte técnico. El contacto se realiza directamente por Discord.

Los formatos se presentan por separado: Permadeath, SMP, Survival y retos o eventos inspirados en Dedsafíos. Esa última referencia describe un formato; no acredita participación, afiliación ni un proyecto oficial. Ambos owners conocen plugins, comandos y moderación, y tienen nivel avanzado de construcción.

Icelay es el owner principal, responsable de programación y diseño: desarrolla plugins completos a medida, mecánicas, pistas y recorridos de gameplay, dungeons y escenarios. Mqwtzz dirige logística, administración y comunicación, con experiencia en comandos, moderación, configuración y uso de plugins, construcción y procesos administrativos de eventos. No se le atribuye programación. No se inventan clientes, testimonios, métricas, precios, plazos ni acreditaciones.

Lema de portada: «Construimos mundos para jugar juntos». El primer párrafo explica cómo el estudio combina plugins, comandos, construcción y organización para crear eventos. El segundo expresa la intención de reunir jugadores y equipos colaboradores. La misión y la visión quedan implícitas en estos textos, sin encabezados de esos nombres; el segundo tiene una línea lateral de hielo. Se mantiene un único H1.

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

El `theme-color` sigue siendo `#1B2A2F`. Los colores de imágenes, skins y capas originales no se alteran. Los acentos claros llevan texto oscuro; el texto de lectura conserva superficies oscuras detrás.

## 3. Tipografía, iconos y composición

Space Grotesk sustituye a Anton en titulares y marca, con pesos 500–700, caja natural, interlineados cómodos y tamaños fluidos. Inter se utiliza para lectura, navegación y acciones. JetBrains Mono queda reservado a índices, etiquetas y notas breves. Las fuentes se cargan desde Google Fonts con `display=swap` y alternativas del sistema.

Se retiran el código de barras, las miras de registro y el marco técnico de líneas detrás de las skins. Los iconos SVG representan código, servidores, bloques, coordinación, equipo y archivo visual. Acompañan al texto, llevan `aria-hidden` y no reemplazan nombres accesibles.

La navegación recibe un panel translúcido con estado activo y foco visibles. Los títulos dejan de depender de mayúsculas monumentales; el contenido usa vocabulario de Minecraft sin simular telemetría ni fragmentos de programación.

Se eliminan las siete etiquetas numeradas sobre los títulos de sección, la franja de metadatos del hero y «Creado por CloudCore» sobre el bloque de eventos propios. Los encabezados conservan su jerarquía semántica y las secciones sus IDs. Se mantienen los roles del equipo, los pasos del proceso y las etiquetas que aportan información concreta.

Hasta 760 px, la cabecera se reduce a una fila de 68 px con la marca y el botón «Menú» / «Cerrar», de al menos 44 px de alto. El subtítulo de marca y la insignia estacional se ocultan en esa fila para dejar espacio; nieve y detalles navideños permanecen en la página. Las ocho secciones aparecen en dos columnas dentro de un panel de hielo con blur de 8 px. El panel se superpone a la portada sin desplazar las anclas: solo anima opacidad y traslación durante 180–280 ms. Su altura máxima permite desplazamiento interno en orientación horizontal.

El botón utiliza `aria-expanded` y `aria-controls="primary-navigation"`. El menú conserva navegación semántica normal, sin roles de aplicación ni foco atrapado. Cerrado queda `inert` y fuera del árbol accesible; Escape cierra y devuelve el foco al botón. Elegir una sección cierra y enfoca su destino, conservando el ancla nativa y el desplazamiento suave. Tocar fuera o salir con Tab también cierra. Al pasar a escritorio se retiran los estados ocultos y el foco se mantiene en un control visible. Sin JavaScript los enlaces permanecen disponibles. `prefers-reduced-motion` elimina las transiciones.

Con mouse o puntero fino, los botones crecen hasta 1,045 y los enlaces del menú hasta 1,035; el foco de teclado ofrece el mismo énfasis. Los títulos crecen hasta 1,025 cuando el puntero entra en su área cercana, con color de hielo y brillo sutil. En Servicios se amplía solo el nombre y se ilumina el borde de la fila, evitando recortar el botón. Se usa la propiedad `scale` independiente de las animaciones de entrada, sin listeners continuos ni cambios de layout. En pantallas táctiles no se activa hover; con movimiento reducido se conserva el resaltado sin ampliación.

Los párrafos visibles del contenido principal y las descripciones `dd` amplían su escala hasta 1,015 al pasar el mouse y aclaran el color a `--ink`. La transición dura 280 ms para escala y 220 ms para color, con origen a la izquierda. No cambia el salto de línea ni la altura de las tarjetas. Se excluyen las ayudas para lectores de pantalla y los estados de carga. Solo se activa con hover y puntero fino; la preferencia de movimiento reducido elimina la escala y las transiciones.

## 4. Orden de lectura y backend

Orden de las secciones y navegación: Inicio, Servicios, Proceso, El estudio, Equipo, Galería, Preguntas y Contacto. «Galería» sigue apuntando a `#proyectos`; el equipo aparece antes de las seis capturas.

Se conservan `#inicio`, `#servicios`, `#proceso`, `#estudio`, `#equipo`, `#proyectos`, `#preguntas`, `#contacto` y el salto a `#contenido`. El nuevo canvas decorativo usa `#ambient-snow`.

`app.py`, la ruta `/`, las etiquetas Jinja, variables, bloques lógicos, atributos de formularios y rutas existentes deben permanecer intactos. Los seis `data-title` de galería se conservan. No se añaden endpoints ni bibliotecas JavaScript pesadas.

El panel Score / Alcance continúa eliminado por petición previa del usuario. Esta revisión no lo sustituye por otra calculadora ni modifica las cuentas de Minecraft o Discord.

## 5. Transparencia, desenfoque y Navidad

La navegación, servicios, proceso, estudio, equipo, contacto y FAQ conservan fondos semitransparentes con bordes suaves. `--panel-blur` limita el desenfoque a 14 px en escritorio y 8 px por debajo de 700 px o con puntero táctil. En móvil, la superficie es ligeramente más opaca para conservar el contraste. Las fichas internas, marcos de fotografías y botones secundarios no repiten un filtro sobre el de su contenedor.

La atmósfera de color se dibuja como un fondo radial estático. Sustituye las tres superficies animadas con blur de 100/60 px, preservando los matices sin desplazar grandes capas filtradas. Los halos del equipo también son estáticos y no usan filtros. La geometría 3D de las skins conserva `preserve-3d` y no recibe propiedades que aplanen sus caras.

El tratamiento navideño es decorativo: insignia «Edición de Navidad», copo SVG, dorado suave y nieve fina. No anuncia un evento, una promoción ni una fecha comercial. El logo conserva la nube y el hielo existentes.

Los botones mantienen un brillo breve al pasar el mouse. Fotografías y texto permanecen nítidos. El fondo de la vista ampliada usa blur de 10 px en escritorio y 6 px en móvil, sin aplicarlo a la imagen.

## 6. Servicios y proceso

Las tres filas desplegables conservan botones, `aria-expanded`, `aria-controls` y contenido fuera del foco cuando están cerradas. Puede existir una fila abierta o ninguna. Sin JavaScript, las fichas siguen disponibles. Se retira expresamente «Servidores listos para jugar», incluidos sus dos IDs internos, y se renumeran los servicios restantes del 01 al 03. El proceso de preparación de servidores permanece como parte del trabajo del estudio.

Servicios usa el controlador compartido `createDisclosure()`: altura y opacidad de 120 a 320 ms con `cubic-bezier(.16,1,.3,1)`, igual que Equipo y FAQ. Sustituye la transición anterior de filas Grid y su temporizador fijo. El atributo `hidden` se aplica solo al terminar el cierre; `inert` y ARIA reflejan el estado solicitado desde el clic. Invertir el movimiento parte del cuadro pintado, y cambiar el ancho o las fuentes reajusta el destino sin imponer una altura permanente. El control seleccionado solo se vuelve a desplazar suavemente si acaba fuera de la pantalla; desplazarse o navegar manualmente cancela esa corrección.

Las seis preguntas mantienen `<details>` y `<summary>` nativos y pueden abrirse independientemente. `.faq-panel` anima sin padding propio; `.faq-answer` conserva su separación inferior dentro de la altura medida. Las etiquetas ABRIR/CERRAR siguen el estado solicitado durante el cierre. Sin JavaScript o sin Web Animations, la FAQ conserva la interacción nativa; Servicios sigue siendo funcional con apertura inmediata si no hay soporte de animación. Movimiento reducido y pestaña oculta completan las transiciones sin animarlas.

Los terminales con pseudocódigo se sustituyen por fichas de definición del encargo:

| Servicio | Detalles tratados |
| --- | --- |
| Plugins | Funciones, integración, ajustes y entrega |
| Mecánicas y comandos | Partida, reglas, control y pruebas |
| Soporte | Cobertura, coordinación, incidencias y seguimiento |

Estos detalles describen qué se acuerda por proyecto; no representan entregas pasadas ni contratos existentes. Se conservan problema, trabajo incluido y objetivo del servicio. No se muestran porcentajes de rendimiento ni indicadores vacíos.

El proceso se presenta en cuatro paneles: diseño de la partida, preparación del servidor, pruebas y coordinación del evento. Se adapta de cuatro a dos y una columna según el ancho disponible.

## 7. Equipo y recursos originales

Los visores de Icelay y Mqwtzz mantienen modelos CSS 3D `slim`, brazos de tres píxeles, overlays y skins locales de 64 × 64. Cada uno usa su propia capa de OptiFine: Icelay, blanca con corazón celeste; Mqwtzz, negra con símbolo blanco. Menace deja de mostrarse.

Los PNG de OptiFine son originales de 92 × 44, guardados sin modificar. El modelo conserva sus UV y su geometría; el tamaño lógico de textura es 46 × 22, equivalente al factor de resolución 2 del atlas. Se verifican las dimensiones al cargar. Cada modelo conserva 78 caras, su seguimiento del mouse, el giro y los controles de teclado.

Las fichas usan columnas iguales, la misma alineación superior y alturas equilibradas. Se elimina el desplazamiento vertical de la segunda tarjeta. Nombre, rol e identificador de Minecraft aparecen antes del visor; los controles de capa y NameMC siguen inmediatamente debajo de la skin, fuera del área que captura el arrastre.

La escala se controla con `--skin-unit`, sin cambiar UV ni textura: 10,5 px en escritorio (31,25 % más que los 8 px originales) y 10 px hasta 760 px (25 % más). Los visores miden 440 y 400 px de alto respectivamente, con perspectiva de 1100 px y margen para girar e inclinar el modelo. Se conserva `preserve-3d`; no se aplican filtros a sus contenedores internos.

Cada ficha muestra una bio breve. «Ver experiencia» abre un `<details>` nativo, cerrado inicialmente, que conserva los tres grupos íntegros con sus iconos y descripciones: Icelay — plugins y mecánicas, gameplay y construcción, comandos y moderación; Mqwtzz — comandos y moderación, plugins y construcción, gestión de eventos. El control tiene al menos 48 px de alto, admite teclado y cambia a «Ocultar experiencia» al abrirse. La información sigue disponible sin JavaScript.

Con JavaScript y Web Animations disponibles, `setupNativeDetails()` conecta Equipo y FAQ al controlador compartido `createDisclosure()`. Anima la altura y opacidad de `.team-details-panel` entre 120 y 320 ms, según la distancia restante, con `cubic-bezier(.16,1,.3,1)`. Durante el cierre se mantiene el atributo nativo `open` hasta terminar la transición. Una pulsación que invierte el movimiento parte de la altura y opacidad actualmente pintadas; las finalizaciones antiguas no pueden sobrescribir el nuevo estado. Al terminar se retiran los estilos de altura para recuperar el tamaño intrínseco.

`ResizeObserver` observa el contenido interior, no el panel animado, y ajusta el destino si cambian el ancho o las fuentes. Las actualizaciones se agrupan en un único cuadro pendiente. `aria-expanded`, `aria-hidden` e `inert` reflejan el estado solicitado; teclado y clic comparten el mismo control nativo. Movimiento reducido o pestaña oculta completan la transición inmediatamente. Sin soporte de animación se conserva el desplegable nativo. El margen superior del desplegable es cero, de modo que su botón no salta cuando crece la otra tarjeta de la fila.

Se mantienen seguimiento del ratón, giro por arrastre, inclinación limitada, captura y cancelación del puntero. El gesto vertical táctil conserva el scroll nativo mediante `touch-action: pan-y`. Las flechas, Home y los botones «Ver capa» / «Ver frente» permiten control alternativo. La reducción de movimiento desactiva el seguimiento decorativo sin bloquear el giro manual.

Los dos modelos comparten un solo `requestAnimationFrame` para las transformaciones. Los eventos de mouse guardan el último estado; las lecturas de posición se agrupan antes de escribir estilos. Los límites se cachean y se invalidan con scroll, resize y cambios de tamaño del documento, incluidos acordeones y fuentes. El bucle termina al alcanzar su destino. `skin-in-view` suspende la flotación y el movimiento de la capa fuera de pantalla; `effects-suspended` los pausa al perder foco. El texto de ayuda queda solo para lectores de pantalla mediante `sr-only`, conservando `aria-describedby`.

Los archivos originales están en `static/images/team/`. `sources.json` registra UUID, perfil, modelo, URL, dimensiones, SHA-256 y consulta. Las skins son copias de las texturas públicas de Mojang; las capas proceden de OptiFine. No hay sincronización automática. Los perfiles enlazados siguen siendo [iCelaay](https://es.namemc.com/profile/iCelaay.1) y [mqwtzz](https://es.namemc.com/profile/mqwtzz.1).

Capas verificadas el 11 de diciembre de 2026 en el servidor oficial de OptiFine: [iCelaay.png](http://s.optifine.net/capes/iCelaay.png) y [mqwtzz.png](http://s.optifine.net/capes/mqwtzz.png), ambas HTTP 200 con tipo `image/png`. NameMC no permitió consultar las capas mediante la herramienta de investigación; se usó la fuente del proveedor para los nombres de Minecraft ya confirmados. El [formato del atlas](https://optifine.readthedocs.io/capes.html#technical-details) queda documentado en el manifiesto. La web muestra una copia local y no modifica las cuentas. Si falla una textura, siguen disponibles nombre y enlace del perfil.

## 8. Archivo visual

Las seis capturas mantienen color, resolución original y relación de aspecto. Los recursos son `galeria-vitrales.png`, `sala-prismarina.png`, `escena-personajes.png`, `fortaleza-exterior.png`, `caverna-cian.png` y `arena-interior.png`.

La primera y última imagen ocupan el ancho completo; las intermedias forman dos columnas en escritorio y una en móvil. Las dimensiones originales van de 1149 × 641 a 1920 × 1080. La vista ampliada conserva ajuste `contain`, navegación, Escape y retorno del foco.

## 9. Movimiento y partículas

La estela `#cursor-trail` interpola cada cuatro píxeles: hasta 144 partículas, 24 puntos pendientes y 64 emisiones por cuadro, con hasta 60 dibujos por segundo y DPR máximo de 1,25. Reutiliza arrays de capacidad fija; evita asignaciones y desplazamientos de arrays en cada cuadro. Se limpia con arrastre, teclado, scroll, pérdida de foco, salida o pestaña oculta. En punteros sin hover fino no registra eventos de estela y su buffer queda en 1 × 1.

`#ambient-snow` contiene 72 copos en escritorio y 36 por debajo de 700 px o sin hover fino, frente a los 32/16 anteriores. Cada sexto copo es una pequeña cruz de píxeles. Se dibuja hasta 30 veces por segundo con DPR 1, movimiento dependiente del tiempo, opacidad baja y sin filtros de canvas. Vive por encima del vidrio para que la nieve no cambie la muestra del desenfoque; no intercepta clics.

Nieve y estela comparten un solo programador de cuadros. Se cancela al pausar, perder foco u ocultar la pestaña. Las posiciones de nieve están normalizadas y sobreviven a cambios de tamaño. Los resize se agrupan durante 160 ms y solo reasignan buffers si cambian las dimensiones; el ancho útil excluye la barra de desplazamiento para alinear la estela con el puntero. Los canvases tienen tamaño CSS de viewport independiente de su resolución interna.

Ambos canvases son decorativos, con `aria-hidden` y `pointer-events: none`. `prefers-reduced-motion` gobierna nieve, estela y animaciones decorativas. Se retiran los controles «Movimiento» y «Pausar cinta», sus IDs y sus listeners. La cinta se mueve automáticamente mientras está visible, sin pausa al pasar el mouse; solo se suspende fuera de pantalla, al perder foco o por la preferencia de movimiento reducido.

Las entradas se disparan una vez por `IntersectionObserver`: opacidad en las imágenes y desplazamiento breve de 7 px en titulares, sin animar el blur ni trasladar paneles grandes. `reveal-done` impide repetir entradas al reactivar los efectos. En móvil duran entre 350 y 400 ms. El contenido permanece visible sin JavaScript. Pestaña inactiva y reducción de movimiento gobiernan las animaciones decorativas.

## 10. Contacto y validación

Destinos confirmados: [Discord del estudio](https://discord.gg/vZCk9dtVU), [Mqwtzz](https://discord.com/users/823903743342542889) e [Icelay](https://discord.com/users/1286861972205207584). Los enlaces externos conservan `noopener noreferrer`.

Comprobaciones de esta revisión realizadas el 11 de diciembre de 2026:

- Flask responde HTTP 200 en `/` y los once recursos de imagen actuales. `app.py` conserva el SHA-256 `ea144b52274a9a81b4e4d5e585b3568022c9d5a75312dcbaeaefc4e3ee211543`.
- Hay 40 IDs únicos: se retiraron únicamente `motion-toggle`, `ticker-toggle`, `servicio-servidores` y `panel-servidores`, según el pedido. Referencias ARIA, anclajes principales, todos los atributos `data-*`, destinos de enlaces y etiquetas Jinja comprobados. El equipo sigue antes de la galería.
- Sin marcadores de contenido pendiente, pseudocódigo, códigos de barras, fichas de proyectos sin datos ni calculadora. Hay tres fichas de detalles del encargo y un único H1.
- Los tres scripts integrados pasan el análisis de sintaxis; el navegador no registró errores de JavaScript durante las comprobaciones.
- Inspeccionadas portada, nieve, paneles y skins en escritorio; vistas de 320, 390 y 768 píxeles sin desbordamiento horizontal. Blur de 14 px en escritorio y 8 px en móvil confirmado. El texto auxiliar bajo las skins está recortado a 1 px y el pie de galería ya no existe.
- Acordeón de soporte abre correctamente en 320 px. La comprobación previa de galería conserva la captura de 1366 × 768 a color, sin filtro y con ajuste `contain`.
- Arrastre real del visor de Icelay comprobado en revisiones anteriores. En la revisión 12 se verificaron el botón de giro y las flechas con ambas capas OptiFine, incluidas vistas posteriores. Los dos modelos mantienen 78 caras texturizadas.
- La animación de skins pasa de pausada a activa al entrar en pantalla y vuelve a pausarse al salir. La suspensión automática se mantiene sin controles visibles.
- Como respaldo de la optimización de la revisión 9, `verify-motion-v9.cjs` cubre densidad 72/36, DPR, buffer táctil, límites de emisión y ciclo de vida; `verify-skin-v9.cjs` cubre agrupación de eventos, caché, giro y gestos; `verify-page-v9.py` conserva el contrato de esa revisión. Sus resultados son históricos.
- Las vistas móviles se verificaron con tamaños de navegador; los casos de puntero táctil y movimiento reducido se probaron en un entorno aislado. No se midieron FPS en un teléfono físico ni se realizó una auditoría completa de accesibilidad.

Validación específica del menú, revisión 10:

- Vistas de 320 y 390 px: cabecera de 68 px, ocho enlaces legibles, apertura y cierre sin desbordamiento horizontal.
- Tab entra en el primer enlace; Escape devuelve el foco al botón. Seleccionar Servicios actualiza `#servicios`, enfoca la sección y cierra el panel. Clic exterior verificado.
- Cambio 760 → 761 px con el menú abierto: navegación visible y sin `inert` en escritorio; retorno a 760 px cierra y devuelve foco al botón.
- Orientación horizontal de 740 × 320: panel con scroll interno y borde inferior dentro del viewport.
- Restaurada la vista normal de escritorio. Sin errores de JavaScript; los tres scripts pasan sintaxis y Flask devuelve HTTP 200 con backend intacto.

Validación específica de la revisión 11:

- Tres servicios con numeración 01–03; los dos controles de cinta/movimiento ya no existen en el DOM. La cinta visible mantuvo `animation-play-state: running` y cambió su transformación entre observaciones.
- Hover real en Mecánicas: escala 1,025 y color de hielo. Titular principal: escala 1,025. Botón de contacto con foco: ampliación y contorno visibles.
- Acordeón de soporte y menú móvil comprobados a 320 px, sin desbordamiento horizontal. Navegador restaurado a su tamaño normal y sin errores de JavaScript.
- Análisis de sintaxis de los tres scripts, integridad del backend, referencias ARIA y HTTP 200 comprobados. Las pruebas archivadas de versiones anteriores conservan sus expectativas históricas y no representan la UI actual.

Validación específica de la revisión 12:

- Lema y textos de portada legibles a 320 px; sin desbordamiento a 320 y 768 px. Permadeath y SMP aparecen como etiquetas distintas y separados en la cinta.
- Dos fichas con tres grupos de experiencia cada una; Mqwtzz figura en operación y configuración, sin atribuciones de desarrollo de plugins.
- Ambos PNG originales de 92 × 44 cargan correctamente. Vistas posteriores inspeccionadas: corazón celeste de Icelay y símbolo blanco de Mqwtzz, sin estirar el atlas. Controles junto al visor comprobados en móvil.
- Se conservan 40 IDs, anclas, enlaces, etiquetas Jinja y atributos dinámicos, salvo los dos `data-cape` sustituidos por petición expresa. Backend intacto, tres scripts con sintaxis válida y navegador sin errores de JavaScript. Tamaño normal del navegador restaurado.

Validación específica de la revisión 13:

- En escritorio de 1280 px, ambas tarjetas tienen la misma posición vertical, unos 567 px de ancho y 779 px de alto cerradas. A 761 px, ambas miden aproximadamente 329 × 793 px.
- A 320 px, las dos tarjetas cerradas miden aproximadamente 720 px de alto, con visores de 400 px y controles de capa/NameMC en una misma fila. A 320, 390 y 761 px no hay desbordamiento horizontal.
- Modelos ampliados y capas OptiFine inspeccionados. A 320 px, todas las caras de Icelay permanecen dentro del visor con inclinación de +28° y −32°; los márgenes verticales mínimos observados superan 25 px. Se mantienen las 78 caras por skin.
- «Ver experiencia» abre y cierra mediante Enter, con los tres grupos completos disponibles. Giro de capa comprobado en ambas tarjetas.
- Los 40 IDs, enlaces, atributos dinámicos, etiquetas Jinja, tres scripts y `app.py` permanecen intactos respecto a la revisión 12. Flask y los recursos responden HTTP 200. Navegador sin errores de JavaScript y viewport restaurado.

Validación específica de la revisión 14:

- Eliminadas las etiquetas decorativas superiores; comprobada visualmente la sección Contacto. Hover real de párrafo: escala 1,015 y color principal, sin cambiar el flujo del contenido.
- Apertura y cierre comprobados con mouse y teclado (Enter y Espacio). Durante el cierre, `open` permanece activo y la altura intermedia se anima; al terminar se retiran `open` y la altura inline. Pulsaciones rápidas conservan el último estado solicitado.
- En escritorio, ambos controles de experiencia mantienen la misma posición vertical al abrir el segundo panel. El texto completo queda visible y las tarjetas siguen alineadas.
- En vistas de 320 y 390 px no hay desbordamiento horizontal. El panel abierto adapta su altura al cambiar de ancho y vuelve a su tamaño intrínseco; cierre móvil y limpieza de estilos verificados. Se restauró el tamaño normal del navegador.
- `backups/verify-team-details-v14.cjs` cubre inversión rápida, finalizaciones obsoletas, cambios de tamaño, reducción de movimiento, pestaña oculta, limpieza y alternativa nativa en un entorno aislado. Los tres scripts integrados pasan análisis de sintaxis.
- Los 40 IDs únicos, destinos de enlaces, atributos dinámicos, etiquetas Jinja y contenido completo de experiencia se conservan respecto a la revisión 13. Los scripts de skins y partículas permanecen idénticos; `app.py` conserva su hash y Flask responde HTTP 200. Sin errores de JavaScript registrados en el navegador.

Validación específica de la revisión 15:

- Servicios: cambio entre filas, cierre por teclado y pulsaciones rápidas verificados en navegador. Los paneles terminan sin altura inline; el contenido coincide con su altura intrínseca.
- FAQ: apertura, cierre con Enter, inversión rápida y respuestas completas verificadas en escritorio y vistas móviles de 320 y 390 px, sin desbordamiento horizontal ni errores de JavaScript. El viewport quedó restaurado.
- `backups/verify-disclosures-v15.cjs` ejecuta las funciones de la plantilla actual y verifica FAQ con padding, experiencia del equipo, exclusividad de servicios, cierre de todos, inversión rápida, finalizaciones obsoletas, redimensionado, cancelación del ajuste de scroll, movimiento reducido, pestaña oculta y alternativas nativas.
- Se conservan los 40 IDs, los atributos de backend, Jinja, los scripts de skins y partículas y el hash de `app.py`. Los tres scripts pasan análisis de sintaxis; Flask devuelve HTTP 200.

## 11. Publicación con GitHub Pages

`scripts/export_static.py` renderiza `/` mediante Flask y genera `dist/index.html` con rutas relativas para funcionar en la raíz o en un subdirectorio. Copia solo los once recursos utilizados, con sus bytes originales, y añade `.nojekyll`. La plantilla y el backend local no se modifican para alojarlos en Pages.

El repositorio de destino es `mqwtzzx/Page-CloudCore`, que ya contenía el proyecto en `Pagina CloudCore/`. `scripts/publish_pages.py` conserva ese historial y actualiza la fuente en su ubicación existente; publica solo la exportación en una rama `gh-pages`. Pages usa esa rama y su raíz como fuente. El workflow personalizado preparado inicialmente queda archivado en `backups/pages-workflow-v15.yml`: la publicación desde rama utiliza los permisos de repositorio ya autorizados. README documenta el flujo y sus límites: Pages sirve archivos estáticos, no ejecuta Flask.

`.gitignore` excluye `.venv`, `.env`, `.vscode`, `backups` y `dist` de nuevas incorporaciones locales. El publicador utiliza una lista explícita de archivos del proyecto y no modifica los archivos históricos subidos anteriormente por el usuario. La rama pública contiene únicamente HTML, imágenes y `.nojekyll`; no se reescribe el historial ni se fuerza una actualización de rama.

Publicación verificada el 12 de diciembre de 2026:

- URL pública: https://mqwtzzx.github.io/Page-CloudCore/ ; HTTPS obligatorio y Pages en estado `built`.
- Fuente: `gh-pages`, raíz `/`, commit `2479c0267ac1292ac006308bb9588cca219d5ae3`. Despliegue de GitHub `49002485417` completado correctamente.
- HTML y once imágenes públicas responden HTTP 200 y coinciden byte por byte con la exportación local. Los trece archivos de publicación incluyen `.nojekyll`.
- En el sitio público se comprobaron Servicios, FAQ, menú móvil a 390 px y giro de la capa OptiFine. Ambas skins tienen sus 78 caras; sin errores de JavaScript ni desbordamiento horizontal en la vista móvil. Se restauró el viewport de escritorio.
- Cada actualización se publica con `scripts/publish_pages.py`; guardar cambios localmente no cambia por sí solo la web pública. El script solicita una nueva construcción si cambia la fuente de Pages.
