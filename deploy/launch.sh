#!/bin/bash
set -euo pipefail
umask 077
weights=$(realpath -m "${AMA_WEIGHTS_DISK:-weights.raw}")
cd "$(dirname "$0")"
./verify.sh
pool=$(python3 -c 'import pool; print(pool.endpoint())')
echo "Pool $pool"
if [[ ! -f "$weights" || "$weights" == *,* || $(stat -Lc %s "$weights") != 74270531072 ]]; then
    echo 'Separate weights.raw required. Run python3 prepare.py or set AMA_WEIGHTS_DISK to the prepared disk.' >&2
    exit 1
fi
test -c /dev/kvm && test -c /dev/sev || { echo "KVM and SEV-SNP required" >&2; exit 1; }
test -x /usr/lib/systemd/systemd-socket-proxyd
./cloud-hypervisor --version
tap=ama-snp2
ip tuntap add dev "$tap" mode tap
trap 'ip tuntap del dev "$tap" mode tap' EXIT
ip address add 10.89.4.9/30 dev "$tap"
nft -f - <<'NFT'
create table inet ama_snp2
table inet ama_snp2 {
 chain input { type filter hook input priority -10; policy accept; iifname "ama-snp2" ct state established,related accept; iifname "ama-snp2" ip daddr 10.89.4.9 tcp dport 3334 accept; iifname "ama-snp2" drop; }
 chain forward { type filter hook forward priority -10; policy accept; iifname "ama-snp2" drop; oifname "ama-snp2" drop; }
}
NFT
trap 'ip tuntap del dev "$tap" mode tap; nft delete table inet ama_snp2' EXIT
ip link set "$tap" up
python3 pool.py &
proxy=$!
cleanup() {
    kill "$proxy" "${vm:-}" 2>/dev/null || true
    wait "$proxy" 2>/dev/null || true
    if [[ -n ${vm:-} ]]; then wait "$vm" 2>/dev/null || true; fi
    ip tuntap del dev "$tap" mode tap
    nft delete table inet ama_snp2
}
trap cleanup EXIT
trap 'exit 130' INT TERM
./cloud-hypervisor --platform sev_snp=on --igvm stage0.igvm \
 --kernel vmlinuz --initramfs initrd.gz --cmdline "$(cat cmdline)" \
 --fw-cfg-config kernel=on,cmdline=on,initramfs=on,e820=on,acpi_table=on \
 --cpus boot=36,topology=2:18:1:1 --memory size=104G \
 --balloon size=0,deflate_on_oom=on,free_page_reporting=on \
 --disk "path=$weights,readonly=on,image_type=raw" \
 --net tap="$tap",mac=52:54:00:71:04:0a --serial file=stage0.log --console file=console.log &
vm=$!
wait -n "$vm" "$proxy"
if kill -0 "$vm" 2>/dev/null; then echo "Pool forwarder exited" >&2; exit 1; fi
