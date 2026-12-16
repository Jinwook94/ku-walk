import type { Bounds } from './geo'

export type JongamAlleyHome = 'orange-brick' | 'red-brick' | 'dark-stone'

export function jongamAlleyHome(name:string,[left,north,right,south]:Bounds):JongamAlleyHome|undefined {
  if (name==='아이앤하우스') return 'dark-stone'
  if (name) return
  if (Math.abs(left+216.7)<.12 && Math.abs(north+242.2)<.12 && Math.abs(right+202.4)<.12 && Math.abs(south+221.3)<.12) {
    return 'orange-brick'
  }
  if (Math.abs(left+200.9)<.12 && Math.abs(north+227.5)<.12 && Math.abs(right+185)<.12 && Math.abs(south+210.9)<.12) {
    return 'red-brick'
  }
}

export const jongamRedBrickHeight = 6.62

export const jongamAlleyWall = {
  start:[-214.32,-211.50],
  end:[-195.23,-205.03],
  cap:1.87,
} as const

export const jongamAlleyUtility = {station:3.52,depth:-.36}
export const jongamAlleyFenceLength = 8

export function jongamAlleyFencePoint(station:number):[number,number] {
  return [-216.18-.08*station,-215.34-station]
}

const dx=jongamAlleyWall.end[0]-jongamAlleyWall.start[0]
const dz=jongamAlleyWall.end[1]-jongamAlleyWall.start[1]
export const jongamAlleyWallLength=Math.hypot(dx,dz)
const tx=dx/jongamAlleyWallLength,tz=dz/jongamAlleyWallLength
export const jongamAlleyWallNormal:[number,0,number]=[tz,0,-tx]

export function jongamAlleyWallPoint(station:number,depth=0):[number,number] {
  return [jongamAlleyWall.start[0]+tx*station-tz*depth,jongamAlleyWall.start[1]+tz*station+tx*depth]
}

export function jongamAlleyWallBlocks(x:number,z:number,y:number,radius:number,terrain:(x:number,z:number)=>number) {
  if (z>=-215.34-jongamAlleyFenceLength-radius && z<=-215.34+radius) {
    const [edge]=jongamAlleyFencePoint(-215.34-z)
    if (Math.abs(x-edge)<radius+.13) {
      const floor=terrain(edge,z)
      if (y>=floor-.28 && y<floor+1.74) return true
    }
  }
  const dx=x-jongamAlleyWall.start[0],dz=z-jongamAlleyWall.start[1]
  const station=dx*tx+dz*tz,depth=dz*tx-dx*tz
  if (Math.hypot(station-jongamAlleyUtility.station,depth-jongamAlleyUtility.depth)<radius+.13) {
    const floor=terrain(...jongamAlleyWallPoint(station,depth))
    if (y>floor-.24 && y<floor+8.8) return true
  }
  return false
}

export const jongamAlleyTrees = [
  [-200.6,-211.65,5.55,'느티나무'],[-211.6,-218.51,4.8,'소나무'],[-218.9,-222.6,6.5,'소나무'],
  [-211.1,-202.8,7.0,'느티나무'],[-206.2,-198.8,7.55,'느티나무'],[-197.0,-198.9,6.78,'소나무'],
] as const
