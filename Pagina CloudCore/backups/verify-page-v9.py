from pathlib import Path
from html.parser import HTMLParser
import hashlib
import re
import sys

root = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(root))
from app import app

class Page(HTMLParser):
    def __init__(self, source):
        super().__init__()
        self.ids, self.refs, self.data, self.resources, self.sections = [], [], [], set(), []
        self.h1 = 0
        self.feed(source)

    def handle_starttag(self, tag, attributes):
        attrs = dict(attributes)
        if 'id' in attrs:
            self.ids.append(attrs['id'])
        if tag == 'section' and 'id' in attrs:
            self.sections.append(attrs['id'])
        if tag == 'h1':
            self.h1 += 1
        for name in ('aria-controls', 'aria-labelledby', 'aria-describedby'):
            self.refs.extend(attrs.get(name, '').split())
        if attrs.get('href', '').startswith('#'):
            self.refs.append(attrs['href'][1:])
        self.data.extend((tag, key, value) for key, value in attributes if key.startswith('data-'))
        for key in ('src', 'href', 'data-skin', 'data-cape'):
            value = attrs.get(key, '')
            if value.startswith('/static/'):
                self.resources.add(value)

before = (root / 'backups/index-cloudcore-v8.html').read_text(encoding='utf-8')
after = (root / 'templates/index.html').read_text(encoding='utf-8')
a, b = Page(before), Page(after)
assert set(a.ids) == set(b.ids) and len(b.ids) == len(set(b.ids)) == 42
assert set(b.refs) <= set(b.ids)
assert a.sections == b.sections
assert a.data == b.data
assert b.h1 == 1
assert re.findall(r'{{.*?}}|{%.*?%}', before, re.S) == re.findall(r'{{.*?}}|{%.*?%}', after, re.S)
assert hashlib.sha256((root / 'app.py').read_bytes()).hexdigest() == 'ea144b52274a9a81b4e4d5e585b3568022c9d5a75312dcbaeaefc4e3ee211543'
assert '<p class="sr-only" id="team-controls-hint">' in after
assert '<p class="gallery-footnote">' not in after
assert not re.search(r'COMPLETAR|<pre\b|class="barcode"|id="scope-calculator"', after)
for url in ('https://discord.gg/vZCk9dtVU', 'https://discord.com/users/823903743342542889', 'https://discord.com/users/1286861972205207584'):
    assert url in after
with app.test_client() as client:
    assert client.get('/').status_code == 200
    for resource in b.resources:
        assert client.get(resource).status_code == 200, resource
print(f'PASS: 42 IDs, ARIA/anclas, datos y Jinja preservados; backend intacto; ruta / y {len(b.resources)} recursos HTTP 200; texto auxiliar oculto; Discord correcto.')
