// Constants and helpers shared across the package codebase.

// The image id declared in startos/manifest/index.ts.
export const imageId = 'bitnet' as const

// The mountpoint of the `main` volume inside the container — matches the
// upstream container's documented custom-model path.
export const modelsDir = '/BitNet/models'

// The model baked into the upstream image.
export const bakedInModelPath = '/BitNet/ggml-model-i2_s.gguf'

// The `llama-server` binary we add on top of kth8/bitnet's base image via the
// repo-root Dockerfile.
export const llamaServerPath = '/BitNet/build/bin/llama-server'

// The port `llama-server` binds and the StartOS `api` interface exposes.
export const apiPort = 8080

// Config defaults (mirror the zod `.catch()` defaults in fileModels/store.json).
export const defaultModelPath = bakedInModelPath
export const defaultCtxSize = 2048
export const defaultThreads = 4
export const defaultNPredict = 4096
