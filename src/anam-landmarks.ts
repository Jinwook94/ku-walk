import { Color } from 'three'
import type { Geography } from './geo'
import type { GeometryBatch, Normal, Vertex } from './meshes'
import { hwajeongPlaza, hwajeongStairLevels, hwajeongStairPoint, hwajeongStairs } from './anam-gym-layout'
import { Wall } from './gwanak-facades'

export const hwajeongGym = '화정체육관'
export const hwajeongStone = new Color('#d8d5c0')


const greenGlass = new Color('#739c8d')
const paleAluminum = new Color('#c9d0c2')
export function gymWall(wall:Wall,belowGrade:number) {
  const {width,height,normal} = wall
  const stone=hwajeongStone
  wall.surface(0,width,belowGrade,height,stone,0,21,.75)
  if(width<2)return

  // The public plaza is below the glazed south-east front; the rounded auditorium
  // faces the wooded slope on the opposite side. Reference: KU's exterior photo.
  const facingPlaza = normal[0]*.60+normal[2]*.80 > .68
  const top = height-(facingPlaza ? 1.15 : .52)
  const bays = Math.max(1,Math.round(width/(facingPlaza ? 1.55 : 3.4)))
  const stride = width/bays
  for (let bay=0;bay<bays;bay++) {
    const left = bay*stride+(facingPlaza ? .045 : .5)
    const right = (bay+1)*stride-(facingPlaza ? .045 : .5)
    if (facingPlaza) {
      wall.surface(left,right,.28,top,greenGlass,.052,6)
    } else {
      for (const sill of [1.45,4.42,7.45]) {
        wall.surface(left,right,sill,Math.min(top,sill+1.62),greenGlass,.052,6)
      }
    }
  }
  if (facingPlaza) {
    for (let rail=.32;rail<top;rail+=1.15) {
      wall.surface(0,width,rail,rail+.055,paleAluminum,.064,6)
    }
    // A single canopy is drawn over the vestibule. Repeating an overhang
    // on the short segments of the curved wall left gaps between each bay.
  }
  wall.surface(0,width,top,top+.25,paleAluminum,.07,6)
}

export function hwajeongForecourt(batch:GeometryBatch,geo:Geography,surface:(outline:[number,number][],lift:number,tint:Color,kind:number)=>void) {
  const tile = new Color('#b6ada0')
  const bands = new Color('#89847a')
  const stone = new Color('#c4c0ae')
  const ring = hwajeongPlaza
  const outline = Array.from({length:ring.length/2},(_,i):[number,number]=>[ring[i*2],ring[i*2+1]])
  surface(outline,.093,tile,8)
  surface([[-870.0,-267.8],[-834.0,-237.6],[-835.0,-236.2],[-872.0,-266.0]],.105,bands,8)

  const {upper,tread,rise} = hwajeongStairLevels((x,z)=>geo.meshHeight(x,z))
  const half = hwajeongStairs.width/2
  const point = (across:number,down:number,y:number):Vertex => {
    const [x,z] = hwajeongStairPoint(across,down)
    return [x,y,z]
  }
  const [x1,z1] = hwajeongStairPoint(0,1)
  const [x0,z0] = hwajeongStairPoint(0,0)
  const forward: Normal = [x1-x0,0,z1-z0]
  for (let step=0;step<hwajeongStairs.steps;step++) {
    const near = step*tread, far = near+tread
    const y = upper-(step+1)*rise
    batch.quad(point(-half,near,y),point(half,near,y),point(half,far,y),point(-half,far,y),stone,[0,1,0],8,0)
    batch.quad(point(half,near,y),point(-half,near,y),point(-half,near,y+rise),point(half,near,y+rise),bands,forward,6)
  }
}
