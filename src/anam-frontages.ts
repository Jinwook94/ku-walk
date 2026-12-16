import { Color } from 'three'
import { Wall } from './gwanak-facades'
import type { GeometryBatch, Normal, Vertex } from './meshes'

export const dormHillBrick = '개운사길 기숙사 언덕 맞은편'

const metal = new Color('#c2c1b2')
const window = new Color('#748f8e')
const frame = new Color('#4e6461')
const brick = new Color('#8d5546')
const render = new Color('#afa89a')

export function anamBuildingFront(batch:GeometryBatch,start:Vertex,end:Vertex,normal:Normal,
 roof:number,belowGround:number) {
  const wall = new Wall(batch,start,end,normal,roof-start[1])
  const {width,height} = wall
  wall.surface(0,width,belowGround,height,brick,0,21,8)
  const levels = 4
  const storey = height/levels
  const panels = Math.max(1,Math.round(width/3.15))
  const stride = width/panels
  for (let floor=0;floor<levels;floor++) for (let bay=0;bay<panels;bay++) {
    const center=(bay+.5)*stride, sill=floor*storey+.86
    const half = stride*.31
    const high = sill+1.13
    wall.surface(center-half,center+half,sill-.052,high+.052,metal,.045,6)
    wall.surface(center-half+.055,center+half-.055,sill,high,window,.059,6)
    wall.surface(center-.033,center+.033,sill,high,frame,.071,6)
    wall.panel(center-half-.12,center+half+.12,sill-.09,sill-.015,render,.24)
  }
  if (normal[0]>.64 || normal[2]>.64) {
    for(let y=storey-.14;y<height;y+=storey) wall.panel(0,width,y,y+.16,render,.15)
  }
}
