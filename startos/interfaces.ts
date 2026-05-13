import { i18n } from './i18n'
import { sdk } from './sdk'
import { apiPort } from './utils'

export const setInterfaces = sdk.setupInterfaces(async ({ effects }) => {
  // Single HTTP interface on `apiPort`. `llama-server` exposes both an
  // OpenAI-compatible API at `/v1/...` and a built-in web chat UI at `/`. We
  // advertise only the OpenAI surface; the chat UI is still reachable on the
  // same port if you know to visit it, but it's intentionally not surfaced in
  // the StartOS UI.
  const multi = sdk.MultiHost.of(effects, 'api')
  const origin = await multi.bindPort(apiPort, {
    protocol: 'http',
    preferredExternalPort: apiPort,
  })

  const api = sdk.createInterface(effects, {
    name: i18n('OpenAI API'),
    id: 'api',
    description: i18n(
      'OpenAI-compatible HTTP API served by llama-server. Point your OpenAI client at this base URL (no authentication is enforced — treat the LAN / Tor / tunnel boundary as the trust boundary).',
    ),
    type: 'api',
    masked: true,
    schemeOverride: null,
    username: null,
    path: '/v1',
    query: {},
  })

  return [await origin.export([api])]
})
