from pathlib import Path
import re

root = Path(__file__).resolve().parent.parent
page = (root / 'backups/index-cloudcore-v10.html').read_text(encoding='utf-8')
page, count = re.subn(r'\s*<div class="ticker-control wrap">.*?</div>', '', page)
assert count == 1
page, count = re.subn(r'\s*<li><article class="service-row" aria-labelledby="servicio-servidores">.*?</article></li>', '', page, flags=re.S)
assert count == 1
page = page.replace('Cuatro formas de trabajar con CloudCore.', 'Tres formas de trabajar con CloudCore.')
page = page.replace('aria-hidden="true">03 /</span><span class="service-name">', 'aria-hidden="true">02 /</span><span class="service-name">')
page = page.replace('aria-hidden="true">04 /</span><span class="service-name">', 'aria-hidden="true">03 /</span><span class="service-name">')
page, count = re.subn(r'    function setupTicker\(\) \{.*?\n    function setupGallery\(\)', '    function setupGallery()', page, flags=re.S)
assert count == 1
page = page.replace('    setupTicker();\n', '')
page = page.replace("    const motionToggle = document.getElementById('motion-toggle');\n", '')
page = page.replace('    let manualPause = null;\n', '')
page, count = re.subn(r'        if \(motionToggle\) \{.*?\n        \}', '', page, flags=re.S)
assert count == 1
page, count = re.subn(r'    motionToggle\?\.addEventListener\(\x27click\x27, \(\) => \{.*?\n    \}\);\n', '', page, flags=re.S)
assert count == 1
page = page.replace('paused = event.matches || manualPause === true;', 'paused = event.matches;')
page = re.sub(r'^\.(?:ticker-control|is-paused \.ticker-track|quiet-button)[^\n]*\n', '', page, flags=re.M)
assert not any(token in page for token in ['motionToggle', 'manualPause', 'setupTicker', 'ticker-toggle', 'motion-toggle', 'servicio-servidores', 'panel-servidores'])
(root / 'templates/index.html').write_text(page, encoding='utf-8')
print('Tres servicios y cinta automática; controles y referencias retirados.')
