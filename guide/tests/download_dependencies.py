"""Verify byte-identical scoped archives, complete offline source, and reviewed dependency metadata."""
import argparse, json, shutil, tempfile,sys,zipfile
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parents[1]/'scripts'))
from build import ROOT,build,dump,sha,allowed,QUICKSTART_BLIND_FILES,EVIDENCE_FILES
from validate import validate,immutable_path
p=argparse.ArgumentParser()
p.add_argument('--source',type=Path,default=ROOT/'content/source')
p.add_argument('--revision',default=None)
a=p.parse_args()
with tempfile.TemporaryDirectory() as td:
    t=Path(td);source=t/'source'
    shutil.copytree(a.source,source,ignore=shutil.ignore_patterns('.git','__pycache__'))
    files={p.relative_to(source).as_posix():dict(sha256=sha(p.read_bytes()),bytes=p.stat().st_size) for p in source.rglob('*') if p.is_file()}
    revision=a.revision or json.loads((ROOT/'manifests/source.json').read_text())['revision']
    manifest=t/'manifest.json'
    dump(manifest,dict(revision=revision,files=files))
    for path in QUICKSTART_BLIND_FILES|EVIDENCE_FILES:assert allowed(path)
    for path in ('evidence/private.log','evidence/internal.md','quickstart/blind/secret.py','quickstart/.env','evidence/fixtures.csv'):assert not allowed(path)
    out=t/'out';build(source,manifest,out);validate(out,source,manifest)
    data=json.loads(immutable_path(out,'data.json').read_text())
    complete=data['completeHandbook']
    assert complete['missingDependencies']==[]
    assert set(complete['members'])==set(files)
    assert 'assets/site-tour.gif' not in files or 'assets/site-tour.gif' in complete['members']
    assert any(d['missingDependencies'] for d in data['downloads'] if d['skills']==1)
    assert any(d['target'].startswith('case-study/') for p in data['downloads'] for d in p['missingDependencies'])
    for d in data['downloads']+[data['quickstart']]:
        selected=set(d['members'])
        for dep in d['missingDependencies']:
            assert dep['source'] in selected
            target=dep['target']
            targets={target} if target in files else {x for x in files if x.startswith(target.rstrip('/')+'/')}
            assert targets and targets-set(selected) and targets.issubset(complete['members'])
    before={p.name:sha(p.read_bytes()) for p in (out/'downloads').glob('*.zip')}
    build(source,manifest,out);validate(out,source,manifest)
    assert before=={p.name:sha(p.read_bytes()) for p in (out/'downloads').glob('*.zip')}
    # Exact predecessor identity makes it possible to assert every existing ZIP stayed unchanged.
    if revision=='46abb97b2555adece54cc04b43461b21d0c3e6bf4fcf461a1ba9c4ebbd09fc83':
        old={p.name:sha(p.read_bytes()) for p in (ROOT.parent/'downloads').glob('*.zip') if p.name!='complete-handbook.zip'}
        assert old and old=={k:v for k,v in before.items() if k!='complete-handbook.zip'}
    print(f'PASS: {len(before)} deterministic ZIPs; complete source and relative Markdown dependency coverage; exact restricted evidence/Quickstart allowlist.')
