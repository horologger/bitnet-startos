import { VersionInfo, IMPOSSIBLE } from '@start9labs/start-sdk'

export const v_1_0_1_0 = VersionInfo.of({
  version: '1.0.1:0',
  releaseNotes: {
    en_US:
      'Adds an OpenAI-compatible HTTP API on port 8080 (/v1/chat/completions, /v1/completions, /v1/models) via llama-server, which is now built on top of the kth8/bitnet image with a small extending Dockerfile. Adds a Configure action exposing model path, context size, threads, and the server-side default for max tokens per request (clients can still override per call). The existing `start-cli package attach` workflow still works for direct llama-cli use. No authentication on the API endpoint — treat the StartOS LAN / Tor / tunnel boundary as the trust boundary.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
