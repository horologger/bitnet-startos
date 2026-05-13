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
1-bit large language models — for StartOS. It builds on top of the
[`ghcr.io/kth8/bitnet`](https://github.com/kth8/bitnet) image, adds
`llama-server`, and exposes an **OpenAI-compatible HTTP API** so any OpenAI
client (Python `openai`, curl, LangChain, etc.) can drive local BitNet
inference. The
[`bitnet-b1.58-2B-4T`](https://huggingface.co/microsoft/bitnet-b1.58-2B-4T)
model is baked in; you can also drop your own GGUF models into the `main`
volume.

---

## Table of Contents

- [What BitNet Is](#what-bitnet-is)
- [Image and Container Runtime](#image-and-container-runtime)
- [Volume and Data Layout](#volume-and-data-layout)
- [Connecting an OpenAI Client](#connecting-an-openai-client)
- [Configuration](#configuration)
- [Direct Shell Access](#direct-shell-access)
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
(~1 GB GGUF) so it works out of the box, and serves it over an
OpenAI-compatible HTTP API via `llama-server`.

---

## Image and Container Runtime

| Property        | Value                                                                |
| --------------- | -------------------------------------------------------------------- |
| Base image      | `ghcr.io/kth8/bitnet:latest`                                         |
| Extension       | Repo-root `Dockerfile` adds `llama-server` via `cmake --build --target llama-server` |
| Architectures   | x86_64 only                                                          |
| CPU baseline    | AVX2 required (Intel Haswell / AMD Excavator or newer)               |
| Base OS         | `python:3.12-alpine`                                                 |
| Runs as         | root                                                                 |
| Daemon command  | `llama-server -m <model> -c <ctx> -t <threads> -n <max_tokens> --host 0.0.0.0 --port 8080 -cb -ngl 0` |

The upstream `kth8/bitnet` `Containerfile` only builds `llama-cli`. This package
adds a small extending `Dockerfile` that compiles `llama-server` against the
same BitNet TL2 kernels (the source tree and CMake cache are already in the
base image, so this is an incremental build). `make` performs the build at
package time; the resulting `.s9pk` embeds the combined image.

---

## Volume and Data Layout

| Volume | Mount Point      | Purpose                                       |
| ------ | ---------------- | --------------------------------------------- |
| `main` | `/BitNet/models` | Custom `.gguf` models (persists) + `store.json` for the Configure action |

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

After dropping in a new model, point `llama-server` at it via the
[Configure](#configuration) action (set `Model path` to
`/BitNet/models/<your-file>.gguf`); the daemon restarts automatically.

---

## Connecting an OpenAI Client

The StartOS UI exposes the API URL on the package page (an `api`-type interface
shown as a copyable string — typically something like `http://bitnet.local:8080/v1`
on LAN, plus Tor / tunnel variants if configured). Use that as `OPENAI_BASE_URL`.

**From another service running on the same StartOS server**, use the internal
hostname `http://bitnet.startos:8080/v1` instead — that's the documented
inter-service URL pattern (`http://<package-id>.startos:<internal-port>`). The
calling service should also declare `bitnet` as a dependency in its
`startos/dependencies.ts` and `manifest/index.ts` so StartOS wires up the
inter-service route and the dependency status surfaces in the UI.

**Authentication:** none. `llama-server` is launched without `--api-key`, so any
request that reaches the URL is served. Treat the StartOS LAN / Tor / tunnel
boundary as the trust boundary. OpenAI client libraries still require *some*
value for the API key — pass any non-empty string.

**curl example:**

```bash
curl http://bitnet.local:8080/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer not-used" \
  -d '{
    "model": "bitnet",
    "messages": [{"role": "user", "content": "Explain BitNet in one sentence."}],
    "max_tokens": 256
  }'
```

**Python `openai` library:**

```python
from openai import OpenAI

client = OpenAI(
    base_url="http://bitnet.local:8080/v1",
    api_key="not-used",
)

resp = client.chat.completions.create(
    model="bitnet",
    messages=[{"role": "user", "content": "Explain BitNet in one sentence."}],
    max_tokens=256,
)
print(resp.choices[0].message.content)
```

The `model` field is accepted but ignored — `llama-server` serves whichever
model it was launched with. List it explicitly with `GET /v1/models`.

**Endpoints exposed:**

- `POST /v1/chat/completions` — OpenAI chat completions
- `POST /v1/completions` — OpenAI legacy completions
- `GET  /v1/models` — lists the currently loaded model
- (plus `llama-server`'s native endpoints at `/completion`, `/health`, etc.)

---

## Configuration

The **Configure** action persists settings to `store.json` on the `main` volume.
Saving the form restarts the `primary` daemon with the new flags.

| Field                            | Flag | Default                          | Range / Notes                                                                                                            |
| -------------------------------- | ---- | -------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| Model path                       | `-m` | `/BitNet/ggml-model-i2_s.gguf`   | Absolute path inside the container. Use `/BitNet/models/<file>.gguf` for custom GGUF models on the `main` volume.        |
| Context size                     | `-c` | `2048`                           | 512–32768. Larger values use more RAM. Common: 2048, 4096, 8192.                                                         |
| Threads                          | `-t` | `4`                              | 1–64. Match the StartOS server's physical core count for best throughput.                                                |
| Default max tokens per request   | `-n` | `4096`                           | 1–32768. Server-side default; OpenAI clients can override per call via `max_tokens` (chat completions) or `n_predict`.   |

Other `llama-server` flags are hardcoded for now: `--host 0.0.0.0`, `--port 8080`,
`-cb` (continuous batching), `-ngl 0` (CPU-only).

---

## Direct Shell Access

The `start-cli package attach` workflow from the previous release still works.
The package's `primary` daemon is now `llama-server`, but the container still
contains `llama-cli`, `run_inference.py`, the cloned BitNet source, and the
baked-in model — attach drops you into a shell in the running LXC container
regardless of which process is `primary`.

```bash
start-cli package attach bitnet

# Inside the container:
cd /BitNet
python3 run_inference.py -m ggml-model-i2_s.gguf -cnv -p "You are a helpful assistant."
python3 run_inference.py --help
```

Note that `llama-server` is already using the model (and port 8080). Running
`llama-cli` against the same model concurrently is fine (each invocation memory-maps
the GGUF independently), though both processes will compete for CPU.

---

## Network Access and Interfaces

| ID  | Type | Port | Path  | Purpose                                              |
| --- | ---- | ---- | ----- | ---------------------------------------------------- |
| `api` | api  | 8080 | `/v1` | OpenAI-compatible HTTP API (no auth).                |

**URLs to use:**

- **LAN / Tor / tunnel clients** — copy the URL from the StartOS UI's package
  page (e.g. `http://bitnet.local:8080/v1`).
- **Another service on the same StartOS server** — use the internal hostname
  `http://bitnet.startos:8080/v1` (the documented
  `http://<package-id>.startos:<internal-port>` pattern). The calling service
  should declare `bitnet` as a dependency in its `startos/dependencies.ts` and
  `manifest/index.ts` so StartOS wires the inter-service route and reflects
  dependency status in the UI.

The same port also serves `llama-server`'s built-in web chat UI at `/`. It is
reachable if you visit the host URL without the `/v1` suffix, but it is not
surfaced in the StartOS UI by design.

---

## Actions (StartOS UI)

| Action      | Purpose                                                                      | Visibility | Inputs                                                  | Outputs |
| ----------- | ---------------------------------------------------------------------------- | ---------- | ------------------------------------------------------- | ------- |
| `configure` | Set model path, context size, threads, and default max tokens per request.   | Enabled    | Form (see [Configuration](#configuration))              | None    |

Saving the Configure form writes to `store.json` and triggers an automatic
daemon restart so the new flags take effect.

---

## Backups and Restore

**Included in backup:**

- the `main` volume (`/BitNet/models` + `store.json`)

**Not in backup:** the baked-in default model (`/BitNet/ggml-model-i2_s.gguf`)
is part of the Docker image, not a volume. It is restored automatically whenever
the image is installed or rebuilt — it does not need to be backed up.

**Restore behavior:** the `main` volume is fully restored before the service
starts.

---

## Health Checks

| Check     | Method                                                                    | Messages                                                                                  |
| --------- | ------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| OpenAI API | Daemon readiness — `checkPortListening` on port 8080 (60s grace period)  | Success: "OpenAI-compatible API is ready" / Failure: "llama-server is starting…"        |

There are no standalone health checks.

---

## Dependencies

None.

---

## Limitations and Differences

1. **x86_64 + AVX2 only** — will not run on ARM-based StartOS devices (e.g.
   Raspberry Pi) or on CPUs older than Intel Haswell / AMD Excavator. The
   base image is single-platform `linux/amd64` and is built with
   x86-specific TL2 kernels.
2. **No authentication on the API** — `llama-server` is launched without
   `--api-key`. Anyone who can reach the URL StartOS exposes can call the API.
   Treat the LAN / Tor / tunnel boundary as the trust boundary.
3. **Single-process server** — concurrent requests are batched (`-cb`) but
   ultimately share one CPU-bound process. High concurrency will queue.
4. **Web chat UI is not advertised** — `llama-server` serves a chat UI at `/`,
   but only the OpenAI API endpoints at `/v1` are exposed through the StartOS
   `api` interface.
5. **Tracks `latest` for the base image** — the underlying
   `ghcr.io/kth8/bitnet:latest` is rebuilt weekly upstream. The bundled model
   and toolchain can change without a package version bump unless you re-pack
   with a different version string.
6. **Large `.s9pk`** — the base image is not multi-stage, so it bundles a
   full C/C++ build toolchain, the cloned BitNet source, the CMake build
   directory (now also including `llama-server`), and the ~1 GB model.
7. **Embeddings not exposed** — `llama-server` supports `/v1/embeddings` when
   launched with `--embedding`, but this package does not pass that flag.
   BitNet 1.58-bit models are also not specifically tuned for embeddings.

---

## What Is Unchanged from Upstream

- All `llama-server` flags and behavior (OpenAI compatibility surface comes
  straight from upstream llama.cpp via the BitNet fork).
- All `run_inference.py` / `llama-cli` flags and behavior when used via
  `start-cli package attach`.
- Supported model formats (GGUF).
- The bundled `bitnet-b1.58-2B-4T` model.

---

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for build instructions and development
workflow.

---

## Quick Reference for AI Consumers

```yaml
package_id: bitnet
base_image: ghcr.io/kth8/bitnet:latest
image_build: local Dockerfile (adds llama-server)
architectures: [x86_64]
volumes:
  main: /BitNet/models
ports:
  api: 8080
api:
  protocol: openai-compatible
  base_path: /v1
  auth: none
endpoints:
  - POST /v1/chat/completions
  - POST /v1/completions
  - GET  /v1/models
dependencies: none
startos_managed_env_vars: none
actions:
  - configure
configure_fields:
  - modelPath
  - ctxSize
  - threads
  - nPredict
```
