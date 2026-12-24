# Amadeus Measure

[measure.ama.one](https://measure.ama.one) · [Full registry](https://measure.ama.one/registry.json) · [Debug client pins](https://measure.ama.one/debug/pins.json)

**Guest 1 · AMD Genoa SEV-SNP · SSH enabled · Unsigned registry**

Snapshot: 2026-12-24

Context tokens: 262144

Bundle bytes: 74270530592

This sheet is the source for the website and both JSON exports. The operator has SSH access and can replace code or read prompts. This guest is for testing only. The worker changed after launch. The launch report does not authenticate the current filesystem.


## Guest identity

| Artifact | Key | Format | Value |
|---|---|---|---|
| SNP launch measurement | `measurement` | SHA-384 | `94c2b19e0b1b18186edacc9fa8125a967cd1d48c0effa441ed99a6e7974933ae6e6a109d06b60195ef4578ab8c67093b` |
| Chip ID digest | `chip` | SHA-384 | `8c0ef9a89dda0e62986b179572d77c10d1b691a90655bdda0556807b608ca8f7615f3f12fe6cfc5670c1f2912b919cb2` |
| VCEK public key (SPKI) | `vcek_key` | SHA-384 | `248a54571b8bfb83cce9c87b26784e6ff77692200ba508dabde032a0357792b856aa3cfc336dd5d2eb2dc6002ffaf64e` |
| Boot report ID | `boot` | REPORT_ID | `e0ef892dad5761a9af2faeff0ae9f5c3c645156e7c7e41a975985eb21d57cbe6` |
| Reported TCB | `tcb` | TCB | `0c00000000001d58` |

## Models

| Artifact | Key | Format | Value |
|---|---|---|---|
| Combined model bundle | `weights` | SHA-384 | `e50df56b5792bb965a945770c668abc16484abe150c3f465df38ba6581108e58239aef229d536ab7e8a63228e89a6d4c` |
| Qwen4-35B-A3B-Heretic-Q6_K.gguf | `qwen` | SHA-384 | `8a2001175ed30265f1fc0ad73c9d43a25ae2d88cb58636a643231171be775d0282fe341c41ae2f2009bc2b1287dbc1e5` |
| Muse-Glimmer-1.5-30B-Uncensored-Q4_K_M.gguf | `muse` | SHA-384 | `1ecd187de8ea4f1a37a853ea569d419ae462785b7cd92892c585c9d0adf976ed1d61461d35153f88b67e13783d71ce00` |
| Qwen vision BF16 | `qwen-mmproj` | SHA-384 | `c94ab0dc2bf01a3dbf5628cd3404e1405d1b11f52eda08bf5c97c3b6d64e8b0122492de6bd6afee49c201bb428ecbe6c` |
| Muse vision F16 | `muse-mmproj` | SHA-384 | `b7e8c0bbd4861197a4dea077f7f3691d23f06e09afff1b9a9f4ea6f4dc4ae34b2716f8cb14fd9ac02596162bcca551ff` |
| Muse DFlash Q4_0 | `draft` | SHA-384 | `36f8357d88f49d356b22ccd718e6ed31f16107006917838f25c6c706203e2e5c2b301faa536681a1a37c71f44bd85865` |

## AMD certificates

| Artifact | Key | Format | Value |
|---|---|---|---|
| Genoa root (ARK) | `ark` | SHA-384 | `d1b7bcfe685d19e63ca792957371b619cee792db280c312e7a00433d506224d5953ad9d348d74b4e176fba1b6a616eac` |
| Signing certificate (ASK) | `ask` | SHA-384 | `e0c3cb8a1b919a8812c04915a4676121f5547a686f50aa8a11b72e3da7f9d997bd5f2a698735ef30c3a3c40b88c187b4` |
| Chip certificate (VCEK) | `vcek` | SHA-384 | `5401e6fe91b65dfc6825fdef459f00f778dbf01f6f25468fef60a2694e323a7e349410f308808e42962bc7995a93222e` |

## Launch artifacts

| Artifact | Key | Format | Value |
|---|---|---|---|
| cmdline | `cmdline` | SHA-384 | `bbadfa47019e7c8f8781b0a2181dc829b15471b8ea1f67bfb7b5bb76a642f3fd423587f5127ac5f4b2e7e0a5d61d9a34` |
| initrd.gz | `image` | SHA-384 | `e8eca2edce2bc1a25050323b72ed67b4b1b485595071b8b455e4296c6fd662f2777078f53a93ab2f52014b8e6d1fc1c6` |
| root/ama-worker | `worker` | SHA-384 | `fa7e6089a5f6a9455f73de26b72f90cdce9415a71b952d4608b2bb6c9e85a2cd99808b869aca8014d1d7276431a24229` |
| root/gateway | `gateway` | SHA-384 | `e01af87da7871b096847c87bfe7cf28666ddde6707ac1c573b89f673e22ffc45b3abff1e66aafdeacdc05c82f6746126` |
| root/lib/adaptive.so | `adaptive.so` | SHA-384 | `5f35b4f44251c3301d7d06063ed52300abac1eea502e66df97b9ceb6a7c39c0d272e9cebbfac6b27e58ad51888c2087a` |
| root/lib/libggml-cpu-zen4.so | `libggml-cpu-zen4.so` | SHA-384 | `d1eaf47286f3b97079b627f09b74b4002cece929e54d5b6568b20d6a1032d1cb3bf7b8ca6101f2697d9e157161646bc3` |
| root/lib/llama-server | `llama-server` | SHA-384 | `692e18501c38d29a545e8a2f6ad9f7381d99edde0fe7ec0f9835ef4126d3a45f804f7eb2cf6cd860c5aa2cb7ee2258cc` |
| root/owner.pem | `owner.pem` | SHA-384 | `4256ae317e41a161b4b43097745ef9c6c4069f3f7d3a06868ccb5a507651bed9c8c366d4acc3cc9a1b22b38d840916e1` |
| stage0.igvm | `stage0.igvm` | SHA-384 | `1e3c53f444d996c0083ba8783efe05f01b796a9c128ac1b3325220c56d6c5d6e608175639dca8b51413e96e7cf63a1c0` |
| vmlinuz | `vmlinuz` | SHA-384 | `443121027736303b120abc76a5dfee19e6030c28cd2544e109cba6d350f74b74cfe4be30a2b51e164fada6d0efd87861` |
| Launch release.json | `release` | SHA-384 | `9e1ae4204ac3c0889fe85d15bdc6cfd4757a3a2dce660f467c55debed0ed77402101a341facb07d93083a72ef3002d06` |

## Boot events

| Artifact | Key | Format | Value |
|---|---|---|---|
| ACPI | `allowed_acpi_digests` | SHA-256 | `68201a8bae6a94da899f5e950a771660f4e1e2e0293adfb951f80048817cf81b` |
| INITRD | `allowed_initrd_digests` | SHA-256 | `3fd5a09be5b6628f91d86eb2b53de60b9e5db861dae33424354fb5e39a19a9e0` |
| KERNEL | `allowed_kernel_measurements` | SHA-256 | `7f77edc9435993a936fa7a71cb0543ba9d9d26cb12310628ee99a3c6745518bc` |
| MEMORY MAP | `allowed_memory_map_digests` | SHA-256 | `2c3ebd81a4a0dc1cf55983901be29b427aed67093ae4758dd8d86b8ca433df00` |
| SETUP DATA | `allowed_setup_data_digests` | SHA-256 | `14bb8349d77c1a776cfdbcc7a5a9bdba77b03eecb00f0cb4d68b8dc0f772c2f6` |

## Runtime snapshot

| Artifact | Key | Format | Value |
|---|---|---|---|
| Worker on disk after SSH update | `runtime-worker` | SHA-384 | `c9413579980c4cb1666075ee6caa9a2b300ea4259f7a201c6b72026d226c0644e3a39efaac2f92f7e327e4843440f2e7` |

## Verification

1. Start from an independently trusted client build with pinned reference values and AMD root. GitHub and Pages publish the same unsigned data. Neither establishes independent trust. Never automatically approve changes from this sheet.
2. Request fresh evidence. Verify the AMD Genoa ARK → ASK → VCEK chain, validity, revocations and SNP signature. Certificate digests cover DER bytes. Check the chip, firmware and boot identity. REPORT_ID and TCB use raw report bytes in wire order. Refresh the boot pin after a trusted reboot.
3. Require report v5, VMPL 1, VCEK signing, alias check complete, migration and hardware debug disabled. Check current, committed and launch TCB componentwise against reported TCB. Guest SSH access is separate from hardware debug.
4. Check REPORT_DATA against SHA-384 of `ama-session/v3` followed by a zero byte, the handshake transcript, four load bytes and the binary bundle digest, then pad the result with 16 zero bytes. Compare the launch measurement and expected bundle. Model identity relies on the measured software checking the weights.
5. Compute the bundle with SHA-384 over `ama-dual/v1` followed by a zero byte and raw SHA-384 digests in order `qwen`, `muse`, `qwen-mmproj`, `muse-mmproj`, `draft`. Boot event digests retain the platform policy's SHA-256 format.
