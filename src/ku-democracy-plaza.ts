import { drawWisteria } from './ku-wisteria'
import { kuPlazaRunningBond, kuPlazaBasketweave, kuRoadAsphalt, kuRoadPaint } from './ku-street-materials'
import { studentUnionEndWall } from './ku-student-union-end'
import { isStudentUnionEndSegment, studentUnionBalconyDrop, studentUnionEndCorners, studentUnionRoofRise } from './ku-student-union-end-layout'
import { woodangFacade } from './ku-woodang-hall'
import { studentUnionCrossing } from './ku-student-union-street'
import { studentUnionFront } from './ku-student-union-front'
import { studentUnionEntrance } from './ku-student-union-forecourt'
import { Color } from 'three'
import { Wall } from './gwanak-facades'
import type { GeometryBatch, Normal, Vertex } from './meshes'
import { democracyPlazaStairs, democracyStairFrame, democracyStairTread } from './ku-democracy-plaza-layout'

export const democracyPlazaRing: [number, number][] = [
  [-344.7, 226.8], [-291, 274.1], [-324.8, 312.4], [-378.5, 265.1],
]

const plazaCenter: [number, number] = [-334.8, 269.6]
const redPaver = new Color('#b56c58')
const darkPaver = new Color('#8f5b4f')
const crossingRed = new Color('#ba6964')
const crossingPaint = new Color('#e2e1d7')
const graniteBand = new Color('#aaa9a0')
const glass = new Color('#48616e')
const white = new Color('#d2d3cd')
const darkerWhite = new Color('#acb2af')

type GroundPainter = (polygon: [number, number][], lift: number, pigment: Color, material: number) => void

export function democracyPlazaPaving(ground: GroundPainter) {
  const [a,b,,d] = democracyPlazaRing
  const at = (u: number,v: number): [number,number] => [
    a[0]+(b[0]-a[0])*u+(d[0]-a[0])*v,
    a[1]+(b[1]-a[1])*u+(d[1]-a[1])*v,
  ]
  const rect = (u0: number,v0: number,u1: number,v1: number) =>
    [at(u0,v0),at(u1,v0),at(u1,v1),at(u0,v1)]
  // In the leafless February 2024 panorama (H4wgoQcVuohyvV6lyL2haw)
  // the darker basketweave continues across both axes under the seats.
  // Trim the corners of all four fields, leaving an uninterrupted crossing.
  ground(democracyPlazaRing,.088,darkPaver,kuPlazaBasketweave)
  for (const [u0,u1] of [[.02,.462],[.529,.98]] as const) {
    for (const [v0,v1] of [[.022,.466],[.536,.976]] as const) {
      ground(rect(u0,v0,u1,v1),.096,graniteBand,8)
      ground(rect(u0+.002,v0+.0028,u1-.002,v1-.0028),.101,redPaver,kuPlazaRunningBond)
    }
  }
}

// The three crossing axes follow the marked OSM paths at the plaza's east corner.
const plazaCrossings = [
  { from: [-287.2, 273.9], to: [-281.5, 266.6], bars: 8, width: 3.1 },
  { from: [-287.2, 273.9], to: [-281.3, 279.9], bars: 6, width: 2.86 },
  { from: [-281.3, 279.9], to: [-278.6, 267.9], bars: 11, width: 3.8 },
] as const

export function democracyPlazaCrossings(ground: GroundPainter) {
  studentUnionCrossing(ground)
  const redJunction: [number,number][] = [
    [-292.9, 268.2], [-284.8, 263.1], [-275.0, 265.5], [-272.2, 271.2],
    [-271.8,278.4],[-276.3,282.7],[-284.6,281.5],
  ]
  ground(redJunction,.185,crossingRed,kuRoadAsphalt)
  // The path vectors describe pedestrian travel. Each painted bar spans
  // the path transversely, with clear corners between adjacent crossings.
  for (const {from,to,bars,width} of plazaCrossings) {
    const length=Math.hypot(to[0]-from[0],to[1]-from[1])
    const dx=(to[0]-from[0])/length,dz=(to[1]-from[1])/length
    const point=(u:number,v:number):[number,number]=>[
      from[0]+dx*u-dz*v,from[1]+dz*u+dx*v,
    ]
    const stride=.705
    for(let i=0;i<bars;i++) {
      const mid=length*.5+(i-(bars-1)*.5)*stride
      const a=mid-.175,b=mid+.175,w=width*.5
      ground([point(a,-w),point(b,-w),point(b,w),point(a,w)],.208,crossingPaint,kuRoadPaint)
    }
  }
}

export function democracyPlazaSteps(batch: GeometryBatch, ground: (x: number, z: number) => number) {
  drawWisteria(batch,ground)
  const treadStone = new Color('#a9a9a3')
  const riserStone = new Color('#94948d')
  for (const flight of democracyPlazaStairs) {
    const { dx, dz } = democracyStairFrame(flight)
    let lastHeight: number | undefined
    for (let step = 0; step < flight.treads; step++) {
      const { corners, height } = democracyStairTread(flight, step, ground)
      const at = ([x,z]: readonly [number,number], y: number): Vertex => [x,y,z]
      const [a,b,c,d] = corners
      batch.quad(at(a,height),at(b,height),at(c,height),at(d,height),treadStone,[0,1,0],8)
      const low = lastHeight === undefined ? Math.min(ground(...a),ground(...b)) : Math.min(lastHeight,height)
      const high = lastHeight === undefined ? height : Math.max(lastHeight,height)
      const direction = lastHeight === undefined || height>lastHeight ? -1 : 1
      batch.quad(at(a,low),at(b,low),at(b,high),at(a,high),riserStone,[direction*dx,0,direction*dz],20)
      batch.quad(at(d,ground(...d)-.04),at(a,ground(...a)-.04),at(a,height),at(d,height),riserStone,[dz,0,-dx],20)
      batch.quad(at(b,ground(...b)-.04),at(c,ground(...c)-.04),at(c,height),at(b,height),riserStone,[-dz,0,dx],20)
      if (step === flight.treads-1) {
        batch.quad(at(c,ground(...c)-.04),at(d,ground(...d)-.04),at(d,height),at(c,height),riserStone,[dx,0,dz],20)
      }
      lastHeight = height
    }
  }
}

export function isDemocracyPlazaBuilding(name: string) {
  return name === '한투스퀘어' || name === '학생회관' || name === '우당교양관'
}

function studentUnionRear(wall:Wall,colonnade:boolean) {
  const {width,height}=wall
  const upper=height-studentUnionRoofRise,balcony=upper-studentUnionBalconyDrop
  wall.surface(0,width,0,colonnade?balcony:upper,white,0,21)
  wall.panel(0,width,upper-.21,upper+.035,darkerWhite,.14)
  if(width<2.4) return
  const count=Math.max(1,Math.round(width/3.5)),bay=width/count
  const rise=(colonnade ? balcony : upper-1.8)/4
  for(let i=0;i<count;i++) {
    const u=i*bay,l=u+bay*.15,r=u+bay*.85
    for(let level=0;level<4;level++) {
      const bottom=rise*level+.51,top=rise*(level+1)-.31
      wall.surface(l-.07,r+.07,bottom,top+.06,darkerWhite,.047,21)
      wall.glass(l,r,bottom+.05,top,glass,2,.07,1.7)
    }
    wall.glass(l,r,upper-1.43,upper-.27,glass,1,.07,1.7)
    if(colonnade) {
      const spring=balcony-1.41,half=Math.min(bay-.28,2.95)*.5
      const arch=(t:number):[number,number]=>[u+bay*.5+t*half,spring+Math.sqrt(1-t*t)*.93]
      for(let step=0;step<8;step++) {
        const a=arch(step*.25-1),b=arch((step+1)*.25-1)
        wall.face([a,b,[b[0],balcony-.20],[a[0],balcony-.20]],.53,white,21)
      }
      wall.panel(u-.05,u+.26,.02,spring,white,.53,21)
    }
  }
}

export function democracyPlazaBuildingWall(
  batch: GeometryBatch, name: string, start: Vertex, end: Vertex, normal: Normal, top: number, signOffset: number, glazing?:GeometryBatch,
) {
  const midX = (start[0] + end[0]) * .5
  const midZ = (start[2] + end[2]) * .5
  const plazaFace = normal[0] * (plazaCenter[0] - midX) + normal[2] * (plazaCenter[1] - midZ) > 12
  if (name === '우당교양관') {
    woodangFacade(batch,start,end,normal,top,plazaFace)
    return
  }
  if (isStudentUnionEndSegment(start[0],start[2],end[0],end[2])) {
    const [x,z]=studentUnionEndCorners[0]
    if (Math.hypot(start[0]-x,start[2]-z)<.065 || Math.hypot(end[0]-x,end[2]-z)<.065) {
      studentUnionEndWall(batch,start[1],top)
    }
    return
  }
  const wall = new Wall(batch,start,end,normal,top-start[1])
  const x = studentUnionEntrance[0] - start[0]
  const z = studentUnionEntrance[1] - start[2]
  const onFront = plazaFace && Math.abs(x*normal[0]+z*normal[2])<2.2
  const entry = onFront ? (x*(end[0]-start[0])+z*(end[2]-start[2]))/wall.width : -Infinity
  if(onFront) {
    // The footprint splits at the right lobby pier. Build all bays in a
    // common frame once, anchored to the walkable lobby opening.
    if(entry>=0 && entry<wall.width) studentUnionFront(batch,glazing,start[1],top,signOffset)
    return
  }
  studentUnionRear(wall,normal[0]>.45 && normal[2]<-.5)
}
