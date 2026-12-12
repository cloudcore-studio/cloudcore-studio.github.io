# CloudCore — Dirección editorial monocromática, revisión 4

Estado: implementada y comprobada en local el 11 de diciembre de 2026.

La petición más reciente sustituye la revisión 3: se eliminan vidrio, degradados, sombras, partículas, animaciones decorativas y acentos cromáticos. El objetivo es una presentación editorial sobria de un estudio técnico de Minecraft, con servicios concretos y una consulta de alcance como acción principal.

La implementación anterior se conserva en `backups/index-effects-v3.html` y `backups/DESIGN-effects-v3.md`. Las pruebas de esa revisión no se reutilizan como evidencia de esta versión.

## 1. Negocio y contenido confirmado

CloudCore presta servicios a otros estudios para eventos de Minecraft: desarrollo de plugins, configuración de servidores, creación de mecánicas y soporte técnico.

La página presenta esa oferta, el material visual compartido y un espacio de contacto. No se inventan clientes, métricas, testimonios, nombres de eventos, garantías de rendimiento, precios, plazos ni cobertura. Las capturas no prueban autoría de mapas o participación técnica. Los datos pendientes permanecen visibles mediante `[COMPLETAR: ...]`.

## 2. Auditoría y respuesta de diseño

1. La acumulación de vidrio, brillo y partículas competía con la lectura: sustituida por superficies sólidas y jerarquía tipográfica.
2. Los movimientos de marca y divisores añadían decoración a cada bloque: retirados; las interacciones son inmediatas y funcionales.
3. El lenguaje de portada no concretaba suficientemente la propuesta: ahora el titular describe la implementación de mecánicas y el subtítulo identifica al cliente y los servicios.
4. Las descripciones de servicios no permitían delimitar una compra: ahora cada entrada distingue problema, entregables propuestos y resultado esperado.
5. Faltaban respuestas a objeciones y evidencia estructurada: añadidos proceso, seis preguntas y ficha de intervención, con datos reales por completar.

## 3. Sistema visual

Paleta de galería oscura, sin negro o blanco puros:

| Token | Valor | Uso |
| --- | --- | --- |
| `--bg` | `#0B0B0C` | Fondo principal |
| `--surface` | `#171718` | Superficie de apoyo |
| `--ink` | `#EAE8E3` | Titulares y controles |
| `--text` | `#BABABA` | Lectura de párrafos |
| `--muted` | `#949494` | Etiquetas, índices y datos pendientes |
| `--rule` | `#363636` | Líneas estructurales decorativas |

No se emplean degradados, `box-shadow`, `drop-shadow`, `backdrop-filter`, superficies RGBA ni esquinas redondeadas. No hay emojis ni filas de tarjetas con iconos genéricos.

El símbolo de nube y hielo permanece en `static/images/cloudcore-mark.png`; el JPG original se conserva. Todas las imágenes de la interfaz, incluido el símbolo, se presentan mediante `filter: grayscale(1)`. El filtro no altera los archivos originales. El favicon utiliza el PNG original.

## 4. Tipografía

Google Fonts con `display=swap` y alternativas locales:

- Instrument Serif regular y cursiva para titulares y preguntas.
- IBM Plex Mono 400/500 para marca, navegación, índices, botones y etiquetas.
- Inter 400/500 para lectura de párrafos.

Los tamaños se definen mediante variables en `:root` y `clamp()`. El título principal usa `clamp(3.5rem, 6.4vw, 7.25rem)`; las secciones, `clamp(2.5rem, 4.2vw, 4.5rem)`. Los párrafos parten de 1 rem. El interlineado, la longitud de lectura y los saltos de palabras largas están controlados.

## 5. Retícula y adaptación

CSS Grid asimétrico, líneas finas y espacio negativo:

- Portada 8/4; la imagen está debajo, sin texto superpuesto.
- Encabezados de sección 7/5.
- Catálogo técnico 4/8, sin tarjetas flotantes.
- Galería alternando 7/5 y 5/7.
- Proceso mediante filas ordenadas, con número, fase y descripción.
- Preguntas 4/8 y contacto 7/5.

La cabecera está en flujo normal. A 1000 px reorganiza la navegación; a 760 px las composiciones pasan a una columna. Los enlaces permanecen visibles y se distribuyen en varias líneas. Ningún contenido esencial depende de hover, animaciones o JavaScript.

## 6. Estructura y textos

### Inicio — `#inicio`

Titular de siete palabras: «Tus reglas, convertidas en mecánicas de Minecraft.»

El subtítulo explica plugins, configuración y soporte para estudios con requisitos propios. La acción «Consultar el alcance» conduce a Contacto. El texto auxiliar pide idea, fecha y trabajo técnico necesario. La caverna aporta contexto visual.

### Servicios — `#servicios`

Cuatro entradas numeradas, cada una con problema, entregables propuestos y resultado esperado:

1. Plugins: funciones acordadas, configuración e instrucciones de instalación y uso.
2. Servidores: configuración acordada, registro de ajustes y dependencias, puesta en marcha.
3. Mecánicas: reglas y estados, parámetros y escenarios de prueba.
4. Soporte: cobertura acordada, canal de coordinación y registro de incidencias.

Estos entregables constituyen una propuesta de redacción comercial que CloudCore debe validar. No se presentan resultados esperados como garantías contractuales. Versiones, dependencias, plazos y cobertura se delimitan por encargo.

### Proceso — `#proceso`

Cuatro fases propuestas: contexto, alcance, implementación y revisión, preparación del evento. El proceso real queda marcado para validación.

### Proyectos — `#proyectos`

Se conservan las seis capturas y sus rutas. Los títulos describen escenas, no nombres de eventos verificados. La ficha de intervención contempla evento/cliente, intervención técnica, resultado verificable y créditos. Todos los datos no aportados quedan pendientes.

### El estudio — `#estudio`

Presentación factual de la especialidad y colaboración entre estudios. Equipo y experiencia acreditable pendientes.

### Preguntas — `#preguntas`

Seis elementos nativos `details`/`summary`: contratación de servicios, servidor existente, información para consultar, coste y tiempo, cobertura de soporte y cambios de reglas. Las condiciones comerciales desconocidas tienen marcadores explícitos.

### Contacto — `#contacto`

Invita a compartir estudio, evento, fechas, funciones y recursos existentes. Correo y Discord siguen pendientes. No se simula recepción de mensajes ni se crean destinos ficticios.

## 7. Comportamiento y accesibilidad

- HTML5 semántico, un H1, encabezados de sección y textos alternativos descriptivos.
- Enlace para saltar al contenido, foco visible y controles con área útil.
- Navegación nativa por anclas con desplazamiento suave; `prefers-reduced-motion` desactiva el desplazamiento animado.
- Indicador `aria-current="location"` sincronizado con la sección visible mediante JavaScript vanilla.
- Hover inmediato: inversión en acciones y subrayados en enlaces, sin transiciones elásticas.
- Preguntas operativas sin JavaScript.
- Galería con diálogo nativo, título y contador, anterior/siguiente, flechas de teclado y Escape.
- Al cerrar el visor se devuelve el foco al enlace de origen.
- Las miniaturas enlazan al archivo original como alternativa sin JavaScript.
- Sin dependencias de animación, canvas de partículas ni contenido oculto pendiente de revelado.

## 8. Integración y archivos

`templates/index.html` contiene el HTML, todo el CSS en un bloque `style` y JavaScript vanilla en un bloque `script`. Se sirve mediante Flask; `app.py` permanece intacto. Las fuentes de Google y las imágenes locales son dependencias externas del documento, por lo que no se trata de un archivo offline autónomo.

Se conservan las rutas de imágenes, los anclajes anteriores y los identificadores utilizados por el visor. El archivo anterior no contenía etiquetas Jinja ni formularios: no se eliminan contratos de plantillas, atributos `name` o destinos `action`. Los elementos retirados pertenecían exclusivamente a los efectos descartados.

`static/style.css` es un archivo heredado que no se carga en esta versión. La fuente vigente de estilos es `templates/index.html`.

## 9. Verificación realizada

- Flask: respuesta 200 de `/` y de todas las imágenes referenciadas.
- Estructura: un H1, identificadores únicos, anclas internas válidas y seis preguntas nativas.
- Compatibilidad: conservados `inicio`, `servicios`, `proyectos`, `estudio`, `contacto` y los controles de galería. Añadidos `proceso` y `preguntas`.
- Código: sintaxis del JavaScript comprobada; ausencia de las propiedades y efectos prohibidos revisada.
- Navegador: fuentes cargadas; Instrument Serif en el titular e Inter en párrafos.
- Adaptación: sin desbordamiento horizontal a anchos de viewport de 320, 768 y 1440 px. Inspección visual de portada, catálogo, preguntas y visor.
- Navegación: clic en Servicios alcanza el ancla y establece el indicador activo.
- Preguntas: expansión comprobada a 320 px, sin desbordamiento.
- Galería: apertura, imagen siguiente, carga de imagen, cierre con Escape y retorno de foco comprobados.
- Consola: sin errores observados durante la revisión.

Contraste calculado mediante luminancia relativa sRGB sobre los fondos sólidos:

| Texto | Fondo principal | Superficie de apoyo |
| --- | --- | --- |
| `#EAE8E3` | 16,07:1 | 14,63:1 |
| `#BABABA` | 10,14:1 | 9,23:1 |
| `#949494` | 6,49:1 | 5,91:1 |

Estas mediciones verifican los pares de texto utilizados; no equivalen a una auditoría completa de accesibilidad con tecnologías de asistencia.

## 10. Pendientes antes de publicar

Confirmar correo y Discord; sustituir los marcadores de equipo, experiencia, proyectos, créditos y métricas; validar entregables, proceso y condiciones comerciales. La revisión está disponible en el servidor local, sin publicación externa.
