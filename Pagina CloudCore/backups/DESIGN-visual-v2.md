# CloudCore — Dirección visual, revisión 2

Estado: revisión autorizada por el usuario, en implementación. Las comprobaciones de navegador de esta versión todavía no se han completado.

La revisión parte de la petición del usuario de mejorar el diseño y adoptar la temática de seis capturas de Minecraft y el logo original de CloudCore. Continúa la implementación ya autorizada; no reinicia el proceso de aprobación de la primera propuesta.

La propuesta editorial anterior y su implementación se conservan en `backups/DESIGN-editorial-v1.md` y `backups/index-editorial-v1.html`. Sus resultados de pruebas no se trasladan a esta versión.

## 1. Qué debe comunicar el sitio

CloudCore presta servicios técnicos a otros estudios para crear eventos de Minecraft: desarrollo de plugins, configuración de servidores, creación de mecánicas y soporte técnico para eventos. La página presenta al estudio, explica la oferta y prepara el contacto con posibles clientes.

Se mantienen Inicio, Servicios, Proyectos, El estudio y Contacto. Los textos son concretos y profesionales. No se añaden servicios de construcción, modelado, animación o diseño de mapas únicamente porque las capturas muestren escenarios detallados.

Siguen sin confirmar los nombres de proyectos, clientes, participación exacta de CloudCore, integrantes, método de trabajo, precios, plazos, compatibilidades y canales de contacto. Se conservarán marcadores visibles `[COMPLETAR: DATO]` donde corresponda.

## 2. Lectura de las nuevas referencias

Las imágenes aportadas no son referencias de interfaces web. Sí definen una dirección de ambiente, color, profundidad y escala que puede guiar la composición:

- La caverna cian presenta una perspectiva profunda, fuentes de luz frías y un foco central luminoso. Será la imagen principal de la portada.
- La sala de prismarina está vista hacia arriba. Su perspectiva exige conservar suficiente altura y permitir consultar la toma completa.
- La galería de vitrales aporta una arquitectura clara y monumental. Introduce contraste dentro del archivo visual sin aclarar toda la interfaz.
- La fortaleza exterior combina silueta oscura y luz cálida. Funciona como contrapunto al predominio cian.
- La arena interior es especialmente oscura. Se reserva para la galería; no sostiene por sí sola el primer contacto con el sitio.
- La escena de personajes incorpora acción y proximidad, complementando las vistas arquitectónicas.
- El logo reúne nube, hielo y construcción en píxeles. Su azul y cian orientan los acentos de marca. Se utilizará el JPG original completo, sin recrear ni modificar su dibujo.

La principal corrección respecto de la versión 1 es compositiva: las imágenes dejan de estar ausentes y pasan a explicar visualmente el contexto de CloudCore. Se elimina el índice lateral para dar espacio a la portada y al archivo de imágenes. La serif se limita a énfasis seleccionados; la sans aporta una voz técnica más directa.

## 3. Dirección de arte

Concepto: un estudio técnico dentro de mundos construidos para jugar. La profundidad y la luz proceden de las capturas reales compartidas, mientras la interfaz se mantiene sobria y geométrica.

La base es oscura con matiz azul, texto frío y acento hielo. La galería conserva los colores originales de cada escena. La nueva referencia cromática sustituye la restricción de monocromía estricta de la propuesta anterior.

Se mantienen las decisiones de acabado útiles: esquinas rectas, separadores finos, ausencia de sombras, degradados CSS, transparencias de cristal, iconos genéricos y efectos de rebote. El degradado que ya forma parte del JPG del logo no se elimina ni se reproduce como efecto de interfaz.

## 4. Tokens principales

```css
:root {
    --color-bg: #090F15;
    --color-surface: #101A24;
    --color-ink: #EEF4F8;
    --color-text: #B8C6D2;
    --color-muted: #8FA4B5;
    --color-rule: #293B49;
    --color-accent: #AFE1F0;

    --font-sans: 'Space Grotesk', Arial, sans-serif;
    --font-serif: 'Instrument Serif', Georgia, serif;
    --font-mono: 'IBM Plex Mono', 'Courier New', monospace;

    --type-body: clamp(1rem, 0.96rem + 0.2vw, 1.125rem);
    --type-title: clamp(2.65rem, 4.3vw, 4.75rem);
    --type-section: clamp(2.6rem, 4.5vw, 4.5rem);
}
```

Las fuentes se enlazarán mediante Google Fonts con `display=swap`: Space Grotesk 400/500/600/700, Instrument Serif 400 normal e italic e IBM Plex Mono 400/500. Las familias de respaldo permiten leer el sitio si la carga externa falla.

- Sans: párrafos, navegación, denominaciones de servicios y la parte principal de los titulares.
- Serif: énfasis editorial puntual, incluido «de tu evento» en la portada. No dominará todas las filas ni toda la navegación.
- Monospace: índices, etiquetas, pies, información técnica y controles de la galería.
- Fondo y superficie: bloques sólidos; no se depende de una superposición translúcida para leer el texto.
- Tinta y texto: contenido principal. El color secundario se reserva para contexto y metadatos; el gris de borde no sirve como texto.
- Acento hielo: acciones, foco y detalles de marca, sin teñir las imágenes.
- Separadores: 1 px. Esquinas: 0 px. Foco: contorno sólido de al menos 2 px con separación visible.
- Interacciones: inversión de color o subrayado, transiciones breves de hasta 120 ms y sin movimiento elástico.

## 5. Retícula y adaptación

### Escritorio — desde 1000 px

Navegación superior en flujo normal con el logo cuadrado, el nombre CloudCore y cinco enlaces de sección. No se mantiene una columna lateral que reduzca el área útil de las capturas.

La portada utiliza una imagen ancha de la caverna. Un bloque sólido se sitúa en la zona inferior izquierda y contiene el titular, evitando ocupar el foco central luminoso. La descripción y la acción de contacto se leen debajo de la composición principal.

Servicios se organiza en filas técnicas, con título y descripción alineados mediante retícula. Proyectos presenta las seis imágenes con una proporción de columnas 7/5, evitando una fila simétrica de tres tarjetas. El estudio combina texto y ficha. Contacto conserva canales explícitos, sin formularios ficticios.

### Intermedio — de 700 a 999 px

La cabecera puede pasar a dos líneas y la navegación permanece visible. Las proporciones de los módulos se ajustan al ancho disponible. El titular de la portada no debe tapar el punto de interés ni obligar a recortar todo el escenario. La galería conserva su lectura en dos columnas cuando cabe el contenido.

### Móvil — menos de 700 px

Secciones y galería pasan a una columna. La imagen de portada y el panel de texto se apilan si la superposición compromete su lectura. La navegación está en flujo normal, se reparte en varias líneas y no ocupa una franja fija sobre el contenido.

Los controles deben tener una superficie cómoda de al menos 44 px, los textos y marcadores largos pueden partirse y no se introduce scroll horizontal. El orden visual coincide con el orden del DOM.

## 6. Secciones y contenido

### Inicio — `#inicio`

- Logo original cuadrado y marca CloudCore en la cabecera.
- Etiqueta que identifica la actividad: estudio técnico para eventos de Minecraft.
- Titular: «La técnica detrás de tu evento.» La parte «de tu evento» usa Instrument Serif.
- Imagen: `caverna-cian.png`, con su color original.
- Descripción: CloudCore colabora con otros estudios en el desarrollo de plugins, la configuración de servidores, la creación de mecánicas y el soporte técnico de sus eventos.
- Una acción principal hacia Contacto: «Consultar un proyecto».

No se añaden dos botones equivalentes en una portada centrada. La imagen y el bloque de texto conservan una composición asimétrica.

### Servicios — `#servicios`

Cuatro filas con texto visible, sin depender de desplegables para conocer la oferta:

| Servicio | Descripción |
| --- | --- |
| Desarrollo de plugins | Creamos plugins a medida para incorporar las funciones que necesita tu evento. |
| Configuración de servidores | Configuramos el servidor y sus plugins según los requisitos de tu proyecto. |
| Creación de mecánicas | Desarrollamos reglas, interacciones y sistemas de juego que dan forma a la experiencia del evento. |
| Soporte técnico para eventos | Acompañamos la operación técnica del evento y ayudamos a resolver incidencias durante su desarrollo. |

Las filas no se presentan como botones si no tienen una acción. No se inventan disponibilidad permanente, tiempos de respuesta o tecnologías soportadas.

### Proyectos — `#proyectos`

La sección se convierte en un archivo visual de las seis capturas proporcionadas. Nota visible:

> Material visual compartido por CloudCore. Fichas de proyecto y participación por completar.

Cada imagen tiene un pie descriptivo de lo que se ve. El título de una escena no se presenta como nombre confirmado de un evento. Las imágenes no bastan para atribuir a CloudCore su construcción, un cliente o una intervención técnica determinada.

| Archivo local | Pie descriptivo orientativo | Tratamiento |
| --- | --- | --- |
| `caverna-cian.png` | Caverna iluminada | Imagen principal fría; galería y portada. |
| `sala-prismarina.png` | Interior de prismarina | Mantener la lectura de la perspectiva vertical. |
| `galeria-vitrales.png` | Galería de vitrales | Contraste arquitectónico claro. |
| `fortaleza-exterior.png` | Fortaleza exterior | Vista amplia con iluminación cálida. |
| `arena-interior.png` | Arena interior | Escena oscura secundaria. |
| `escena-personajes.png` | Escena de personajes | Detalle de personajes y objetos. |

Las miniaturas pueden usar recorte CSS coherente con la composición. Al ampliar se muestra el original completo mediante `object-fit: contain`, sin filtros ni transformaciones de color.

Se mantiene un marcador para las fichas pendientes: `[COMPLETAR: NOMBRE DEL EVENTO, CLIENTE Y PARTICIPACIÓN DE CLOUDCORE]`. No se inventan resultados ni casos de éxito.

### El estudio — `#estudio`

Se presenta la especialización técnica y la colaboración con otros estudios. El logo puede reaparecer como elemento de identidad con su proporción original.

Datos confirmados: eventos de Minecraft y servicios para otros estudios. Datos pendientes:

- `[COMPLETAR: PRESENTACIÓN DEL EQUIPO]`.
- `[COMPLETAR: CÓMO COORDINAN, PRUEBAN Y ENTREGAN LOS PROYECTOS]`.

### Contacto — `#contacto`

Invitar a indicar estudio, tipo de evento, fechas previstas y apoyo técnico necesario. Canales pendientes:

- Correo: `[COMPLETAR: CORREO DE CONTACTO]`.
- Discord: `[COMPLETAR: USUARIO O ENLACE DE CONTACTO]`.

Los marcadores permanecen como texto; no son enlaces que simulan funcionar. No se añade un formulario sin sistema receptor. Cuando se aporten canales reales, se activan y se verifican sus destinos.

## 7. Galería ampliable y accesibilidad

Cada captura será un enlace al archivo original que, cuando JavaScript esté disponible, abrirá un diálogo modal. Sin JavaScript se seguirá pudiendo acceder al original.

El diálogo incluirá título o pie descriptivo, imagen completa, botón «Cerrar», controles «Anterior» y «Siguiente» y posición dentro de las seis imágenes. Escape cierra la vista. El foco entra en el diálogo, permanece dentro mientras está abierto y vuelve al disparador al cerrarlo. Los controles deben anunciar su función, no depender de iconos ambiguos ni solo del color.

El fondo modal puede ser sólido; no se utiliza cristal ni desenfoque. No hay reproducción automática ni avance temporizado. El tamaño de la imagen se ajusta a la ventana y los controles siguen accesibles en móvil y orientación horizontal.

Otras reglas:

- Enlace «Saltar al contenido» visible al recibir foco.
- Una sola H1 y jerarquía H2/H3 coherente.
- Anclajes nativos entre las cinco secciones, con estado activo si se implementa seguimiento mediante JavaScript.
- Texto alternativo descriptivo para escenas; el logo identifica CloudCore y no necesita repetir toda su composición.
- Foco visible en navegación, enlaces de imagen y controles.
- `prefers-reduced-motion` elimina transiciones no esenciales.
- Evitar imágenes CSS sin alternativa para contenido relevante; cargar las imágenes de galería de forma diferida cuando corresponda.
- Declarar dimensiones intrínsecas o relación de aspecto para reducir saltos de composición.

## 8. Implementación y conservación de archivos

`templates/index.html` contiene HTML5, CSS en `<style>` y JavaScript vanilla en `<script>`. Flask sigue utilizando la ruta de `app.py`. No se necesitan bibliotecas de interfaz ni paquetes de iconos.

Las imágenes originales se guardan en `static/images/` con los nombres indicados. Se conservan proporciones, colores y contenido. Los recortes solo afectan a la presentación CSS de las miniaturas. El JPG del logo mantiene su fondo; no se simula una transparencia que no posee.

La incorporación de recursos visuales locales implica que el HTML contiene todo el código, pero utiliza esos archivos externos del proyecto para sus imágenes. El CSS antiguo permanece sin enlazarse. Los archivos de respaldo de la versión 1 no forman parte de la página pública.

## 9. VERIFICACIÓN ANTI-CLICHÉ

Auditoría de la dirección de esta revisión, no declaración de pruebas de navegador completadas:

- [x] El contenido visual procede de capturas y logo suministrados, sin ilustraciones genéricas o casos ficticios.
- [x] Portada asimétrica con una imagen protagonista y texto sobre un bloque sólido.
- [x] Sin degradados CSS, sombras, cristal, desenfoques de interfaz o esquinas redondeadas.
- [x] Paleta oscura con acento hielo coherente con el logo; se preservan los colores originales de las escenas.
- [x] Serif utilizada como énfasis, sans técnica para lectura y monospace para información funcional.
- [x] Servicios como filas; galería 7/5; sin tres tarjetas simétricas con iconos.
- [x] Sin autores, clientes, resultados o servicios adicionales inferidos de las imágenes.
- [x] Datos ausentes identificados y canales de contacto pendientes sin falsa funcionalidad.
- [x] Navegación móvil visible y ampliación de imágenes accesible previstas.

## 10. Validación pendiente de esta revisión

Antes de entregarla se comprobarán respuesta HTTP de Flask, existencia de los siete recursos visuales, cinco secciones y sus anclajes, carga de fuentes, legibilidad de la portada, ausencia de desbordamiento a 320/768/1440 px, foco y navegación de teclado, apertura y cierre del diálogo, controles anterior/siguiente, retorno del foco y comportamiento sin JavaScript.

Las comprobaciones solo se marcarán como realizadas después de ejecutarlas. La publicación y los contactos operativos quedan fuera del estado actual mientras falten los datos reales.
