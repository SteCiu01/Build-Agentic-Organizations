#!/usr/bin/env python3
"""Build and validate exact distribution; verify generated release manifests."""
from build import ROOT,build
from validate import validate
if __name__=='__main__':
    source=ROOT/'content/source';manifest=ROOT/'manifests/source.json';out=ROOT/'dist'
    build(source,manifest,out)
    validate(out,source,manifest)
