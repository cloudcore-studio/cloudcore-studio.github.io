from pathlib import Path
import re

root = Path(__file__).resolve().parent.parent
document = (root/'backups/index-cloudcore-v7.html').read_text(encoding='utf-8')
def replace(old,new):
    global document
    assert old in document, old[:100]
    document = document.replace(old,new)
def svg(path,cls='content-icon'):
    return f'<svg class="{cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">{path}</svg>'
icons = {
 'plugins': '<path d="m8 6-6 6 6 6m8-12 6 6-6 6M14 3l-4 18"/>',
 'servidores': '<rect x="3" y="3" width="18" height="7" rx="1"/><rect x="3" y="14" width="18" height="7" rx="1"/><path d="M7 6.5h1m3 0h6M7 17.5h1m3 0h6"/>',
 'mecanicas': '<path d="m12 2 9 5v10l-9 5-9-5V7Zm0 10 9-5M3 7l9 5v10"/><path d="m7 9 5-3 5 3"/>',
 'soporte': '<path d="M4 14v-3a8 8 0 0 1 16 0v3M4 12H2v7h4v-7Zm16 0h2v7h-4v-7Zm0 7v3h-7"/>',
 'proceso': '<path d="M4 4h5v5H4zm11 11h5v5h-5zM9 6h9v9M6 9v9h9"/>',
 'equipo': '<path d="M4 3h6v6H4zm10 2h6v6h-6zM2 21v-7h10v7m1-5h9v5"/>',
 'galeria': '<path d="M3 4h18v16H3zM3 15l5-5 6 6 3-3 4 4"/><path d="M16 8h1"/>',
 'contacto': '<path d="M3 4h18v13H9l-6 4zM7 9h10M7 12h7"/>',
 'nieve': '<path d="M12 2v20M3.3 7l17.4 10M3.3 17 20.7 7M9 4l3 3 3-3M9 20l3-3 3 3M4 10l4-1-1-4M20 14l-4 1 1 4M4 14l4 1-1 4M20 10l-4-1 1-4"/>',
}

replace('family=Anton&amp;family=Inter:wght@400;500&amp;family=JetBrains+Mono:wght@400;500', 'family=Space+Grotesk:wght@400;500;600;700&amp;family=Inter:wght@400;500;600&amp;family=JetBrains+Mono:wght@400;500')

# Contenido público: retirar datos inexistentes, sin rellenarlos con supuestos casos.
document,count = re.subn(r'\s*<div class="case-sheet">.*?</dl></div>', '', document, flags=re.S)
assert count == 1
document = re.sub(r'<(?:p|span) class="pending[^\"]*">.*?</(?:p|span)>', '', document, flags=re.S)
assert '[COMPLETAR' not in document
document = re.sub(r'<span class="registration[^\"]*"[^>]*>.*?</span>', '', document)
document = re.sub(r'<svg class="barcode".*?</svg>', svg(icons['mecanicas']), document, flags=re.S)
replace('<span>Tu mundo.</span><span>Tus reglas.</span><span class="frost-text">A jugar.</span>', '<span>Eventos de</span><span>Minecraft.</span><span class="frost-text">De la idea<br>a la partida.</span>')
replace('Somos CloudCore, un estudio independiente de Minecraft. Creamos nuestros propios eventos y trabajamos junto a otros estudios: plugins, comandos y mecánicas para que cada partida tenga identidad.', 'Creamos eventos propios y colaboramos con otros estudios. Desarrollamos los plugins, comandos y mecánicas que conectan las reglas de tu evento con lo que ocurre dentro del servidor.')
replace('01 // DESDE EL SPAWN HASTA EL EVENTO', '01 / ESTUDIO INDEPENDIENTE DE MINECRAFT')
replace('<figure class="hero-art reveal">', '<figure class="hero-art glass-panel reveal">')
replace('MINECRAFT // EVENTOS A MEDIDA', 'Dentro del mundo Minecraft')
replace('De la idea<br>al primer spawn.', 'El escenario es solo<br>el comienzo.')
replace('MUNDOS / ATMÓSFERAS / EXPERIENCIAS<br>EXPLORA NUESTRO UNIVERSO MINECRAFT', 'Escenarios, atmósferas y detalles<br>del universo Minecraft.')
replace('<span class="utility-status" id="interface-status" title="Estado de la interfaz de esta página">STATUS // READY</span>', '<span class="utility-status" id="interface-status">Estudio independiente</span>')
replace("status.textContent = 'STATUS // ACTIVE'", "status.textContent = 'Estudio independiente'")
replace('ESTUDIO TÉCNICO / MINECRAFT</span>', 'MINECRAFT / CLOUDCORE</span>')

brand=re.search(r'<a class="brand".*?</a>',document,re.S)[0]
replace(brand, '<div class="header-identity">'+brand+'<div class="season-badge" aria-label="Edición de Navidad">'+svg(icons['nieve'],'season-icon')+'<span>Edición de Navidad</span></div></div>')
replace('<body>', '<body>\n    <div class="ambient-backdrop" aria-hidden="true"><span></span><span></span><span></span></div>\n    <canvas id="ambient-snow" aria-hidden="true"></canvas>')

replace('La técnica detrás<br><em>de la partida.</em>', 'La parte técnica<br><em>de tu evento.</em>')
replace('Desde un plugin hasta las reglas de un evento. Abre cada servicio y descubre cómo podemos trabajar contigo o con tu estudio.', 'Cuatro formas de trabajar con CloudCore. Abre cada servicio para conocer qué podemos preparar y qué necesitamos definir contigo.')
replace('El problema</dt>', 'Lo que resolvemos</dt>')
replace('Entregables propuestos</dt>', 'Qué incluye el trabajo</dt>')
replace('Resultado esperado</dt>', 'Para tu evento</dt>')
replace('Versiones, dependencias y cobertura se acuerdan por proyecto. Esta es una base de entregables para definir el encargo.', 'La versión de Minecraft, las integraciones, los entregables y la cobertura se definen para cada proyecto. Cuéntanos qué necesitas en Discord.')

details = [
 ('plugins','Definimos el plugin contigo',[
  ('Funciones','Reglas del evento, acciones disponibles y comportamiento esperado.'),
  ('Integración','Versión de Minecraft, plataforma y plugins con los que debe convivir.'),
  ('Ajustes','Parámetros que tu equipo necesita modificar durante la preparación.'),
  ('Entrega','Instalación, configuración e instrucciones de uso según el alcance acordado.')]),
 ('servidores','Preparamos el entorno de juego',[
  ('Entorno','Versión, plataforma y recursos disponibles para el evento.'),
  ('Plugins','Dependencias y compatibilidad entre sus configuraciones.'),
  ('Accesos','Permisos y comandos para jugadores, organización y equipo técnico.'),
  ('Preparación','Ajustes de arranque y situaciones de prueba antes de abrir el servidor.')]),
 ('mecanicas','Convertimos reglas en interacciones',[
  ('Partida','Qué ocurre durante la espera, las rondas y el cierre.'),
  ('Reglas','Condiciones de participación, eliminación, victoria y reinicio.'),
  ('Control','Duración, dificultad y opciones que necesita ajustar la organización.'),
  ('Pruebas','Situaciones de juego para revisar el funcionamiento de cada regla.')]),
 ('soporte','Organizamos el apoyo técnico',[
  ('Cobertura','Horario y tareas que requieren acompañamiento técnico.'),
  ('Coordinación','Canal de contacto y responsables durante el evento.'),
  ('Incidencias','Impacto sobre la partida y orden de atención.'),
  ('Seguimiento','Registro de cambios e intervenciones para mantener informado al equipo.')]),
]
for name,title,items in details:
    panel='<div class="service-detail"><div class="detail-heading">'+svg(icons[name])+f'<h4>{title}</h4></div><dl class="detail-list">'
    panel+=''.join(f'<div><dt>{label}</dt><dd>{text}</dd></div>' for label,text in items)+'</dl></div>'
    document,count=re.subn(r'<div><div class="terminal">.*?</p></div>',lambda m:panel,document,count=1,flags=re.S)
    assert count == 1
    pattern=rf'(<h3 id="servicio-{name}">.*?<span class="service-name">)'
    document,count=re.subn(pattern,lambda m:m[1]+svg(icons[name]),document,count=1,flags=re.S)
    assert count == 1
document,count=re.subn(r'<div class="service-visual">.*?</figure></div>', '', document,flags=re.S)
assert count == 4
replace('De la primera idea<br><em>al primer spawn.</em>', 'Del diseño de la partida<br><em>al servidor.</em>')
replace('Así organizamos el trabajo: definir la experiencia, preparar el servidor, probar la partida y coordinar la puesta en marcha.', 'Ponemos en común las reglas, el desarrollo y la organización para que cada equipo sepa qué preparar antes del evento.')
replace('class="process-step"', 'class="process-step glass-panel"')
for number,name in enumerate(['mecanicas','servidores','plugins','soporte'],1):
    replace(f'<span class="meta" aria-hidden="true">0{number} /</span>', f'<span class="meta" aria-hidden="true">0{number} / {svg(icons[name])}</span>')
replace('Un estudio propio.<br><em>Muchas formas de jugar.</em>', 'Creamos nuestros eventos.<br><em>También construimos contigo.</em>')
replace('El núcleo<br><em>de CloudCore.</em>', 'Las personas<br><em>detrás de CloudCore.</em>')
replace('Dos roles que se complementan: Icelay dirige la programación y el diseño; Mqwtzz organiza las operaciones y representa al estudio. Ambos dominan los plugins y comandos de Minecraft.', 'Icelay se ocupa de la programación y el diseño. Mqwtzz coordina las operaciones y la comunicación del estudio. Ambos aportan conocimiento de plugins y dominio experto de comandos.')
replace('Mundos que<br><em>merecen verse.</em>', 'Archivo visual.<br><em>Dentro de Minecraft.</em>')
replace('Explora los escenarios, sus detalles y su atmósfera. Abre cualquier imagen para verla completa, con la resolución y los colores originales.', 'Una selección de ambientes y escenarios compartidos por CloudCore. Abre cada captura para explorar sus detalles en su color original.')
replace('Material visual compartido por CloudCore. Los títulos describen las escenas; no identifican eventos ni acreditan la autoría de los mapas.', 'Los títulos describen las escenas mostradas. Cada imagen se puede ampliar para verla completa.')
replace('Tu próximo evento<br><em>empieza aquí.</em>', 'Cuéntanos<br><em>qué quieres crear.</em>')

faqs=[
 ('¿Necesito contratar todos los servicios?','Cuéntanos qué parte necesita apoyo: un plugin, la configuración del servidor, una mecánica o el soporte del evento. La consulta puede centrarse en ese trabajo.'),
 ('¿Pueden trabajar sobre un servidor existente?','Comparte la versión de Minecraft, la plataforma y los plugins instalados. Esa información permite revisar compatibilidad y concretar la intervención.'),
 ('¿Qué información necesito para consultar?','El formato del evento, sus reglas principales, la fecha prevista y el apoyo que buscas. Si ya tienes documentación o una configuración, puedes compartirla también.'),
 ('¿Cuánto cuesta y cuánto tarda?','Depende de las funciones, las integraciones y la cobertura que necesites. Comparte tu idea y tu fecha objetivo en Discord para revisar el trabajo antes de acordar un presupuesto.'),
 ('¿Cómo se organiza el soporte del evento?','La consulta permite concretar el horario, las tareas y el canal de coordinación. Así queda claro qué apoyo necesita la organización durante la partida.'),
 ('¿Qué pasa si cambian las reglas?','Indica qué cambia y cuándo lo necesitas. Las nuevas reglas pueden afectar a las mecánicas, las pruebas y el calendario; revisamos esos puntos antes de incorporarlas.'),
]
faq_html='\n'.join('<details><summary><span class="question">'+q+'</span><span class="faq-state" aria-hidden="true"><span class="when-closed">ABRIR</span><span class="when-open">CERRAR</span></span></summary><div class="faq-answer"><p>'+a+'</p></div></details>' for q,a in faqs)
start=document.index('<details>'); end=document.rindex('</details>')+len('</details>')
document=document[:start]+faq_html+document[end:]

# Orden editorial: presentación, servicios, proceso, estudio, equipo, archivo, preguntas, contacto.
gallery=re.search(r'<section\b[^>]*id="proyectos".*?</section>',document,re.S)[0]
document=document.replace(gallery,'',1)
pos=document.index('<section class="chapter wrap reveal" id="preguntas"')
document=document[:pos]+gallery+'\n        '+document[pos:]
replace('05 // EL ESTUDIO', '04 / EL ESTUDIO')
replace('EL EQUIPO / OWNERS', '05 / EQUIPO')
replace('04 // ARCHIVO VISUAL', '06 / ARCHIVO VISUAL')
nav=re.search(r'<nav class="main-nav".*?</nav>',document,re.S)[0]
links=re.findall(r'<a\b.*?</a>',nav,re.S)
order=['inicio','servicios','proceso','estudio','equipo','proyectos','preguntas','contacto']
links=sorted(links,key=lambda a:order.index(re.search(r'href="#([^"]+)"',a)[1]))
new_nav='<nav class="main-nav" aria-label="Navegación principal">\n'+ '\n'.join(links)+'\n</nav>'
new_nav=new_nav.replace('Proyectos<small>Mundos Minecraft</small>', 'Galería<small>Archivo visual</small>')
document=document.replace(nav,new_nav,1)
for text,name in [('02 // SERVICIOS PARA TU SERVIDOR','plugins'),('03 // MÉTODO','proceso'),('04 / EL ESTUDIO','mecanicas'),('05 / EQUIPO','equipo'),('06 / ARCHIVO VISUAL','galeria'),('07 // PREGUNTAS FRECUENTES','contacto'),('08 // CONTACTO DIRECTO','contacto')]:
    replace('<span class="section-index">'+text+'</span>', '<span class="section-index">'+svg(icons[name])+text.replace('//','/')+'</span>')

css=(root/'backups/interface-v8.css').read_text(encoding='utf-8')
css+='\n'+(root/'backups/team-v6.css').read_text(encoding='utf-8-sig')
css+='\n'+(root/'backups/team-interaction-v7.css').read_text(encoding='utf-8-sig')
css+='''
/* Cristal en el equipo: el filtro queda fuera de la geometría 3D. */
.team-card { border-color:var(--glass-edge); border-radius:18px; background:var(--glass); backdrop-filter:blur(22px); -webkit-backdrop-filter:blur(22px); }
.team-person-scene { background:rgb(36 57 84 / .4); border-bottom:0; }
.team-person-scene::before { inset:auto; left:calc(50% - 110px); top:70px; width:220px; height:200px; border:0; border-radius:50%; background:#6C9AD6; filter:blur(56px); opacity:.22; }
.team-card-secondary .team-person-scene::before { background:var(--lilac); }
.team-person-scene::after { content:none; }
.team-card-content { padding:30px; background:rgb(27 42 47 / .35); }
.team-person-heading h3 { font:600 clamp(2rem,3vw,2.7rem)/1.1 var(--display); letter-spacing:-.04em; }
.team-role { font:.7rem/1.7 var(--body); color:var(--muted); }
.team-turn-button { border-radius:12px; text-transform:none; font:600 .8rem/1.5 var(--body); padding:12px 20px; }
.team-profile-link { font:.8rem/1.5 var(--body); }
.team-card-secondary { margin-top:36px; }
.team-scene-label { color:var(--muted); font-size:.6rem; }
.team-person-heading { align-items:start; }
.team-person-handle { align-self:end; font-size:.6rem; }
@media(max-width:760px) { .team-card-secondary { margin-top:0; } .team-card-content { padding:24px; } }
'''
document,count=re.subn(r'<style>.*?</style>',lambda m:'<style>\n'+css+'\n</style>',document,count=1,flags=re.S)
assert count==1
scripts=re.findall(r'<script>(.*?)</script>',document,re.S)
assert len(scripts)==3
document=document.replace(scripts[2],'\n'+(root/'backups/winter-motion-v8.js').read_text(encoding='utf-8-sig')+'\n',1)
(root/'templates/index.html').write_text(document,encoding='utf-8')
print('CloudCore revisión 8: contenido público, vidrio de hielo, equipo antes del archivo y detalles navideños.')
