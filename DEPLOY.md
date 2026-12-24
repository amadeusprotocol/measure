# Run the Qwen4 + Muse SNP v1 image

This is the AMA-operated release. Anyone with compatible hardware can boot it and check its hashes. **Serving requests requires AMA owner provisioning.** The image contains the public owner certificate and a fixed pool profile, including the AMA payout address. It cannot enroll an independent operator or redirect earnings. Arrange provisioning with AMA before allocating hardware. Never share a private key.

## Host

Use an AMD Genoa Linux host with SEV-SNP enabled in firmware and KVM, access to /dev/kvm and /dev/sev, and an unused 10.89.4.8/30 subnet. Reserve 36 vCPUs (18 cores with SMT), 104 GiB for the guest plus host overhead, and 150 GB of free disk for the GGUF files and the assembled disk. Install Python 3.10+, curl, GNU coreutils, tar, iproute2 and nftables.

The production Cloud Hypervisor build reported [revision 0c0d8a6f2](https://github.com/cloud-hypervisor/cloud-hypervisor/commit/0c0d8a6f2560a042013ba39727e5892caa8565fb). With Rust, Cargo, a C toolchain and the project's build dependencies installed, build it from source.

```sh
git clone https://github.com/cloud-hypervisor/cloud-hypervisor.git
cd cloud-hypervisor
git checkout 0c0d8a6f2560a042013ba39727e5892caa8565fb
cargo build --locked --release --no-default-features --features kvm,igvm,sev_snp,fw_cfg --bin cloud-hypervisor
sudo install -m755 target/release/cloud-hypervisor /usr/local/bin/cloud-hypervisor
cd ..
```

## Download and verify

Get the archive hash from a trusted revision of [MEASUREMENT.md](MEASUREMENT.md). Check the hash before extracting or running anything. The kernel and firmware are included. Separate downloads are available for reuse.

```sh
curl -fLO https://github.com/amadeusprotocol/measure/releases/download/snp-dual-v1/ama-snp-dual-v1.tar
sha384sum ama-snp-dual-v1.tar
```

After comparing the full 96 hex characters, extract it in a new directory. Use a trusted directory where other users cannot modify files before launch.

```sh
tar xf ama-snp-dual-v1.tar
cd ama-snp
sha384sum -c SHA384SUMS
python3 prepare.py
sudo ./launch.sh
```

The preparation script reuses GGUF files in the current directory, downloads missing ones from pinned revisions and checks SHA-384 before completing weights.raw. If interrupted, remove weights.raw.partial before retrying. The guest checks the weights again. The launcher runs in the foreground. Inspect stage0.log and console.log for startup and worker readiness.

## Activation

The owner needs a private route to 10.89.4.10 port 8443 to verify AMD SNP, Oak evidence and the measured image before provisioning over mutually authenticated TLS. Keep this management interface private. The release uses a host TCP forward from 10.89.4.9 port 3334 to amallm.ddns.net port 3334. Coordinate worker identity and pool routing with AMA before enabling this forward. The guest has no SSH service. Each boot needs fresh provisioning.

## Verify another operator's running guest

Authenticate the [manifest](public/release.json) and [signature](public/release.sig) with a release public key pinned independently of the download. The Ed25519 public key is 32 raw bytes. Compare the live SNP launch measurement to `policy.allowed_measurements`, **not** the tar file hash.

A verifier must check fresh evidence bound to its own AMA channel transcript, validate AMD's Genoa certificate chain, revocation status, SNP signature and release policy, and compare the reported bundle to `model_sha384`. The expected REPORT_DATA is SHA-384 over `ama-session/v3`, a zero byte, the 48-byte transcript hash, the four load bytes and the binary bundle digest, padded with 16 zero bytes. Reject stale reports and mismatches. Do not send prompts on an unverified connection.
