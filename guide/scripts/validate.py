#!/usr/bin/env python3
"""Verify complete source, coverage, archive membership, release hash and referential integrity."""
from build import ROOT,sha,allowed,REPOSITORY_TOUR,tour_url,expected_quickstart,markdown_node,markdown_references,missing_dependencies,REPOSITORY
import json,zipfile,posixpath,re
from pathlib import Path
from lxml import html
def load(p):return json.loads(p.read_text())
def immutable_path(out,name):
    """Resolve one content-addressed runtime file and verify its name."""
    p=Path(name)
    matches=list(out.glob(f'{p.stem}.*{p.suffix}'))
    assert len(matches)==1, f'Expected one immutable runtime file: {name}'
    f=matches[0]
    assert f.name==f'{p.stem}.{sha(f.read_bytes())[:16]}{p.suffix}', f'Invalid content-addressed name: {f.name}'
    return f
def validate(out,source,manifest):
    m=load(manifest);data=load(immutable_path(out,'data.json'));cov=load(out/'coverage.json');rel=load(out/'release.json');files=m['files']
    assert data['revision']==rel['source_revision']==m['revision']
    assert not data['upstreamUnavailable'], 'Unresolved source references: '+json.dumps(data['upstreamUnavailable'],ensure_ascii=False)
    assert {x['path'] for x in cov}==set(files) and len(cov)==len(files)
    assert all(x['complete'] and x['sha256']==files[x['path']]['sha256'] for x in cov)
    assert {x['path'] for x in data['docs']}=={p for p in files if not p.endswith('.png') and p != REPOSITORY_TOUR}
    if REPOSITORY_TOUR in files:
        assert next(x for x in cov if x['path']==REPOSITORY_TOUR)['section']==tour_url(m['revision'])
        assert not (out/'media'/REPOSITORY_TOUR).exists()
        assert tour_url(m['revision']) in next(x for x in data['docs'] if x['path']=='README.md')['html']
    assert all(sha((source/p).read_bytes())==v['sha256'] for p,v in files.items())
    actual={p.relative_to(out).as_posix():sha(p.read_bytes()) for p in out.rglob('*') if p.is_file() and p.name!='release.json'}
    assert actual==rel['artifact_hashes'] and sha(json.dumps(actual,sort_keys=True).encode())==rel['build_id']
    skills={d['path'] for d in data['docs'] if d['skill']}; assert len(skills)==data['counts']['skills']
    allfiles={p for s in skills for p in files if p.startswith(s.rsplit('/',1)[0]+'/')}|{'LICENSE'}
    quickstart_paths={p for p in files if p.startswith('quickstart/')}
    quickstart=data.get('quickstart')
    assert bool(quickstart_paths)==bool(quickstart), 'Quickstart archive missing or stale'
    if quickstart:
        assert quickstart_paths==expected_quickstart(quickstart_paths)
        assert quickstart['skills']==0 and quickstart['path']=='downloads/first-organization-quickstart.zip'
        assert set(quickstart['members'])==quickstart_paths|{'LICENSE'}
    handbook=data['completeHandbook']
    assert handbook['path']=='downloads/complete-handbook.zip' and handbook['skills']==len(skills)
    assert set(handbook['members'])==set(files) and not handbook['missingDependencies']
    references=set()
    for path in files:
        assert allowed(path), path
        if path.endswith('.md'):
            references.update(markdown_references(path,markdown_node((source/path).read_text(encoding='utf-8-sig'))))
    archives=data['downloads']+([quickstart] if quickstart else [])+[handbook]
    required_members={'downloads/all-skills.zip':allfiles,'downloads/complete-handbook.zip':set(files)}
    for prefix in ('general-skills/','harness-specific-skills/github-copilot/'):
        required_members['downloads/'+prefix.strip('/').replace('/','--')+'.zip']={p for p in allfiles if p.startswith(prefix)}|{'LICENSE'}
    for skill in skills:
        prefix=skill.rsplit('/',1)[0]+'/'
        required_members['downloads/skill-'+prefix.strip('/').replace('/','--')+'.zip']={p for p in files if p.startswith(prefix)}|{'LICENSE'}
        if skill.startswith('harness-specific-skills/') and not skill.startswith('harness-specific-skills/github-copilot/'):
            harness=skill.split('/')[1];prefix='harness-specific-skills/'+harness+'/'
            required_members['downloads/harness-'+harness+'.zip']={p for p in allfiles if p.startswith(prefix)}|{'LICENSE'}
    if quickstart:required_members[quickstart['path']]=quickstart_paths|{'LICENSE'}
    assert {d['path']:set(d['members']) for d in archives}==required_members
    assert len({d['path'] for d in archives})==len(archives)
    assert {d['path'] for d in archives}=={p.relative_to(out).as_posix() for p in (out/'downloads').glob('*.zip')}
    for c in cov:
        assert sorted(c['download_membership'])==sorted(d['path'] for d in archives if c['path'] in d['members'])
    for d in archives:
        assert d['sourceRevision']==m['revision'] and d['sourceUrl']==REPOSITORY+'/tree/'+m['revision']
        assert d['missingDependencies']==missing_dependencies(references,d['members'],files)
        zpath=out/d['path'];assert sha(zpath.read_bytes())==d['sha256'] and zpath.stat().st_size==d['bytes']
        with zipfile.ZipFile(zpath) as z:
            assert set(z.namelist())==set(d['members']) and len(z.namelist())==len(set(z.namelist()))
            assert z.namelist()==sorted(d['members']) and z.testzip() is None
            assert all(p in files and z.read(p)==(source/p).read_bytes() and z.getinfo(p).date_time==(1980,1,1,0,0,0) for p in z.namelist())
            assert sum(p.endswith('/SKILL.md') for p in z.namelist())==d['skills']
            if d['path']=='downloads/all-skills.zip':assert set(z.namelist())==allfiles
    for p in skills:
        d=next(x for x in data['docs'] if x['path']==p);assert (out/d['raw']).read_bytes()==(source/p).read_bytes()
        z=zipfile.ZipFile(out/d['download']);assert set(z.namelist())=={x for x in files if x.startswith(p.rsplit('/',1)[0]+'/')}|{'LICENSE'}
    for d in data['docs']:
        node=html.fragment_fromstring(d['html'],create_parent='div')
        assert not node.xpath('.//script|.//iframe|.//object|.//embed|.//form')
        for e in node.xpath('.//*[@src]'):
            assert e.get('src').startswith('media/') and (out/e.get('src')).is_file()
    assert not any('/.git/' in p or p.startswith('.git/') for p in actual)
    print(f'PASS: {len(files)} source identities, {len(skills)} complete skills, {len(archives)} extracted archives, {len(actual)} release assets.')
if __name__=='__main__':validate(ROOT/'dist',ROOT/'content/source',ROOT/'manifests/source.json')
