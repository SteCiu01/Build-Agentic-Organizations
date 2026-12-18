#!/usr/bin/env python3
"""Stage a verified guide/dist release into the GitHub Pages repository root.

The prior release.json is the custody boundary: only its verified members may
be changed or removed. New destinations must be unoccupied. Non-release files
are preserved. This operates on an isolated local checkout; it does not commit,
push, publish, or lock out concurrent writers. Writes are atomic per file, with
the manifest installed last. An interrupted filesystem operation is rolled back
where possible; after a process/power failure restore the previous Git revision
before trying again rather than bypassing a manifest mismatch.
"""
from __future__ import annotations

import argparse
import hashlib
import json
import os
from pathlib import Path, PurePosixPath
import re
import stat
import tempfile

MANIFEST = 'release.json'
HEX64 = re.compile(r'[0-9a-f]{64}\Z')
REVISION = re.compile(r'(?:[0-9a-f]{40}|[0-9a-f]{64})\Z')
PART = re.compile(r'[A-Za-z0-9][A-Za-z0-9._-]*\Z')
RESERVED = {'con','prn','aux','nul',*(f'com{i}' for i in range(1,10)),*(f'lpt{i}' for i in range(1,10))}
ROOT_EXTENSIONS = {'.html','.css','.js','.svg','.json'}
MEDIA_EXTENSIONS = {'.png','.jpg','.jpeg','.webp','.svg','.gif'}
# Protect the repository's non-distribution content even if the build changes.
PROTECTED = {'readme','readme.md','license','license.md','changelog','changelog.md','guide','.nojekyll','.git','.github','cname'}


def sha(body: bytes) -> str:
    return hashlib.sha256(body).hexdigest()


def strict_object(pairs):
    result = {}
    for key, value in pairs:
        if key in result:
            raise ValueError(f'Duplicate JSON key: {key}')
        result[key] = value
    return result


def release_path(name: str) -> PurePosixPath:
    """A portable, allowlisted release path; never a source or repository file."""
    if not isinstance(name, str) or not name or '\\' in name or name.startswith('/'):
        raise ValueError(f'Unsafe release path: {name!r}')
    parts = name.split('/')
    if any(not PART.fullmatch(p) or p.endswith('.') or p.split('.')[0].lower() in RESERVED for p in parts):
        raise ValueError(f'Unsafe release path: {name!r}')
    path = PurePosixPath(name)
    if parts[0].lower() in PROTECTED or name.lower() == MANIFEST:
        raise ValueError(f'Protected release path: {name}')
    if len(parts) == 1:
        if path.suffix not in ROOT_EXTENSIONS:
            raise ValueError(f'Unexpected root release asset: {name}')
    elif parts[0] == 'downloads':
        if not (len(parts) == 2 and path.suffix == '.zip' or len(parts) >= 4 and parts[1] == 'raw' and path.name == 'SKILL.md'):
            raise ValueError(f'Unexpected download asset: {name}')
    elif parts[0] == 'media':
        if len(parts) < 3 or parts[1] != 'assets' or path.suffix not in MEDIA_EXTENSIONS:
            raise ValueError(f'Unexpected media asset: {name}')
    else:
        raise ValueError(f'Unexpected release namespace: {name}')
    return path


def existing_kind(path: Path):
    try:
        info = path.lstat()
    except FileNotFoundError:
        return None
    if stat.S_ISLNK(info.st_mode):
        raise ValueError(f'Symbolic link is not a release member: {path}')
    if stat.S_ISREG(info.st_mode):
        return 'file'
    if stat.S_ISDIR(info.st_mode):
        return 'directory'
    raise ValueError(f'Unsupported filesystem object: {path}')


def direct_directory(path: Path) -> Path:
    path = Path(path).absolute()
    if existing_kind(path) != 'directory' or path.resolve(strict=True) != path:
        raise ValueError(f'Expected a real directory, not an alias: {path}')
    return path


def load_manifest(base: Path):
    manifest = base / MANIFEST
    if existing_kind(manifest) != 'file':
        raise ValueError(f'Missing release manifest: {manifest}')
    raw = manifest.read_bytes()
    try:
        parsed = json.loads(raw.decode('utf-8'), object_pairs_hook=strict_object)
    except (UnicodeError, json.JSONDecodeError) as exc:
        raise ValueError(f'Malformed manifest: {manifest}') from exc
    if not isinstance(parsed, dict) or set(parsed) != {'source_revision','build_id','artifact_hashes'}:
        raise ValueError(f'Unexpected release manifest schema: {manifest}')
    if not isinstance(parsed['source_revision'], str) or not REVISION.fullmatch(parsed['source_revision']):
        raise ValueError(f'Invalid source revision: {manifest}')
    hashes = parsed['artifact_hashes']
    if not isinstance(hashes, dict) or not hashes or 'index.html' not in hashes:
        raise ValueError(f'Missing release inventory/entry point: {manifest}')
    if not isinstance(parsed['build_id'], str) or not HEX64.fullmatch(parsed['build_id']):
        raise ValueError(f'Invalid build ID: {manifest}')
    if sha(json.dumps(hashes, sort_keys=True).encode()) != parsed['build_id']:
        raise ValueError(f'Build ID does not match inventory: {manifest}')
    seen = {}
    for name, digest in hashes.items():
        path = release_path(name)
        if not isinstance(digest, str) or not HEX64.fullmatch(digest):
            raise ValueError(f'Invalid SHA-256 for {name}')
        # Every prefix must have one exact spelling on case-insensitive hosts.
        for n in range(1, len(path.parts) + 1):
            prefix = '/'.join(path.parts[:n])
            folded = prefix.casefold()
            if seen.setdefault(folded, prefix) != prefix:
                raise ValueError(f'Case-aliased release path: {prefix}')
        for parent in path.parents:
            if parent.as_posix() in hashes:
                raise ValueError(f'Release path is both a file and directory: {parent}')
    return raw, parsed


def walk_files(directory: Path, base: Path):
    """Enumerate real files, rejecting symlinks and special entries."""
    for child in sorted(directory.iterdir(), key=lambda p:p.name):
        kind = existing_kind(child)
        if kind == 'directory':
            yield from walk_files(child, base)
        elif kind == 'file':
            yield child.relative_to(base).as_posix()
        else:
            raise ValueError(f'File disappeared during inspection: {child}')


def source_inventory(dist: Path):
    return set(walk_files(dist, dist)) - {MANIFEST}


def destination_inventory(root: Path):
    """Inventory the published namespaces, excluding project-owned files."""
    names = set()
    for child in root.iterdir():
        folded = child.name.casefold()
        if folded == MANIFEST:
            if child.name != MANIFEST:
                raise ValueError(f'Case alias for release manifest: {child}')
            continue
        if folded in {'downloads','media'}:
            if child.name != folded or existing_kind(child) != 'directory':
                raise ValueError(f'Unexpected release directory: {child}')
            names.update(walk_files(child, root))
        elif child.suffix.casefold() in ROOT_EXTENSIONS and folded not in PROTECTED:
            if existing_kind(child) != 'file':
                raise ValueError(f'Unexpected root release asset: {child}')
            names.add(child.name)
    return names


def compare_inventory(actual, expected, label):
    missing = set(expected) - actual
    extra = actual - set(expected)
    if missing or extra:
        raise ValueError(f'{label} inventory mismatch; missing={sorted(missing)}, extra={sorted(extra)}')


def read_member(base: Path, name: str, expected: str) -> bytes:
    path = release_path(name)
    cursor = base
    for part in path.parts[:-1]:
        cursor = cursor / part
        if existing_kind(cursor) != 'directory':
            raise ValueError(f'Release parent is not a real directory: {cursor}')
    file = base / path
    if existing_kind(file) != 'file':
        raise ValueError(f'Release member missing: {file}')
    body = file.read_bytes()
    if sha(body) != expected:
        raise ValueError(f'Release member hash mismatch: {file}')
    return body


def validate_dist(dist: Path):
    raw, manifest = load_manifest(dist)
    hashes = manifest['artifact_hashes']
    compare_inventory(source_inventory(dist), hashes, 'Candidate')
    bodies = {name:read_member(dist, name, digest) for name,digest in sorted(hashes.items())}
    return raw, manifest, bodies


def validate_root(root: Path, *, initialize=False):
    manifest_kind = existing_kind(root / MANIFEST)
    if manifest_kind is None:
        if not initialize:
            raise ValueError('Destination has no release.json; explicit --initialize required for an empty publication namespace')
        compare_inventory(destination_inventory(root), {}, 'Initialization destination')
        return None, None, {}
    if initialize:
        raise ValueError('--initialize is only for a destination with no previous release manifest')
    raw, manifest = load_manifest(root)
    hashes = manifest['artifact_hashes']
    compare_inventory(destination_inventory(root), hashes, 'Previous publication')
    bodies = {name:read_member(root,name,digest) for name,digest in sorted(hashes.items())}
    return raw, manifest, bodies


def roots(dist, root):
    root, dist = direct_directory(root), direct_directory(dist)
    if root == dist or dist in root.parents:
        raise ValueError('Candidate directory must not contain the publication destination')
    return dist, root


def preflight_target(root: Path, name: str, old: dict):
    target = release_path(name)
    cursor = root
    for part in target.parts[:-1]:
        next_dir = cursor / part
        # Reject case-insensitive aliases even on a case-sensitive filesystem.
        if existing_kind(cursor) == 'directory':
            for child in cursor.iterdir():
                if child.name.casefold() == part.casefold() and child.name != part:
                    raise ValueError(f'Case-aliased target directory: {child}')
        kind = existing_kind(next_dir)
        if kind not in (None, 'directory'):
            raise ValueError(f'Target parent is not a directory: {next_dir}')
        cursor = next_dir
    if existing_kind(cursor) == 'directory':
        for child in cursor.iterdir():
            if child.name.casefold() == target.name.casefold() and child.name != target.name:
                raise ValueError(f'Case-aliased target file: {child}')
    kind = existing_kind(root/target)
    if name in old:
        if kind != 'file':
            raise ValueError(f'Previously owned target missing: {name}')
    elif kind is not None:
        raise ValueError(f'New release target collides with an unowned destination: {name}')


def atomic_write(path: Path, body: bytes):
    """Write within the target filesystem, replace only after a complete flush."""
    temporary = None
    try:
        with tempfile.NamedTemporaryFile(dir=path.parent, prefix='.stage-', delete=False) as f:
            temporary = Path(f.name)
            f.write(body)
            f.flush()
            os.fsync(f.fileno())
        # Preserve ordinary non-executable publication permissions.
        os.chmod(temporary, 0o644)
        os.replace(temporary, path)
        temporary = None
    finally:
        if temporary is not None:
            temporary.unlink(missing_ok=True)


def check_pages(dist, root):
    """Read-only check: publication and candidate inventories and bytes match."""
    dist, root = roots(dist, root)
    new_raw, new, _ = validate_dist(dist)
    old_raw, old, _ = validate_root(root)
    if old != new or old_raw != new_raw:
        raise ValueError('Publication release manifest differs from candidate')
    return {'build_id':new['build_id'],'files':len(new['artifact_hashes'])}


def stage_pages(dist, root, *, initialize=False):
    """Preflight both releases, replace only verified members, install manifest last."""
    dist, root = roots(dist, root)
    new_raw, new, new_bodies = validate_dist(dist)
    old_raw, old, old_bodies = validate_root(root, initialize=initialize)
    for name in sorted(new_bodies):
        preflight_target(root, name, old_bodies)
    if old_raw == new_raw and old_bodies == new_bodies:
        return {'build_id':new['build_id'],'files':len(new_bodies),'changed':0,'removed':0}
    changed = [name for name in sorted(new_bodies) if name not in old_bodies or old_bodies[name] != new_bodies[name]]
    removed = sorted(set(old_bodies) - set(new_bodies))
    touched = []
    created_dirs = []
    try:
        for name in changed:
            preflight_target(root,name,old_bodies)
            target = root / release_path(name)
            if name in old_bodies and sha(target.read_bytes()) != old['artifact_hashes'][name]:
                raise ValueError(f'Previously validated target changed: {name}')
            for parent in reversed(list(target.parents)):
                if parent == root or root not in parent.parents:
                    continue
                if existing_kind(parent) is None:
                    parent.mkdir()
                    created_dirs.append(parent)
            atomic_write(target,new_bodies[name])
            touched.append(name)
        for name in removed:
            target = root / release_path(name)
            if read_member(root,name,old['artifact_hashes'][name]) != old_bodies[name]:
                raise ValueError(f'Stale member changed before removal: {name}')
            target.unlink()
            touched.append(name)
        # Re-evaluate the exact candidate before publishing its new manifest.
        compare_inventory(destination_inventory(root),new_bodies,'Staged publication')
        for name,digest in new['artifact_hashes'].items():
            read_member(root,name,digest)
        current_kind = existing_kind(root/MANIFEST)
        if old_raw is None and current_kind is not None or old_raw is not None and (current_kind != 'file' or (root/MANIFEST).read_bytes() != old_raw):
            raise ValueError('Previous release manifest changed during staging')
        atomic_write(root/MANIFEST,new_raw)
    except (OSError,ValueError) as exc:
        rollback_errors = []
        for name in reversed(touched):
            try:
                target=root/release_path(name)
                if name in old_bodies:
                    atomic_write(target,old_bodies[name])
                else:
                    target.unlink(missing_ok=True)
            except (OSError,ValueError) as rollback_exc:
                rollback_errors.append(str(rollback_exc))
        for directory in reversed(created_dirs):
            try:
                directory.rmdir()
            except OSError:
                pass  # Preserve unrelated files, never recursively delete.
        if rollback_errors:
            raise ValueError(f'Staging failed; rollback incomplete: {rollback_errors}; recover previous Git revision') from exc
        raise
    check_pages(dist,root)
    return {'build_id':new['build_id'],'files':len(new_bodies),'changed':len(changed),'removed':len(removed)}


def main():
    guide = Path(__file__).resolve().parents[1]
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('mode',choices=('stage','check'),nargs='?',default='stage')
    parser.add_argument('--dist',type=Path,default=guide/'dist')
    parser.add_argument('--root',type=Path,default=guide.parent)
    parser.add_argument('--initialize',action='store_true',help='Stage into a destination with no previous manifest and no existing release assets')
    args=parser.parse_args()
    if args.mode == 'check' and args.initialize:
        parser.error('--initialize is valid only in stage mode')
    try:
        result=check_pages(args.dist,args.root) if args.mode=='check' else stage_pages(args.dist,args.root,initialize=args.initialize)
    except (OSError,ValueError) as exc:
        parser.exit(1,f'FAIL: {exc}\n')
    print(f'PASS {args.mode}: '+json.dumps(result,sort_keys=True))


if __name__ == '__main__':
    main()
