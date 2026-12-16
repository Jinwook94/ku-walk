import type { Geography } from '../../geo'
import { campusWorld, campusYaw, plazaBoard } from '../../ku-campus-layout'
import { gateCourtLift } from '../../ku-gate-inner-layout'
import { jayuPoint } from '../../ku-jayu-maru-layout'
import { center } from '../../ku-sci-a-layout'
import { grade, point } from '../../ku-sci-c-layout'

function site([x,z]:[number,number],yaw:number,lift:number,distance=4.2,floor?:number){
  const c=Math.cos(yaw),s=Math.sin(yaw)
  return {x,z,yaw,c,s,floor,view:[x-distance*s,z-distance*c,yaw] as const,
    base:(geo:Geography)=>floor??geo.meshHeight(x,z)+lift}
}

const mainGate=site(campusWorld(plazaBoard.u,plazaBoard.v),campusYaw+Math.PI,gateCourtLift)
export const nobelBoard=site([-658.7,694.85],.76,.19)
// Beside the end of the Jayu Maru steps, facing the open plaza.
export const democracyBoard=site(jayuPoint(16.8,-.6),campusYaw+Math.PI,.15)
// On the road side of the planter, away from the underground entrances.
export const hanaBoard=site(point(-29.5,-5.55),Math.atan2(.515,.857)-Math.PI,0,4.9,grade)
// Between the first two trees on the east walk just inside the gate.
export const scienceGateBoard=site([center(419.25)+6.25,419.25],Math.atan2(1,-.101),.203,5.2)

const outdoorBoards=[nobelBoard,democracyBoard,hanaBoard,scienceGateBoard]
export const boards=[mainGate,...outdoorBoards]

export function nearBoard(x:number,z:number,y:number){
  return boards.some(board=>(x-board.x)**2+(z-board.z)**2<=5.5**2 &&
    (board.floor===undefined||Math.abs(y-board.floor)<2.5))
}

export function boardBlocks(geo:Geography,x:number,z:number,y:number,radius:number,headroom:number){
  // The main gate already checks its own board in campusGateBlocks.
  for(const board of outdoorBoards){
    const dx=x-board.x,dz=z-board.z
    if(Math.abs(dx)>1.5+radius||Math.abs(dz)>1.5+radius)continue
    if(Math.abs(dx*board.c-dz*board.s)>plazaBoard.width/2+radius ||
       Math.abs(dx*board.s+dz*board.c)>.19+radius)continue
    const base=board.base(geo)
    if(y+headroom>base && y<base+2.22)return true
  }
  return false
}
