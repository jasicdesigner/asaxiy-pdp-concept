"""Stamp before a release commit. Check a published commit with --check."""
from pathlib import Path
import argparse, re, subprocess, sys

root = Path(__file__).resolve().parents[1]
anchor = '33c9c1bc275d2daf250fe97fd8cdfa1439b8e086'
parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('--check', action='store_true')
parser.add_argument('--repo', type=Path, default=root, help='Full Git checkout with the release parent as HEAD')
args = parser.parse_args()

def git(*argv):
    return subprocess.check_output(['git','-C',str(args.repo),*argv],text=True).strip()

if git('rev-parse', '--is-shallow-repository') != 'false':
    sys.exit('Full Git history required')
git('merge-base', '--is-ancestor', anchor, 'HEAD')
count = int(git('rev-list','--count',anchor+'..HEAD'))
# The first commit after anchor was V2.8. Each additional commit is one patch.
patch = count - int(args.check)
version = 'V2.8' + (f'.{patch}' if patch > 0 else '')
index = root / 'index.html'
mirror = root / 'asaxiy_uz_universal_pdp_asaxiy_invest (1) (1).html'
markup = index.read_text()
updated,n = re.subn(r'(<span id="demo-version" translate="no">)V[0-9.]+(</span>)',r'\g<1>'+version+r'\g<2>',markup)
if n != 1 or 'api.github.com/repos/' in markup:
    sys.exit('Invalid version badge or browser API dependency')
if args.check:
    if markup != updated or (mirror.exists() and mirror.read_text()!=markup):
        sys.exit('Expected '+version+' in synchronized HTML files')
else:
    if mirror.exists() and mirror.read_text()!=markup:
        sys.exit('Resolve differing HTML copies before stamping')
    index.write_text(updated)
    if mirror.exists():
        mirror.write_text(updated)
print(version)
