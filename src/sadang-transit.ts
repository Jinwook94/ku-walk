import { Color } from 'three'
import type { Geography } from './geo'
import type { GeometryBatch, Normal, Vertex } from './meshes'

type GroundPoint = [x: number,z: number]
type LaySurface = (outline: GroundPoint[],height: number,pigment: Color,kind: number) => void
const asphalt = new Color('#585b5e')
const curb = new Color('#b1b0a7')
const paver = new Color('#8c8c82')
const roadPaint = new Color('#dedcd0')
const signFrame = new Color('#262e2f')
const busBlue = new Color('#3588b5')
const tactile = new Color('#d5a543')
const metal = new Color('#323839')
const glazing = new Color('#627775')
const wood = new Color('#675647')
const steel = new Color('#757c78')
const stone = new Color('#77796b')
const railStripe = new Color('#d4a048')
const light = new Color('#e5e8d7')
const up: Normal = [0,1,0]

// Platform edges and fence from OSM ways 1495774872 and 1495774874.
const platformEast: GroundPoint[] = [[1631.05,285.82],[1635.90,309.50],[1643.81,333.65]]
const platformWest: GroundPoint[] = [[1626.91,286.70],[1633.27,311.97],[1640.09,334.97]]
const fenceTail: GroundPoint[] = [[1652.17,362.36],[1657.73,377.42],[1654.14,378.13],[1642.14,341.90]]
export const sadangNorthboundLane: GroundPoint[] = [
  [1614.19,238.08],[1623.10,281.64],[1625.10,291.61],[1627.79,304.43],
  [1628.92,309.54],[1639.22,342.03],[1669.38,422.23],
]
const southboundBus: GroundPoint[] = [
  [1607.46,241.67],[1611.41,262.94],[1614.23,273.68],[1617.03,282.74],
  [1633.76,344.16],[1672.07,447.89],
]
const shelterBays = [[291.6,8.7],[302,8.7],[322.2,8.7]] as const

function positionOn(points: GroundPoint[], z: number): GroundPoint {
  const high = points.findIndex(point => point[1] >= z)
  if (high <= 0) return points[high === 0 ? 0 : points.length-1]
  const a = points[high-1], b = points[high]
  const t = (z-a[1])/(b[1]-a[1])
  return [a[0]+(b[0]-a[0])*t,z]
}

function centerAt(z: number): GroundPoint {
  const a = positionOn(platformEast,z), b = positionOn(platformWest,z)
  return [(a[0]+b[0])*.5,z]
}

function shelterAxis(z: number, length: number) {
  const a = centerAt(z), b = centerAt(z+length)
  const gap = Math.hypot(b[0]-a[0],b[1]-a[1])
  return {a,dx:(b[0]-a[0])/gap,dz:(b[1]-a[1])/gap}
}

export function sadangStopPanels(geo: Geography) {
  return shelterBays.map(([z,length]) => {
    const {a,dx,dz} = shelterAxis(z,length)
    const corner = (distance: number,height: number): Vertex => {
      const x = a[0]+dx*distance+dz*1.236, zz = a[1]+dz*distance-dx*1.236
      return [x,geo.meshHeight(x,zz)+height,zz]
    }
    return [corner(5.84,2.659),corner(2.86,2.659),corner(2.86,2.991),corner(5.84,2.991)]
  })
}

export function sadangBusStop(batch: GeometryBatch,geo: Geography,lay: LaySurface) {
  const at = (point: GroundPoint,y: number): Vertex => [point[0],geo.meshHeight(...point)+y,point[1]]
  const bend = (points: GroundPoint[], i: number,side: number): GroundPoint => {
    const p = points[i], a = points[Math.max(0,i-1)], b = points[Math.min(points.length-1,i+1)]
    const span = Math.hypot(b[0]-a[0],b[1]-a[1])
    return [p[0]+(b[1]-a[1])/span*side,p[1]-(b[0]-a[0])/span*side]
  }
  const ribbon = (points: GroundPoint[],left: number,right: number,y: number,color: Color,kind: number) => {
    for (let i = 0; i < points.length-1; i++) {
      lay([bend(points,i,left),bend(points,i+1,left),bend(points,i+1,right),bend(points,i,right)],y,color,kind)
    }
  }
  const wall = (a: GroundPoint,b: GroundPoint,low: number,high: number,color: Color,kind = 6) => {
    const span = Math.hypot(b[0]-a[0],b[1]-a[1])
    batch.quad(at(a,low),at(b,low),at(b,high),at(a,high),color,[(b[1]-a[1])/span,0,(a[0]-b[0])/span],kind)
  }
  const sides = (edge: GroundPoint[],low: number,high: number,color: Color) => {
    for (let i = 0; i < edge.length-1; i++) wall(edge[i],edge[i+1],low,high,color)
  }
  for (const [way,side] of [[sadangNorthboundLane,-1],[southboundBus,1]] as const) {
    ribbon(way,-1.88,1.88,.160,asphalt,4)
    // Leave the end crossing clear of the blue lane boundary.
    ribbon(way.filter(p => p[1] >= 287),1.85*side-.065,1.85*side+.065,.202,busBlue,5)
  }
  const edge = [...platformEast,...platformWest.slice().reverse(),platformEast[0]]
  for (let i = 0; i < platformEast.length-1; i++) {
    lay([platformEast[i],platformEast[i+1],platformWest[i+1],platformWest[i]],.283,paver,8)
  }
  sides(edge,.11,.283,curb)
  ribbon(platformWest,.40,.70,.296,tactile,9)
  ribbon(platformEast,-.53,-.24,.296,tactile,9)

  // The June 2026 crossing connects the center of the south island to Exit 3's side.
  const crossingAt = positionOn(platformEast,317)
  const fx = .948, fz = -.318
  const onCrossing = (t: number,s: number): GroundPoint =>
    [crossingAt[0]+fx*t-fz*s,crossingAt[1]+fz*t+fx*s]
  const strip = (from: number,to: number,l: number,r: number,y: number,color: Color,kind: number) =>
    lay([onCrossing(from,l),onCrossing(to,l),onCrossing(to,r),onCrossing(from,r)],y,color,kind)
  strip(.02,16.5,-2.18,2.18,.183,asphalt,4)
  for (let t = .26; t < 15.7; t += .90) strip(t,t+.47,-2.03,2.03,.226,roadPaint,5)
  strip(-.55,-.14,-2.03,2.03,.304,tactile,9)
  strip(16.10,16.57,-2.03,2.03,.262,tactile,9)

  const shelter = (z: number,length: number) => {
    const {a,dx,dz} = shelterAxis(z,length)
    const p = (u: number,v: number,h: number): Vertex =>
      at([a[0]+dx*v+dz*u,a[1]+dz*v-dx*u],h+.283)
    const across: Normal = [dz,0,-dx], along: Normal = [dx,0,dz]
    const bar = (l: number,r: number,n: number,f: number,low: number,high: number,tint: Color) => {
      batch.quad(p(l,n,low),p(r,n,low),p(r,n,high),p(l,n,high),tint,along,6)
      batch.quad(p(r,f,low),p(l,f,low),p(l,f,high),p(r,f,high),tint,along,6)
      batch.quad(p(l,f,low),p(l,n,low),p(l,n,high),p(l,f,high),tint,across,6)
      batch.quad(p(r,n,low),p(r,f,low),p(r,f,high),p(r,n,high),tint,across,6)
      batch.quad(p(l,n,high),p(r,n,high),p(r,f,high),p(l,f,high),tint,up,6)
    }
    bar(-1.28,1.22,0,length,2.72,2.83,metal)
    bar(1.207,1.229,2.85,5.85,2.367,2.721,signFrame)
    for (let v = .23; v < length-.05; v += .64) {
      bar(-1.16,1.08,v,Math.min(length,v+.49),2.696,2.724,wood)
    }
    for (const v of [.22,length*.51,length-.22]) {
      bar(.92,1.06,v-.065,v+.065,0,2.74,metal)
      bar(-1.22,1.03,v-.043,v+.043,2.64,2.73,steel)
    }
    batch.quad(p(1.013,.23,.29),p(1.013,length-.24,.29),
      p(1.013,length-.24,2.57),p(1.013,.23,2.57),glazing,across,13)
    bar(.37,1.01,1.05,length-.54,.41,.51,wood)
    for (const v of [1.22,length-.72]) bar(.44,.93,v-.087,v+.087,.01,.42,metal)
    bar(.77,1.03,length*.54,length*.54+1.05,1.17,2.24,metal)
    batch.quad(p(.742,length*.54+.10,1.27),p(.742,length*.54+.94,1.27),
      p(.742,length*.54+.94,2.14),p(.742,length*.54+.10,2.14),light,across,5)
  }
  for (const [z,length] of shelterBays) shelter(z,length)
  // Passenger rail on the road side, interrupted at the two crossings.
  const fence = (path: GroundPoint[]) => {
    for (let i = 0; i < path.length-1; i++) {
      const a = path[i], b = path[i+1]
      const length = Math.hypot(b[0]-a[0],b[1]-a[1])
      for (const y of [.67,1.16]) wall(a,b,y,y+.043,metal)
      for (let t = .6; t < length; t += 1.95) {
        const p: GroundPoint = [a[0]+(b[0]-a[0])*t/length,a[1]+(b[1]-a[1])*t/length]
        wall(p,[p[0]+.075,p[1]+.05],.283,1.28,metal)
        wall(p,[p[0]+.075,p[1]+.05],.76,.84,railStripe)
      }
    }
  }
  fence([platformEast[0],platformEast[1],positionOn(platformEast,314.7)])
  fence([positionOn(platformEast,319.3),platformEast[2],...fenceTail])

  // The west side retaining wall and its sound barrier are observed in the city photos.
  const westSide: GroundPoint[] = [[1598.2,266],[1603.6,294],[1610.8,328],[1619.3,354]]
  for (let i = 0; i < westSide.length-1; i++) {
    const a = westSide[i], b = westSide[i+1]
    wall(b,a,.04,.78,stone,20)
    wall(b,a,.78,2.35,steel)
    wall(b,a,2.35,4.25,glazing,13)
    for (let h = .88; h < 4.2; h += .29) wall(b,a,h,h+.029,steel)
    const span = Math.hypot(b[0]-a[0],b[1]-a[1])
    for (let t = 0; t < span; t += 2.45) {
      const x = a[0]+(b[0]-a[0])*t/span, z = a[1]+(b[1]-a[1])*t/span
      wall([x+.15,z+.033],[x+.15,z-.07],.75,4.34,wood)
    }
  }
}
