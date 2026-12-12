# CloudCore — Gráfica cinética en tonos de hielo, revisión 6

Fecha: 11 de diciembre de 2026.
Estado: implementado y comprobado en el servidor local.

La dirección actual conserva la composición editorial, los titulares condensados y las interacciones de la revisión 5. Sustituye su paleta ácida por las dos paletas frías aportadas por el usuario, recupera el color original de las capturas y presenta a los owners con sus skins reales de Minecraft.

Los respaldos previos son `backups/index-acid-v5.html` y `backups/DESIGN-acid-v5.md`. Los resultados de pruebas anteriores no acreditan automáticamente esta revisión.

## 1. Propósito y contenido

CloudCore presta servicios técnicos a otros estudios para eventos de Minecraft: plugins, configuración de servidores, mecánicas y soporte técnico. La interfaz ayuda a entender esa oferta, explorar imágenes, preparar un resumen de alcance y contactar por Discord.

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

No se mantienen naranja seguridad, amarillo ácido, filtros de blanco y negro ni superficies de vidrio. Las superficies son sólidas, los bordes nítidos y las sombras difusas no forman parte del sistema. Los radios pequeños de las filas y las etiquetas redondeadas existentes conservan su función visual.

## 3. Tipografía y composición

- Anton en mayúsculas para títulos monumentales; interlineado de portada `0.92` y tamaños fluidos mediante `clamp()`.
- JetBrains Mono para navegación, numeración, controles, etiquetas y fragmentos técnicos.
- Inter para lectura de párrafos, con alternativas del sistema.
- Google Fonts con `display=swap`; sin biblioteca JavaScript para tipografía.

Se conserva la asimetría, el espacio negativo, las líneas de división y el contraste entre titulares grandes y datos pequeños. Las miras y códigos de barras son decorativos; no representan telemetría real.

## 4. Arquitectura y contrato del backend

El archivo de entrega es `templates/index.html`, con CSS y tres bloques JavaScript inline. `app.py`, la ruta `/` y el renderizado de `index.html` permanecen intactos. No se añaden endpoints, envíos de formularios ni dependencias pesadas.

Se preserva el contrato de la revisión 5: sus 48 identificadores originales, sus seis atributos `data-title`, las rutas y los enlaces existentes. Los identificadores del nuevo apartado y sus atributos se añaden sin reutilizar identificadores previos. Toda etiqueta Jinja, variable, bloque lógico o atributo de formulario existente debe conservarse sin alteración.

La navegación enlaza con Inicio, Servicios, Proyectos, El estudio, Equipo y Contacto. El nuevo destino es `#equipo`; siguen disponibles `#inicio`, `#servicios`, `#proceso`, `#proyectos`, `#estudio`, `#preguntas`, `#contacto` y el acceso directo a `#contenido`.

## 5. Portada y cinta cinética

La portada mantiene el titular técnico, la composición asimétrica y una captura original en color. El logotipo utiliza el recurso local de nube y hielo; las etiquetas acompañan al contenido sin tapar la parte principal de la imagen.

La cinta conserva su inclinación de `-2deg`, el desplazamiento continuo y los separadores `//` y `★`, adaptados a la paleta fría. Su control permite pausar y reanudar el movimiento. Sin JavaScript conserva contenido legible; con reducción de movimiento no debe obligar al visitante a ver desplazamiento continuo.

## 6. Matriz de servicios

Las cuatro filas corresponden a plugins, configuración de servidores, mecánicas y soporte técnico. Cada una conserva descripción, problema, entregables y resultado esperado, junto con vista técnica y etiquetas.

La fila activa utiliza el acento hielo; las demás emplean el acento secundario. La expansión conserva `cubic-bezier(0.16, 1, 0.3, 1)` y respeta reducción de movimiento. Puede existir una fila expandida o ninguna.

Los activadores son botones con `aria-expanded` y `aria-controls`; el contenido cerrado no debe recibir foco. Al cambiar de fila se conserva una posición de lectura útil. Sin JavaScript el contenido de los servicios permanece disponible.

Los fragmentos de código ilustran entregables. El círculo `100%` representa que están descritos los tres apartados de la ficha, no una promesa de rendimiento, disponibilidad o éxito del evento.

## 7. Configurador de alcance

Se mantienen los tres deslizadores: alcance de 1 a 12, complejidad de 1 a 5 y objetivo temporal de 1 a 12 semanas. Los valores iniciales son 4, 3 y 6, respectivamente.

La puntuación orientativa es `clamp(1, 100, round(50 × (alcance − 1) / 11 + 30 × (complejidad − 1) / 4 + 20 × (12 − semanas) / 11))`. El resultado inicial es 40: Acotado hasta 33, Intermedio de 34 a 66 y Extenso desde 67.

Es una referencia para conversar, no un presupuesto ni una fecha comprometida. El resumen puede copiarse; si el portapapeles falla, se ofrece selección manual. No se envía automáticamente. El panel admite minimizar y pasa al flujo normal en pantallas pequeñas.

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

El apartado `#equipo` presenta a Icelay como owner principal y a Mqwtzz como owner, en dos composiciones complementarias. La segunda tiene un desplazamiento vertical en escritorio; en móvil se apilan sin ese desplazamiento.

- Icelay: nombre de cuenta `iCelaay`; [perfil de NameMC](https://es.namemc.com/profile/iCelaay.1).
- Mqwtzz: nombre de cuenta `mqwtzz`; [perfil de NameMC](https://es.namemc.com/profile/mqwtzz.1).

Los personajes se construyen con CSS 3D y texturas reales locales de 64 × 64 píxeles. Ambos modelos son `slim`, con brazos de tres píxeles y sus capas exteriores de skin. Las texturas mantienen `image-rendering: pixelated`; no se sustituyen por retratos generados.

La capa Menace de 64 × 32 píxeles aparece en ambos modelos según la petición del usuario. «Ver capa» gira el personaje y cambia a «Ver frente»; los botones conservan `aria-controls` y `aria-pressed`. El giro no depende de pasar el ratón. Hay flotación suave y oscilación de la capa, sujetas al control de movimiento.

Los recursos son `static/images/team/icelay-skin.png`, `mqwtzz-skin.png` y `menace-cape.png`. `static/images/team/sources.json` registra UUID, nombre, modelo, URL original, dimensiones, SHA-256 y fecha de consulta. Son copias sin modificación de texturas obtenidas mediante las API públicas de Mojang y su servidor de texturas.

La identidad de Menace se contrastó con [Minecraft Wiki](https://minecraft.wiki/w/Menace_Cape) y [MCProfiles](https://mcprofiles.me/capes/official/menace). En la consulta del 11 de diciembre de 2026, Mqwtzz llevaba esa capa; iCelaay llevaba otra. Mostrar Menace en esta web no modifica ninguna cuenta ni acredita que ambas cuentas posean esa capa. Los archivos son una captura de ese momento, no una sincronización automática.

No se atribuye una licencia que la API no haya proporcionado; derechos y autoría permanecen con sus titulares. Si una textura no carga, el apartado mantiene identificación y enlace al perfil. Sin JavaScript se informa de la limitación de la vista 3D y los enlaces siguen disponibles.

## 10. Movimiento y estela del puntero

La estela usa un canvas decorativo de pantalla completa, `pointer-events: none` y `aria-hidden`. Dibuja partículas cuadradas en hielo, agua y salvia: máximo 44 partículas, dibujo a un máximo de 30 fps y densidad de píxeles limitada a 1.5.

Se emiten como máximo dos partículas por evento, con límites de distancia y tiempo; no se conectan saltos grandes del puntero. El bucle termina cuando no quedan partículas. El cursor original permanece visible.

Solo funciona con ratón y puntero fino. Se limpia al usar teclado, tocar la pantalla, arrastrar, desplazar la página, salir del documento, cambiar de ventana o esconder la pestaña. No debe interceptar enlaces, selección, botones ni controles deslizantes.

«Movimiento: activo/pausado» controla los efectos decorativos. La preferencia `prefers-reduced-motion` inicia la página en pausa; un cambio hacia reducción vuelve a pausarla. Una pausa manual se conserva al cambiar esa preferencia.

Las entradas de sección son breves y se activan una vez mediante `IntersectionObserver`. El contenido base nunca depende de una opacidad cero para ser accesible: sin soporte o sin JavaScript sigue visible. La pausa desactiva estas entradas, la estela y el movimiento decorativo de los modelos; los controles funcionales continúan operativos.

## 11. Contacto y accesibilidad

Se conservan [Discord del estudio](https://discord.gg/vZCk9dtVU), [Owner 01](https://discord.com/users/823903743342542889) y [Owner 02](https://discord.com/users/1286861972205207584). No se asignan esos dos identificadores de Discord a Icelay o Mqwtzz: esa correspondencia no está confirmada.

Los enlaces externos mantienen protección `noopener noreferrer`. La página conserva HTML semántico, textos alternativos, foco visible, navegación por teclado, FAQ, enlaces de salto y estados accesibles de los controles. Los diseños móviles deben evitar desbordamiento horizontal y conservar acceso a toda la información.

## 12. Validación de la revisión 6

Comprobaciones realizadas el 11 de diciembre de 2026 sobre esta revisión:

- Flask devuelve HTTP 200 en `/` y en los diez recursos de imagen utilizados. El SHA-256 de `app.py` coincide con el contrato previo: `ea144b52274a9a81b4e4d5e585b3568022c9d5a75312dcbaeaefc4e3ee211543`.
- Conservados los 48 IDs originales y los seis `data-title`; hay 56 IDs únicos. Se verificaron destinos de anclajes, referencias ARIA, un solo H1 y los tres enlaces de Discord. No se eliminaron etiquetas del motor de plantillas ni formularios.
- Los tres bloques JavaScript pasan el análisis de sintaxis. El navegador no registra errores de consola durante la revisión funcional.
- Revisados anchos de 320, 768 y 1440 píxeles sin desbordamiento horizontal. Equipo apilado en móvil y composición asimétrica en escritorio.
- Las seis imágenes de galería cargan con sus dimensiones originales, `filter: none` y ajuste `contain`. Se comprobó la vista ampliada y su cierre con Escape, devolviendo el foco al enlace de origen.
- Los dos personajes cargan sus texturas y muestran frente, overlays y espalda con Menace. El giro funciona con clic y teclado; los estados `aria-pressed` cambian correctamente.
- La matriz abre la fila seleccionada por teclado y el configurador responde a sus controles: alcance 5, complejidad 3 y seis semanas producen un índice de 44/100.
- La pausa global detiene cinta y flotación de skins, oculta el canvas y permite reanudar. La estela se comprobó con eventos simulados para límites de partículas, densidad y pausa; su integración mantiene `pointer-events: none`.
- Los casos de reducción de movimiento, ausencia de JavaScript y fallo de textura se revisaron en código y mediante pruebas aisladas; no se forzaron esos estados en el navegador. No se simula una inspección visual de hardware táctil ni se acredita una auditoría completa de accesibilidad.
