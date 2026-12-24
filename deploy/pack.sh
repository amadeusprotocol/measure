#!/bin/bash
set -euo pipefail
src=$(realpath "$1")
out=$(realpath "$2")
cd "$(dirname "$0")"
stage=$(mktemp -d)
trap 'rm -rf "$stage"' EXIT
mkdir "$stage/ama-snp"
cp launch.sh prepare.py ../public/release.{json,pub,sig} "$src"/{vmlinuz,stage0.igvm,initrd.gz,cmdline} "$stage/ama-snp/"
python3 - "$stage/ama-snp" <<'PY'
from pathlib import Path
import json,hashlib,sys,re
p=Path(sys.argv[1])
r=json.loads((p/'release.json').read_text())
for k in ('initrd.gz','vmlinuz','stage0.igvm','cmdline'):
    if hashlib.sha384((p/k).read_bytes()).hexdigest()!=r['artifacts'][k]:
        raise ValueError(k)
links = {k:u for u,k in re.findall(r'\]\((https://huggingface.co/[^)]+)\) \| `([^`]+)`',Path('../MEASUREMENT.md').read_text())}
(p/'models.json').write_text(json.dumps({k:links[k] for k in r['components']},sort_keys=True,indent=2)+'\n')
PY
(cd "$stage/ama-snp"; sha384sum cmdline initrd.gz stage0.igvm vmlinuz release.json release.pub release.sig models.json >SHA384SUMS)
tar --sort=name --mtime=@0 --owner=0 --group=0 --numeric-owner -C "$stage" -cf "$out" ama-snp
sha384sum "$out"
