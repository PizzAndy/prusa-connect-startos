import { sdk } from './sdk'
export const main = sdk.setupMain(async ({ effects }) => {
  let mounts = sdk.Mounts.of().mountAssets({
    subpath: 'config.yaml',
    mountpoint: '/config/config.yaml',
    type: 'file',
  })
  for (const dir of ['config/config.d', 'storage', 'data', 'files']) {
    mounts = mounts.mountVolume({
      volumeId: 'main',
      subpath: dir,
      mountpoint: '/' + dir,
      readonly: false,
    })
  }
  const server = sdk.SubContainer.of(
    effects,
    { imageId: 'connect' },
    mounts,
    'connect',
  )
  // StartOS 0.4.3 rejects IDMAP on these volume subpaths. Only set mount roots.
  await server.execFail(
    [
      '/usr/bin/chown',
      '10001:10001',
      '/config/config.d',
      '/storage',
      '/data',
      '/files',
    ],
    { user: 'root' },
  )
  return sdk.Daemons.of(effects).addDaemon('primary', {
    subcontainer: server,
    exec: {
      command: [
        '/prusa_connect',
        'core',
        '-addr',
        ':8080',
        '-printer-addr',
        ':8081',
      ],
    },
    ready: {
      display: 'Prusa Connect readiness',
      fn: async () => {
        try {
          await server.execFail(['/prusa_connect', 'core', 'healthcheck'], {
            timeout: 5000,
          })
          return { result: 'success', message: 'Ready' }
        } catch {
          return {
            result: 'failure',
            message: 'Core readiness probe failed. Check the service logs.',
          }
        }
      },
    },
    requires: [],
  })
})
