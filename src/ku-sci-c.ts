import type { ScienceZone } from './ku-sci-types'
import { layout, replaces } from './ku-sci-c-layout'
import { draw } from './ku-sci-c-render'

export const zone: ScienceZone = { ...layout, blocks: layout.blocks!, replaces, draw }
