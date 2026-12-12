# CloudCore — Dirección visual, revisión 3

Estado: revisión 3 implementada y comprobada. Resultados y límites en la sección 11.

El usuario pide más movimiento, transparencias, partículas y una identidad próxima a Minecraft. También solicita usar únicamente la nube y el hielo del logo, cambiar la tipografía y mejorar el contraste. Estas instrucciones sustituyen las restricciones anteriores que prohibían transparencias y animaciones o exigían titulares serif. La revisión continúa el trabajo ya autorizado; no requiere reiniciar el proceso de aprobación inicial.

La revisión 2 se conserva en `backups/DESIGN-visual-v2.md`. La primera propuesta editorial permanece en `backups/DESIGN-editorial-v1.md` y `backups/index-editorial-v1.html`. Las pruebas de versiones anteriores no se consideran pruebas de esta implementación.

## 1. Objetivo y contenido confirmado

CloudCore presta servicios técnicos a otros estudios para crear eventos de Minecraft: desarrollo de plugins, configuración de servidores, creación de mecánicas y soporte técnico para eventos.

El sitio mantiene Inicio, Servicios, Proyectos, El estudio y Contacto. Su propósito es presentar al estudio, explicar su oferta, mostrar el material visual compartido y facilitar futuras consultas. Los textos deben ser claros, profesionales y específicos.

Las capturas no prueban la autoría de mapas, modelos o construcciones. No se añaden estos servicios, clientes, resultados ni participación concreta a partir de lo que aparece en las imágenes.

Continúan pendientes nombres de eventos, créditos, alcance real del trabajo, equipo, forma de trabajo y canales de contacto. Se usan marcadores visibles `[COMPLETAR: DATO]`, sin botones o formularios que simulen recibir mensajes.

## 2. Identidad y dirección de arte

Concepto: tecnología de eventos dentro de un mundo de bloques, luz fría y hielo. La caverna y las demás capturas proporcionan el escenario; la nube y el cubo de hielo identifican CloudCore.

La interfaz utiliza fondos azul oscuro, textos claros, acentos cian y azul. Paneles de vidrio oscuro, partículas de píxel y movimientos breves conectan los módulos. La composición sigue dando protagonismo a las imágenes, con navegación superior y galería asimétrica.

La mejora de contraste es parte de la implementación: el vidrio tendrá una base oscura suficientemente opaca y un respaldo sólido. No se asume que el desenfoque garantiza legibilidad. Los pares de color sólidos y el texto sobre imagen se comprobarán por separado.

Se evita añadir resplandores invasivos, grandes desenfoques detrás de párrafos, animaciones elásticas o iconos genéricos. Las esquinas siguen siendo rectas o casi rectas, acordes con el lenguaje de bloques. La transparencia y el movimiento se usan en lugares concretos; no convierten cada línea de texto en un efecto.

## 3. Logo

El recurso de interfaz previsto es `static/images/cloudcore-mark.png`: recorte transparente de la nube y el cubo de hielo, generado mediante ImageGen a partir del logo aportado por el usuario. Su creación e integración deben verificarse antes de describirlas como terminadas.

- Mostrar solamente nube y hielo, con fondo transparente.
- Conservar la identidad reconocible de las formas y el estilo de píxel.
- No añadir copos, brillos, letras ni elementos nuevos al símbolo.
- Sustituir las apariciones del JPG con fondo en la cabecera, portada y sección del estudio por el recorte cuando esté disponible.
- Conservar `static/images/cloudcore-logo.jpg` como original de referencia, sin borrarlo ni sobrescribirlo.
- Ajustar el símbolo mediante sus dimensiones intrínsecas, sin deformarlo.

El símbolo tendrá levitación suave cuando los efectos estén activos. El nombre CloudCore podrá aparecer letra por letra al iniciar, manteniendo un nombre accesible completo y legible sin depender de la animación.

## 4. Tokens y tipografía

```css
:root {
    --bg: #07111F;
    --surface: #101F33;
    --ink: #F3F9FF;
    --text: #C4D7E8;
    --muted: #A4BCD1;
    --line: #34506A;
    --ice: #9DE4FF;
    --blue: #80B7FF;

    --glass: rgba(9, 22, 40, .88);
    --glass-blur: 18px;

    --display: 'Oxanium', Arial, sans-serif;
    --sans: 'Space Grotesk', Arial, sans-serif;
    --mono: 'IBM Plex Mono', 'Courier New', monospace;
}
```

Fuentes enlazadas con Google Fonts y `display=swap`:

- Oxanium 500/600/700 para títulos y marca.
- Space Grotesk 400/500/600 para párrafos y lectura general.
- IBM Plex Mono 400/500 para etiquetas, índices y metadatos.

Se elimina Instrument Serif y el tratamiento en cursiva de los titulares. Los títulos deben tener una presencia geométrica y técnica; no se reemplazan por una fuente píxel difícil de leer en párrafos.

El tamaño de los títulos será fluido con `clamp()`, sin forzar una sola línea. Los textos extensos conservan un tamaño mínimo de 1 rem, interlineado cómodo y ancho de lectura controlado. Se permiten saltos de línea de palabras largas y marcadores.

### Aplicación del vidrio

Panel principal: fondo `rgba(9, 22, 40, .88)` y `backdrop-filter: blur(18px)`. Si el navegador no admite desenfoque, se mantiene una superficie sólida de respaldo. Los textos nunca dependen de una imagen de fondo clara u oscura para ser legibles.

Cabecera, panel de portada y módulos puntuales pueden usar vidrio. La galería conserva las capturas sin filtros de color. La tabla de contraste se añadirá después de medir los pares usados; esta especificación no garantiza por sí sola el resultado sobre imágenes variables.

## 5. Composición y adaptación

### Escritorio

La cabecera superior presenta símbolo transparente, marca y cinco enlaces. El vidrio puede permanecer sticky en escritorio. Los destinos de los anclajes deben reservar espacio para que la cabecera no cubra los títulos.

La portada mantiene la caverna cian como imagen principal. Su panel de vidrio tendrá más contenido de marca: símbolo recortado, titular geométrico, descripción breve y chips con las áreas de trabajo. La lectura de las palabras tiene prioridad frente al detalle de la imagen bajo el panel.

Servicios sigue organizado en filas técnicas. La galería de seis capturas mantiene proporciones asimétricas 7/5. El estudio y Contacto combinan encabezados y contenido en columnas desiguales.

### Tableta y móvil

Se conservan los puntos principales de adaptación de 1000 y 700 px, comprobando el ancho real del contenido. La cabecera móvil permanece en flujo normal y no ocupa una capa fija sobre la página.

La navegación es visible, puede distribuirse en varias líneas y no requiere hover. La portada apila imagen y panel cuando su superposición reduciría la lectura. La galería pasa a una columna. Los chips se ajustan en líneas, sin provocar scroll horizontal.

Los controles tienen superficie suficiente para tocar y un foco claramente visible. El diálogo de imágenes debe mantener imagen, título y controles alcanzables en pantallas pequeñas y orientación horizontal.

## 6. Secciones

### Inicio — `#inicio`

- Identidad CloudCore con el recorte de nube y hielo.
- Caverna cian protagonista.
- Titular sobre el trabajo técnico que hace posible un evento, en Oxanium sin cursivas.
- Descripción de plugins, servidores, mecánicas y soporte técnico para otros estudios.
- Chips descriptivos de esas cuatro áreas, sin interacciones falsas.
- Acción de consulta que lleva a Contacto.
- Control visible de efectos, con estado «Efectos: activos» o «Efectos: pausados».

### Servicios — `#servicios`

Se mantienen cuatro servicios confirmados:

| Servicio | Alcance del texto |
| --- | --- |
| Desarrollo de plugins | Funciones a medida para lo que necesita el evento. |
| Configuración de servidores | Servidor y plugins según los requisitos del proyecto. |
| Creación de mecánicas | Reglas, interacciones y sistemas de juego. |
| Soporte técnico | Operación técnica y resolución de incidencias durante el evento. |

No añadir garantías de rendimiento, cobertura permanente, versiones o plazos no confirmados.

### Proyectos — `#proyectos`

Se mantiene la galería ampliable de las seis capturas locales:

| Recurso | Contenido descriptivo |
| --- | --- |
| `caverna-cian.png` | Caverna con iluminación cian. |
| `sala-prismarina.png` | Interior y cúpula de prismarina. |
| `galeria-vitrales.png` | Galería de piedra clara con vitrales. |
| `fortaleza-exterior.png` | Fortaleza exterior nocturna. |
| `arena-interior.png` | Arena circular oscura. |
| `escena-personajes.png` | Escena de personajes en bloques del End. |

Nota de atribución visible: «Material visual compartido por CloudCore. Fichas de proyecto y participación por completar.» Los títulos de las escenas no se presentan como nombres verificados de eventos.

La galería conserva los colores originales. El recorte de miniaturas es solo CSS; la ampliación utiliza `object-fit: contain` para ver la imagen completa. Las fichas pendientes se identifican con `[COMPLETAR: NOMBRES DE LOS EVENTOS, CRÉDITOS Y PARTICIPACIÓN DE CLOUDCORE]`.

### El estudio — `#estudio`

Presentación de la especialización técnica y colaboración con otros estudios. El símbolo transparente refuerza la identidad. Equipo y metodología continúan como campos pendientes hasta recibir información real.

### Contacto — `#contacto`

Se invita a indicar el estudio, el evento, las fechas previstas y el apoyo técnico necesario. Correo y Discord permanecen marcados hasta confirmar sus destinos. No se declara que un canal funciona mientras sea un marcador.

## 7. Movimiento y partículas

### Revelado de contenido

Las secciones pueden aparecer progresivamente en unos 650 ms, con desplazamiento corto y cambio de opacidad. No hay scroll hijacking, navegación forzada, secuencias que bloqueen la página ni contenido necesario que solo aparezca tras una animación.

Sin JavaScript, todo el contenido se muestra. Con movimiento reducido o efectos pausados, los elementos aparecen en su posición final, sin esperar a una animación.

### Identidad animada

La nube y el hielo pueden levitar con una oscilación lenta y discreta. El nombre se revela letra por letra una vez al inicio. La palabra completa permanece disponible para tecnología de asistencia; las letras decorativas individuales no duplican el nombre accesible.

### Divisores

Líneas finas conectan las secciones. Un número reducido de cuadrados puede recorrerlas cuando los efectos estén activos. Su función es decorativa, sin representar progreso, disponibilidad o estado real del estudio.

### Partículas

Un canvas decorativo muestra pocas partículas cuadradas, en cian y azul moderados. Debe quedar fuera del árbol accesible y no recibir eventos del puntero ni cubrir controles. La densidad y la frecuencia se limitan, especialmente en móvil.

La animación se pausa al ocultar la pestaña o abrir el visor modal. Al volver, no acumula tiempo para producir saltos grandes. El bucle de renderizado debe liberarse o detenerse cuando no es necesario.

### Control de efectos

El control «Efectos: activos/pausados» detiene o reanuda partículas, levitación, letras y movimientos de conexión de forma coherente. Su etiqueta y estado accesible deben describir el resultado real. No basta con ocultar el canvas mientras el bucle sigue trabajando.

Se respeta `prefers-reduced-motion`: el estado inicial reduce o desactiva el movimiento y el contenido permanece completo. Cambios de esa preferencia durante la sesión deben manejarse sin dejar elementos ocultos. Pausar efectos no altera la navegación ni la apertura de imágenes.

## 8. Accesibilidad y galería

- Enlace «Saltar al contenido», un H1 y jerarquía de encabezados consistente.
- Anclajes nativos y navegación usable sin JavaScript.
- Foco de al menos 2 px con separación visible sobre fondos oscuros o vidrio.
- Imágenes con texto alternativo descriptivo y dimensiones intrínsecas correctas.
- Enlaces al original de cada captura como respaldo si el visor no está disponible.
- Diálogo modal nativo, con título accesible, conteo de imagen, Cerrar, Anterior y Siguiente.
- Escape cierra el visor; el foco entra en él y vuelve al enlace de origen al cerrar.
- El fondo no se puede interactuar mientras el modal está abierto; las animaciones decorativas se pausan.
- Los cambios de imagen se anuncian con discreción y no recargan toda la página.
- Los controles no dependen de un icono o color para comunicar su acción.
- Ninguna animación limita la lectura o obliga a esperar para acceder a una sección.

## 9. Implementación y archivos

`templates/index.html` contiene HTML5, CSS en `<style>` y JavaScript vanilla en `<script>`. Flask conserva la ruta de `app.py`. Las fuentes de Google y las imágenes locales son recursos externos al archivo de código.

Las seis capturas permanecen en `static/images/` sin modificaciones de contenido. El símbolo `cloudcore-mark.png` ya está integrado; es un PNG RGBA de 1536 × 1024 con transparencia comprobada en el exterior del símbolo. El JPG original y los respaldos de las revisiones anteriores se conservan.

La revisión no requiere introducir una biblioteca de animación: CSS, IntersectionObserver y un canvas ligero bastan para los efectos previstos. La ausencia o fallo de estos mecanismos no debe impedir consultar la página.

## 10. Auditoría de las nuevas reglas

Esta lista describe la dirección solicitada, no pruebas finales ya realizadas:

- [x] Las transparencias y animaciones responden a la petición actual y sustituyen las prohibiciones de la propuesta anterior.
- [x] La serif y cursivas se reemplazan por Oxanium, Space Grotesk e IBM Plex Mono.
- [x] El símbolo previsto contiene solo nube y hielo, sin el fondo del JPG.
- [x] La caverna y la galería continúan mostrando el material visual aportado.
- [x] Los efectos se subordinan a legibilidad, rendimiento, pausa y movimiento reducido.
- [x] No se inventan clientes, autores, casos de éxito ni nuevas prestaciones.
- [x] Contactos y datos faltantes permanecen identificados.
- [x] Se prevén respaldo sólido para el vidrio y contenido completo sin JavaScript.

## 11. Verificación realizada y límites

- Flask responde 200 para la página y los recursos. IDs únicos, referencias de anclas válidas y sintaxis de los dos scripts comprobada.
- Retiradas de la interfaz las referencias al JPG con fondo y a Instrument Serif. Fuentes nuevas cargadas y Oxanium aplicada a titulares.
- PNG de nube y hielo inspeccionado: 1536 × 1024, formato ARGB y alpha 0 en píxeles exteriores. Original preservado; generación editada mediante herramienta ImageGen integrada. Prompt exacto en `backups/logo-cutout-prompt.txt`.
- Vidrio comprobado en navegador: rgba(9,22,40,.88) y backdrop-filter blur(18px).
- Sin desbordamiento horizontal observado a 320, 768 y 1440 px. Cabecera en flujo normal en móvil.
- Control de efectos comprobado en navegador: al pausar quita motion-ready, detiene la animación del logo y deja cero secciones ocultas. Al reanudar recupera el movimiento.
- El visor de galería pausa los efectos al abrirse y los reanuda al cerrarse con Escape.
- Sin errores de consola observados. Los anclajes conservan navegación nativa con desplazamiento suave cuando los efectos están activos.
- Prueba Node vm del módulo real: movimiento reducido inicial y dinámico, ocultación de pestaña, apertura del diálogo y pausa manual cancelan los ciclos rAF y sincronizan botón/clases. Es una simulación del DOM y matchMedia, no una emulación de preferencias del navegador.
- Las seis capturas originales permanecen intactas; contactos y datos de proyectos todavía deben completarse.

### Contraste calculado

Cálculo de luminancia sRGB. Para el vidrio se usa el caso conservador de un fondo blanco detrás de rgba(9,22,40,.88). El texto permanece opaco.

| Texto | Fondo sólido #07111F | Vidrio sobre blanco |
| --- | --- | --- |
| Principal #F3F9FF | 17.86:1 | 12.24:1 |
| Párrafos #C4D7E8 | 12.83:1 | 8.80:1 |
| Secundario #A4BCD1 | 9.64:1 | 6.61:1 |
| Acento #9DE4FF | 13.50:1 | 9.25:1 |

Estos valores describen los pares de color elegidos, no una garantía de “contraste perfecto” para cualquier modificación futura. Las líneas y partículas decorativas no se usan como texto. Los paneles cuentan con un respaldo sólido cuando no hay soporte para backdrop-filter.
