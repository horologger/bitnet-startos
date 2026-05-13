// Constants and helpers shared across the package codebase.

// The image id declared in startos/manifest/index.ts.
export const imageId = 'bitnet' as const

// The mountpoint of the `main` volume inside the container — matches the
// upstream container's documented custom-model path.
export const modelsDir = '/BitNet/models'

// The model baked into the upstream image.
export const bakedInModelPath = '/BitNet/ggml-model-i2_s.gguf'
