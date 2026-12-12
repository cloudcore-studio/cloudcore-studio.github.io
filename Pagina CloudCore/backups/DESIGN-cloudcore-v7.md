# CloudCore — Mundos, código y eventos, revisión 7

Fecha: 11 de diciembre de 2026.
Estado: implementado y comprobado en el servidor local.

La dirección conserva las dos paletas frías, la composición editorial y las capturas originales a color. Esta revisión incorpora interacción directa con las skins, navegación con iconos, desenfoques ambientales suaves y una estela continua. El contenido presenta a CloudCore como estudio independiente, con eventos propios y servicios para otros estudios.

Los respaldos previos son `backups/index-turquoise-v6.html` y `backups/DESIGN-turquoise-v6.md`. Los resultados de pruebas anteriores no acreditan automáticamente esta revisión.

## 1. Propósito y contenido

CloudCore es un estudio independiente que desarrolla sus propios eventos de Minecraft y colabora con otros estudios. Sus servicios incluyen plugins, configuración de servidores, mecánicas y soporte técnico. La interfaz ayuda a conocer el trabajo, explorar escenarios, identificar al equipo y contactar directamente por Discord.

Según la información confirmada por el usuario, el equipo tiene experiencia en Permadeath SMP, Survival y eventos de retos inspirados en Dedsafíos. Esta referencia describe un formato; no implica participación en Dedsafíos, afiliación ni acreditación oficial. Ambos owners cuentan con amplio conocimiento de plugins y nivel experto en comandos de Minecraft.

Icelay es el owner principal y responsable general de programación y diseño. Mqwtzz se ocupa de logística, administración y comunicación representativa del estudio. Los visitantes interesados en eventos propios, colaboraciones o servicios se dirigen al Discord de CloudCore.

Los textos deben describir problemas, entregables y resultados concretos. No se inventan clientes, testimonios, cifras de rendimiento, tarifas ni compromisos de entrega. Las imágenes aportadas no acreditan por sí solas autoría de mapas o participación técnica; los datos de proyectos no confirmados mantienen sus marcadores `[COMPLETAR: ...]`.

## 2. Paleta de color y superficies

Las doce muestras suministradas se centralizan en `:root`:

| Variable | Color | Uso principal |
| --- | --- | --- |
| `--bg` | `#1B2A2F` | Fondo principal y texto sobre acentos claros |
| `--surface` | `#0A3D45` | Superficies secundarias |
| `--surface-raised` | `#243954` | Paneles y escenarios de los personajes |
| `--ink` | `#F2F5F4` | Texto principal |
| `--muted` | `#8FB8B0` | Texto y jerarquía secundarios |
| `--line` | `#365670` | Líneas estructurales |
| `--accent-secondary` | `#7CBAC4` | Indicadores y bordes secundarios |
| `--accent` | `#BAFCF7` | Acciones y estados activos |
| `--teal` | `#005F66` | Acento profundo |
| `--seafoam` | `#9ADEE0` | Acento acuático y partículas |
| `--steel` | `#6297A8` | Detalles de apoyo |
| `--blue` | `#4B758C` | Detalles azules de apoyo |

El `theme-color` del navegador es `#1B2A2F`. La paleta gobierna la interfaz, no altera los colores originales de fotografías, skins o capa. Los acentos claros llevan texto oscuro; el texto claro se sitúa sobre superficies oscuras.

No se mantienen naranja seguridad, amarillo ácido ni filtros de blanco y negro. Predominan superficies sólidas y bordes definidos. La petición actual permite desenfoques ambientales acotados en turquesa y azul, además de `backdrop-filter` selectivo en detalles de navegación o etiquetas. No se desenfocan textos, capturas ni texturas de skins. Los efectos decorativos no interceptan el puntero; la legibilidad debe mantenerse incluso sin soporte para desenfoque.

## 3. Tipografía y composición

- Anton en mayúsculas para títulos monumentales; interlineado de portada `0.92` y tamaños fluidos mediante `clamp()`.
- JetBrains Mono para navegación, numeración, controles, etiquetas y fragmentos técnicos.
- Inter para lectura de párrafos, con alternativas del sistema.
- Google Fonts con `display=swap`; sin biblioteca JavaScript para tipografía.

Se conserva la asimetría, el espacio negativo, las líneas de división y el contraste entre titulares grandes y datos pequeños. Las miras y códigos de barras son decorativos; no representan telemetría real. Los títulos y etiquetas utilizan vocabulario de Minecraft comprensible: mundos, partidas, plugins, comandos, servidores y eventos.

## 4. Arquitectura y contrato del backend

El archivo de entrega es `templates/index.html`, con CSS y tres bloques JavaScript inline. `app.py`, la ruta `/` y el renderizado de `index.html` permanecen intactos. No se añaden endpoints, envíos de formularios ni dependencias pesadas.

Se preservan las rutas, las etiquetas Jinja, las variables, los bloques lógicos y los atributos de formularios del backend. También se conservan los anclajes de secciones, los seis `data-title` de la galería y los recursos existentes. No se reutilizan identificadores para funciones distintas.

Excepción autorizada expresamente por el usuario: se retira el panel «SCORE / ALCANCE», con sus identificadores, controles, CSS, JavaScript y referencias en los textos. Por ello, el conteo de 48 IDs de la revisión 5 deja de ser un criterio de igualdad total; la comprobación debe excluir únicamente los IDs del componente eliminado y conservar el resto del contrato.

La navegación conserva `#inicio`, `#servicios`, `#proceso`, `#proyectos`, `#estudio`, `#equipo`, `#preguntas` y `#contacto`, además del acceso directo a `#contenido`. Cada destino incorpora un icono SVG y una indicación breve de su contenido. Los iconos son decorativos cuando acompañan a una etiqueta textual; no sustituyen nombres accesibles. El estado de sección activa y el foco siguen siendo visibles.

## 5. Portada y cinta cinética

La portada combina la creación de eventos propios y el trabajo técnico para otros estudios. Mantiene composición asimétrica y una captura original en color. El logotipo utiliza el recurso local de nube y hielo; las etiquetas acompañan al contenido sin tapar la parte principal de la imagen. El desenfoque ambiental aporta profundidad detrás de los elementos, sin reducir su nitidez.

La cinta conserva su inclinación de `-2deg`, el desplazamiento continuo y los separadores `//` y `★`, adaptados a la paleta fría. Su control permite pausar y reanudar el movimiento. Sin JavaScript conserva contenido legible; con reducción de movimiento no debe obligar al visitante a ver desplazamiento continuo.

## 6. Matriz de servicios

Las cuatro filas corresponden a plugins, configuración de servidores, mecánicas y soporte técnico. Cada una conserva descripción, problema, entregables y resultado esperado, junto con vista técnica y etiquetas.

La fila activa utiliza el acento hielo; las demás emplean el acento secundario. La expansión conserva `cubic-bezier(0.16, 1, 0.3, 1)` y respeta reducción de movimiento. Puede existir una fila expandida o ninguna.

Los activadores son botones con `aria-expanded` y `aria-controls`; el contenido cerrado no debe recibir foco. Al cambiar de fila se conserva una posición de lectura útil. Sin JavaScript el contenido de los servicios permanece disponible.

Los fragmentos de código ilustran entregables. La presentación debe identificar la función de cada servicio y evitar indicadores numéricos sin utilidad para el visitante. No se prometen porcentajes de rendimiento, disponibilidad o éxito del evento.

## 7. Proceso y contacto sin calculadora

Se elimina por completo el configurador a petición del usuario. No quedan sliders, puntuaciones, resumen automático, botón de copia ni instrucciones que remitan a ese panel. Los servicios aprovechan el espacio disponible.

El proceso explica el paso desde las reglas de la partida hasta plugins y comandos, pruebas en el servidor y preparación del evento. La información debe permitir que un visitante reconozca qué necesita compartir y cómo se organiza el trabajo.

La consulta empieza directamente en Discord. Se solicita contexto del evento, versión de Minecraft, reglas, fecha prevista y apoyo necesario, sin cálculos que aparenten presupuestos o fechas comprometidas.

## 8. Galería y calidad de imagen

Las seis capturas se muestran con su color original, sin filtros de escala de grises ni recoloración. La primera y la última ocupan el ancho completo de la galería; las intermedias forman una composición de dos columnas que pasa a una en móvil.

| `data-title` preservado | Archivo local |
| --- | --- |
| Galería de vitrales | `galeria-vitrales.png` |
| Bajo la cúpula | `sala-prismarina.png` |
| Escena en el End | `escena-personajes.png` |
| Fortaleza nocturna | `fortaleza-exterior.png` |
| Caverna de luz | `caverna-cian.png` |
| Arena circular | `arena-interior.png` |

Se conservan los archivos originales y su relación de aspecto; no se simula una mejora de resolución. Las dimensiones nativas van de 1149 × 641 a 1920 × 1080. La vista ampliada permite observar la imagen completa con ajuste `contain` y mantiene cierre, navegación y retorno del foco.

## 9. Equipo y modelos de Minecraft

El apartado `#equipo` presenta a Icelay como owner principal, encargado de programación y diseño, y a Mqwtzz como owner responsable de logística, administración y comunicación. Se usan dos composiciones complementarias; en móvil se apilan. El conocimiento compartido de plugins y comandos se explica con texto, sin medidores ni certificaciones inventadas.

- Icelay: nombre de cuenta `iCelaay`; [perfil de NameMC](https://es.namemc.com/profile/iCelaay.1).
- Mqwtzz: nombre de cuenta `mqwtzz`; [perfil de NameMC](https://es.namemc.com/profile/mqwtzz.1).

Los personajes se construyen con CSS 3D y texturas reales locales de 64 × 64 píxeles. Ambos modelos son `slim`, con brazos de tres píxeles y sus capas exteriores de skin. Las texturas mantienen `image-rendering: pixelated`; no se sustituyen por retratos generados.

La capa Menace de 64 × 32 píxeles aparece en ambos modelos según la petición del usuario. Los visores incorporan seguimiento suave del ratón y giro completo por arrastre horizontal, con inclinación vertical limitada de −32° a 28°. El arrastre usa captura del puntero y contempla cancelación; el gesto vertical en móvil conserva el desplazamiento nativo mediante `touch-action: pan-y` y detección de intención horizontal.

«Ver capa» y «Ver frente» siguen disponibles y deben funcionar después de cualquier giro manual. El visor ofrece instrucciones visibles, foco de teclado y controles de giro con flechas y retorno a la vista inicial. Los botones conservan `aria-controls` y `aria-pressed`. La reducción de movimiento o la pausa desactivan el seguimiento decorativo; el giro solicitado por el visitante continúa funcionando sin animación innecesaria.

Los recursos son `static/images/team/icelay-skin.png`, `mqwtzz-skin.png` y `menace-cape.png`. `static/images/team/sources.json` registra UUID, nombre, modelo, URL original, dimensiones, SHA-256 y fecha de consulta. Son copias sin modificación de texturas obtenidas mediante las API públicas de Mojang y su servidor de texturas.

La identidad de Menace se contrastó con [Minecraft Wiki](https://minecraft.wiki/w/Menace_Cape) y [MCProfiles](https://mcprofiles.me/capes/official/menace). En la consulta del 11 de diciembre de 2026, Mqwtzz llevaba esa capa; iCelaay llevaba otra. Mostrar Menace en esta web no modifica ninguna cuenta ni acredita que ambas cuentas posean esa capa. Los archivos son una captura de ese momento, no una sincronización automática.

No se atribuye una licencia que la API no haya proporcionado; derechos y autoría permanecen con sus titulares. Si una textura no carga, el apartado mantiene identificación y enlace al perfil. Sin JavaScript se informa de la limitación de la vista 3D y los enlaces siguen disponibles.

## 10. Movimiento y estela del puntero

La estela usa un canvas decorativo de pantalla completa, `pointer-events: none` y `aria-hidden`. Dibuja partículas cuadradas en hielo, agua y salvia. Esta revisión distribuye las partículas a lo largo del trayecto para evitar el aspecto discontinuo de la versión anterior, con una cadencia visual más fluida y límites explícitos de partículas, eventos y densidad.

Se interpola entre posiciones cercanas del puntero cada seis píxeles. Se permiten hasta 96 partículas, 60 dibujos por segundo, 24 puntos pendientes y 48 emisiones por cuadro; la densidad del canvas se limita a 1.5. Los saltos mayores de 240 píxeles o pausas de entrada de más de 120 ms reinician el tramo. El bucle termina cuando no quedan partículas. El cursor original permanece visible.

Solo funciona con ratón y puntero fino. Se limpia al usar teclado, tocar la pantalla, arrastrar, desplazar la página, salir del documento, cambiar de ventana o esconder la pestaña. No debe interceptar enlaces, selección, botones ni controles deslizantes.

«Movimiento: activo/pausado» controla los efectos decorativos. La preferencia `prefers-reduced-motion` inicia la página en pausa; un cambio hacia reducción vuelve a pausarla. Una pausa manual se conserva al cambiar esa preferencia.

Las entradas de sección son breves y se activan una vez mediante `IntersectionObserver`. El contenido base nunca depende de una opacidad cero para ser accesible: sin soporte o sin JavaScript sigue visible. La pausa desactiva estas entradas, la estela y el movimiento decorativo de los modelos; los controles funcionales continúan operativos.

## 11. Contacto y accesibilidad

Se conservan [Discord del estudio](https://discord.gg/vZCk9dtVU), [Mqwtzz](https://discord.com/users/823903743342542889) e [Icelay](https://discord.com/users/1286861972205207584). La correspondencia fue confirmada por el usuario en esta revisión: `823903743342542889` pertenece a Mqwtzz y `1286861972205207584` a Icelay. Los nombres sustituyen las etiquetas genéricas «Owner 01» y «Owner 02», acompañados de sus responsabilidades.

Los enlaces externos mantienen protección `noopener noreferrer`. La página conserva HTML semántico, textos alternativos, foco visible, navegación por teclado, FAQ, enlaces de salto y estados accesibles de los controles. Los diseños móviles deben evitar desbordamiento horizontal y conservar acceso a toda la información.

## 12. Validación de la revisión 7

Comprobaciones realizadas sobre esta revisión:

- Flask devuelve HTTP 200 en `/` y diez recursos de imagen. `app.py` conserva el SHA-256 `ea144b52274a9a81b4e4d5e585b3568022c9d5a75312dcbaeaefc4e3ee211543`; las etiquetas Jinja no cambian.
- Se retiraron exactamente los 16 IDs del configurador. Los demás se conservan: 41 IDs únicos en la nueva versión, seis `data-title` idénticos y todas las referencias ARIA y anclas resueltas.
- Los tres bloques de JavaScript integrados pasan el análisis de sintaxis. Sin errores de consola durante las pruebas del navegador. Ausencia del panel, sus controles y `setupCalculator` en el código entregado.
- Revisados escritorio de 1280 px y vistas de 320 y 768 px, sin desbordamiento horizontal. Se comprobaron la navegación con iconos, los textos del estudio y los nombres y destinos confirmados de Discord.
- Probado el acordeón por teclado, la vista ampliada de la galería y su cierre con Escape. La imagen original de la cúpula carga a 1366 px; el blur de 10 px está en el fondo del diálogo, no en la imagen.
- Arrastre real de Icelay de 240 px: giro de −27° a 141°, capa visible y cambio a «Ver frente». El botón vuelve correctamente al frente tras el arrastre. Mqwtzz responde a flechas, Home y botón de capa; el teclado sigue funcionando con movimiento decorativo pausado.
- Seguimiento del ratón observado en la transformación de la cabeza. Pausa global verificada: canvas oculto y giro manual disponible. Los efectos se pueden reanudar.
- `backups/verify-skin-v7.cjs` verifica con eventos simulados arrastre, gesto vertical no interceptado, giro horizontal táctil, cancelación, límites de inclinación, teclado, reducción de movimiento y parada del bucle fuera de vista. La estela pasó pruebas aisladas de interpolación, límites, pausas, saltos e inactividad.
- Límite de verificación: los gestos táctiles y la preferencia de movimiento reducido se probaron en un entorno simulado, no en hardware táctil físico. No se realizó una auditoría completa de accesibilidad ni una medición de FPS en dispositivos de gama baja.
