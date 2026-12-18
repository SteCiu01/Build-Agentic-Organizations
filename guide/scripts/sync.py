#!/usr/bin/env python3
"""Copy tracked files from a clean sister repository revision into generated content.
Explicit source checkout needed; source repository is strictly read-only."""
import argparse,hashlib,json,shutil,subprocess,tempfile
from pathlib import Path
from build import ROOT,allowed,dump
p=argparse.ArgumentParser();p.add_argument('source',type=Path);p.add_argument('--accept-semantic-review',action='store_true',help='Confirm education and simulations were checked against this revision');p.add_argument('--accept-new-paths',action='store_true',help='Confirm explicit disclosure and publication review of newly tracked source paths');a=p.parse_args()
def git(*args):return subprocess.check_output(['git','-C',str(a.source),*args])
if git('status','--porcelain'):raise SystemExit('Source working tree is not clean')
rev=git('rev-parse','HEAD').decode().strip()
paths=git('ls-tree','-r','--name-only','-z','HEAD').decode().split('\0')[:-1]
if not all(allowed(x) for x in paths):raise SystemExit('New path requires public-exposure review')
old=json.loads((ROOT/'manifests/source.json').read_text()) if (ROOT/'manifests/source.json').exists() else {}
if old.get('revision')!=rev and not a.accept_semantic_review:raise SystemExit('Review conceptual changes, diagrams, exercises and simulations before accepting this revision.')
new_paths=sorted(set(paths)-set(old.get('files',{}))) if old else []
if new_paths and not a.accept_new_paths:raise SystemExit('New paths require explicit public-exposure review before accepting this revision:\n'+'\n'.join(new_paths))
if new_paths:print('Reviewed new source paths: '+', '.join(new_paths))
target=ROOT/'content/source'
target.parent.mkdir(parents=True,exist_ok=True)
with tempfile.TemporaryDirectory(dir=ROOT/'content') as td:
    t=Path(td)/'source';t.mkdir();files={}
    for path in paths:
        b=git('show','HEAD:'+path);dest=t/path;dest.parent.mkdir(parents=True,exist_ok=True);dest.write_bytes(b);files[path]={'sha256':hashlib.sha256(b).hexdigest(),'bytes':len(b)}
    if target.exists():shutil.rmtree(target)
    shutil.move(t,target);dump(ROOT/'manifests/source.json',{'revision':rev,'files':files})
print('Synchronized '+rev)
