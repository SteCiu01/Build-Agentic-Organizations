#!/usr/bin/env python3
"""Focused staging safety fixtures; no repository or network access."""
import hashlib
import json
from pathlib import Path
import tempfile
import unittest
from unittest.mock import patch
import importlib.util

SCRIPT=Path(__file__).resolve().parents[1]/'scripts/stage_pages.py'
spec=importlib.util.spec_from_file_location('pages_stage', SCRIPT)
module=importlib.util.module_from_spec(spec)
spec.loader.exec_module(module)
sha=lambda b:hashlib.sha256(b).hexdigest()

def write_release(base, files, revision='a'*40, manifest_override=None):
    base.mkdir(parents=True,exist_ok=True)
    for path,body in files.items():
        dest=base/path
        dest.parent.mkdir(parents=True,exist_ok=True)
        dest.write_bytes(body)
    hashes={path:sha(body) for path,body in files.items()}
    manifest={'source_revision':revision,'build_id':sha(json.dumps(hashes,sort_keys=True).encode()),'artifact_hashes':hashes}
    if manifest_override:manifest.update(manifest_override)
    (base/'release.json').write_text(json.dumps(manifest,sort_keys=True)+'\n')
    return manifest

def snapshot(root):
    return {p.relative_to(root).as_posix():p.read_bytes() for p in root.rglob('*') if p.is_file() and not p.is_symlink()}

class StagePages(unittest.TestCase):
    def setUp(self):
        self.temp=tempfile.TemporaryDirectory()
        self.base=Path(self.temp.name)
        self.root=self.base/'root'
        self.dist=self.root/'guide/dist'
        self.root.mkdir()
        for name,value in [('README.md',b'readme'),('LICENSE',b'license'),('CHANGELOG.md',b'log'),('.nojekyll',b''),('guide/README.md',b'guide')]:
            p=self.root/name;p.parent.mkdir(parents=True,exist_ok=True);p.write_bytes(value)
        self.old={'index.html':b'old','app.js':b'old app','app.1111111111111111.js':b'old app','downloads/old.zip':b'old zip','media/assets/old.png':b'old image'}
        self.new={'index.html':b'new','app.js':b'new app','app.2222222222222222.js':b'new app','downloads/new.zip':b'new zip','media/assets/new.png':b'new image'}
        write_release(self.root,self.old)
        write_release(self.dist,self.new,revision='b'*40)

    def tearDown(self):
        self.temp.cleanup()

    def reject(self, mutate):
        mutate()
        before=snapshot(self.root)
        with self.assertRaises((ValueError,OSError)):
            module.stage_pages(self.dist,self.root)
        self.assertEqual(snapshot(self.root),before,'failed preflight must not alter files')

    def test_stage_and_check_idempotent(self):
        with self.assertRaises(ValueError):module.check_pages(self.dist,self.root)
        module.stage_pages(self.dist,self.root)
        module.check_pages(self.dist,self.root)
        first=snapshot(self.root)
        module.stage_pages(self.dist,self.root)
        self.assertEqual(snapshot(self.root),first)
        self.assertEqual((self.root/'README.md').read_bytes(),b'readme')
        self.assertEqual((self.root/'LICENSE').read_bytes(),b'license')
        self.assertEqual((self.root/'CHANGELOG.md').read_bytes(),b'log')
        self.assertTrue((self.root/'.nojekyll').is_file())
        self.assertEqual((self.root/'guide/README.md').read_bytes(),b'guide')
        self.assertFalse((self.root/'app.1111111111111111.js').exists())
        self.assertFalse((self.root/'downloads/old.zip').exists())
        self.assertEqual((self.root/'release.json').read_bytes(),(self.dist/'release.json').read_bytes())

    def test_old_modified(self):
        self.reject(lambda:(self.root/'app.js').write_bytes(b'tampered'))

    def test_old_missing(self):
        self.reject(lambda:(self.root/'downloads/old.zip').unlink())

    def test_new_modified(self):
        self.reject(lambda:(self.dist/'app.js').write_bytes(b'tampered'))

    def test_new_extra(self):
        self.reject(lambda:(self.dist/'unexpected.txt').write_bytes(b'unmanifested'))

    def test_collision(self):
        self.reject(lambda:(self.root/'app.2222222222222222.js').write_bytes(self.new['app.2222222222222222.js']))

    def test_unsafe_traversal(self):
        def mutate():
            m=json.loads((self.dist/'release.json').read_text())
            m['artifact_hashes']['../README.md']=sha(b'readme')
            m['build_id']=sha(json.dumps(m['artifact_hashes'],sort_keys=True).encode())
            (self.dist/'release.json').write_text(json.dumps(m))
        self.reject(mutate)

    def test_protected(self):
        def mutate():
            m=json.loads((self.dist/'release.json').read_text())
            m['artifact_hashes']['guide/README.md']=sha(b'guide')
            m['build_id']=sha(json.dumps(m['artifact_hashes'],sort_keys=True).encode())
            (self.dist/'release.json').write_text(json.dumps(m))
        self.reject(mutate)

    def test_case_alias(self):
        self.reject(lambda:(self.root/'APP.JS').write_bytes(b'collision'))

    def test_symlink(self):
        def mutate():
            f=self.root/'app.js';f.unlink();f.symlink_to(self.dist/'app.js')
        self.reject(mutate)

    def test_missing_manifest(self):
        self.reject(lambda:(self.root/'release.json').unlink())
        before=snapshot(self.root)
        with self.assertRaises(ValueError):module.stage_pages(self.dist,self.root,initialize=True)
        self.assertEqual(snapshot(self.root),before)

    def test_initialize_empty_namespace(self):
        for p in self.old:(self.root/p).unlink()
        (self.root/'release.json').unlink()
        module.stage_pages(self.dist,self.root,initialize=True)
        module.check_pages(self.dist,self.root)

    def test_duplicate_manifest_key(self):
        self.reject(lambda:(self.dist/'release.json').write_text('{"source_revision":"x","source_revision":"y","artifact_hashes":{},"build_id":"bad"}'))

    def test_unmanifested_stale_root_asset(self):
        self.reject(lambda:(self.root/'app.3333333333333333.js').write_bytes(b'unknown old hash'))

    def test_candidate_symlink(self):
        def mutate():
            f=self.dist/'app.js';f.unlink();f.symlink_to(self.root/'app.js')
        self.reject(mutate)

    def test_candidate_path_alias(self):
        def mutate():
            m=json.loads((self.dist/'release.json').read_text())
            m['artifact_hashes']['App.js']=sha(b'alias')
            m['build_id']=sha(json.dumps(m['artifact_hashes'],sort_keys=True).encode())
            (self.dist/'release.json').write_text(json.dumps(m))
        self.reject(mutate)

    def test_preserve_nonrelease_file(self):
        (self.root/'notes.txt').write_bytes(b'not a release file')
        module.stage_pages(self.dist,self.root)
        self.assertEqual((self.root/'notes.txt').read_bytes(),b'not a release file')

    def test_incomplete_stage_rollback(self):
        before=snapshot(self.root)
        write=module.atomic_write
        def fail_manifest(path,body):
            if path==self.root/'release.json':
                raise OSError('fixture: failed to install new manifest')
            return write(path,body)
        with patch.object(module,'atomic_write',side_effect=fail_manifest):
            with self.assertRaises(OSError):
                module.stage_pages(self.dist,self.root)
        self.assertEqual(snapshot(self.root),before,'rollback must restore prior release inventory and bytes')

    def test_manifest_build_id(self):
        self.reject(lambda:write_release(self.dist,self.new,manifest_override={'build_id':'0'*64}))

if __name__=='__main__':unittest.main()
