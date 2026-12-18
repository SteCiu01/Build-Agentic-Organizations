"""Verify immutable runtime filenames and revision-specific entry HTML.

Stable aliases remain for direct local validation/historical harnesses only.
The HTML and application module must load the actual hashed path, not a query
parameter that a hosting/CDN cache might disregard.
"""
from pathlib import Path
import hashlib,sys
root=Path(__file__).resolve().parents[1]
dist=Path(sys.argv[1]) if len(sys.argv)>1 else root/'dist'
def hashed(name):return hashlib.sha256((dist/name).read_bytes()).hexdigest()[:16]
def stamped(name):
    p=Path(name);return f'{p.stem}.{hashed(name)}{p.suffix}'
def identical(name):
    target=stamped(name)
    assert (dist/target).is_file() and (dist/target).read_bytes()==(dist/name).read_bytes(), f'missing or mismatched immutable asset: {target}'
    return target
index=(dist/'index.html').read_text()
app=(dist/'app.js').read_text()
for name in ('style.css','learning.css','simulator.css','skills-experience.css','app.js'):
    assert identical(name) in index, f'stale/unversioned HTML asset: {name}'
for name in ('learning.js','simulator.js','skills-experience.js','data.json'):
    assert identical(name) in app, f'stale/unversioned module asset: {name}'
brand=identical('brand.svg')
assert index.count(f'href="{brand}"')==1, 'favicon not immutable'
assert index.count(f'src="{brand}"')==2, 'header/footer mark not immutable'
assert identical('index.html').startswith('index.')
print('PASS: immutable content-hash filenames and exact versioned entry HTML.')
