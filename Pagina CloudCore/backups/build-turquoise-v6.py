from pathlib import Path
import re, json, hashlib
from html.parser import HTMLParser

baseline=Path('backups/index-acid-v5.html').read_text(encoding='utf-8')
document=baseline
palette={
    '#0A0A0A':'#1B2A2F', '#111111':'#0A3D45', '#161616':'#243954',
    '#F5F5F2':'#F2F5F4', '#A7A7A2':'#8FB8B0', '#383834':'#365670',
    '#FF4D00':'#7CBAC4', '#D4FF00':'#BAFCF7',
}
for before,after in palette.items(): document=document.replace(before,after)
document=document.replace('--orange','--accent-secondary').replace('--acid','--accent').replace('acid-text','frost-text')
document=document.replace("--accent: #BAFCF7;", "--accent: #BAFCF7;\n            --teal: #005F66;\n            --seafoam: #9ADEE0;\n            --steel: #6297A8;\n            --blue: #4B758C;")
document=re.sub(r'filter:\s*grayscale\([^;]*;', '', document)
document=document.replace('<a href="#estudio">El estudio</a>','<a href="#estudio">El estudio</a><a href="#equipo">Equipo</a>')
document=document.replace('06 // PREGUNTAS FRECUENTES','07 // PREGUNTAS FRECUENTES').replace('07 // CONTACTO DIRECTO','08 // CONTACTO DIRECTO')
document=document.replace('ARCHIVO VISUAL / CLOUDCORE<br>ESCENARIOS PARA IMAGINAR EL EVENTO','ARCHIVO VISUAL / CLOUDCORE<br>IMÁGENES EN SU COLOR ORIGINAL')
document=document.replace('Dentro del<br><em>universo Minecraft.</em>', 'Mundos que<br><em>merecen verse.</em>')
document=document.replace('Las capturas aportan contexto. La ficha de intervención documentará el alcance técnico y el resultado de cada proyecto.', 'Explora los escenarios, sus detalles y su atmósfera. Abre cualquier imagen para verla completa, con la resolución y los colores originales.')
document=document.replace('[COMPLETAR: PRESENTACIÓN DEL EQUIPO]', 'Icelay / Owner principal<br>Mqwtzz / Owner')
document=document.replace('<dd class="pending">Icelay / Owner principal<br>Mqwtzz / Owner</dd>', '<dd>Icelay / Owner principal<br>Mqwtzz / Owner</dd>')

# No se alteran los archivos originales: solo se actualiza su presentación.
extra_css=r'''
        /* Identidad CloudCore: océano, hielo y el color real de los escenarios. */
        .site-header { border-bottom-color: var(--steel); }
        .utility { background: var(--surface); }
        .utility-status { color: var(--seafoam); }
        .hero-art { padding: 10px 0 24px; }
        .collage { height: clamp(350px, 34vw, 520px); overflow: visible; background: var(--surface); border: 1px solid var(--blue); border-radius: 6px; }
        .collage::after { inset: 12px; border-color: var(--seafoam); opacity: .32; border-radius: 2px; }
        .collage-main { width: 100%; height: 100%; object-fit: cover; clip-path: none; border-radius: 6px; }
        .collage-side { width: 46%; height: 37%; right: -12px; bottom: -18px; border: 5px solid var(--bg); transform: rotate(5deg); border-radius: 5px; }
        .art-label { right: -12px; background: var(--seafoam); top: 24px; }
        .art-stamp { bottom: 30px; left: 18px; background: var(--accent); font-size: clamp(1.5rem,2.2vw,2.3rem); }
        .art-footer { margin-top: 38px; }
        .kinetic-ticker { background: linear-gradient(100deg, var(--accent), #8FB8B0); }
        .ticker-control { align-items: center; gap: 12px; flex-wrap: wrap; }
        .quiet-button { border-color: var(--blue); }
        .action { transition: transform .2s var(--ease), background-color .2s ease; }
        .action:hover { transform: translateY(-3px); }
        .action:active { transform: translateY(0); }
        .service-row { border-color: var(--steel); }
        .service-row.is-open { border-color: var(--accent); }
        .terminal { background: var(--bg); }
        .terminal-top { border-bottom-color: var(--blue); }
        .calculator { border-color: var(--seafoam); }
        .service-preview img { image-rendering: auto; }
        .gallery { gap: 48px 28px; }
        .gallery-item,.gallery-item:nth-child(n) { grid-column: span 6; }
        .gallery-item:first-child,.gallery-item:last-child { grid-column: 1 / -1; }
        .gallery-image { padding: 0; border: 1px solid var(--blue); border-radius: 6px; overflow: hidden; background: var(--bg); transition: transform .35s var(--ease), border-color .2s ease; }
        .gallery-image img { width: 100%; height: auto; aspect-ratio: auto; object-fit: contain; image-rendering: auto; }
        .gallery-link:hover .gallery-image { border-color: var(--seafoam); transform: translateY(-5px); }
        .gallery-caption { padding-top: 20px; }
        .gallery-caption h3 { font-size: clamp(1.65rem,3vw,3.2rem); }
        .image-meta { color: var(--accent-secondary); }
        .gallery-open-label { border: 1px solid var(--blue); padding: 8px 14px; border-radius: 999px; text-decoration: none; }
        .gallery-link:hover .gallery-open-label { color: var(--bg); background: var(--accent); border-color: var(--accent); }
        .studio-layout { border-top-color: var(--seafoam); }
        .faq-list { border-top-color: var(--steel); }
        .owner-link { transition: color .2s ease, padding .2s ease; }
        .owner-link:hover { padding-inline: 8px; }
        #cursor-trail { position: fixed; inset: 0; width: 100%; height: 100%; pointer-events: none; z-index: 12; }
        .effects-paused #cursor-trail { display: none; }
        .effects-paused .ticker-track { animation-play-state: paused !important; }
        .reveal { opacity: 1; }
        .effects-ready.effects-running .reveal.is-visible { animation: section-arrive .65s var(--ease) both; }
        @keyframes section-arrive { from { opacity: .72; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        .effects-paused .reveal { animation: none !important; }
        .effects-paused .action,.effects-paused .gallery-image,.effects-paused .owner-link { transition: none; }
        .effects-paused .action:hover,.effects-paused .gallery-link:hover .gallery-image { transform: none; }
        @media (hover: none), (pointer: coarse) { #cursor-trail { display: none; } }
        @media (max-width: 700px) {
            .collage { height: 340px; }
            .collage-side { right: -6px; }
            .art-label { right: -6px; font-size: .6875rem; }
            .art-stamp { max-width: 58%; font-size: 1.6rem; }
            .gallery-item,.gallery-item:nth-child(n) { grid-column: 1 / -1; }
            .gallery { gap: 32px; }
            .gallery-image img { aspect-ratio: auto; }
        }
        @media (prefers-reduced-motion: reduce) {
            html:not(.effects-running) .reveal { animation: none !important; }
            html:not(.effects-running) .action,html:not(.effects-running) .gallery-image,html:not(.effects-running) .owner-link { transition: none; }
            html:not(.effects-running) #cursor-trail { display: none; }
        }
'''
document=document.replace('</style>',extra_css+'\n    </style>',1)
document=document.replace('<body>','<body>\n    <canvas id="cursor-trail" aria-hidden="true"></canvas>',1)
document=document.replace('<div class="ticker-control wrap">','<div class="ticker-control wrap"><button class="quiet-button" id="motion-toggle" type="button" aria-pressed="false">Movimiento: activo</button>',1)
document=document.replace('class="chapter wrap"','class="chapter wrap reveal"')
document=document.replace('class="hero-art"','class="hero-art reveal"')
document=document.replace('class="gallery-item gallery-link"','class="gallery-item gallery-link reveal"')

team_html=Path('backups/team-v6.html')
team_css=Path('backups/team-v6.css')
team_js=Path('backups/team-v6.js')
if all(p.exists() for p in (team_html,team_css,team_js)):
    document=document.replace('<section class="chapter wrap reveal" id="preguntas"',team_html.read_text(encoding='utf-8-sig')+'\n        <section class="chapter wrap reveal" id="preguntas"',1)
    document=document.replace('</style>',team_css.read_text(encoding='utf-8-sig')+'\n    </style>',1)
    document=document.replace('</body>','<script>\n'+team_js.read_text(encoding='utf-8-sig')+'\n</script>\n</body>',1)
motion=Path('backups/turquoise-motion-v6.js').read_text(encoding='utf-8-sig')
document=document.replace('</body>','<script>\n'+motion+'\n</script>\n</body>',1)
Path('templates/index.html').write_text(document,encoding='utf-8')
print('Interfaz turquesa escrita. Equipo incluido:',team_html.exists() and team_css.exists() and team_js.exists())
