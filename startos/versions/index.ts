import { VersionGraph } from '@start9labs/start-sdk'
import { initial } from './initial'
import { current } from './current'

export const versionGraph = VersionGraph.of({
  current,
  other: [initial],
})
