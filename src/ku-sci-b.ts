import type {ScienceZone} from './ku-sci-types'
import {blocks,grade,apronCut,hanaCut,garageCut,courtCut,lobbyCut,loading,parking,slopeCut,serviceCut,opening,replaces,surface} from './ku-sci-b-layout'
import {drawHalls} from './ku-sci-b-render'
import {drawGround} from './ku-sci-b-ground'

export const zone:ScienceZone={
  replaces,blocks,surface,grade,pavingCuts:[slopeCut,serviceCut,courtCut],openings:[apronCut,hanaCut,opening,parking,loading,lobbyCut,garageCut],
  draw(c){drawHalls(c);drawGround(c)}
}
