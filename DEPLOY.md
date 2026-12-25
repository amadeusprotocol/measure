# Run the Qwen4 + Muse SNP v3 image

This is the AMA-operated release. Anyone with compatible hardware can boot it and check its hashes. **Serving requests requires AMA owner provisioning.** The image contains the public owner certificate and a fixed pool profile, including the AMA payout address. It cannot enroll an independent operator or redirect earnings. Arrange provisioning with AMA before allocating hardware. Never share a private key.

## All-in-one host bundle

**Weights are separate.** The archive includes Cloud Hypervisor, firmware, kernel, initramfs, command line, signed manifest, verifier, launcher, model preparation script and pool forwarder. The guest uses one read-only attached disk. Launch never downloads weights.

Use AMD Genoa x86-64 Linux with SNP enabled in firmware and KVM, /dev/kvm and /dev/sev, 36 vCPUs (18 cores with SMT), 104 GiB guest RAM plus host overhead, and an unused 10.89.4.8/30 subnet. The host needs glibc 2.34+, libgcc, Bash 5, Python 3.10+, OpenSSL 3, GNU coreutils, tar, curl, iproute2, nftables and systemd-socket-proxyd. No Rust build is needed. The bundled [Cloud Hypervisor](https://github.com/cloud-hypervisor/cloud-hypervisor/tree/0c0d8a6f2560a042013ba39727e5892caa8565fb) includes KVM, IGVM, SNP and fw_cfg support.

## Download and verify

Get the expected archive SHA-384 from a trusted revision of [MEASUREMENT.md](MEASUREMENT.md). Compare it before extraction.

```sh
curl -fLO https://github.com/amadeusprotocol/measure/releases/download/snp-dual-v3/ama-snp-dual-v3.tar
sha384sum ama-snp-dual-v3.tar
```

After checking the digest, extract the archive into a trusted directory. Prevent other users from modifying the bundle before launch.

```sh
tar xf ama-snp-dual-v3.tar
cd ama-snp
./verify.sh
```

## Weights

Reuse a prepared disk by setting `AMA_WEIGHTS_DISK` to its absolute path. The default is `weights.raw` in the working directory. The image checks each model's SHA-384 at boot. Keep the disk unchanged while in use.

Only if you need a new disk, run `python3 prepare.py` inside ama-snp. It reuses local GGUFs, downloads any missing files from the five pinned model URLs, verifies their hashes and builds weights.raw. Allow 150 GB for the downloads and disk together. The finished disk is 74,270,531,072 bytes. If interrupted, remove weights.raw.partial before retrying.

## Launch

With weights.raw in the current directory and the default pool `tcp://amallm.ddns.net:3334`, run `sudo ./launch.sh`. To override either setting, pass the environment through sudo.

```sh
sudo AMA_WEIGHTS_DISK=/srv/ama/weights.raw AMA_POOL_URL=tcp://pool.example.org:3334 ./launch.sh
```

The host forwards the guest's private pool socket to the specified TCP address. Choosing another pool leaves the measured image, worker identity and payout address unchanged. The launcher runs in the foreground. Inspect stage0.log and console.log for startup and worker readiness.

## Activation

The owner needs a private route to 10.89.4.10 port 8443 to verify AMD SNP, Oak evidence and the measured image before provisioning over mutually authenticated TLS. Keep this management interface private. Coordinate worker identity and routing with AMA before connecting. The guest has no SSH service. Each boot needs fresh provisioning.

## Verify another operator's running guest

Authenticate the [manifest](public/release.json) and [signature](public/release.sig) with a release public key pinned independently of the download. The Ed25519 public key is 32 raw bytes. Compare the live SNP launch measurement to `policy.allowed_measurements`, **not** the tar file hash.

A verifier must check fresh evidence bound to its own AMA channel transcript, validate AMD's Genoa certificate chain, revocation status, SNP signature and release policy, and compare the reported bundle to `model_sha384`. The expected REPORT_DATA is SHA-384 over `ama-session/v3`, a zero byte, the 48-byte transcript hash, the four load bytes and the binary bundle digest, padded with 16 zero bytes. Reject stale reports and mismatches. Do not send prompts on an unverified connection.


## Pool reporting

The worker reports slot occupancy and token totals for Qwen and Muse on slot changes and every 15 seconds. A compatible pool negotiates `usage-v1` per connection and sets its own prices.

Pool operators can download [pool.json](https://measure.ama.one/pool.json) for this release. Verify the signed manifest with your independently pinned release key. Match `measurement` to the allowed SNP measurement and `weights` to `model_sha384` before installing the file at the pool's `AMA_TEE_PINS` path. This pins the release across machines and reboots.
