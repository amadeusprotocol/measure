# Amadeus measurements and hashes

[measure.ama.one](https://measure.ama.one) · [Registry JSON](https://measure.ama.one/registry.json) · [Deployment guide](DEPLOY.md)

## Official guest images

The all-in-one bundle includes Cloud Hypervisor and the boot files. **Weights are separate.** Attach weights.raw read-only or build it from the five model downloads. [Setup and pool configuration](DEPLOY.md)

| Artifact | Key | Format | Value |
|---|---|---|---|
| [Qwen4 + Muse Abliterated - CPU TEE](https://github.com/amadeusprotocol/measure/releases/download/snp-dual-v2/ama-snp-dual-v2.tar) | `snp-dual-v2` | SHA-384 | `a69bb55737e5cfef7924918b48628fdf570fe7678568b656d908417895b610475d3a5325eb8a008805031647ab5edba3` |

## Boot files

| Artifact | Key | Format | Value |
|---|---|---|---|
| [vmlinuz](https://github.com/amadeusprotocol/measure/releases/download/snp-dual-v1/vmlinuz) | `vmlinuz` | SHA-384 | `443121027736303b120abc76a5dfee19e6030c28cd2544e109cba6d350f74b74cfe4be30a2b51e164fada6d0efd87861` |
| [stage0.igvm](https://github.com/amadeusprotocol/measure/releases/download/snp-dual-v1/stage0.igvm) | `stage0.igvm` | SHA-384 | `1e3c53f444d996c0083ba8783efe05f01b796a9c128ac1b3325220c56d6c5d6e608175639dca8b51413e96e7cf63a1c0` |

## Models

| Artifact | Key | Format | Value |
|---|---|---|---|
| [Qwen4-35B-A3B-Heretic-Q6_K.gguf](https://huggingface.co/synthetic0x/Qwen4-35B-A3B-Heretic-GGUF/resolve/92d5a6c6dd014ae2b13dfb5a29a1e192dcf483f5/Qwen4-35B-A3B-Heretic-Q6_K.gguf?download=true) | `qwen` | SHA-384 | `8a2001175ed30265f1fc0ad73c9d43a25ae2d88cb58636a643231171be775d0282fe341c41ae2f2009bc2b1287dbc1e5` |
| [Muse-Glimmer-1.5-30B-Uncensored-Q4_K_M.gguf](https://huggingface.co/AtomicChat/Muse-Glimmer-1.5-30B-Uncensored-GGUF/resolve/e7a89419e5ef0e888720dd2eca9c7e76fdbfb9a2/Muse-Glimmer-1.5-30B-Uncensored-Q4_K_M.gguf?download=true) | `muse` | SHA-384 | `1ecd187de8ea4f1a37a853ea569d419ae462785b7cd92892c585c9d0adf976ed1d61461d35153f88b67e13783d71ce00` |
| [Qwen vision BF16](https://huggingface.co/synthetic0x/Qwen4-35B-A3B-Heretic-GGUF/resolve/92d5a6c6dd014ae2b13dfb5a29a1e192dcf483f5/mmproj-Qwen4-35B-A3B-Heretic-BF16.gguf?download=true) | `qwen-mmproj` | SHA-384 | `c94ab0dc2bf01a3dbf5628cd3404e1405d1b11f52eda08bf5c97c3b6d64e8b0122492de6bd6afee49c201bb428ecbe6c` |
| [Muse vision F16](https://huggingface.co/AtomicChat/Muse-Glimmer-1.5-30B-Uncensored-GGUF/resolve/e7a89419e5ef0e888720dd2eca9c7e76fdbfb9a2/mmproj-Muse-Glimmer-1.5-30B-Uncensored-F16.gguf?download=true) | `muse-mmproj` | SHA-384 | `b7e8c0bbd4861197a4dea077f7f3691d23f06e09afff1b9a9f4ea6f4dc4ae34b2716f8cb14fd9ac02596162bcca551ff` |
| [Muse DFlash Q4_0](https://huggingface.co/AtomicChat/Muse-Glimmer-1.5-30B-Uncensored-GGUF/resolve/e7a89419e5ef0e888720dd2eca9c7e76fdbfb9a2/dflash-Muse-Glimmer-1.5-30B-Q4_0.gguf?download=true) | `draft` | SHA-384 | `36f8357d88f49d356b22ccd718e6ed31f16107006917838f25c6c706203e2e5c2b301faa536681a1a37c71f44bd85865` |

## Verification

Compare the exact archive bytes with the SHA-384 above before extraction. For a running guest, verify fresh AMD SNP evidence bound to your session, then compare the launch measurement and model digest with the independently authenticated [release manifest](public/release.json). A file hash alone cannot authenticate a running guest.
