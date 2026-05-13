import { setupManifest } from '@start9labs/start-sdk'
import { long, short, alertInstall } from './i18n'

export const manifest = setupManifest({
  id: 'bitnet',
  title: 'BitNet',
  license: 'Apache-2.0',
  packageRepo: 'https://github.com/horologger/bitnet-startos',
  upstreamRepo: 'https://github.com/microsoft/BitNet',
  marketingUrl: 'https://github.com/microsoft/BitNet',
  donationUrl: null,
  docsUrls: ['https://github.com/microsoft/BitNet'],
  description: { short, long },
  volumes: ['main'],
  images: {
    bitnet: {
      source: { dockerTag: 'ghcr.io/kth8/bitnet:latest' },
      arch: ['x86_64'],
    },
  },
  alerts: {
    install: alertInstall,
    update: null,
    uninstall: null,
    restore: null,
    start: null,
    stop: null,
  },
  dependencies: {},
})
