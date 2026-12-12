# CloudCore — Brutalismo ácido y gráfica cinética, revisión 5

Fecha: 11 de diciembre de 2026.
Estado: implementación terminada y comprobada en local. Resultados y límites en la sección 12.

La petición actual sustituye la dirección monocromática de la revisión 4. La referencia visual aporta tipografía comprimida, collage y composición editorial. La paleta oscura naranja/amarillo y las interacciones siguen la especificación escrita más reciente del usuario.

La revisión anterior se conserva en `backups/index-editorial-v4.html` y `backups/DESIGN-editorial-v4.md`. El inventario técnico de origen está en `backups/contract-editorial-v4.json`. No se trasladan resultados de pruebas anteriores a esta revisión.

## 1. Propósito y contenido confirmado

CloudCore es un estudio técnico que presta servicios a otros estudios para eventos de Minecraft: desarrollo de plugins, configuración de servidores, creación de mecánicas y soporte técnico.

La página permite comprender esa oferta, explorar el material visual, preparar un resumen de alcance y contactar por Discord. Los textos comerciales son concretos; no se inventan clientes, testimonios, métricas, garantías de rendimiento, tarifas o fechas de entrega.

Las capturas sirven como contexto visual. No acreditan por sí mismas autoría de mapas ni participación técnica. Las fichas pendientes mantienen marcadores `[COMPLETAR: ...]` hasta contar con información real.

## 2. Paleta y superficies

| Función | Valor | Aplicación |
| --- | --- | --- |
| Fondo principal | `#0A0A0A` | Lienzo mate oscuro |
| Superficie secundaria | `#111111` | Filas y paneles |
| Superficie interna | `#161616` | Ventanas técnicas y zonas de apoyo |
| Texto principal | `#F5F5F2` | Titulares y lectura principal |
| Naranja seguridad | `#FF4D00` | Bordes inactivos, índices y acentos |
| Amarillo ácido | `#D4FF00` | Estado activo, etiquetas y acciones principales |
| Texto sobre acentos | `#0A0A0A` | Legibilidad en botones, cinta y etiquetas |

Los colores se centralizan en variables de `:root`. Los neutros secundarios deben mantener contraste suficiente sobre los fondos sólidos. No se usan degradados morados/azules, vidrio ni sombras difusas.

La única transición cromática mediante degradado prevista es la cinta amarillo ácido/naranja solicitada expresamente. Las superficies restantes son sólidas. Los bordes estructurales son nítidos, de 1–1,5 px.

Las filas de servicio usan `border-radius: 6px`. Las etiquetas y las acciones señaladas por el usuario pueden usar `999px`. Las demás piezas mantienen geometría recta.

## 3. Tipografía y encuadre

- Anton regular, en mayúsculas, para titulares monumentales y encabezados condensados.
- Interlineado display de `0.92`; tamaños fluidos con `clamp()` y saltos adaptables.
- JetBrains Mono para numeración, navegación, métricas, etiquetas y fragmentos técnicos.
- Inter para párrafos extensos, con alternativas del sistema.
- Google Fonts con `display=swap`; no se agrega una dependencia de JavaScript para tipografía.

Las marcas de registro, miras y códigos de barras son decorativos y quedan fuera del árbol accesible. No representan telemetría, coordenadas del estudio ni cifras verificadas.

La franja superior puede mostrar `STATUS // READY` y pasar a `STATUS // ACTIVE` cuando inicia la interfaz. Ese estado describe el funcionamiento local de la página, no disponibilidad comercial, uptime o capacidad operativa del estudio.

## 4. Portada — `#inicio`

Composición asimétrica: titular monumental a la izquierda y collage de alto contraste a la derecha. La propuesta debe mencionar el desarrollo técnico para eventos de Minecraft.

La composición usa las capturas existentes en blanco y negro, el símbolo de nube/hielo y una etiqueta ácida. Los filtros y recortes son de presentación; se conservan los archivos originales.

La portada incluye descripción breve del trabajo entre estudios, acceso a Servicios y una acción de contacto. Las miras de esquina y los metadatos refuerzan el encuadre técnico sin competir con la lectura.

## 5. Cinta cinética

Una franja de lado a lado conecta Inicio y Servicios con `transform: rotate(-2deg)`. El texto recorre horizontalmente la cinta y utiliza separadores `//` y `★`.

Contenido: plugins, servidores, mecánicas y soporte para eventos de Minecraft. Las repeticiones necesarias para el movimiento no deben duplicar el texto accesible.

La cinta dispone de un control visible para pausar/reanudar. Respeta `prefers-reduced-motion` desde el primer renderizado y ante cambios de preferencia. El contenido sigue siendo legible con el movimiento detenido.

## 6. Matriz expandible — `#servicios`

Encabezado: `02 // SERVICIOS`. Se conservan las cuatro áreas confirmadas y todos sus identificadores originales.

| Fila | Servicio | Contenido del panel |
| --- | --- | --- |
| `01 /` | Desarrollo de plugins | Funciones acordadas, configuración e instrucciones de uso |
| `02 /` | Configuración de servidores | Ajustes, dependencias y puesta en marcha |
| `03 /` | Creación de mecánicas | Reglas, estados, parámetros y escenarios de prueba |
| `04 /` | Soporte técnico | Ventana de cobertura, coordinación y registro de incidencias |

Estado cerrado: borde y número naranja, título blanco, resumen o etiquetas compactas e indicador `+`. Estado abierto: borde y número amarillo ácido, indicador de cierre y detalle visible.

Cada encabezado incluye un botón accesible con `aria-expanded` y `aria-controls`. Clic, toque, Enter y Espacio permiten alternar. Hover y foco resaltan la fila; no abren contenido accidentalmente. Se mantiene una sola fila abierta, con posibilidad de cerrar todas.

La transición es breve y usa `cubic-bezier(0.16, 1, 0.3, 1)`. Se anula cuando el usuario solicita movimiento reducido. Los paneles cerrados no deben contener controles alcanzables mediante teclado.

El detalle combina descripción, problema y resultado esperado; entregables en etiquetas; mini-ventana oscura con esquema o pseudocódigo ilustrativo; medidor circular y una vista previa contextual.

Los ejemplos de código se identifican como ilustrativos, sin declarar integraciones o versiones no confirmadas. El `100%` del medidor describe cobertura de campos de la ficha mostrada, no rendimiento del servidor, uptime, calidad garantizada ni resultados de clientes.

Los entregables son una base de propuesta. Versiones, dependencias, plazos y cobertura deben acordarse para cada evento. La nota pendiente de validación comercial se conserva.

## 7. Configurador de alcance

Panel lateral compacto con posición sticky en escritorio dentro de la retícula de Servicios. En pantallas pequeñas pasa al flujo normal. No debe tapar contenido ni controles. Incluye minimizar/restaurar y una acción principal ácida.

| Control | Rango | Valor inicial | Interpretación |
| --- | --- | --- | --- |
| Alcance | 1–12 | 4 | Unidades o funciones previstas |
| Complejidad | 1–5 | 3 | Nivel orientativo de integración técnica |
| Semanas objetivo | 1–12 | 6 | Horizonte solicitado por el visitante |

Los tres controles son `input type="range"`, con etiquetas asociadas y valores visibles. JavaScript vanilla recalcula el resultado al recibir eventos `input`, incluido el uso mediante teclado.

La salida muestra un score de alcance, una categoría descriptiva y un resumen editable únicamente a través de los controles. El modelo es preliminar y orientativo; no equivale a un presupuesto, horas de trabajo ni una promesa de entrega.

Fórmula: `score = clamp(1, 100, round(50 × (alcance − 1) / 11 + 30 × (complejidad − 1) / 4 + 20 × (12 − semanas) / 11))`.

El peso del alcance es 50 puntos; el de complejidad, 30; el de presión del calendario solicitado, 20. El valor inicial 4/3/6 produce 40. Categorías: Acotado hasta 33, Intermedio de 34 a 66, Extenso desde 67. Estos pesos son una convención editorial para preparar la consulta, no datos históricos de productividad.

El resumen se puede copiar por acción explícita. Si el portapapeles no está disponible, el campo permite seleccionar y copiar manualmente, con un mensaje visible. No se envía información automáticamente a Discord ni a un backend.

La minimización actualiza `aria-expanded`, oculta el cuerpo del panel y mantiene accesible el control de restauración. Los cambios de resultado se anuncian con moderación para evitar saturar lectores de pantalla.

## 8. Secciones complementarias

`#proceso`: secuencia de contexto, alcance, implementación/revisión y preparación del evento. La forma de trabajo real sigue pendiente de validación.

`#proyectos`: las seis capturas, sus atributos `data-title` y sus rutas permanecen. La galería conserva ampliación, anterior/siguiente, Escape, foco al abrir y retorno al enlace de origen. Los nombres de eventos, créditos, intervención y resultados necesitan datos reales.

`#estudio`: descripción factual de CloudCore y símbolo de nube/hielo. No se inventan nombres del equipo ni experiencia.

`#preguntas`: respuestas sobre alcance, servidor existente, datos para consultar, coste/plazos, cobertura y cambios. Continúan las marcas de condiciones comerciales por validar.

`#contacto`: invitación a describir estudio, evento, fechas objetivo y apoyo requerido. El canal principal es el Discord del estudio y hay dos contactos directos de owners.

## 9. Discord confirmado por el usuario

| Destino | Enlace exacto |
| --- | --- |
| Servidor del estudio | `https://discord.gg/vZCk9dtVU` |
| Owner 01 | `https://discord.com/users/823903743342542889` |
| Owner 02 | `https://discord.com/users/1286861972205207584` |

Se integran como enlaces reales. Los nombres personales no se deducen de los identificadores. Abrir un enlace no implica enviar mensajes ni publicar el resumen. No se afirma haber comprobado la vigencia de la invitación o la disponibilidad de los owners.

## 10. Integridad técnica

`templates/index.html` contiene HTML5, CSS y JavaScript integrados. `app.py`, la ruta `/`, la función `inicio()` y `render_template("index.html")` deben permanecer sin cambios. No se crean endpoints.

El inventario original no contiene etiquetas Jinja, bloques lógicos de plantilla ni formularios. Se conservan todos los contratos existentes y cualquier incorporación nueva se limita al frontend.

Los 25 IDs de origen permanecen: ocho anclajes de contenido/sección, siete `titulo-*`, cuatro `servicio-*` y seis `viewer-*`. Las relaciones `aria-labelledby` y `aria-describedby` se mantienen coherentes.

Los seis `data-title` permanecen literalmente: Galería de vitrales, Bajo la cúpula, Escena en el End, Fortaleza nocturna, Caverna de luz y Arena circular, cada uno asociado a su imagen original.

Los siete recursos locales permanecen bajo `/static/images/`: `cloudcore-mark.png`, `caverna-cian.png`, `galeria-vitrales.png`, `sala-prismarina.png`, `escena-personajes.png`, `fortaleza-exterior.png` y `arena-interior.png`.

`static/style.css` continúa como archivo heredado no cargado. Las fuentes de Google y las imágenes locales son dependencias externas al HTML; el documento no es autónomo sin esos recursos.

## 11. Accesibilidad y adaptación

- Un H1, jerarquía semántica, enlace para saltar al contenido y texto alternativo en imágenes.
- Foco visible en enlaces, botones, deslizadores y resúmenes de preguntas.
- Navegación por anclas e indicador de sección activa; sin scroll hijacking.
- Sin JavaScript, la información de los servicios permanece visible y las imágenes enlazan al original.
- Galería modal nativa con controles rotulados y gestión del foco.
- Cinta pausable y movimiento reducido sin pérdida de contenido.
- Controles táctiles con espacio útil; párrafos legibles y títulos que se ajustan a la pantalla.
- Configurador apilado en móvil, sin ocultar la lectura ni provocar scroll horizontal.

## 12. Verificación realizada — 11 de diciembre de 2026

- Contrato comparado contra `backups/contract-editorial-v4.json`: los 25 IDs originales, seis atributos `data-title` con sus valores y asociaciones, siete recursos locales y ausencia de formularios/Jinja se conservan. `app.py` mantiene el mismo SHA-256.
- Flask responde 200 para `/` y los siete recursos referenciados. Hay 48 IDs únicos, un H1 y tres controles `range` con etiquetas. Anclas y referencias ARIA resuelven.
- Sintaxis del JavaScript validada con Node. El código no contiene `box-shadow`, `drop-shadow` ni `backdrop-filter`.
- Fuentes cargadas en navegador: Anton para titulares y JetBrains Mono para datos; párrafos y fichas a partir de 16 px.
- Diseño inspeccionado a 320, 768 y 1440 px, sin desbordamiento horizontal observado. Configurador lateral en escritorio y apilado en móvil.
- Acordeón probado con Enter y clic: una fila activa; `aria-expanded`, `aria-hidden` e `inert` reflejan el estado. Al contraer una fila previa se mantiene visible el encabezado elegido si conserva el foco.
- Los tres sliders responden al teclado y recalculan el resumen. Verificados índice inicial 40, extremo mínimo 01 y máximo 100.
- Copia del resumen comprobada con confirmación visible de éxito. La alternativa de selección manual si falla el portapapeles está implementada y revisada; no se forzó un fallo de permisos en el navegador.
- Minimización y restauración del configurador comprobadas, con `+`/`−` y nombres accesibles actualizados.
- Pausa y reanudación de la cinta comprobadas mediante su estado de animación calculado. El movimiento reducido se revisó en CSS/JS: pausa inicial, respuesta al cambio de preferencia y reanudación manual explícita. No se modificó la preferencia del sistema para esta revisión.
- Sin JavaScript, las fichas se muestran y su `aria-expanded` inicial es verdadero; la cinta permanece estática. Este respaldo se revisó en código, sin desactivar JavaScript en el navegador.
- Galería: apertura, avance de imagen, cierre con Escape y retorno del foco al enlace original comprobados. Las preguntas frecuentes se despliegan correctamente.
- Los tres enlaces de Discord coinciden con los proporcionados y se abren en pestaña nueva con `noopener noreferrer`. Se validaron los destinos en el HTML; no se inició sesión ni se enviaron mensajes ni se verificó la vigencia de la invitación externa.
- No se observaron errores de consola durante las pruebas.

La revisión verifica el funcionamiento local y los escenarios indicados; no equivale a una auditoría completa con todas las tecnologías de asistencia.

## 13. Pendientes de contenido

Confirmar nombres públicos del equipo, proyectos, créditos y resultados; validar entregables, proceso y condiciones comerciales. Los enlaces de Discord ya están proporcionados. Esta tarea mantiene el sitio en local y no publica externamente.
