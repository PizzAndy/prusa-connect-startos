import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'
export const current = VersionInfo.of({
  version: '0.1.0-beta.4:1',
  releaseNotes: {
    en_US: 'Fix persistent volume permissions on StartOS 0.4.3.',
  },
  migrations: { up: async () => {}, down: IMPOSSIBLE },
})
