import type { Color } from 'three'
import { Wall } from './gwanak-facades'
import { sportsPoint } from './ku-sports-center-layout'
import type { GeometryBatch, Normal, Vertex } from './meshes'

const up:Normal=[0,1,0]

export const at=(u:number,d:number,y:number):Vertex=>{
  const [x,z]=sportsPoint(u,d)
  return [x,y,z]
}

export function wall(batch:GeometryBatch,u:number,d:number,v:number,f:number,y:number,h:number,side=1) {
  const p=at(u,d,y),q=at(v,f,y),span=Math.hypot(q[0]-p[0],q[2]-p[2])
  return new Wall(batch,p,q,[side*(q[2]-p[2])/span,0,side*(p[0]-q[0])/span],h)
}

export function padSurface(batch:GeometryBatch,a:number,b:number,c:number,d:number,y:number,tint:Color,kind=6,normal=up,style=0) {
  batch.quad(at(a,c,y),at(b,c,y),at(b,d,y),at(a,d,y),tint,normal,kind,style,b-a,d-c)
}
