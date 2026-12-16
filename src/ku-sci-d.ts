import {drawStreet,drawLab,courtside} from './ku-sci-d-street'
import type {ScienceZone} from './ku-sci-types'
import {blocks,courts,cut,replaces,surface} from './ku-sci-d-layout'
import {drawCourt} from './ku-sci-d-ground'
import {drawBuildings} from './ku-sci-d-buildings'

export const zone:ScienceZone={
  replaces,blocks,surface,openings:courts.map(([a,b,c,d])=>cut(a,b,c,d)),
  draw(ctx){drawCourt(ctx);drawBuildings({...ctx,tile:ctx.buildingTile??ctx.tile});drawStreet(ctx);drawLab(ctx);courtside(ctx)}
}
