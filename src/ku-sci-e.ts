import type {ScienceZone} from './ku-sci-types'
import {blocks,opening,replaces,surface} from './ku-sci-e-layout'
import {draw} from './ku-sci-e-render'

export const zone:ScienceZone={blocks,openings:[opening],pavingCuts:[opening],replaces,surface,draw}
