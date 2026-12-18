#!/usr/bin/env python3
"""Build and validate exact distribution; reconcile tracked evidence manifests."""
from build import ROOT,build,dump
from validate import validate,load
import shutil
if __name__=='__main__':
    source=ROOT/'content/source';manifest=ROOT/'manifests/source.json';out=ROOT/'dist'
    build(source,manifest,out)
    validate(out,source,manifest)
    shutil.copyfile(out/'release.json',ROOT/'manifests/release.json')
    shutil.copyfile(out/'coverage.json',ROOT/'manifests/content-coverage.json')
    d=load(out/'data.json')
    dump(ROOT/'manifests/downloads.json',{'revision':d['revision'],'downloads':d['downloads']})
