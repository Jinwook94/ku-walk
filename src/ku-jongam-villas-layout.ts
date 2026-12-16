import type { Building } from './geo'
import { bukaksan31Point } from './ku-bukaksan-31-crossing-layout'

export const jongamVillas=[
  {name:'중앙하이츠종암빌라 A동',east:-33.55,north:-7.18,width:28.04,depth:11.54,
    floor:23.99,height:6.69,doors:[1.63,5.63,10.29,14.43,18.79,23.13,26.97],fence:3.26},
  {name:'중앙하이츠종암빌라 B동',east:-76.16,north:-7.67,width:33.92,depth:13.99,
    floor:24.83,height:6.62,doors:[1.74,6.71,11.54,16.26,21.02,26.13,31.07],fence:3.58},
] as const

export type JongamVilla=typeof jongamVillas[number]

export function villaPoint(villa:JongamVilla,u:number,d=0):[number,number] {
  return bukaksan31Point(villa.east+u,villa.north-d)
}

export const jongamVillaBuildings:Building[]=jongamVillas.map(villa=>[
  villa.height,2,0,0,villa.name,[[
    ...villaPoint(villa,0),...villaPoint(villa,villa.width),...villaPoint(villa,villa.width,villa.depth),...villaPoint(villa,0,villa.depth),
  ]],
])

const oldRoofs=[
  [-52.9,-377.1,-28.5,-383.5,-30.6,-391.6,-55,-385.2],
  [-67.5,-380.5,-93.4,-373.2,-91.5,-366.7,-65.6,-374.1],
]
export function isJongamVillaRoof([height,,,,name,[ring]]:Building) {
  return height===13.3 && !name && oldRoofs.some(outline=>
    ring.length===outline.length && ring.every((value,i)=>value===outline[i]))
}

function coordinates(villa:JongamVilla,x:number,z:number) {
  const [x0,z0]=villaPoint(villa,0),dx=x-x0,dz=z-z0
  return [dx*.9604-dz*.2786,dx*.2786+dz*.9604] as const
}

export const villaGateHalf=.63
export const villaFenceThickness=.23
export const villaEndFence=[
  {left:-.11,right:.16,near:-3.24,far:.18},
  {left:28.79,right:29.01,near:-3.62,far:11.88},
] as const

export function villaStreetObstruction(x:number,z:number,y:number,radius:number,ground:(x:number,z:number)=>number) {
  if(x< -105 || x> -25 || z< -403 || z> -351) return false
  for(const villa of jongamVillas) {
    const [u,d]=coordinates(villa,x,z),road=ground(x,z)
    if(y>road+1.86 || y<road-.67) continue
    if(u+radius>=0 && u-radius<=villa.width && Math.abs(d+villa.fence)<radius+villaFenceThickness*.70 &&
      !villa.doors.some(door=>Math.abs(u-door)+radius<villaGateHalf)) return true
    if(villa===jongamVillas[0] && villaEndFence.some(box=>
      u+radius>box.left && u-radius<box.right && d+radius>box.near && d-radius<box.far)) return true
    if(villa===jongamVillas[1] && Math.abs(u-villa.width-.12)<radius+.095 && d+radius> -villa.fence && d-radius<.37) return true
  }
  return false
}

export function villaPorchHeight(x:number,z:number,ground:(x:number,z:number)=>number) {
  if(x< -105 || x> -25 || z< -403 || z> -351) return
  for(const villa of jongamVillas) {
    const [u,d]=coordinates(villa,x,z)
    if(u<0 || u>villa.width || d< -villa.fence-.36 || d>.025) continue
    const gate=villa.doors.some(door=>Math.abs(u-door)<villaGateHalf+.045)
    const court=villa.floor-.44
    if(d< -villa.fence+.68) {
      if(!gate) return
      const street=ground(...villaPoint(villa,u,-villa.fence-.36))+.08
      const step=Math.max(0,Math.min(4,Math.floor((d+villa.fence+.36)/.235)))
      return street+(court-street)*step/4
    }
    if(d>-.55 && gate) return d>-.275?villa.floor:villa.floor-.22
    return court
  }
}

export const jongamVillasAVista=[...bukaksan31Point(8.88,-.30),-1.03] as const
export const jongamVillasBVista=[...bukaksan31Point(-31.27,.50),-1.01] as const
export const jongamVillasAGate=[...villaPoint(jongamVillas[0],18.79,-7.14),.282] as const
