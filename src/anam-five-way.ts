import { Color } from 'three'
import type { Geography } from './geo'
import type { GeometryBatch } from './meshes'

type Ground = [number, number]
type Surface = (outline:Ground[],lift:number,tint:Color,kind:number)=>void
type Box = (x:number,y:number,z:number,w:number,h:number,d:number,tint:Color)=>void

export const anamFiveWayCenter = [-532.9,780.6] as const

// Mapped island outlines at the Anam-ro junction. The walk and planting were
// positioned against the July and September 2026 street panoramas.
const islands: Ground[][] = [
  [[-556.4,766.5],[-558.9,771.2],[-559.1,776.7],[-558.4,781.3],[-556.8,782.8],[-552,783.7],
    [-547.6,780.9],[-535.9,767.2],[-535.2,764.1],[-535.2,754.4],[-536.2,752.9],[-540.6,752.8],[-548,758.8]],
  [[-521.8,785.8],[-524.1,789.4],[-524.9,791.4],[-524.5,794.3],[-522,798.8],[-519.1,801.9],[-515.9,802.1],
    [-506.3,795.6],[-502.8,791.2],[-499.3,782.8],[-499.9,777.1],[-500.8,773.8],[-502.6,766.3],[-504.8,765.6]],
]
export const anamIslandPines = [
  [-551,765.5,9.4],[-552.9,771.7,12.3],[-555.7,775.2,9.9],[-549.7,777,11.1],
  [-545.3,773.8,12.6],[-542.7,769.5,10.7],[-539,766,9.7],[-538.4,757.5,8.6],
  [-518.5,787.1,10.5],[-521.5,794.2,12.5],[-517.5,798.1,9.2],[-514.4,793.6,11.5],
  [-510,789.2,10.9],[-508.9,784.5,12.2],[-503.6,779.8,9.8],[-505.8,775.5,8.5],
] as const

const curb = new Color('#aaa79a')
const soil = new Color('#62674a')
const brickWalk = new Color('#aa7763')
const granite = new Color('#b1aaa0')
const shrub = new Color('#486238')
const yellow = new Color('#e7b738')
const red = new Color('#a53735')
const ivory = new Color('#dddcd0')
const steel = new Color('#525752')

const monument = [-540.8,748.4] as const

export function anamFiveWayBlocks(x:number,z:number,radius:number) {
  return Math.abs(x-monument[0])<.9+radius && Math.abs(z-monument[1])<.27+radius ||
    anamIslandPines.some(([px,pz])=>Math.hypot(x-px,z-pz)<.19+radius)
}

function ribbon(points:Ground[],halfWidth:number,draw:Surface,lift:number,tint:Color,kind:number) {
  for (let i=1;i<points.length;i++) {
    const a=points[i-1],b=points[i]
    const dx=b[0]-a[0],dz=b[1]-a[1],length=Math.hypot(dx,dz)
    const nx=-dz/length*halfWidth,nz=dx/length*halfWidth
    draw([[a[0]+nx,a[1]+nz],[b[0]+nx,b[1]+nz],[b[0]-nx,b[1]-nz],[a[0]-nx,a[1]-nz]],lift,tint,kind)
  }
}

export function anamFiveWay(batch:GeometryBatch,geo:Geography,surface:Surface,box:Box) {
  const draw:Surface = (outline,lift,tint,kind) => {
    const area=outline.reduce((sum,[x,z],i)=>{
      const [qx,qz]=outline[(i+1)%outline.length]
      return sum+x*qz-z*qx
    },0)
    surface(area>0 ? outline.reverse() : outline,lift,tint,kind)
  }
  for (const ring of islands) {
    draw(ring,.24,soil,0)
    for (let i=0;i<ring.length;i++) {
      const [x,z]=ring[i], [qx,qz]=ring[(i+1)%ring.length]
      const dx=qx-x,dz=qz-z,length=Math.hypot(dx,dz)
      const nx=-dz/length,nz=dx/length
      ribbon([[x-nx*.14,z-nz*.14],[qx-nx*.14,qz-nz*.14]],.17,draw,.27,curb,8)
      const a=geo.meshHeight(x,z),b=geo.meshHeight(qx,qz)
      batch.quad([x,a+.061,z],[qx,b+.061,qz],[qx,b+.267,qz],[x,a+.267,z],curb,[nx,0,nz],8)
    }
  }
  const walks:Ground[][] = [
    [[-546.8,752.6],[-541.3,762.8],[-548,768.4],[-554.6,774.3],[-557.4,789.2]],
    [[-518.5,781.1],[-515.7,783.9],[-510.8,788.7],[-514.9,797.7],[-517,799.6]],
  ]
  for (const path of walks) {
    ribbon(path,.86,draw,.28,brickWalk,8)
    for (const side of [-1,1]) ribbon(path.map(([x,z])=>[x+side*.79,z]),.048,draw,.287,granite,8)
  }
  for (const [i,[x,z]] of anamIslandPines.entries()) {
    const y=geo.meshHeight(x,z)
    box(x,y+.36,z,.24,.52,.24,steel)
    const direction = i%2 ? -1 : 1
    const centerX = x + direction*(1.09+i%3*.18)
    const centerZ = z+.7
    const foliage = Array.from({length:9},(_,j):Ground=>{
      const heading=j*Math.PI*2/9
      const spread=.65+(i+j)%3*.17
      return [centerX+Math.cos(heading)*spread,centerZ+Math.sin(heading)*spread*.68]
    })
    draw(foliage,.261,shrub,0)
  }
  const edge = [[-545.9,749.1],[-543.7,745.8],[-538.3,743.8],[-536.9,748.7],[-541.5,752.7],[-545.3,752.6]] satisfies Ground[]
  draw(edge,.214,granite,8)
  ribbon([[-544.8,749.2],[-542.2,748.4],[-538.6,746.7]],.09,draw,.231,yellow,9)

  for (let i=0;i<7;i++) {
    const x = -528.5+i*.69, z = 778.4-i*.93
    draw([[x,z],[x+.09,z],[x+1.26,z+.73],[x+1.17,z+.73]],.208,yellow,5)
  }

  const [x,z]=monument
  const y=geo.meshHeight(x,z)+.22
  box(x,y+.09,z,1.85,.18,.52,granite)
  for (const [dx,tint] of [[-.69,red],[.69,red],[-.50,ivory],[.50,ivory]] as const) {
    box(x+dx,y+1.27,z,.13,2.42,.17,tint)
  }
  box(x,y+2.49,z,1.51,.13,.17,red)
  box(x,y+2.33,z,1.13,.10,.13,ivory)
}
