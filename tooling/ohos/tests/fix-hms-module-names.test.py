#!/usr/bin/env python3
"""The HAP bytecode rewriter: colon names, untouched other entries, idempotent."""
import argparse
import subprocess
import zipfile
from pathlib import Path

parser = argparse.ArgumentParser()
parser.add_argument('--helper', required=True, type=Path)
parser.add_argument('--output', required=True, type=Path)
args = parser.parse_args()
helper = args.helper.resolve()
out = args.output.resolve()
out.mkdir(parents=True, exist_ok=False)
hap = out / 'fixture.hap'

abc = b'\x00abc@hms.core.scan.scanBarcode\x00@hms.core.scan.scanCore\x00@ohos.scanBarcode\x00'
other = b'@hms.keep-me-in-another-entry\x00'
with zipfile.ZipFile(hap, 'w') as z:
    z.writestr('ets/modules.abc', abc, compress_type=zipfile.ZIP_DEFLATED)
    z.writestr('resources/rawfile/note.txt', other, compress_type=zipfile.ZIP_STORED)

def run():
    p = subprocess.run(['python3', '-I', str(helper), str(hap)], capture_output=True, timeout=20)
    (out / 'run.stdout').write_bytes(p.stdout)
    (out / 'run.stderr').write_bytes(p.stderr)
    return p

p = run()
assert p.returncode == 0, p.stderr
with zipfile.ZipFile(hap) as z:
    patched = z.read('ets/modules.abc')
    assert patched == abc.replace(b'@hms.', b'@hms:'), patched
    assert z.read('resources/rawfile/note.txt') == other
    assert z.getinfo('resources/rawfile/note.txt').compress_type == zipfile.ZIP_STORED
    assert z.getinfo('ets/modules.abc').compress_type == zipfile.ZIP_DEFLATED

p = run()
assert p.returncode == 0, p.stderr
assert b'nothing to do' in p.stdout
with zipfile.ZipFile(hap) as z:
    assert z.read('ets/modules.abc') == abc.replace(b'@hms.', b'@hms:')
print('fix-hms-module-names: ok')
