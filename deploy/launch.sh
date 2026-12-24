#!/bin/bash
set -euo pipefail
cd "$(dirname "$0")"
test -c /dev/kvm
test -c /dev/sev
test "$(stat -c %s weights.raw)" = 74270531072
sha384sum -c SHA384SUMS
command -v cloud-hypervisor >/dev/null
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
cloud-hypervisor --platform sev_snp=on --igvm stage0.igvm \
 --kernel vmlinuz --initramfs initrd.gz --cmdline "$(cat cmdline)" \
 --fw-cfg-config kernel=on,cmdline=on,initramfs=on,e820=on,acpi_table=on \
 --cpus boot=36,topology=2:18:1:1 --memory size=104G \
 --balloon size=0,deflate_on_oom=on,free_page_reporting=on \
 --disk path=weights.raw,readonly=on,image_type=raw \
 --net tap="$tap",mac=52:54:00:71:04:0a --serial file=stage0.log --console file=console.log
