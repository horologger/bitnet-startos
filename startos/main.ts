import { i18n } from './i18n'
import { sdk } from './sdk'
import { bakedInModelPath, imageId, modelsDir } from './utils'

export const main = sdk.setupMain(async ({ effects }) => {
  /**
   * ======================== Setup ========================
   *
   * BitNet's upstream image (`ghcr.io/kth8/bitnet`) builds only `llama-cli` —
   * there is no server and the default `CMD` is an interactive REPL that reads
   * stdin, which a StartOS daemon cannot provide. So the `main` daemon is just a
   * long-lived no-op (`tail -f /dev/null`) that keeps the container alive; the
   * user drives inference via `start-cli package attach bitnet`.
   */
  console.info(i18n('Starting BitNet (keep-alive container)'))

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

  /**
   * ======================== Daemons ========================
   */
  return sdk.Daemons.of(effects).addDaemon('primary', {
    subcontainer: sub,
    // `tail -f /dev/null` is bulletproof on BusyBox ash; `sleep infinity` is
    // not. Runs as root (the image's default user; no override).
    exec: { command: ['tail', '-f', '/dev/null'] },
    ready: {
      display: i18n('BitNet'),
      fn: async () => {
        const r = await sub.exec(['test', '-f', bakedInModelPath])
        return r.exitCode === 0
          ? {
              result: 'success',
              message: i18n('Running — attach a shell to run inference'),
            }
          : {
              result: 'failure',
              message: i18n('BitNet model file not found in the image'),
            }
      },
    },
    requires: [],
  })
})
