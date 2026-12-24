#!/bin/bash
set -euo pipefail
cd "$(dirname "$0")"
sha384sum -c SHA384SUMS
echo '37fbc5ec8dcb6a28768a88ddf070b9444f72b27841d92ff01ce0c4b45b429c53e6faf786db2b347629b4a44ba67a6acb  release.pub' | sha384sum -c -
openssl pkeyutl -verify -pubin -keyform DER -inkey <(printf '\x30\x2a\x30\x05\x06\x03\x2b\x65\x70\x03\x21\x00'; cat release.pub) -rawin -in release.json -sigfile release.sig
python3 - <<'PY'
from pathlib import Path
from hashlib import sha384
import json
artifacts = json.loads(Path('release.json').read_text())['artifacts']
for f in ('stage0.igvm','vmlinuz','cmdline','initrd.gz'):
    if sha384(Path(f).read_bytes()).hexdigest() != artifacts[f]:
        raise SystemExit('Release mismatch for ' + f)
PY
