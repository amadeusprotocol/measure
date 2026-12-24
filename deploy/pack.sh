#!/bin/bash
set -euo pipefail
src=$(realpath "$1")
out=$(realpath "$2")
host=$(realpath "${AMA_HOST_DIR:?Set AMA_HOST_DIR to the tested Cloud Hypervisor directory}")
echo "19d9e1554d0f4db8473c8b03122454a438bd379f4110124ba0028f6f5796f0ddb1d3523528cd5cf7b951662d5dd5dadf  $host/cloud-hypervisor" | sha384sum -c -
cd "$(dirname "$0")"
stage=$(mktemp -d)
trap 'rm -rf "$stage"' EXIT
mkdir "$stage/ama-snp"
cp -r "$host/LICENSES" "$stage/ama-snp/"
cp "$host/cloud-hypervisor" launch.sh pool.py verify.sh prepare.py ../DEPLOY.md ../public/release.{json,pub,sig} "$src"/{vmlinuz,stage0.igvm,initrd.gz,cmdline} "$stage/ama-snp/"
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
(cd "$stage/ama-snp"; sha384sum cloud-hypervisor launch.sh prepare.py pool.py verify.sh cmdline initrd.gz stage0.igvm vmlinuz release.json release.pub release.sig models.json >SHA384SUMS)
tar --sort=name --mtime=@0 --owner=0 --group=0 --numeric-owner -C "$stage" -cf "$out" ama-snp
sha384sum "$out"
