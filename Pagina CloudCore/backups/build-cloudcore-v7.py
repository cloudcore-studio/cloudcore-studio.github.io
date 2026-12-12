from pathlib import Path
import re

root = Path(__file__).resolve().parent.parent
document = (root / 'backups/index-turquoise-v6.html').read_text(encoding='utf-8')

def replace(old, new):
    global document
    assert old in document, old[:100]
    document = document.replace(old, new)

# Retirada solicitada del configurador, incluida su lógica y reglas de estilo.
document, count = re.subn(r'\s*<aside class="calculator".*?</aside>', '', document, flags=re.S)
assert count == 1
document, count = re.subn(r'    function setupCalculator\(\) \{.*?(?=    function setupGallery)', '', document, flags=re.S)
assert count == 1
replace('    setupCalculator();\n', '')
document = re.sub(r'^.*(?:\.calculator|\.calc-|#calc-|#scope-|#score-level|#copy-status|\.score-display|\.score-caption|\.range-field|\.range-heading|input\[type="range"\]|\.brief-label).*\n', '', document, flags=re.M)
replace('grid-template-columns: minmax(0,1fr) 290px;', 'grid-template-columns: minmax(0,1fr);')
replace('Matriz de servicios y configurador lateral, sin solapamientos.', 'Servicios de Minecraft: filas desplegables de ancho completo.')
replace('Las fichas están desplegadas. Activa JavaScript para utilizar el configurador y los controles de la cinta.', 'Las fichas están desplegadas. Puedes consultar todos los servicios y contactar por Discord.')

# Navegación: pictogramas propios en SVG, etiquetas visibles y destinos existentes.
paths = {
    'inicio': '<path d="M3 10 12 3l9 7v11h-6v-7H9v7H3Z"/>',
    'servicios': '<path d="m8 6-6 6 6 6m8-12 6 6-6 6M14 3l-4 18"/>',
    'proceso': '<path d="M4 4h5v5H4zm11 11h5v5h-5zM9 6h9v9M6 9v9h9"/>',
    'proyectos': '<path d="M3 4h18v16H3zM3 15l5-5 6 6 3-3 4 4"/><path d="M16 8h1"/>',
    'estudio': '<path d="m12 2 9 5v10l-9 5-9-5V7Zm0 10 9-5M3 7l9 5v10"/>',
    'equipo': '<path d="M4 3h6v6H4zm10 2h6v6h-6zM2 21v-7h10v7m1-5h9v5"/>',
    'preguntas': '<path d="M4 3h16v15h-7l-5 4v-4H4zM9 8a3 3 0 0 1 6 0c0 2-3 2-3 4m0 2v1"/>',
    'contacto': '<path d="M3 4h18v13H9l-6 4zM7 9h10M7 12h7"/>',
}
def icon(name, cls='nav-icon'):
    return f'<svg class="{cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" aria-hidden="true">{paths[name]}</svg>'
nav = []
for anchor, title, hint in [('inicio','Inicio','Spawn'),('servicios','Servicios','Plugins + gameplay'),('proceso','Proceso','De idea a partida'),('proyectos','Proyectos','Mundos Minecraft'),('estudio','El estudio','Nuestra identidad'),('equipo','Equipo','Conoce a los owners'),('preguntas','Preguntas','Antes de jugar'),('contacto','Contacto','Hablemos en Discord')]:
    active = ' aria-current="location"' if anchor == 'inicio' else ''
    nav.append(f'<a href="#{anchor}"{active}>{icon(anchor)}<span>{title}<small>{hint}</small></span></a>')
document, count = re.subn(r'(<nav class="main-nav".*?>).*?(</nav>)', lambda m: m[1]+'\n            '+'\n            '.join(nav)+'\n        '+m[2], document, count=1, flags=re.S)
assert count == 1

replace('CloudCore: plugins, servidores, mecánicas y soporte técnico para estudios que producen eventos de Minecraft. Define tu alcance y hablemos en Discord.', 'CloudCore es un estudio independiente de Minecraft. Creamos eventos propios, plugins y mecánicas, configuramos servidores y colaboramos con otros estudios.')
replace('CloudCore — Sistemas para eventos de Minecraft', 'CloudCore — Estudio de Minecraft y eventos propios')
replace('04 ÁREAS // STUDIO TO STUDIO', 'EVENTOS PROPIOS // COLABORACIONES')
replace('EVENT SYSTEMS / ESTUDIO TÉCNICO', 'MINECRAFT / ESTUDIO INDEPENDIENTE')
replace('01 // INGENIERÍA PARA TU EVENTO', '01 // DESDE EL SPAWN HASTA EL EVENTO')
replace('<span>Eventos.</span><span>Reglas</span><span class="frost-text">propias.</span>', '<span>Tu mundo.</span><span>Tus reglas.</span><span class="frost-text">A jugar.</span>')
replace('Tu estudio diseña la experiencia. CloudCore desarrolla los plugins, configura el servidor y conecta las mecánicas que la hacen jugable en Minecraft.', 'Somos CloudCore, un estudio independiente de Minecraft. Creamos nuestros propios eventos y trabajamos junto a otros estudios: plugins, comandos y mecánicas para que cada partida tenga identidad.')
replace('Explorar servicios</a>', 'Crear mi evento</a>')
replace('MINECRAFT // CUSTOM SYSTEMS', 'MINECRAFT // EVENTOS A MEDIDA')
replace('Del concepto<br>al servidor.', 'De la idea<br>al primer spawn.')
replace('ARCHIVO VISUAL / CLOUDCORE<br>IMÁGENES EN SU COLOR ORIGINAL', 'MUNDOS / ATMÓSFERAS / EXPERIENCIAS<br>EXPLORA NUESTRO UNIVERSO MINECRAFT')
replace('Plugins, servidores, mecánicas y soporte. Desarrollo técnico para eventos de Minecraft.', 'Plugins, comandos, survival y eventos. El universo Minecraft de CloudCore.')
replace('PLUGINS // SERVIDORES ★ MECÁNICAS // SOPORTE ★ TUS REGLAS, NUESTRO CÓDIGO // ', 'PLUGINS // COMANDOS ★ PERMADEATH SMP // SURVIVAL ★ EVENTOS PROPIOS // COLABORACIONES ★ ')
replace('CAPACIDADES / CUATRO FRENTES DE TRABAJO', '02 // SERVICIOS PARA TU SERVIDOR')
replace('02 // Servicios</h2>', 'La técnica detrás<br><em>de la partida.</em></h2>')
replace('Elige dónde necesita apoyo tu estudio. Abre cada área para revisar el problema, los entregables y el objetivo técnico.', 'Desde un plugin hasta las reglas de un evento. Abre cada servicio y descubre cómo podemos trabajar contigo o con tu estudio.')
replace('Desarrollo de plugins</span>', 'Plugins a medida</span>')
replace('Configuración de servidores</span>', 'Servidores listos para jugar</span>')
replace('Creación de mecánicas</span>', 'Mecánicas y comandos</span>')
replace('Soporte técnico para eventos</span>', 'Soporte durante el evento</span>')
replace('Las reglas están sobre el papel, pero falta convertirlas en interacciones dentro del juego.', 'Tienes retos, reglas o habilidades en mente y necesitas llevarlos al juego mediante mecánicas, plugins y comandos.')
replace('Primero, las reglas.<br><em>Después, el código.</em>', 'De la primera idea<br><em>al primer spawn.</em>')
replace('Una base de coordinación para acordar qué se construye, cómo se revisa y qué necesita el equipo el día del evento.', 'Así organizamos el trabajo: definir la experiencia, preparar el servidor, probar la partida y coordinar la puesta en marcha.')
replace('<h3>Contexto</h3>', '<h3>Diseñamos la partida</h3>')
replace('<h3>Alcance</h3>', '<h3>Preparamos el servidor</h3>')
replace('<h3>Implementación y revisión</h3>', '<h3>Probamos las mecánicas</h3>')
replace('<h3>Preparación del evento</h3>', '<h3>Coordinamos el evento</h3>')
replace('Reunir las reglas, la fecha prevista, la versión de Minecraft y los recursos técnicos existentes.', 'Partimos del tipo de evento, las reglas, la versión de Minecraft y lo que quieres que vivan los jugadores.')
replace('Delimitar funciones, entregables, dependencias, responsabilidades y criterios de revisión.', 'Acordamos plugins, comandos, configuraciones y responsabilidades antes de empezar a implementar.')
replace('Desarrollar lo acordado y contrastarlo con situaciones concretas del evento.', 'Revisamos las interacciones y los estados de la partida en situaciones de juego, ajustando lo necesario.')
replace('Revisar la configuración, la entrega y la cobertura técnica que forme parte del encargo.', 'Preparamos la entrega, la comunicación entre equipos y el soporte incluido para el día de apertura.')

# Sustituir el indicador decorativo de 100% por información específica de cada servicio.
for label, name in [('PLUGIN A MEDIDA','servicios'),('CONFIGURACIÓN','estudio'),('GAMEPLAY','proceso'),('EN DIRECTO','contacto')]:
    document, count = re.subn(r'<div><div class="spec-ring">.*?</p></div>', f'<div class="service-seal">{icon(name,"service-seal-icon")}<span>{label}</span></div>', document, count=1, flags=re.S)
    assert count == 1
document = re.sub(r'^.*(?:\.spec-ring|\.ring-caption).*\n', '', document, flags=re.M)

replace('Tu equipo creativo.<br><em>Nuestro frente técnico.</em>', 'Un estudio propio.<br><em>Muchas formas de jugar.</em>')
replace('CloudCore trabaja para otros estudios en la parte técnica de eventos de Minecraft. Desarrollamos plugins, configuramos servidores, creamos mecánicas y ofrecemos soporte durante los eventos.', 'CloudCore es un estudio independiente que diseña y produce sus propios eventos de Minecraft. También colaboramos con otros estudios en programación, configuración de servidores, mecánicas y soporte técnico. Nos interesa construir experiencias con reglas claras y una identidad propia.')
replace('Desarrollo para estudios</span>', 'Eventos propios y colaboraciones</span>')
replace('<dt>Experiencia acreditable</dt><dd class="pending">[COMPLETAR: TRABAJOS Y RESPONSABILIDADES REALES]</dd>', '<dt>Experiencia en Minecraft</dt><dd>Permadeath SMP, survival y eventos de retos inspirados en formatos como Dedsafíos.</dd>')
replace('<dd>Icelay / Owner principal<br>Mqwtzz / Owner</dd>', '<dd>Icelay / Programación y diseño<br>Mqwtzz / Operaciones y comunicación</dd>')
studio_extra = '''
            <div class="studio-expertise"><div><span class="eyebrow">NUESTRO TERRENO DE JUEGO</span><div class="format-tags"><span>Permadeath SMP</span><span>Survival</span><span>Retos y eventos</span></div></div><p>Ambos owners cuentan con amplio conocimiento de plugins de Minecraft y un nivel experto en comandos. Combinamos esa base técnica con diseño, organización y comunicación entre equipos.</p></div>
            <div class="own-events"><div><span class="eyebrow">CREADO POR CLOUDCORE</span><h3>También jugamos<br>con nuestras propias ideas.</h3><p>Desarrollamos eventos propios. Si quieres conocer nuestras propuestas, participar o explorar una colaboración, el punto de encuentro es nuestro Discord.</p></div><a class="action" href="https://discord.gg/vZCk9dtVU" target="_blank" rel="noopener noreferrer">Entrar al Discord del estudio <span aria-hidden="true">↗</span></a></div>
'''
replace('        <section class="chapter wrap team-section reveal"', '        <section class="chapter wrap team-section reveal"')
pos = document.index('        <section class="chapter wrap team-section reveal"')
closing = document.rfind('</section>',0,pos)
document = document[:closing] + studio_extra + document[closing:]
replace('Conoce a quienes están detrás del estudio. Icelay y Mqwtzz, representados con las skins de sus perfiles de Minecraft.', 'Dos roles que se complementan: Icelay dirige la programación y el diseño; Mqwtzz organiza las operaciones y representa al estudio. Ambos dominan los plugins y comandos de Minecraft.')
replace('<span class="team-role">Owner principal</span>', '<span class="team-role">Owner principal · Programación y diseño</span>')
replace('<span class="team-role">Owner</span>', '<span class="team-role">Owner · Operaciones y comunicación</span>')
replace('MC / iCelaay</span></div>', 'MC / iCelaay</span></div><p class="team-bio">Encargado general de programación y diseño. Da forma a las mecánicas, la implementación técnica y la identidad visual de CloudCore.</p><p class="team-skills">Plugins de Minecraft · Comandos: nivel experto</p>')
replace('MC / Mqwtzz</span></div>', 'MC / Mqwtzz</span></div><p class="team-bio">Encargado de logística y administración. Coordina el estudio y su comunicación, representando a CloudCore ante colaboradores y otros equipos.</p><p class="team-skills">Plugins de Minecraft · Comandos: nivel experto</p>')
replace('Skins de los perfiles enlazados · Capa Menace en esta presentación. Usa «Ver capa» para girar cada personaje.', 'Arrastra horizontalmente para girar cada skin. En teclado, usa ← / → y Home para volver al frente. «Ver capa» muestra Menace de un solo clic. Las skins siguen suavemente el mouse cuando el movimiento está activo.')
replace('<p class="team-note">', '<p class="team-note" id="team-controls-hint">')
replace('role="img" aria-label="Skin de', 'role="group" aria-describedby="team-controls-hint" aria-label="Skin de')
replace('Sin puntos<br><em>ciegos.</em>', 'Antes de entrar<br><em>al servidor.</em>')
replace('Cuéntanos qué estás preparando, cuándo debe estar listo y qué necesita tu estudio. Puedes traer el resumen del configurador para iniciar la conversación.', 'Cuéntanos tu idea, el formato de juego y la fecha que tienes en mente. También puedes conocer nuestros eventos propios, proponer una colaboración o hablar directamente con el equipo en Discord.')
replace('<span>01 / OWNER</span>Abrir perfil de Discord', '<span>Mqwtzz <small>Operaciones y comunicación</small></span><span class="owner-cta">Discord ↗</span>')
replace('<span>02 / OWNER</span>Abrir perfil de Discord', '<span>Icelay <small>Programación y diseño</small></span><span class="owner-cta">Discord ↗</span>')
replace('ESTUDIO TÉCNICO / EVENTOS DE MINECRAFT</span>', 'ESTUDIO INDEPENDIENTE / MINECRAFT</span>')

# Fragments del movimiento se mantienen editables; el HTML entregado es autocontenido.
scripts = re.findall(r'<script>(.*?)</script>', document, flags=re.S)
assert len(scripts) == 3
for index, fragment in [(1,'team-v7.js'),(2,'turquoise-motion-v7.js')]:
    path = root / 'backups' / fragment
    assert path.exists(), fragment
    document = document.replace(scripts[index], '\n'+path.read_text(encoding='utf-8-sig')+'\n', 1)
css = (root/'backups/interface-v7.css').read_text(encoding='utf-8')
css += '\n'+(root/'backups/team-interaction-v7.css').read_text(encoding='utf-8-sig')
replace('</style>', css+'\n    </style>')
(root / 'templates/index.html').write_text(document,encoding='utf-8')
print('CloudCore revisión 7: contenido, navegación y movimiento integrados.')
