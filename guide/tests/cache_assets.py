"""Verify the production runtime is content-addressed, without duplicate aliases."""
from pathlib import Path
import sys
root=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(root/'scripts'))
from validate import immutable_path
dist=Path(sys.argv[1]) if len(sys.argv)>1 else root/'dist'
def stamped(name):
    assert not (dist/name).exists(), f'Unexpected stable alias: {name}'
    return immutable_path(dist,name).name
index=(dist/'index.html').read_text()
app=(dist/stamped('app.js')).read_text()
for name in ('style.css','learning.css','simulator.css','skills-experience.css','app.js'):
    assert stamped(name) in index, f'stale/unversioned HTML asset: {name}'
for name in ('learning.js','simulator.js','skills-experience.js','data.json'):
    assert stamped(name) in app, f'stale/unversioned module asset: {name}'
brand=stamped('brand.svg')
assert index.count(f'href="{brand}"')==1, 'favicon not immutable'
assert index.count(f'src="{brand}"')==2, 'header/footer mark not immutable'
assert immutable_path(dist,'index.html').read_bytes()==(dist/'index.html').read_bytes()
print('PASS: immutable filenames, exact versioned entry HTML, no duplicate runtime aliases.')
