import { VersionGraph } from '@start9labs/start-sdk'
import { initial } from './v0.1.0-beta.4_0'
import { current as previous } from './v0.1.0-beta.4_1'
import { current } from './current'

export const versionGraph = VersionGraph.of({
  current,
  other: [previous, initial],
})
