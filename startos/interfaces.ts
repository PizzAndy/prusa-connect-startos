import { i18n } from './i18n'
import { sdk } from './sdk'
import { uiPort } from './utils'

export const setInterfaces = sdk.setupInterfaces(async ({ effects }) => {
  const uiMulti = sdk.MultiHost.of(effects, 'ui-multi')
  const uiMultiOrigin = await uiMulti.bindPort(uiPort, {
    protocol: 'http',
  })
  const ui = sdk.createInterface(effects, {
    name: i18n('Web UI'),
    id: 'ui',
    description: i18n('Built on Prusa Connect by Prusa Research a.s.'),
    type: 'ui',
    masked: false,
    schemeOverride: null,
    username: null,
    path: '',
    query: {},
  })

  const uiReceipt = await uiMultiOrigin.export([ui])

  const printer = await sdk.MultiHost.of(effects, 'printers').bindPort(8081, {
    protocol: null,
    transport: 'tcp',
    preferredExternalPort: 8081,
    secure: null,
    addSsl: null,
  })
  const device = sdk.createInterface(effects, {
    id: 'printer',
    name: i18n('Printer connection'),
    description: i18n(
      'Private xBuddy listener. Use the assigned LAN TCP port.',
    ),
    type: 'api',
    masked: false,
    schemeOverride: { ssl: null, noSsl: 'http' },
    username: null,
    path: '',
    query: {},
  })
  return [uiReceipt, await printer.export([device])]
})
