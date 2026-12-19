#!/usr/bin/env python3
"""Build a self-contained, explicit allowlisted site from an immutable source snapshot.
No network, no source modification. Python 3.11+, Pandoc and lxml.
"""
import argparse, hashlib, html, json, os, posixpath, re, shutil, subprocess, tempfile, zipfile
from pathlib import Path
from urllib.parse import quote, unquote, urlsplit
from lxml import html as lx
ROOT=Path(__file__).resolve().parents[1]
# A repository visitor's promotional walkthrough is redundant inside the guide itself.
REPOSITORY_TOUR='assets/site-tour.gif'
REPOSITORY='https://github.com/SteCiu01/Build-Agentic-Organizations'
def tour_url(rev): return REPOSITORY+'/blob/'+rev+'/'+REPOSITORY_TOUR
def sha(b): return hashlib.sha256(b).hexdigest()
def dump(path,obj): path.parent.mkdir(parents=True,exist_ok=True); path.write_text(json.dumps(obj,ensure_ascii=False,indent=2,sort_keys=True)+'\n',encoding='utf-8')
QUICKSTART_FILES = {'quickstart/README.md','quickstart/EVIDENCE.md','quickstart/contract.md','quickstart/calculator.py','quickstart/roles/coordinator.md','quickstart/roles/implementer.md','quickstart/roles/independent-qa.md','quickstart/tests/test_calculator.py'}
QUICKSTART_BLIND_FILES = {'quickstart/BENCHMARK.md','quickstart/blind/CONTRACT.md','quickstart/blind/REVIEW.md','quickstart/blind/windowing.py','quickstart/blind/test_windowing.py','quickstart/blind/prepare.py','quickstart/blind/oracle.py','quickstart/blind/results.json'}
EVIDENCE_FILES = {'evidence/README.md','evidence/REGISTER.md','evidence/fixtures.py'}
def expected_quickstart(paths):
    paths=set(paths)
    if not paths: return set()
    return QUICKSTART_FILES | (QUICKSTART_BLIND_FILES if paths & QUICKSTART_BLIND_FILES else set())
def allowed(p):
    return p in EVIDENCE_FILES or p in QUICKSTART_FILES or p in QUICKSTART_BLIND_FILES or p == REPOSITORY_TOUR or p in ('README.md','SOURCES.md','CONTRIBUTING.md','LICENSE','CHANGELOG.md') or (p.startswith(('general-skills/','harness-specific-skills/','case-study/','assets/')) and Path(p).suffix.lower() in ('.md','.json','.png','.html','.css','.js','.ps1'))
def markdown_node(raw):
    converted=subprocess.run(['pandoc','--from=gfm-raw_html','--to=html5','--wrap=none'],input=raw.encode(),capture_output=True,check=True).stdout.decode()
    return lx.fragment_fromstring(converted,create_parent='div')
def relative_target(p,url):
    s=urlsplit(url)
    if s.scheme or s.netloc: return None
    target=posixpath.normpath(posixpath.join(posixpath.dirname(p),unquote(s.path))) if s.path else p
    return (target,s.fragment)
def markdown_references(p,node):
    return {(p,*target) for e in node.xpath('.//*[@href or @src]') if (target:=relative_target(p,e.get('src' if 'src' in e.attrib else 'href',''))) is not None}
def missing_dependencies(references,selected,files):
    selected=set(selected)
    missing=[]
    for source,target,fragment in sorted(references):
        if source not in selected: continue
        required={target} if target in files else {x for x in files if x.startswith(target.rstrip('/')+'/')}
        if not required or not required.issubset(selected):
            missing.append(dict(source=source,target=target,fragment=fragment))
    return missing
def docurl(p,fragment=''): return '#doc/'+quote(p,safe='')+('!'+quote(fragment,safe='') if fragment else '')
def fingerprint_runtime_assets(out):
    # Physical immutable names prevent query-insensitive CDN caches from
    # mixing releases. Only index.html stays as a stable runtime entry.
    # Tests resolve immutable assets from the release inventory.
    def stamp(name):
        p=out/name
        target=f'{p.stem}.{sha(p.read_bytes())[:16]}{p.suffix}'
        shutil.copyfile(p,out/target)
        return target
    def rewrite(path,replacements):
        body=path.read_text(encoding='utf-8')
        for old,new in replacements:
            if body.count(old)!=1: raise ValueError('Asset reference missing or ambiguous: '+old)
            body=body.replace(old,new)
        path.write_text(body,encoding='utf-8')
    rewrite(out/'app.js',[(f"'./{name}'",f"'./{stamp(name)}'") for name in ('learning.js','simulator.js','skills-experience.js')]+[("'data.json'",f"'{stamp('data.json')}'")])
    rewrite(out/'index.html',[(f'href="{name}"',f'href="{stamp(name)}"') for name in ('style.css','learning.css','simulator.css','skills-experience.css')]+[('src="app.js"',f'src="{stamp("app.js")}"')])
    # A logo change must invalidate the favicon and both displayed brand marks.
    brand=stamp('brand.svg')
    entry=out/'index.html'
    body=entry.read_text(encoding='utf-8')
    if body.count('href="brand.svg"')!=1 or body.count('src="brand.svg"')!=2:
        raise ValueError('Missing or ambiguous brand references')
    entry.write_text(body.replace('"brand.svg"',f'"{brand}"'),encoding='utf-8')
    stamp('index.html') # direct, immutable HTML path for release-specific links
    for name in ('app.js','brand.svg','data.json','style.css','learning.css','learning.js','simulator.css','simulator.js','skills-experience.css','skills-experience.js'):
        (out/name).unlink()
def build(source,manifest,out):
    expected=json.loads(manifest.read_text())
    rev=expected['revision']; files=expected['files']
    actual={p.relative_to(source).as_posix() for p in source.rglob('*') if p.is_file() and '.git' not in p.relative_to(source).parts}
    if set(files)!=actual: raise ValueError(f'Source inventory differs: missing={set(files)-actual}, extra={actual-set(files)}')
    for p,meta in files.items():
        raw=(source/p).read_bytes()
        if sha(raw)!=meta['sha256']: raise ValueError('Stale source: '+p)
        if not allowed(p): raise ValueError('Unreviewed source path: '+p)
    temp=Path(tempfile.mkdtemp(prefix='guide-build-',dir=out.parent))
    try:
        for p in sorted(files):
            if p.endswith('.png'):
                dest=temp/'media'/p;dest.parent.mkdir(parents=True,exist_ok=True);shutil.copyfile(source/p,dest)
        docs=[];coverage=[];broken=[];references=set()
        for p in sorted(files):
            b=(source/p).read_bytes(); category='General' if p.startswith('general-skills/') else ('Harness' if p.startswith('harness-specific-skills/') else ('Case study' if p.startswith('case-study/') else ('Quickstart' if p.startswith('quickstart/') else ('Evidence' if p.startswith('evidence/') else ('Illustrations' if p.startswith('assets/') else 'Handbook')))))
            if p == REPOSITORY_TOUR:
                coverage.append(dict(path=p,category=category,sha256=sha(b),section=tour_url(rev),complete=True,validation='repository-only demo linked at exact source revision'));continue
            if p.endswith('.png'):
                coverage.append(dict(path=p,category=category,sha256=sha(b),section='media/'+p,complete=True,validation='byte-identical native illustration'));continue
            raw=b.decode('utf-8-sig')
            if p.endswith('.md'):
                node=markdown_node(raw)
                references.update(markdown_references(p,node))
                for e in node.xpath('.//*[@href or @src]'):
                    attr='src' if 'src' in e.attrib else 'href';u=e.get(attr,'');s=urlsplit(u)
                    if s.scheme or s.netloc:
                        if s.scheme not in ('http','https') or attr=='src': e.attrib.pop(attr,None)
                        elif attr=='href': e.set('rel','noopener noreferrer'); e.set('target','_blank')
                        continue
                    target=posixpath.normpath(posixpath.join(posixpath.dirname(p),unquote(s.path))) if s.path else p
                    if target == REPOSITORY_TOUR and target in files:
                        if attr=='src':
                            label=e.get('alt','View repository walkthrough');e.tag='a';e.attrib.clear();e.text=label+' (repository walkthrough)'
                        e.set('href',tour_url(rev));e.set('rel','noopener noreferrer');e.set('target','_blank');continue
                    if target in files:
                        e.set(attr,'media/'+quote(target) if target.endswith('.png') else docurl(target,s.fragment))
                    elif any(x.startswith(target.rstrip('/')+'/') for x in files):
                        e.set(attr,'#library?path='+quote(target,safe=''))
                    else:
                        # Keep upstream broken links visible but not clickable.
                        broken.append({'source':p,'target':target,'label':e.text_content()});e.attrib.pop(attr,None);e.set('title','Source reference unavailable in this revision');e.tail=' (unavailable in this source revision)'+(e.tail or '')
                markup=''.join(lx.tostring(e,encoding='unicode',method='html') for e in node)
                fm=re.match(r'^---\r?\n(.*?)\r?\n---(?:\r?\n)',raw,re.S)
                if fm: markup='<details><summary>Skill metadata (original frontmatter)</summary><pre><code>'+html.escape(fm.group(1))+'</code></pre></details>'+markup
                heading=re.search(r'^#\s+(.+)$',raw,re.M)
                title=heading.group(1).strip() if heading else (Path(p).parent.name.replace('-',' ').title() if p.endswith('SKILL.md') else Path(p).name)
                if p.endswith('SKILL.md'): title=Path(p).parent.name.replace('-',' ').title()
            else:
                markup='<pre><code>'+html.escape(raw)+'</code></pre>';title=Path(p).name
            docs.append(dict(path=p,category=category,title=title,html=markup,search=raw,skill=p.endswith('/SKILL.md')))
            coverage.append(dict(path=p,category=category,sha256=sha(b),section=docurl(p),complete=True,validation='complete source represented'))
        skills=[d for d in docs if d['skill']]
        downloads=[]; memberships={}
        def archive(name,desc,paths,skillcount,identifier):
            rel='downloads/'+identifier+'.zip';dest=temp/rel;dest.parent.mkdir(parents=True,exist_ok=True)
            selected=sorted(set(paths)|{'LICENSE'})
            with zipfile.ZipFile(dest,'w',compression=zipfile.ZIP_DEFLATED,compresslevel=9) as z:
                for p in selected:
                    info=zipfile.ZipInfo(p,(1980,1,1,0,0,0));info.compress_type=zipfile.ZIP_DEFLATED;info.external_attr=0o100644<<16
                    z.writestr(info,(source/p).read_bytes(),compress_type=zipfile.ZIP_DEFLATED,compresslevel=9)
                    memberships.setdefault(p,[]).append(rel)
            with zipfile.ZipFile(dest) as z:
                assert z.namelist()==selected and all(z.read(p)==(source/p).read_bytes() for p in selected)
            downloads.append(dict(name=name,description=desc,path=rel,skills=skillcount,bytes=dest.stat().st_size,sha256=sha(dest.read_bytes()),members=selected,missingDependencies=missing_dependencies(references,selected,files),sourceRevision=rev,sourceUrl=REPOSITORY+'/tree/'+rev))
        allpaths=[]
        for d in skills:
            prefix=d['path'].rsplit('/',1)[0]+'/'
            paths=[p for p in files if p.startswith(prefix)];allpaths+=paths
            archive(d['title'],'Complete skill directory and references',paths,1,'skill-'+prefix.strip('/').replace('/','--'))
            d['download']=downloads[-1]['path'];md=temp/'downloads'/'raw'/d['path'];md.parent.mkdir(parents=True,exist_ok=True);shutil.copyfile(source/d['path'],md);d['raw']='downloads/raw/'+d['path']
        for cat,prefix in [('General Engineering Skills','general-skills/'),('GitHub Copilot Harness Skills','harness-specific-skills/github-copilot/')]:
            subset=[p for p in allpaths if p.startswith(prefix)]
            archive(cat,'Complete category with associated reference files',subset,sum(x['path'].startswith(prefix) for x in skills),prefix.strip('/').replace('/','--'))
        for prefix in sorted({s['path'].split('/')[1] for s in skills if s['path'].startswith('harness-specific-skills/') and not s['path'].startswith('harness-specific-skills/github-copilot/')}):
            pre='harness-specific-skills/'+prefix+'/';archive(prefix.replace('-',' ').title()+' skills','Complete harness category',[p for p in allpaths if p.startswith(pre)],sum(s['path'].startswith(pre) for s in skills),'harness-'+prefix)
        archive('All Skills','Every engineering skill and reference',allpaths,len(skills),'all-skills')
        quickstart_paths=sorted(p for p in files if p.startswith('quickstart/'))
        quickstart=None
        if quickstart_paths:
            if set(quickstart_paths)!=expected_quickstart(quickstart_paths): raise ValueError('Incomplete Quickstart fixture: '+str(sorted(expected_quickstart(quickstart_paths)-set(quickstart_paths))))
            archive('First organization Quickstart','Harness-neutral synthetic project and tested exercise',quickstart_paths,0,'first-organization-quickstart')
            quickstart=downloads.pop()  # a learning fixture, not a 28th skill or collection
        archive('Complete handbook','Every authoritative public source file, including skills, references, case study, fixtures, media and license; extract together to preserve relative links',files,len(skills),'complete-handbook')
        complete_handbook=downloads.pop()  # optional complete source bundle, not another skill collection
        for c in coverage:c['download_membership']=memberships.get(c['path'],[])
        organization=json.loads((source/'case-study/organization.json').read_text())
        data=dict(revision=rev,docs=docs,downloads=downloads,quickstart=quickstart,completeHandbook=complete_handbook,organization=organization,counts=dict(files=len(files),skills=len(skills),general=sum(s['category']=='General' for s in skills),harness=sum(s['category']=='Harness' for s in skills),illustrations=sum(p.endswith('.png') for p in files)),upstreamUnavailable=broken,coverageImages=[p for p in sorted(files) if p.endswith('.png')])
        dump(temp/'data.json',data)
        dump(temp/'coverage.json',coverage)
        for p in (ROOT/'src').iterdir():
            if p.is_file() and p.suffix in ('.html','.css','.js','.svg'):shutil.copyfile(p,temp/p.name)
        assert (temp/'index.html').is_file()
        fingerprint_runtime_assets(temp)
        artifact={p.relative_to(temp).as_posix():sha(p.read_bytes()) for p in sorted(temp.rglob('*')) if p.is_file()}
        dump(temp/'release.json',dict(source_revision=rev,build_id=sha(json.dumps(artifact,sort_keys=True).encode()),artifact_hashes=artifact))
        if out.exists():
            if any(out.iterdir()) and not (out/'release.json').is_file(): raise ValueError('Refusing to overwrite an unrecognized output directory')
            shutil.rmtree(out)
        temp.rename(out)
        print(f'Build: {len(files)} source files, {len(skills)} skills, {len(downloads)+int(quickstart is not None)+1} verified ZIPs, {len(broken)} source references unavailable')
    finally:
        if temp.exists():shutil.rmtree(temp)
if __name__=='__main__':
    a=argparse.ArgumentParser();a.add_argument('--source',type=Path,default=ROOT/'content/source');a.add_argument('--manifest',type=Path,default=ROOT/'manifests/source.json');a.add_argument('--out',type=Path,default=ROOT/'dist');v=a.parse_args();v.out.parent.mkdir(parents=True,exist_ok=True);build(v.source,v.manifest,v.out)
