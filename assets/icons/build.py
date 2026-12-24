"""Run python3 assets/icons/build.py [--check] from any directory. Node 18+, Python 3.9+."""
from pathlib import Path
import argparse, hashlib, html, io, json, re, subprocess, sys, zipfile
from xml.etree import ElementTree

root = Path(__file__).resolve().parents[2]
parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('--check', action='store_true', help='Compare files without writing')
check = parser.parse_args().check
source = root / 'assets/icons/asaxiy-icons.js'
data = json.loads(subprocess.check_output(['node', '-e', """
const {outline, solid, glass, labels, metrics, svg, glassSvg} = require('./assets/icons/asaxiy-icons.js');
const render = (paths, filled) => Object.fromEntries(Object.keys(paths).map(k=>[k,svg(k,filled)]));
const renderGlass = (uid) => Object.fromEntries(Object.keys(glass).map(k=>[k,glassSvg(k,64,uid)]));
const glassFiles = Object.fromEntries(Object.entries(glass).filter(([,v])=>v.file).map(([k,v])=>[k,v.file]));
console.log(JSON.stringify({labels,metrics,Outline:render(outline,false),Solid:render(solid,true),Glass:renderGlass(''),GlassSheet:renderGlass('sh'),glassFiles}));
"""], cwd=root))
m = data['metrics']
labels = data['labels']
outline, solid, glass = data['Outline'], data['Solid'], data['Glass']
glass_sheet = data['GlassSheet']
glass_files = data['glassFiles']
if not (set(solid) <= set(outline) == set(labels)) or not (set(glass) <= set(labels)):
    sys.exit('Every icon must have an outline and a label pair')
if (m['grid'], m['stroke'], m['smallStroke']) != (24, 1.8, 1.95):
    sys.exit('Unexpected grid or stroke weight')
paths = {}
archive = io.BytesIO()
with zipfile.ZipFile(archive, 'w') as z:
    for kind in ('Outline', 'Solid'):
        for name, svg in data[kind].items():
            if not re.fullmatch('[a-z][A-Za-z0-9]*', name) or len(labels[name]) != 2 or not all(labels[name]):
                sys.exit('Invalid ID or translation: '+name)
            el = ElementTree.fromstring(svg)
            path = el[0].attrib['d']
            if el.get('viewBox') != '0 0 24 24' or not re.fullmatch(r'M[MLHVCSQTAZmlhvcsqtaz0-9., +\-]+',path):
                sys.exit('Check SVG geometry: '+name)
            paths[kind,name] = path
            entry = zipfile.ZipInfo(f'{kind}/{name}.svg', date_time=(2026,1,1,0,0,0))
            entry.create_system = 3
            entry.external_attr = 0o100644 << 16
            z.writestr(entry,svg,compress_type=zipfile.ZIP_STORED)
    for name, svg in glass.items():
        if not re.fullmatch('[a-z][A-Za-z0-9]*', name) or len(labels[name]) != 2 or not all(labels[name]):
            sys.exit('Invalid glass ID or translation: '+name)
        el = ElementTree.fromstring(svg)
        if el.get('viewBox') != '0 0 64 64':
            sys.exit('Check glass SVG viewBox: '+name)
        entry = zipfile.ZipInfo(f'Glass/{name}.svg', date_time=(2026,1,1,0,0,0))
        entry.create_system = 3
        entry.external_attr = 0o100644 << 16
        z.writestr(entry,svg,compress_type=zipfile.ZIP_STORED)

# Preserve the original sheet layout and extend vertically for solid + frosted-glass rows.
total = len(paths) + len(glass)
top = 174 + 85*((len(outline)+8)//9)
panel_height = 183 + 66*((len(solid)-1)//19)
glass_top = top + panel_height + 28
glass_rows = (len(glass) + 6) // 7
glass_height = 76 + 124 * glass_rows
height = glass_top + glass_height + 38
sheet = f'''<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="{height}" viewBox="0 0 1200 {height}" font-family="Onest, Arial, sans-serif" fill="#101a30">
<title>Asaxiy UI • {total} ta vektor ikonka</title>
<rect width="1200" height="{height}" fill="#fff"/>
<text x="54" y="65" font-size="34" font-weight="700" fill="{m['brand']}">Asaxiy</text>
<text x="185" y="65" font-size="34" font-weight="700">Interfeys ikonkalari</text>
<text x="1146" y="62" text-anchor="end" font-size="17" fill="#475569">24 × 24 &amp; 64 × 64 px   /   {total} SVG</text>
<path stroke="#dfe6ef" d="M54 98H1146"/>
<text x="54" y="139" font-size="18" font-weight="700">Navigatsiya va amallar</text>
<text x="1146" y="139" font-size="15" text-anchor="end" fill="{m['brand']}">{len(outline)} ta konturli ikonka</text>
'''
for i,name in enumerate(outline):
    x,y=112+122*(i%9),189+85*(i//9)
    sheet+=f'''<g id="outline-{name}" transform="translate({x} {y})"><path transform="scale(1.25) translate(-12 -12)" d="{paths['Outline',name]}" stroke="{m['ink']}" stroke-width="{m['stroke']}" stroke-linecap="round" stroke-linejoin="round" fill="none"/><text y="38" fill="#455369" font-size="13" text-anchor="middle">{html.escape(labels[name][0])}</text></g>\n'''
sheet+=f'''<rect x="36" y="{top}" width="1128" height="{panel_height}" rx="20" fill="{m['tile']}"/><text x="65" y="{top+47}" font-size="18" font-weight="700">Faol holatlar va xizmatlar</text><text x="1135" y="{top+47}" font-size="15" text-anchor="end" fill="{m['brand']}">{len(solid)} ta to‘ldirilgan ikonka</text>\n'''
for i,name in enumerate(solid):
    x,y=84+57.3*(i%19),top+113+66*(i//19)
    if x.is_integer():
        x=int(x)
    sheet+=f'''<path id="solid-{name}" transform="translate({x} {y}) scale(1.35) translate(-12 -12)" d="{paths['Solid',name]}" fill="{m['brand']}" fill-rule="evenodd"/>\n'''
sheet+=f'''<rect x="36" y="{glass_top}" width="1128" height="{glass_height}" rx="20" fill="#f3f6fa"/><text x="65" y="{glass_top+45}" font-size="18" font-weight="700">Kategoriyalar va xizmatlar · Shishali (64 × 64 px)</text><text x="1135" y="{glass_top+45}" font-size="15" text-anchor="end" fill="{m['brand']}">{len(glass)} ta shishali ikonka</text>\n'''
for i,name in enumerate(glass):
    col,row=i%7,i//7
    cx=128+157*col
    cy=glass_top+114+124*row
    inner=re.sub(r'^<svg[^>]*>|</svg>\s*$', '', glass_sheet[name])
    sheet+=f'''<g id="glass-{name}" transform="translate({cx} {cy})"><rect x="-64" y="-44" width="128" height="104" rx="16" fill="#fff"/><g transform="translate(-28 -36) scale(0.875)">{inner}</g><text y="44" fill="#455369" font-size="13" text-anchor="middle">{html.escape(labels[name][0])}</text></g>\n'''
sheet+='</svg>\n'
ElementTree.fromstring(sheet)
rev = hashlib.sha256(source.read_bytes()).hexdigest()[:10]
def version(path):
    content = (root/path).read_text()
    content,n = re.subn(r'assets/icons/asaxiy-icons\.js\?v=[a-z0-9]+', 'assets/icons/asaxiy-icons.js?v='+rev,content)
    if n != 1:
        sys.exit('Expected one shared icon script in '+path)
    return content.encode()

outputs = {'docs/Asaxiy-UI-Icons.svg':sheet.encode(), 'assets/icons/Asaxiy-UI-Icons.zip':archive.getvalue(),
           'index.html':version('index.html'), 'docs/Asaxiy-UI-Icons.html':version('docs/Asaxiy-UI-Icons.html'),
           'docs/Asaxiy-Design-System.html':version('docs/Asaxiy-Design-System.html')}
for name, filename in glass_files.items():
    outputs[f'images/categories/{filename}.svg'] = glass[name].encode()
mirror='asaxiy_uz_universal_pdp_asaxiy_invest (1) (1).html'
if (root/mirror).exists():
    outputs[mirror]=outputs['index.html']
stale=[]
for name,content in outputs.items():
    target=root/name
    if target.is_file() and target.read_bytes()==content:
        continue
    if check:
        stale.append(name)
    else:
        target.write_bytes(content)
if stale:
    sys.exit('Run python3 assets/icons/build.py to refresh: '+', '.join(stale))
print(f'OK · {len(outline)} outline + {len(solid)} solid + {len(glass)} glass · {rev}')
