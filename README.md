<p align="center">
  <img src="icon.svg" alt="BitNet Logo" width="21%">
</p>

# BitNet on StartOS

> **Upstream docs:** <https://github.com/microsoft/BitNet>
>
> Everything not listed in this document should behave the same as upstream
> BitNet. If a feature, flag, or behavior is not mentioned here, the upstream
> documentation is accurate and fully applicable.

BitNet packages Microsoft's `bitnet.cpp` — the official inference framework for
1-bit large language models — for StartOS. It wraps the prebuilt
[`ghcr.io/kth8/bitnet`](https://github.com/kth8/bitnet) image and ships the
[`bitnet-b1.58-2B-4T`](https://huggingface.co/microsoft/bitnet-b1.58-2B-4T)
model baked in. It is a command-line tool — there is no web UI.

---

## Table of Contents

- [What BitNet Is](#what-bitnet-is)
- [Image and Container Runtime](#image-and-container-runtime)
- [Volume and Data Layout](#volume-and-data-layout)
- [First-Run and How to Use](#first-run-and-how-to-use)
- [Network Access and Interfaces](#network-access-and-interfaces)
- [Actions (StartOS UI)](#actions-startos-ui)
- [Backups and Restore](#backups-and-restore)
- [Health Checks](#health-checks)
- [Dependencies](#dependencies)
- [Limitations and Differences](#limitations-and-differences)
- [What Is Unchanged from Upstream](#what-is-unchanged-from-upstream)
- [Contributing](#contributing)
- [Quick Reference for AI Consumers](#quick-reference-for-ai-consumers)

---

## What BitNet Is

BitNet is Microsoft's framework for running 1-bit / 1.58-bit large language
models. `bitnet.cpp` performs CPU inference on models whose weights are ternary
(`-1`, `0`, `+1`), which makes them small and fast enough to run on commodity
hardware without a GPU. This package bundles the `bitnet-b1.58-2B-4T` model
(~1 GB GGUF) so it works out of the box, and lets you bring your own GGUF
models as well.

---

## Image and Container Runtime

| Property      | Value                                                       |
| ------------- | ----------------------------------------------------------- |
| Image         | `ghcr.io/kth8/bitnet:latest` (prebuilt, not built here)     |
| Architectures | x86_64 only                                                 |
| CPU baseline  | AVX2 required (Intel Haswell / AMD Excavator or newer)      |
| Base image    | `python:3.12-alpine`                                        |
| Runs as       | root                                                        |
| Binaries      | `llama-cli` only — no `llama-server`, no HTTP server         |
| Daemon command| `tail -f /dev/null` (keep-alive only — see below)           |

The package does not build a Docker image. It references the upstream
`ghcr.io/kth8/bitnet` image, which only publishes a `latest` tag and is rebuilt
weekly upstream — so the bundled model and toolchain can drift over time.

Because the upstream image contains no server and its default command is an
interactive conversation REPL that reads stdin (which a StartOS daemon cannot
provide), the `main` daemon does not run inference. It runs `tail -f /dev/null`
to keep the container alive so you can attach a shell. You run `run_inference.py`
yourself after attaching.

---

## Volume and Data Layout

| Volume | Mount Point      | Purpose                                            |
| ------ | ---------------- | -------------------------------------------------- |
| `main` | `/BitNet/models` | Place your own `.gguf` models here (persists)      |

The default model that ships with the image lives at
`/BitNet/ggml-model-i2_s.gguf` inside the image filesystem (not on the `main`
volume). It is left untouched.

**Getting a custom GGUF model into `/BitNet/models`:**

- **From an attached shell** — download it directly:
  ```bash
  cd /BitNet/models
  wget https://example.com/path/to/your-model.gguf
  ```
- **From the StartOS host filesystem** — place the file on the `main` volume
  for this package using the host's normal file access; it will appear at
  `/BitNet/models` inside the container.

---

## First-Run and How to Use

This package has **no web UI** and **no StartOS actions**. You use it from a
shell.

1. Install and **start** the service in StartOS. (`start-cli package attach`
   requires the service to be in the "running" state.)
2. SSH to your StartOS server and attach a shell:
   ```bash
   start-cli package attach bitnet
   ```
3. Inside the container, run inference:
   ```bash
   cd /BitNet
   python3 run_inference.py -m ggml-model-i2_s.gguf -cnv -p "You are a helpful assistant."
   # or with your own model placed in /BitNet/models:
   python3 run_inference.py -m models/<your-model>.gguf -p "<prompt>" -n 256
   # all options:
   python3 run_inference.py --help
   ```

The only process running by default is the keep-alive `tail -f /dev/null`.
Nothing is computed until you run `run_inference.py` from an attached shell.

---

## Network Access and Interfaces

None. The upstream image exposes no ports and runs no server, so this package
declares no network interfaces.

---

## Actions (StartOS UI)

None.

---

## Backups and Restore

**Included in backup:**

- the `main` volume (`/BitNet/models`)

**Not in backup:** the baked-in default model (`/BitNet/ggml-model-i2_s.gguf`)
is part of the Docker image, not a volume. It is restored automatically whenever
the image is installed or rebuilt — it does not need to be backed up.

**Restore behavior:** the `main` volume is fully restored before the service
starts.

---

## Health Checks

| Check  | Method                                          | Messages                                                                                                  |
| ------ | ----------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| BitNet | Daemon readiness — checks the baked-in model file exists (`test -f /BitNet/ggml-model-i2_s.gguf`) | Success: "Running — attach a shell to run inference" / Failure: "BitNet model file not found in the image" |

There are no standalone health checks.

---

## Dependencies

None.

---

## Limitations and Differences

1. **x86_64 + AVX2 only** — will not run on ARM-based StartOS devices (e.g.
   Raspberry Pi) or on CPUs older than Intel Haswell / AMD Excavator. The
   upstream image is single-platform `linux/amd64` and is built with
   x86-specific TL2 kernels.
2. **No web UI** — there is nothing to open in the StartOS UI.
3. **Conversation mode runs only from an attached shell** — `run_inference.py`
   (including `-cnv` conversation mode) is invoked via `start-cli package attach
   bitnet`, not from the StartOS UI.
4. **Large `.s9pk`** — the upstream image is not multi-stage, so it bundles a
   full C/C++ build toolchain, the cloned BitNet source, the CMake build
   directory, and the ~1 GB model. Expect a multi-GB package.
5. **Tracks `latest`, not a pinned version** — the image reference is
   `ghcr.io/kth8/bitnet:latest`; the bundled model and toolchain can change
   when upstream rebuilds it.
6. **No `llama-server`** — only `llama-cli` is built in the image; there is no
   OpenAI-style HTTP endpoint.

---

## What Is Unchanged from Upstream

- All `run_inference.py` flags and behavior.
- Supported model formats (GGUF).
- The bundled `bitnet-b1.58-2B-4T` model and the `llama-cli` build.

---

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for build instructions and development
workflow.

---

## Quick Reference for AI Consumers

```yaml
package_id: bitnet
image: ghcr.io/kth8/bitnet:latest
architectures: [x86_64]
volumes:
  main: /BitNet/models
ports: none
dependencies: none
startos_managed_env_vars: none
actions: none
```
