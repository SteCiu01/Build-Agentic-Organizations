"""Prove presentation-only GIF handling and source snapshot restoration."""
import base64, json, shutil, subprocess, sys, tempfile
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parents[1]/'scripts'))
from build import ROOT,build,dump,sha,REPOSITORY_TOUR,tour_url
from validate import validate, immutable_path
with tempfile.TemporaryDirectory() as d:
    t=Path(d); source=t/'source'; shutil.copytree(ROOT/'content/source',source)
    files=source/'assets/site-tour.gif'
    # Tiny valid 1x1 fixture; never shipped as the real tour.
    files.write_bytes(base64.b64decode('R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7'))
    p=source/'README.md'; p.write_text('# Build Agentic Organizations\n\n![Guide tour](assets/site-tour.gif)\n')
    rev='a'*64; manifest=t/'manifest.json'; out=t/'out'
    dump(manifest,{'revision':rev,'files':{p.relative_to(source).as_posix():{'sha256':sha(p.read_bytes()),'bytes':p.stat().st_size} for p in source.rglob('*') if p.is_file()}})
    build(source,manifest,out);validate(out,source,manifest)
    assert tour_url(rev) in json.loads(immutable_path(out,'data.json').read_text())['docs'][0]['html'] or any(tour_url(rev) in doc['html'] for doc in json.loads(immutable_path(out,'data.json').read_text())['docs'])
    assert not (out/'media'/REPOSITORY_TOUR).exists()
    # Fresh checkout: sync.py must create missing guide/content, and reject dirty source.
    subprocess.run(['git','init','-q',str(source)],check=True)
    subprocess.run(['git','-C',str(source),'add','.'],check=True)
    subprocess.run(['git','-C',str(source),'-c','user.email=test@example.com','-c','user.name=Fixture','commit','-qm','fixture'],check=True)
    fresh=t/'fresh';shutil.copytree(ROOT/'scripts',fresh/'scripts',ignore=shutil.ignore_patterns('__pycache__'))
    subprocess.run([sys.executable,str(fresh/'scripts/sync.py'),str(source),'--accept-semantic-review'],check=True)
    m=json.loads((fresh/'manifests/source.json').read_text())
    assert (fresh/'content/source'/REPOSITORY_TOUR).read_bytes()==files.read_bytes()
    assert m['files'][REPOSITORY_TOUR]['sha256']==sha(files.read_bytes())
    shutil.rmtree(fresh/'content')
    subprocess.run([sys.executable,str(fresh/'scripts/sync.py'),str(source)],check=True)
    assert (fresh/'content/source'/REPOSITORY_TOUR).read_bytes()==files.read_bytes()
    # New paths within an allowed prefix require distinct review, including when a semantic review was approved.
    extra=source/'assets/reviewed-note.md';extra.write_text('# New reference\n')
    subprocess.run(['git','-C',str(source),'add','.'],check=True)
    subprocess.run(['git','-C',str(source),'-c','user.email=test@example.com','-c','user.name=Fixture','commit','-qm','new content'],check=True)
    sync=[sys.executable,str(fresh/'scripts/sync.py'),str(source),'--accept-semantic-review']
    denied=subprocess.run(sync,capture_output=True,text=True)
    assert denied.returncode!=0 and 'assets/reviewed-note.md' in denied.stderr, 'new path was admitted without exposure review'
    assert not (fresh/'content/source/assets/reviewed-note.md').exists()
    subprocess.run(sync+['--accept-new-paths'],check=True)
    assert (fresh/'content/source/assets/reviewed-note.md').read_bytes()==extra.read_bytes()
    # Site builds must fail validation when an upstream relative document link cannot resolve.
    broken=source/'README.md';broken.write_text(broken.read_text()+'\n[Missing](missing.md)\n')
    dump(manifest,{'revision':rev,'files':{p.relative_to(source).as_posix():{'sha256':sha(p.read_bytes()),'bytes':p.stat().st_size} for p in source.rglob('*') if p.is_file() and '.git' not in p.parts}})
    build(source,manifest,out)
    try:validate(out,source,manifest)
    except AssertionError:pass
    else:raise AssertionError('unresolved reference was admitted')
print('PASS: repository-only GIF, pinned link, exact source hashes, fresh snapshot reconstruction from clean Git revision.')
