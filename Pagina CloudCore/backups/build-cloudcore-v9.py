from pathlib import Path
import re

root=Path(__file__).resolve().parent.parent
document=(root/'backups/index-cloudcore-v8.html').read_text(encoding='utf-8')
document,count=re.subn(r'<p class="team-note" id="team-controls-hint">.*?</p>', '<p class="sr-only" id="team-controls-hint">Gira con las flechas. Home restaura la vista. También puedes arrastrar o usar el botón Ver capa.</p>', document, flags=re.S)
assert count==1
# Retirar el pie que describe la propia interfaz, sin tocar contenido del estudio.
document=re.sub(r'\s*<p class="gallery-footnote">.*?</p>', '', document, flags=re.S)
css=(root/'backups/performance-v9.css').read_text(encoding='utf-8')
document=document.replace('</style>',css+'\n</style>',1)
scripts=re.findall(r'<script>(.*?)</script>',document,re.S)
assert len(scripts)==3
main=scripts[0]
lifecycle=(root/'backups/lifecycle-v9.js').read_text(encoding='utf-8')
main=main.replace('    setupNavigation();',lifecycle+'\n    setupVisualLifecycle();\n    setupNavigation();',1)
document=document.replace(scripts[0],main,1)
for index,filename in [(1,'team-v9.js'),(2,'winter-motion-v9.js')]:
    document=document.replace(scripts[index],'\n'+(root/'backups'/filename).read_text(encoding='utf-8-sig')+'\n',1)
(root/'templates/index.html').write_text(document,encoding='utf-8')
print('CloudCore revisión 9: efectos optimizados e instrucciones solo para asistencia accesible.')
