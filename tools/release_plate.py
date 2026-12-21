"""Validate both SMK-37 packages and bundle the exact source revision for a GitHub Release."""
import hashlib
import json
import os
from pathlib import Path
import subprocess
import sys
import zipfile

out = Path(sys.argv[1])
out.mkdir(parents=True, exist_ok=True)
release = json.loads(Path('RELEASE.json').read_text())
v = release['version']
assert v == '0.3.1' and release['user_approved']
rev = os.environ['GITHUB_SHA']
for model, folder, info in [('Pro', 'install', release), ('Elite', 'install-elite', release['elite'])]:
    root = Path('web') / folder
    m = json.loads((root / 'manifest.json').read_text())
    assert m == {k: value for k, value in info.items() if k != 'elite'}
    assert m['version'] == v and m['product'] == f'SMK-37 {model}_463'
    data = (root / 'firmware' / f'smktron-{v}-{model.lower()}.fwsc').read_bytes()
    assert hashlib.sha256(data).hexdigest() == m['firmware_sha256']
    assert len(data) == m['firmware_bytes'] and m['app_bytes'] <= m['app_limit']
    assert 0 < m['loader_bytes'] <= 0x5000 - 0x200
    (out / f'SMKTRON-{v}-SMK37-{model}.fwsc').write_bytes(data)
release['source_commit'] = rev
(out/'RELEASE.json').write_text(json.dumps(release,indent=2)+'\n')
source = out / f'SMKTRON-{v}-source.zip'
prefix = f'SMKTRON-{v}/'
subprocess.run(['git','archive','--format=zip','--prefix='+prefix,'-o',str(source),rev],check=True)
with zipfile.ZipFile(source) as z:
    assert z.testzip() is None
    for name in ['firmware/firmware/src/mel.c','firmware/firmware/src/smktron_plate.h',
                 'firmware/firmware/loader/ldr_screen.c','firmware/firmware/loader/badge.h',
                 'experiments/elite/build.py','experiments/midi-layers/build.py',
                 'web/install/firmware/smktron-0.3.1-pro.fwsc','web/install-elite/firmware/smktron-0.3.1-elite.fwsc',
                 'manual/midi.html','README.md','LICENSE']:
        assert prefix+name in z.namelist(),name
for p in (Path('web/CREDITOS.md'),Path('CHANGELOG.md')):
    (out/p.name).write_bytes(p.read_bytes())
(out/'SHA256SUMS.txt').write_text(''.join(hashlib.sha256(p.read_bytes()).hexdigest()+'  '+p.name+'\n'
    for p in sorted(out.iterdir()) if p.is_file() and p.name != 'SHA256SUMS.txt'))
