import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'
export const initial = VersionInfo.of({
  version: '0.1.0-beta.4:0',
  releaseNotes: {
    en_US: 'Initial community test build for Prusa Connect beta 4.',
  },
  migrations: { up: async () => {}, down: IMPOSSIBLE },
})
