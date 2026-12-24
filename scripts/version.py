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
# Keep icon library, catalog, Design System, SVG sheet, and ZIP automatically in sync.
icon_cmd = [sys.executable, str(root / 'assets/icons/build.py')]
if args.check:
    icon_cmd.append('--check')
subprocess.check_call(icon_cmd)

index = root / 'index.html'
mirror = root / 'asaxiy_uz_universal_pdp_asaxiy_invest (1) (1).html'
ds = root / 'docs/Asaxiy-Design-System.html'
markup = index.read_text()
updated,n = re.subn(r'(<span id="demo-version" translate="no">)V[0-9.]+(</span>)',r'\g<1>'+version+r'\g<2>',markup)
if n != 1 or 'api.github.com/repos/' in markup:
    sys.exit('Invalid version badge or browser API dependency')

ds_markup = ds.read_text() if ds.exists() else None
ds_updated = None
if ds_markup is not None:
    ds_updated, ds_n = re.subn(r'(<span class="ds-ver">)V[0-9.]+(</span>)', r'\g<1>' + version + r'\g<2>', ds_markup)
    if ds_n != 1:
        sys.exit('Expected one .ds-ver badge in docs/Asaxiy-Design-System.html')

if args.check:
    if markup != updated or (mirror.exists() and mirror.read_text()!=markup):
        sys.exit('Expected '+version+' in synchronized HTML files')
    if ds_markup is not None and ds_markup != ds_updated:
        sys.exit('Expected '+version+' in docs/Asaxiy-Design-System.html')
else:
    if mirror.exists() and mirror.read_text()!=markup:
        sys.exit('Resolve differing HTML copies before stamping')
    index.write_text(updated)
    if mirror.exists():
        mirror.write_text(updated)
    if ds_updated is not None and ds_markup != ds_updated:
        ds.write_text(ds_updated)
print(version)
