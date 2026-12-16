import { Color } from 'three'
import type { Geography } from './geo'
import { cjFrontage, cjFrontagePoint } from './ku-cj-north'
import { drawClippedCrown } from './ku-library-walk'
import { kuCampusBlockPavers } from './ku-street-materials'
import type { GeometryBatch, Normal, Vertex } from './meshes'
import { tube } from './traffic-fixtures'

type Point=[number,number]
type Pave=(outline:Point[],lift:number,pigment:Color,kind:number)=>void

const pavers=new Color('#9b9d9e')
const curb=new Color('#aaa8a3')
const rail=new Color('#3f4445')
const armor=new Color('#939b9c')
const bed=new Color('#695f4d')
const drain=new Color('#414447')
const up:Normal=[0,1,0]
const [dx,dz]=cjFrontage.tangent
const outward:Normal=[dz,0,-dx]

export function drawCjNorthStreet(batch:GeometryBatch,geo:Geography,pave:Pave) {
  const sidewalk=cjFrontage.sidewalk
  const {near,far,edge,back,lift}=sidewalk
  const point=cjFrontagePoint
  const at=(u:number,d:number,h:number):Vertex=>{
    const [x,z]=point(u,d)
    return [x,geo.meshHeight(x,z)+h,z]
  }
  const strip=(a:number,b:number,left:number,right:number,rise:number,pigment:Color,kind:number)=>
    pave([point(a,left),point(b,left),point(b,right),point(a,right)],rise,pigment,kind)
  for(let u=near;u<far;u+=1.05) {
    const end=Math.min(far,u+1.05)
    strip(u,end,edge,back,lift,pavers,kuCampusBlockPavers)
    strip(u,end,edge,edge+.164,lift+.012,curb,21)
    batch.quad(at(u,edge,.077),at(end,edge,.077),at(end,edge,lift+.014),at(u,edge,lift+.014),curb,outward,21)
  }
  for(const u of [11.7,22.4,33.7,44.6,55.5]) {
    batch.quad(at(u,edge-.22,.186),at(u+.44,edge-.22,.186),at(u+.44,edge-.027,.186),at(u,edge-.027,.186),drain,up,6)
    for(let s=u+.021;s<u+.43;s+=.043) {
      batch.quad(at(s,edge-.205,.189),at(s+.012,edge-.205,.189),at(s+.012,edge-.045,.189),
        at(s,edge-.045,.189),armor,up,6)
    }
  }
  const border=cjFrontage.rail
  for(const [begin,end] of border.spans) {
    for(let u=begin;u<end;u+=2.13) {
      const next=Math.min(u+2.13,end)
      tube(batch,at(u,border.depth,lift),at(u,border.depth,lift+.93),.038,rail,.033,8)
      for(const h of [.27,.56,.89]) {
        tube(batch,at(u,border.depth,lift+h),at(next,border.depth,lift+h),.023,rail,.023,7)
      }
    }
    tube(batch,at(end,border.depth,lift),at(end,border.depth,lift+.93),.038,rail,.033,8)
  }
  for(const [a,b] of [[-7.3,11.6],[12.3,21.5],[22.7,32.9],[33.85,45.05],[46.15,54.1]]) {
    strip(a,b,back+.055,back+.97,.16,bed,6)
    for(let u=a+.35;u<b-.28;u+=.92) {
      drawClippedCrown(batch,at(u,back+.46,.32),.55,.24,Math.floor(Math.abs(u)*7))
    }
  }
  for(const [i,u] of [16.9,22.26,29.1,33.26,38.9,45.52,49.15].entries()) {
    drawClippedCrown(batch,at(u,back+.79,1.05),.60,1.05,i+17)
  }
}
