import { sdk } from '../sdk'
import { i18n } from '../i18n'
import { storeJson } from '../fileModels/store.json'
import {
  bakedInModelPath,
  defaultCtxSize,
  defaultModelPath,
  defaultNPredict,
  defaultThreads,
  modelsDir,
} from '../utils'

const { InputSpec, Value } = sdk

const inputSpec = InputSpec.of({
  modelPath: Value.text({
    name: i18n('Model path'),
    description: i18n(
      `Absolute path inside the container to the .gguf model file llama-server should load. The baked-in default is ${bakedInModelPath}. Drop your own .gguf files into ${modelsDir} (the StartOS 'main' volume) and reference them as ${modelsDir}/<file>.gguf.`,
    ),
    required: true,
    default: defaultModelPath,
    placeholder: defaultModelPath,
  }),
  ctxSize: Value.number({
    name: i18n('Context size'),
    description: i18n(
      'Maximum context length in tokens (`-c`). Larger values use more RAM. Common values: 2048, 4096, 8192.',
    ),
    required: true,
    default: defaultCtxSize,
    min: 512,
    max: 32768,
    step: 1,
    integer: true,
  }),
  threads: Value.number({
    name: i18n('Threads'),
    description: i18n(
      'Number of CPU threads (`-t`). Roughly match your StartOS server’s physical core count for best throughput.',
    ),
    required: true,
    default: defaultThreads,
    min: 1,
    max: 64,
    step: 1,
    integer: true,
  }),
  nPredict: Value.number({
    name: i18n('Default max tokens per request'),
    description: i18n(
      'Server-side default for the maximum tokens generated per request (`-n`). OpenAI clients can override this per call via `max_tokens` (chat completions) or `n_predict` (native).',
    ),
    required: true,
    default: defaultNPredict,
    min: 1,
    max: 32768,
    step: 1,
    integer: true,
  }),
})

export const configure = sdk.Action.withInput(
  'configure',

  async ({ effects }) => ({
    name: i18n('Configure'),
    description: i18n(
      'Adjust the llama-server runtime: model path, context size, threads, and the default per-request max-tokens cap. The daemon restarts automatically when these change.',
    ),
    warning: null,
    allowedStatuses: 'any',
    group: null,
    visibility: 'enabled',
  }),

  inputSpec,

  async ({ effects }) => {
    // Defaults / current values for the form. `.once()` (no effects) — never
    // `.const(effects)` in action metadata callbacks (see write-after-const).
    const current = await storeJson.read().once()
    return {
      modelPath: current?.modelPath ?? defaultModelPath,
      ctxSize: current?.ctxSize ?? defaultCtxSize,
      threads: current?.threads ?? defaultThreads,
      nPredict: current?.nPredict ?? defaultNPredict,
    }
  },

  async ({ effects, input }) => {
    await storeJson.merge(effects, {
      modelPath: input.modelPath,
      ctxSize: input.ctxSize,
      threads: input.threads,
      nPredict: input.nPredict,
    })
  },
)
