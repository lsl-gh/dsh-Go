#!/usr/bin/env python3
"""Rewrite the public-SDK HMS module requests in an unsigned HAP's bytecode.

The public OpenHarmony SDK has no HMS declarations.  check-arkts.sh --hms-stubs
stages the nonofficial hms-stubs into a private copy of that SDK, and the
compiler then emits the stub module requests as ``@hms.core.scan.scanBarcode``
(dot after @hms).  The official HarmonyOS SDK compiles the same @kit.ScanKit
import to ``@hms:core.scan.scanBarcode`` (colon), which is the name devices
actually provide.  With the dotted names every lazy HMS Kit import rejects at
runtime (Scan Kit, PDF Kit, Share Kit, Core Speech Kit, AppGallery Kit).

The two names have the same length, so ets/modules.abc can be corrected in
place without changing any string offsets.  Every other zip entry is copied
unchanged.  This is a workaround for the nonofficial stubs, not an HMS SDK.
"""
import argparse
import os
from pathlib import Path
import sys
import tempfile
import zipfile


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument('hap', type=Path)
    args = parser.parse_args()
    hap = args.hap
    with zipfile.ZipFile(hap) as zin:
        try:
            data = zin.read('ets/modules.abc')
        except KeyError:
            print(f'fix-hms-module-names: {hap} has no ets/modules.abc', file=sys.stderr)
            return 1
        count = data.count(b'@hms.')
        if count == 0:
            print('fix-hms-module-names: no dotted HMS module requests; nothing to do')
            return 0
        patched = data.replace(b'@hms.', b'@hms:')
        fd, temporary = tempfile.mkstemp(prefix=hap.name + '.', suffix='.tmp', dir=str(hap.parent))
        os.close(fd)
        try:
            with zipfile.ZipFile(temporary, 'w') as zout:
                zout.comment = zin.comment
                for info in zin.infolist():
                    zout.writestr(info, patched if info.filename == 'ets/modules.abc' else zin.read(info.filename))
            os.replace(temporary, hap)
        except BaseException:
            try:
                os.unlink(temporary)
            except OSError:
                pass
            raise
    print(f'fix-hms-module-names: rewrote {count} HMS module request(s) in {hap.name}')
    return 0


if __name__ == '__main__':
    raise SystemExit(main())
