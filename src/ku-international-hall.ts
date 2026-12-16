import { forecourtPoint } from './ku-international-layout'
import { Color } from 'three'
import type { Wall } from './gwanak-facades'

export const kuInternationalHall = '국제관'

const stone = new Color('#a6a29a')
const polishedStone = new Color('#787a76')
const mullion = new Color('#424c53')
const blueGlass = new Color('#587b9b')
const shadowGlass = new Color('#334d63')
const darkMetal = new Color('#4c5556')

export function kuInternationalWall(wall:Wall, eastFacing:boolean, floors:number) {
  const {width,height}=wall
  wall.surface(0,width,0,height,stone,0,21,.26)
  const groundBand=Math.min(2.85,height*.28)
  const cap=height-.44
  const columns=Math.max(1,Math.round(width/(eastFacing ? 1.40 : 1.56)))
  const panel=width/columns
  const span=cap-groundBand
  const rows=Math.max(1,(floors-1)*2)
  for (let row=0;row<rows;row++) {
    const low=groundBand+span*row/rows
    const high=groundBand+span*(row+1)/rows
    wall.surface(0,width,low,high,mullion,.038,6)
    for (let col=0;col<columns;col++) {
      const left=panel*col+.027, right=panel*(col+1)-.027
      const vent=row%2===1 && (col+row)%6<2
      wall.surface(left,right,low+.027,high-.027,vent ? shadowGlass : blueGlass,.062,22,4)
      if (vent) wall.surface(left+.035,right-.035,low+.13,low+.235,darkMetal,.073,6)
    }
  }
  wall.fixture(0,width,cap,height,0,.12,polishedStone,21)

  if (!eastFacing || width<7) return
  const groundColumns=Math.max(2,Math.round(width/3.45))
  for (let i=0;i<groundColumns;i++) {
    const u=width*(i+.5)/groundColumns
    wall.surface(u-1.12,u+1.12,.76,2.77,mullion,.022,6)
    wall.surface(u-1.05,u+1.05,.82,2.71,shadowGlass,.043,22,4)
    wall.surface(u-.016,u+.016,.82,2.71,mullion,.067,6)
  }
}

const apronStone=new Color('#aaa39a')
const entryStone=new Color('#c2b8aa')
export const kuInternationalPines = [-16.8,10.7].map((u,index) => ({
  point:forecourtPoint(u,2.3), height:index===0 ? 4.7 : 6.3,
}))

export function kuInternationalPaving(pave:(outline:[number,number][],lift:number,color:Color,kind:number)=>void) {
  const rect=(u0:number,u1:number,d0:number,d1:number,lift:number,color:Color,kind:number) =>
    pave([forecourtPoint(u0,d0),forecourtPoint(u1,d0),forecourtPoint(u1,d1),forecourtPoint(u0,d1)],lift,color,kind)
  rect(-19.65,22.15,.02,4.52,.155,apronStone,8)
  rect(-19.65,22.15,4.52,13.4,.12,new Color('#888783'),47)
  rect(-19.65,22.15,4.52,4.76,.148,polishedStone,50)
  rect(-19.65,22.15,4.92,5.02,.136,new Color('#e4dfd3'),48)
  for(const u of [-13.6,-7.6]){
    rect(u-1.72,u+1.72,3,4.52,.166,new Color('#ae826b'),79)
  }
  for(const u of [-10,5.6,16]){
    rect(u-.38,u+.38,4.54,4.9,.157,darkMetal,6)
    for(let i=0;i<13;i++)rect(u-.36+i*.058,u-.342+i*.058,4.55,4.89,.167,polishedStone,6)
  }
  rect(-3.6,3.6,.02,4.5,.177,entryStone,8)
}
