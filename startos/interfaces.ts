import { sdk } from './sdk'

// BitNet has no network interfaces — the upstream image builds only `llama-cli`
// (no server, no exposed port). Inference is driven via `start-cli package
// attach bitnet`, not over the network.
export const setInterfaces = sdk.setupInterfaces(async ({ effects }) => [])
