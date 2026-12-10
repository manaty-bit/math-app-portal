#!/usr/bin/env python3
"""Read-only worktree/index integration probe. Git >= 2.38 required.
Run from the repo with current fetched refs: python3 preflight.py main HEAD.
Does not fetch, checkout, merge branches, push, or grant release approval.
merge-tree may write unreferenced objects to the local Git object database.
"""
import argparse
import json
import subprocess
import sys


def git(*args):
    return subprocess.run(['git', *args], stdout=subprocess.PIPE,
                          stderr=subprocess.PIPE, check=False)


def checked(*args):
    p = git(*args)
    if p.returncode:
        raise RuntimeError(p.stderr.decode(errors='replace').strip())
    return p.stdout


def probe(base, head):
    base_sha = checked('rev-parse', '--verify', '--end-of-options', base+'^{commit}').decode().strip()
    head_sha = checked('rev-parse', '--verify', '--end-of-options', head+'^{commit}').decode().strip()
    ancestor = checked('merge-base', base_sha, head_sha).decode().strip()
    def paths(sha):
        return set(checked('diff', '--name-only', '-z', '--no-renames', ancestor, sha).decode(errors='replace').split('\0')) - {''}
    overlap = sorted(paths(base_sha) & paths(head_sha))
    p = git('merge-tree', '--write-tree', base_sha, head_sha)
    if p.returncode not in (0, 1):
        raise RuntimeError(p.stderr.decode(errors='replace').strip() or 'merge-tree failed')
    return {'base_sha': base_sha, 'head_sha': head_sha, 'merge_base': ancestor,
            'overlapping_paths': overlap, 'merge_tree_clean': p.returncode == 0,
            'details': p.stdout.decode(errors='replace').strip(),
            'release_approved': False}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('base')
    parser.add_argument('head')
    args = parser.parse_args()
    try:
        result = probe(args.base, args.head)
    except RuntimeError as e:
        print(json.dumps({'error': str(e), 'release_approved': False}, ensure_ascii=False))
        return 2
    print(json.dumps(result, ensure_ascii=False, indent=2))
    return 0 if result['merge_tree_clean'] else 1


if __name__ == '__main__':
    sys.exit(main())
