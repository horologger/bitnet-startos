import { VersionInfo, IMPOSSIBLE } from '@start9labs/start-sdk'

export const v_1_0_0_0 = VersionInfo.of({
  version: '1.0.0:0',
  releaseNotes: {
    en_US:
      'Initial StartOS package for BitNet — wraps the ghcr.io/kth8/bitnet image (microsoft/bitnet-b1.58-2B-4T).',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
