import { Color } from 'three'
import { Wall } from './gwanak-facades'
import type { GeometryBatch, Normal } from './meshes'
import { kuMediaApproachCenterline, kuMediaEntryNormal, kuMediaEntryPoint, kuMediaPorchFloor,
  kuMediaPorchPiers, kuMediaPorchRail, kuMediaVestibule } from './ku-media-entry-layout'

const stone=new Color('#b0ada0')
const darkStone=new Color('#77746a')
const blueGrey=new Color('#88918f')
const slats=new Color('#454b49')
const channel=new Color('#232725')
const silver=new Color('#a3aba8')
const glass=new Color('#486e6e')
const light=new Color('#ece1c0')
const directory=new Color('#603738')
const tiles=new Color('#92958d')
const scuff=new Color('#676c65')
const down:Normal=[0,-1,0]

export function kuMediaEntryMesh(batch:GeometryBatch,ground:(x:number,z:number)=>number) {
  const level=kuMediaPorchFloor(ground)
  const a=kuMediaEntryPoint(0,0),b=kuMediaEntryPoint(1,0)
  const wall=new Wall(batch,[a[0],level,a[1]],[b[0],level,b[1]],kuMediaEntryNormal,kuMediaVestibule.soffit)
  const {left,right,back,door,doorLeft,doorRight,soffit,interiorCeiling}=kuMediaVestibule
  wall.deck(left,right,.013,back,2.26,tiles,45)
  const slopeOut=ground(...kuMediaEntryPoint(0,4.9))+.075-level
  wall.ramp(left,right,2.26,4.9,.013,slopeOut,tiles)
  wall.deck(left,right,soffit,door,2.02,channel,6,down)
  for(let u=left+.035;u<right;u+=.153) wall.fixture(u,u+.053,soffit-.109,soffit,door,2.02,slats)
  wall.fixture(left-.24,right+.05,soffit-.095,soffit+.19,1.98,2.14,slats)
  for(const {left,right,near,far} of kuMediaPorchPiers) {
    wall.fixture(left,right,-.26,soffit,near,far,stone,21,1)
    for(let y=.58;y<soffit;y+=.67) {
      wall.surface(left,right,y,y+.014,darkStone,far+.002,6)
      wall.surface(left,right,y,y+.014,darkStone,near-.002,6)
    }
  }

  const rail=kuMediaPorchRail
  wall.side(rail.u,-.25,.14,rail.near,rail.far,-1,darkStone,21)
  wall.stairRail(rail.u,rail.near,rail.far,rail.height,rail.height,silver)
  for(let d=rail.near+.08;d<rail.far;d+=.136) {
    wall.fixture(rail.u-.033,rail.u+.029,.125,rail.height,d-.035,d+.035,blueGrey,33)
  }

  wall.surface(left,doorLeft,.085,2.56,glass,door,22,1.85)
  wall.surface(doorRight,right,.085,2.56,glass,door,22,1.85)
  wall.glass(left,right,2.59,soffit-.06,glass,3,door,1.7)
  for(const u of [left,-2.22,doorLeft,doorRight,2.04,right]) {
    wall.fixture(u-.035,u+.035,.015,soffit,door-.083,door+.06,silver)
  }
  for(const y of [1.12,2.55,3.03,3.62]) {
    const rails=y<2.52 ? [[left,doorLeft],[doorRight,right]] : [[left,right]]
    for(const [l,r] of rails) wall.fixture(l,r,y-.021,y+.024,door-.071,door+.055,silver)
  }
  for(const u of [doorLeft-.035,doorRight+.035]) {
    wall.side(u,.13,2.46,door-.93,door-.07,u<0 ? -1 : 1,glass,22,1.69)
    wall.fixture(u-.031,u+.031,.023,2.53,door-.962,door-.916,silver)
    wall.fixture(u-.025,u+.025,.031,.095,door-.952,door,silver)
    wall.fixture(u-.027,u+.027,2.45,2.52,door-.952,door,silver)
    wall.fixture(u-.060,u+.064,1.06,1.26,door-.88,door-.81,silver)
  }
  wall.fixture(doorLeft,doorRight,.014,.029,door-.14,door+.18,silver,33)
  wall.fixture(-2.78,-2.30,.11,1.29,door+.16,door+.40,directory)
  wall.surface(-2.70,-2.37,.78,1.15,stone,door+.411,6)

  wall.deck(left,right,interiorCeiling,back,door,stone,6,down)
  wall.side(left,.014,interiorCeiling,back,door,1,stone,21)
  wall.side(right,.014,interiorCeiling,back,door,-1,stone,21)
  wall.surface(left,right,.014,interiorCeiling,stone,back,21)
  wall.fixture(-2.48,-2.05,.025,interiorCeiling,back+.032,back+.18,darkStone)
  wall.glass(-.95,1.66,.2,2.33,glass,2,back+.016,1.55)
  for(const u of [-.96,.40,1.65]) wall.fixture(u-.024,u+.025,.16,2.4,back+.025,back+.081,silver)
  wall.fixture(-1.03,1.74,2.31,2.4,back+.012,back+.088,silver)
  for(const u of [-1.42,.84]) wall.deck(u-.57,u+.57,interiorCeiling-.02,back+1.07,back+1.20,light,14,down)
  wall.deck(-1.26,1.06,.025,door+.18,door+1.06,scuff,35)
  wall.deck(-.48,.39,.024,.05,.66,scuff,35)
}

export function kuMediaEntryApproach(paint:(outline:[number,number][],lift:number,pigment:Color,kind:number)=>void) {
  const half=1.31
  const points=kuMediaApproachCenterline
  const rim=points.map(([x,z],i)=>{
    const a=points[Math.max(0,i-1)],b=points[Math.min(points.length-1,i+1)]
    const dx=b[0]-a[0],dz=b[1]-a[1],length=Math.hypot(dx,dz)
    const edge=(side:number):[number,number]=>[x+side*dz/length*half,z-side*dx/length*half]
    return [edge(-1),edge(1)] as const
  })
  for(let i=0;i<rim.length-1;i++) paint([rim[i][0],rim[i][1],rim[i+1][1],rim[i+1][0]],.192,tiles,8)
}
