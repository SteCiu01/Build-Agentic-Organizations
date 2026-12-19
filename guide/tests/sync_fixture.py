"""Isolated add/change/remove/rename/reference/category and staleness tests."""
import json,shutil,tempfile,hashlib,sys
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parents[1]/'scripts'))
from build import ROOT,build,dump,sha
from validate import validate, immutable_path
with tempfile.TemporaryDirectory(dir=ROOT/'tests') as td:
 t=Path(td); source=t/'source';shutil.copytree(ROOT/'content/source',source);manifest=t/'manifest.json';out=t/'build'
 def stamp(rev):
  dump(manifest,{'revision':rev,'files':{p.relative_to(source).as_posix():{'sha256':sha(p.read_bytes())} for p in source.rglob('*') if p.is_file()}})
 def run(rev):stamp(rev);build(source,manifest,out);validate(out,source,manifest);return json.loads(immutable_path(out,'data.json').read_text())
 first=run('fixture-1');tour=source/'assets/site-tour.gif';p=source/'general-skills/fixture-new/SKILL.md';p.parent.mkdir();p.write_text('# Fixture skill\n\nunique search marker')
 q=p.parent/'references'/'ref.md';q.parent.mkdir();q.write_text('# New reference')
 z=source/'harness-specific-skills/fake-harness/new-skill/SKILL.md';z.parent.mkdir(parents=True);z.write_text('# Another harness skill')
 try:build(source,manifest,out)
 except ValueError:pass
 else:raise AssertionError('stale inventory accepted')
 x=run('fixture-2');assert x['counts']['skills']==first['counts']['skills']+2;assert any('unique search marker' in d['search'] for d in x['docs']);assert any('fake-harness' in d['path'] for d in x['downloads'])
 p.write_text('# Fixture skill\n\nchanged search marker');q.write_text('# Ref changed');tour.unlink(missing_ok=True);(source/'README.md').write_text('# Updated architecture\n\nA changed explanation')
 try:build(source,manifest,out)
 except ValueError:pass
 else:raise AssertionError('stale contents accepted')
 y=run('fixture-3');assert 'changed search marker' in next(d['search'] for d in y['docs'] if d['path'].endswith('fixture-new/SKILL.md'))
 p.parent.rename(source/'general-skills/fixture-renamed');shutil.rmtree(z.parent)
 w=run('fixture-4');assert w['counts']['skills']==first['counts']['skills']+1;assert not any('fixture-new' in d['path'] or 'fake-harness' in d['path'] for d in w['downloads']);assert any('fixture-renamed' in d['path'] for d in w['downloads'])
 print('PASS isolated source add, modify, remove, rename, reference, category, conceptual change, stale inventory/content detection.')
