import {hospital} from './ku-natural-05'
import type {ScienceZone} from './ku-sci-types'
import {blocks,pavingCuts,replaces,surface} from './ku-sci-a-layout'
import {draw} from './ku-sci-a-render'

export const zone:ScienceZone={
  pavingCuts,surface,
  blocks:(...args)=>blocks(...args)||hospital.blocks(...args),
  replaces:b=>replaces(b)||hospital.replaces(b),
  draw:ctx=>{
    draw(ctx)
    hospital.draw(ctx)
  }
}
