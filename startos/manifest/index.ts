import { setupManifest } from '@start9labs/start-sdk'
export const manifest = setupManifest({
  id: 'prusa-connect',
  title: 'Prusa Connect Local',
  license: 'OCL v1.1 + Micro v1 + NoSaaS v1 + SWAtt v1',
  packageRepo: 'https://github.com/PizzAndy/prusa-connect-startos',
  upstreamRepo: 'https://github.com/prusa3d/prusa-connect',
  marketingUrl: 'https://github.com/prusa3d/prusa-connect',
  donationUrl: null,
  description: {
    short: {
      en_US:
        'Manage local Prusa printers. Built on Prusa Connect by Prusa Research a.s.',
    },
    long: {
      en_US:
        'Free, noncommercial community package built on Prusa Connect by Prusa Research a.s. Manage printers and print files on your LAN. Commercial use and hosting restrictions apply.',
    },
  },
  volumes: ['main'],
  images: {
    connect: {
      source: {
        dockerTag:
          'ghcr.io/prusa3d/prusa-connect:0.1.0-beta.4@sha256:aa5304de0ead76ab868da2639a42b877f7080cc9e70274ed98e26df9fef079f0',
      },
      arch: ['x86_64', 'aarch64'],
    },
  },
})
