import { storeJson } from './fileModels/store.json'
import { i18n } from './i18n'
import { sdk } from './sdk'
import {
  apiPort,
  defaultCtxSize,
  defaultModelPath,
  defaultNPredict,
  defaultThreads,
  imageId,
  llamaServerPath,
  modelsDir,
} from './utils'

export const main = sdk.setupMain(async ({ effects }) => {
  console.info(i18n('Starting BitNet llama-server'))

  // Reactive reads: the daemon restarts when any of these change (e.g. from
  // the Configure action). Use `.const(effects)` here in main.ts only — `.once()`
  // is required in setupOnInit / action metadata callbacks (see the lesson
  // recorded in spaces-startos: `write after const` cancels the enclosing init).
  const modelPath =
    (await storeJson.read((s) => s.modelPath).const(effects)) ?? defaultModelPath
  const ctxSize =
    (await storeJson.read((s) => s.ctxSize).const(effects)) ?? defaultCtxSize
  const threads =
    (await storeJson.read((s) => s.threads).const(effects)) ?? defaultThreads
  const nPredict =
    (await storeJson.read((s) => s.nPredict).const(effects)) ?? defaultNPredict

  const sub = await sdk.SubContainer.of(
    effects,
    { imageId },
    sdk.Mounts.of().mountVolume({
      volumeId: 'main',
      subpath: null,
      mountpoint: modelsDir,
      readonly: false,
    }),
    'bitnet-sub',
  )

  return sdk.Daemons.of(effects).addDaemon('primary', {
    subcontainer: sub,
    exec: {
      // llama-server is the OpenAI-compatible HTTP server from llama.cpp,
      // built with BitNet's TL2 kernels in our /Dockerfile. `--host 0.0.0.0`
      // because StartOS handles LAN/Tor/tunnel exposure via bindPort. `-cb`
      // enables continuous batching (matches upstream's run_inference_server.py
      // default). `-ngl 0` forces CPU-only (no GPU layers).
      command: [
        llamaServerPath,
        '-m', modelPath,
        '-c', String(ctxSize),
        '-t', String(threads),
        '-n', String(nPredict),
        '-ngl', '0',
        '--host', '0.0.0.0',
        '--port', String(apiPort),
        '-cb',
      ],
    },
    ready: {
      display: i18n('OpenAI API'),
      // 60s grace period: llama-server's model load (mmap + warmup of the
      // ~1 GB baked-in GGUF) can take a moment on slower disks/CPUs.
      gracePeriod: 60_000,
      fn: () =>
        sdk.healthCheck.checkPortListening(effects, apiPort, {
          successMessage: i18n('OpenAI-compatible API is ready'),
          errorMessage: i18n('llama-server is starting…'),
        }),
    },
    requires: [],
  })
})
