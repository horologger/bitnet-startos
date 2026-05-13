export const DEFAULT_LANG = 'en_US'

const dict = {
  // main.ts
  'Starting BitNet llama-server': 0,
  'OpenAI API': 1,
  'OpenAI-compatible API is ready': 2,
  'llama-server is starting…': 3,

  // interfaces.ts
  'OpenAI-compatible HTTP API served by llama-server. Point your OpenAI client at this base URL (no authentication is enforced — treat the LAN / Tor / tunnel boundary as the trust boundary).': 4,

  // actions/configure.ts
  Configure: 5,
  'Adjust the llama-server runtime: model path, context size, threads, and the default per-request max-tokens cap. The daemon restarts automatically when these change.': 6,
  'Model path': 7,
  "Absolute path inside the container to the .gguf model file llama-server should load. The baked-in default is /BitNet/ggml-model-i2_s.gguf. Drop your own .gguf files into /BitNet/models (the StartOS 'main' volume) and reference them as /BitNet/models/<file>.gguf.": 8,
  'Context size': 9,
  'Maximum context length in tokens (`-c`). Larger values use more RAM. Common values: 2048, 4096, 8192.': 10,
  Threads: 11,
  'Number of CPU threads (`-t`). Roughly match your StartOS server’s physical core count for best throughput.': 12,
  'Default max tokens per request': 13,
  'Server-side default for the maximum tokens generated per request (`-n`). OpenAI clients can override this per call via `max_tokens` (chat completions) or `n_predict` (native).': 14,
} as const

/**
 * Plumbing. DO NOT EDIT.
 */
export type I18nKey = keyof typeof dict
export type LangDict = Record<(typeof dict)[I18nKey], string>
export default dict
