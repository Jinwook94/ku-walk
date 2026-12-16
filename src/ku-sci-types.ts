import type {Building,Bounds,Geography} from './geo'
import type {GeometryBatch} from './meshes'
import type {Color} from 'three'

type Ground=(x:number,z:number)=>number
type Block=(x:number,z:number,y:number,radius:number,headroom:number)=>boolean
export type ScienceCut={bounds:Bounds;planes:[number,number,number][]}
export interface ScienceLayout {
  excludeTree?:(x:number,z:number)=>boolean
  grade?:(x:number,z:number,base:Ground)=>number|undefined
  surface?:(x:number,z:number,previous:number,mode:'walk'|'drive',terrain:Ground)=>number|undefined
  blocks?:Block
  openings?:ScienceCut[]
  // Remove paving without cutting the underlying terrain.
  pavingCuts?:ScienceCut[]
}
export interface ScienceContext {
  geo:Geography
  tile:(x:number,z:number)=>GeometryBatch
  buildingTile?:(x:number,z:number)=>GeometryBatch
  pave:(batch:GeometryBatch,outline:[number,number][],lift:number,tint:Color,kind:number)=>void
}
type Draw=(context:ScienceContext)=>void
export type ScienceZone=ScienceLayout & ({
  replaces:(building:Building)=>boolean
  blocks:Block
  draw:Draw
} | {replaces?:never;draw?:Draw})
