# CloudCore — Dirección de diseño

Estado: propuesta aprobada por el usuario e implementada en `templates/index.html`.

Las secciones 1–9 conservan la especificación aprobada y su revisión de fase 2. La sección 10 registra el resultado de implementación.

## 1. Encargo y hechos confirmados

CloudCore es un estudio que presta servicios técnicos a otros estudios para crear eventos de Minecraft. Ofrece desarrollo de plugins, configuración de servidores, creación de mecánicas y soporte técnico para eventos.

La página debe presentar el estudio, explicar su oferta y permitir el contacto. Tendrá cinco secciones: Inicio, Servicios, Proyectos, El estudio y Contacto. El tono será claro, profesional y concreto. La atmósfera será oscura.

Todavía no se han recibido referencias visuales. Esta propuesta parte del encargo editorial monocromático; no atribuye al usuario preferencias de composición que no haya expresado. Si se aportan capturas antes de aprobar, se revisarán retícula, espacio negativo y jerarquía tipográfica.

No están confirmados: proyectos publicables, nombres de clientes, integrantes, tecnologías específicas, versiones de Minecraft, precios, plazos, disponibilidad ni canales de contacto. Estos datos se señalan con marcadores visibles; no se inventan testimonios, cifras, logotipos o resultados.

## 2. Dirección de arte

Concepto: un archivo técnico editorial. El carácter de Minecraft procede de los servicios y proyectos reales, no de bloques decorativos, texturas de juego o iconos genéricos.

Fondo carbón, texto marfil, titulares serif amplios y anotaciones monoespaciadas. El contenido se ordena mediante un índice lateral, márgenes generosos y divisores finos. La portada se alinea a la izquierda. Los servicios son entradas consecutivas de un registro, sin tarjetas flotantes.

El azul, los paneles redondeados y la portada centrada de la versión actual se sustituirán únicamente después de aprobar este documento.

## 3. Tokens exactos

Los siguientes valores son la especificación para la implementación futura, no un cambio aplicado al sitio.

```css
:root {
    /* Superficies y texto */
    --color-bg: #0B0B0C;
    --color-surface: #151516;
    --color-ink: #EAE8E3;
    --gray-text: #B8B8B8;
    --gray-meta: #929292;
    --gray-rule: #353535;
    --color-focus: #EAE8E3;

    /* Familias y pesos */
    --font-display: 'Instrument Serif', Georgia, serif;
    --font-mono: 'IBM Plex Mono', 'Courier New', monospace;
    --font-body: 'Inter', Arial, sans-serif;
    --weight-regular: 400;
    --weight-medium: 500;

    /* Escala fluida */
    --type-meta: clamp(0.75rem, 0.72rem + 0.12vw, 0.8125rem);
    --type-body: clamp(1rem, 0.96rem + 0.18vw, 1.125rem);
    --type-lead: clamp(1.125rem, 1rem + 0.45vw, 1.375rem);
    --type-entry: clamp(1.75rem, 1.25rem + 1.4vw, 2.75rem);
    --type-section: clamp(2.25rem, 1.5rem + 2.5vw, 4.25rem);
    --type-cover: clamp(3.25rem, 1.5rem + 5.5vw, 7rem);
    --leading-display: 1.02;
    --leading-heading: 1.12;
    --leading-body: 1.65;
    --leading-meta: 1.5;
    --tracking-display: -0.025em;
    --tracking-meta: 0.06em;

    /* Espaciado */
    --space-1: 0.25rem;
    --space-2: 0.5rem;
    --space-3: 0.75rem;
    --space-4: 1rem;
    --space-6: 1.5rem;
    --space-8: 2rem;
    --space-12: 3rem;
    --space-16: 4rem;
    --space-24: 6rem;
    --space-32: 8rem;
    --page-gutter: clamp(1.25rem, 4vw, 4rem);
    --section-space: clamp(4rem, 8vw, 8rem);
    --column-gap: clamp(2rem, 4vw, 4rem);

    /* Arquitectura */
    --page-max: 100rem;
    --index-width: 13rem;
    --body-measure: 62ch;
    --lead-measure: 42ch;
    --border-width: 1px;
    --border-rule: 1px solid var(--gray-rule);
    --radius: 0px;
    --focus-width: 2px;
    --focus-offset: 4px;
    --target-min: 2.75rem;

    /* Interacción */
    --motion-fast: 100ms;
    --motion-ease: linear;
}
```

### Aplicación de la paleta

- Fondo general: `--color-bg`.
- Superficie secundaria: `--color-surface`, solo en estados o zonas de lectura puntuales; no se convierte cada sección en una caja.
- Titulares y acciones: `--color-ink`.
- Párrafos: `--gray-text`.
- Índices, etiquetas y metadatos: `--gray-meta`.
- Separadores no interactivos: `--gray-rule`. Este gris no se utiliza para texto ni como único indicador de un control.
- Hover de enlaces de acción: fondo marfil y texto carbón. Foco de teclado: contorno marfil visible.
- Cero degradados, sombras, desenfoques, superficies translúcidas o colores de acento.

Contraste calculado a partir de la luminancia relativa sRGB de los tokens, para colores sólidos:

| Texto | Sobre fondo #0B0B0C | Sobre superficie #151516 |
| --- | --- | --- |
| Marfil #EAE8E3 | 16.07:1 | 14.90:1 |
| Gris de párrafo #B8B8B8 | 9.92:1 | 9.20:1 |
| Gris de metadatos #929292 | 6.32:1 | 5.86:1 |

Estos cálculos validan los pares de color propuestos; la revisión en navegador sigue pendiente de implementación.

### Aplicación tipográfica

Se enlazarán mediante Google Fonts: Instrument Serif 400 normal e italic, IBM Plex Mono 400 y 500, e Inter 400 y 500; carga con `display=swap`. Si la conexión falla, se mantienen las familias de respaldo.

- Instrument Serif: único H1, títulos H2 y títulos de servicios H3. Cursiva solo para énfasis breve; nunca un párrafo completo.
- IBM Plex Mono: marca textual, índice `01 /`, números de servicio, metadatos y acciones. Mayúsculas solo en etiquetas cortas.
- Inter: párrafos explicativos y descripciones. Longitud máxima de lectura: 62 caracteres aproximados.
- No comprimir el texto para encajar en una altura fija. Permitir saltos de línea naturales y comprobar la lectura con zoom.

## 4. Retícula y comportamiento responsive

### Escritorio: desde 1100 px

Contenedor centrado de máximo 100 rem, con márgenes interiores fluidos. Retícula principal de dos columnas: `13rem minmax(0, 1fr)`, separadas por `--column-gap`.

La columna izquierda contiene la marca textual y el índice de cinco entradas. Será sticky a 2 rem del borde superior, sin ocultar contenido ni crear una zona de scroll independiente. Una línea vertical fina delimita el índice. En ventanas de menos de 700 px de alto se desactiva sticky para que la navegación siga siendo accesible.

La columna derecha contiene las cinco secciones en el orden de lectura. Sus módulos internos usan dos columnas desiguales, `minmax(0, 5fr) minmax(0, 7fr)`. Los titulares y descripciones no deben formar una fila simétrica de tres columnas.

La portada ocupa el ancho del contenido, con un titular de máximo 14ch a la izquierda y una introducción de máximo 42ch desplazada hacia la zona derecha debajo del título. El espacio libre expresa jerarquía; no se rellena con ilustraciones ficticias. No hay altura forzada de 100vh.

### Tableta: de 700 a 1099 px

El índice pasa a una cabecera en flujo normal. La navegación se distribuye con flex-wrap y conserva las cinco etiquetas visibles. Desaparece la línea vertical. Desde 900 px, los módulos internos conservan las columnas de proporción 5:7; entre 700 y 899 px, pasan a una columna con separación de 1.5 rem entre título y descripción. La portada y sus párrafos se alinean a la izquierda.

### Móvil: menos de 700 px

Todas las secciones se apilan en una columna. En cada servicio se leen número, título y descripción, en ese orden. La navegación se reparte en varias líneas; no requiere menú hamburguesa ni desplazamiento horizontal. Márgenes laterales mínimos de 1.25 rem, controles de al menos 2.75 rem de altura y títulos fluidos. URLs y marcadores largos deben poder partirse.

El orden visual coincide con el DOM. Nada depende del hover para ser leído. No hay carruseles, scroll horizontal ni contenido inicialmente oculto por animaciones.

## 5. Secciones y contenido propuesto

### 01 / Inicio — `#inicio`

- Marca textual: `CloudCore`. No se inventa un logotipo gráfico.
- Etiqueta: `ESTUDIO / EVENTOS DE MINECRAFT`.
- H1: `Desarrollo técnico para eventos de Minecraft.`
- Introducción: `CloudCore colabora con otros estudios en el desarrollo de plugins, la configuración de servidores, la creación de mecánicas y el soporte técnico de sus eventos.`
- Una acción principal en texto monoespaciado, con subrayado fino: `Consultar un proyecto`, que lleva a `#contacto`.
- El acceso a Servicios está en el índice, sin añadir una segunda llamada a la acción junto a la primera.

### 02 / Servicios — `#servicios`

H2: `Servicios`.

Introducción: `Cuatro áreas de trabajo para la parte técnica de tu evento.`

Cuatro filas editoriales de ancho completo, separadas por una línea de 1 px. Cada fila tiene el número sobre el título en la columna izquierda y la descripción en la derecha. No son tarjetas, no tienen iconos ni sombras. Solo los enlaces reales tendrán estados interactivos.

| Índice | Título H3 | Descripción |
| --- | --- | --- |
| 01 / | Desarrollo de plugins | Creamos plugins a medida para incorporar las funciones que necesita tu evento. |
| 02 / | Configuración de servidores | Configuramos el servidor y sus plugins según los requisitos de tu proyecto. |
| 03 / | Creación de mecánicas | Desarrollamos reglas, interacciones y sistemas de juego que dan forma a la experiencia del evento. |
| 04 / | Soporte técnico para eventos | Acompañamos la operación técnica del evento y ayudamos a resolver incidencias durante su desarrollo. |

No se añaden compatibilidades, tiempos de respuesta ni garantías de rendimiento no confirmadas.

### 03 / Proyectos — `#proyectos`

H2: `Proyectos`.

Mientras no haya material real, mostrar una sola nota editorial visible: `[COMPLETAR: PROYECTOS AUTORIZADOS PARA PUBLICAR]`. No simular un catálogo con varios trabajos ficticios ni afirmar que no existen proyectos.

Debajo de esa nota, mostrar una única ficha pendiente con los siguientes campos, sin enlaces de detalle. La nota y la ficha pertenecen al mismo registro provisional; no representan varios proyectos:

- Proyecto: `[COMPLETAR: NOMBRE DEL EVENTO]`.
- Estudio: `[COMPLETAR: CLIENTE O COLABORADOR PUBLICABLE]`.
- Participación de CloudCore: `[COMPLETAR: ALCANCE REAL DEL TRABAJO]`.
- Resultado: `[COMPLETAR: RESULTADO VERIFICABLE]`.

Cuando se aporten datos, cada entrada tendrá título a la izquierda y una ficha descriptiva a la derecha, con separadores horizontales. Si se facilita una captura autorizada, se colocará como imagen editorial rectangular con pie y texto alternativo. Sin imágenes, no se generan portadas ficticias ni se reservan grandes huecos vacíos.

### 04 / El estudio — `#estudio`

H2: `El estudio`.

Texto: `CloudCore es un estudio dedicado a la parte técnica de eventos de Minecraft. Trabajamos para otros estudios que necesitan desarrollo de plugins, configuración de servidores, creación de mecánicas o soporte técnico.`

El párrafo ocupa la zona amplia de la retícula. Al lado se sitúa una ficha breve en formato lista de definiciones:

- Especialidad: `Eventos de Minecraft`.
- Colaboración: `Servicios para otros estudios`.
- Equipo: `[COMPLETAR: PRESENTACIÓN DEL EQUIPO]`.
- Forma de trabajo: `[COMPLETAR: CÓMO COORDINAN, PRUEBAN Y ENTREGAN LOS PROYECTOS]`.

No incluir ubicación, años de trayectoria, certificaciones ni tamaño del equipo sin confirmación.

### 05 / Contacto — `#contacto`

H2: `Cuéntanos qué estás preparando.`

Texto: `Indica qué estudio representas, de qué trata el evento, las fechas previstas y qué apoyo técnico necesitas.`

Una lista de canales debajo, separada del encabezado mediante una línea fina:

- Correo: `[COMPLETAR: CORREO DE CONTACTO]`.
- Discord: `[COMPLETAR: USUARIO O ENLACE DE CONTACTO]`.

Se mantienen como texto visible hasta recibir los datos reales. No enlazar a direcciones inventadas, usar `href="#"` como sustituto de contacto ni simular envíos correctos. Si solo se elige un canal, se elimina el otro. La acción de Inicio sí funcionará porque apunta a esta sección.

La primera versión utilizará enlaces reales de contacto cuando estén confirmados. No incluir formulario sin definir antes el sistema que recibe y procesa los mensajes.

### Pie

Marca textual `CloudCore` y enlace `Volver al inicio`. Sin redes inventadas, sellos, cifras o afiliaciones implícitas con Minecraft.

## 6. Microinteracciones y accesibilidad

- Índice: subrayado de la sección activa y `aria-current="location"`, actualizado mediante IntersectionObserver; los anclajes funcionan también sin JavaScript.
- Acciones: inversión de fondo/texto en hover y foco, transición lineal de 100 ms como máximo. Sin rebotes, escalados, cursores personalizados ni efectos magnéticos.
- Enlaces de texto: subrayado visible. Filas no clicables: sin cursor pointer ni animación de hover que sugiera una acción inexistente.
- Foco de teclado: contorno de 2 px, separado 4 px. Incluir enlace `Saltar al contenido` visible al recibir foco.
- Scroll nativo, sin secuestrar la rueda ni animar la entrada de cada sección. Respetar `prefers-reduced-motion` eliminando las transiciones.
- Un H1 y jerarquía H2/H3 consistente; usar `nav`, `main`, `section`, `article`, listas y `footer` según su función.
- Texto visible en gris medio o más claro, nunca en el gris reservado para divisores. Los pares calculados figuran arriba; comprobar en el navegador que los estilos aplican esos valores sin opacidad.
- Sin alturas fijas para párrafos, recortes de títulos o información accesible únicamente con el ratón. Comprobar 320 px de ancho y zoom al 200 %.

## 7. Alcance de la fase 3, tras aprobación

Se entregará un HTML5 íntegro y responsive, con CSS en `<style>` y JavaScript vanilla en `<script>`. Las únicas dependencias externas serán las fuentes de Google; no se requieren librerías de interfaz, paquetes de iconos o frameworks de JavaScript.

El archivo autocontenido podrá servir como `templates/index.html` en el proyecto Flask existente, conservando la ruta de `app.py`. En esa versión no se enlazará `static/style.css`: los estilos estarán en el propio HTML, como pide el encargo. Los archivos existentes no se eliminarán de forma innecesaria.

La implementación se presentará en Lienzo si está disponible. Si no se puede abrir, se usará la alternativa autorizada de un bloque HTML completo listo para vista previa. La disponibilidad se comprobará al comenzar la fase 3.

La interfaz debe funcionar sin errores; los datos no aportados permanecerán señalados. No se describirá el contacto como operativo ni el sitio como listo para publicar hasta completar y verificar sus canales reales y sustituir los marcadores públicos.

Validación prevista: navegación de las cinco secciones, acceso de teclado, contraste, tipografías de respaldo, ausencia de desbordamientos a 320/768/1440 px, respuesta HTML de Flask y enlaces reales de contacto. No se afirmará una revisión visual de la implementación antes de hacerla.

## 8. VERIFICACIÓN ANTI-CLICHÉ

Auditoría de esta especificación; no certifica todavía una implementación.

- [x] Cero degradados, box-shadow, glassmorphism o fondos translúcidos.
- [x] Radio fijado en 0 px; sin botones redondeados ni tarjetas flotantes.
- [x] Paleta carbón/marfil con tres grises neutros; sin azul de acento ni blanco/negro puros.
- [x] Serif editorial y monospace técnica obligatorias; sans reservada para lectura.
- [x] Índice lateral y retícula de proporciones desiguales; sin portada centrada con dos botones.
- [x] Servicios como cuatro filas de archivo; sin fila simétrica de tres columnas ni iconos decorativos.
- [x] Líneas de 1 px, espacios amplios y microinteracciones breves sin rebotes.
- [x] Textos basados en servicios confirmados; sin lemas vacíos ni promesas no verificadas.
- [x] Datos ausentes marcados como `[COMPLETAR: DATO]`, sin casos de éxito o canales ficticios.
- [x] Cinco secciones definidas, comportamiento móvil y navegación accesible previstos.
- [x] Sin programación del rediseño en fase 2. La página actual permanece sin cambios.

## 9. Revisión solicitada

Revisar la dirección visual, el titular, la distribución por secciones y los marcadores de información pendiente. Corregir cualquier detalle y dar luz verde expresa antes de comenzar la programación de la fase 3. Las referencias visuales pueden incorporarse durante esta revisión si se desea.

## 10. Implementación y verificación

- Archivo completo: `templates/index.html`, con estilos y JavaScript integrados. `app.py` sigue sirviendo la página con Flask. El CSS anterior se conserva, pero ya no se enlaza.
- Flask devuelve HTTP 200; cinco secciones, un H1, IDs únicos y todos los anclajes y referencias ARIA válidos.
- Los 49 tokens CSS de la especificación coinciden con la implementación, según revisión independiente.
- Comprobada en navegador la carga de Google Fonts, la navegación de las cinco secciones, el índice activo y la acción que lleva a Contacto.
- Comprobados anchos de 320, 768 y 1440 px: sin desbordamiento horizontal. Retícula de servicios apilada en móvil y tableta estrecha, e índice sticky en escritorio.
- Comprobados el foco visible de teclado en «Saltar al contenido» y su traslado al contenido principal al activarlo.
- JavaScript con sintaxis válida y sin errores de consola observados en la sesión de prueba.
- El zoom nativo al 200 % no pudo verificarse: los atajos del navegador integrado no cambiaron la escala. Las pruebas por ancho no sustituyen esa comprobación.
- Quedan pendientes de información real: proyectos publicables, equipo, forma de trabajo y canales de contacto. Los marcadores siguen visibles y no simulan funciones de contacto activas.
- No se ha publicado el sitio ni se han modificado archivos de configuración de Git.
