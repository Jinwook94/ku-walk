import { Color } from 'three'
import { Wall } from './gwanak-facades'
import { studentUnionArch } from './ku-student-union-end'
import { studentUnionRoofRise, studentUnionBalconyDrop } from './ku-student-union-end-layout'
import { studentUnionEntrance, studentUnionBoards, studentUnionPiers } from './ku-student-union-forecourt'
import { studentUnionInteriorPoint, studentUnionDoorHalfWidth, studentUnionDoorTop } from './ku-student-union-interior-layout'
import { democracyPlazaLabels, studentUnionBanners, unionMenuLabels } from './ku-democracy-plaza-layout'
import type { GeometryBatch, Normal } from './meshes'

const stone=new Color('#d9d9d4')
const shade=new Color('#b7b9b4')
const seam=new Color('#c3c4bf')
const dark=new Color('#24272b')
const bronze=new Color('#41383a')
const steel=new Color('#92938e')
const glass=new Color('#506678')
const smoke=new Color('#395260')
const spandrel=new Color('#839191')
const down:Normal=[0,-1,0]

// Coordinates relative to the doorway, measured along both mapped edges.
const left=-25.89,right=31.14
const ribs=[left,-23.74,-20.62,-17.50,...studentUnionPiers,18.46,21.82,25.18,28.54,right]

const reveal=new Color('#999993')
const blind=new Color('#887e70')
const rail=new Color('#4b4f55')
const shadedGlass=new Color('#292932')
const skyGlass=new Color('#405f8a')
const stoneFace=.137

// Keep the inner face outside the dining room. The stone returns meet the
// actual sash on all four sides, including the lintel seen from the stairs.
function windowBay(wall:Wall,l:number,r:number,balcony:number,index:number) {
  const x=(l+r)/2
  let previous=0
  for(const [floor,y] of [.57,3.74,6.76,9.82].entries()) {
    const ground=floor===0,half=ground ? .98 : .746
    const a=x-half,b=x+half,top=y+(ground?1.97:1.67)
    wall.surface(l,r,previous,y,stone,stoneFace,20)
    wall.surface(l,a,y,top,stone,stoneFace,20)
    wall.surface(b,r,y,top,stone,stoneFace,20)
    for(const u of [a,b]) {
      wall.side(u,y,top,.01,stoneFace,u===a?1:-1,reveal,20)
      wall.surface(u-.009,u+.009,previous,y,seam,stoneFace+.007,6)
    }
    wall.deck(a,b,top,.01,stoneFace,reveal,20,down)
    wall.fixture(a-.018,b+.018,y-.045,y,.01,stoneFace+.03,shade,20)
    wall.surface(a,b,y,top,dark,.01,6)
    const cross=y+(ground?.55:.44)
    const tint=floor===3?shadedGlass:(floor+index)%3?smoke:glass
    wall.surface(a+.065,b-.065,cross+.067,top-.064,tint,.025,22,floor===3?1.7:3)
    // Roller shades stop at different heights behind the top lights.
    const drop=[.13,.48,0,.76,.22][(index+floor*3)%5]
    if(drop && !ground) {
      const hem=top-.064-drop
      wall.surface(a+.07,b-.07,hem,top-.064,blind,.035,22,1.6)
      wall.surface(a+.07,b-.07,hem,hem+.022,bronze,.044,6)
    }
    for(const side of [-1,1]) {
      const blue=(index+floor+side+1)%4===0
      wall.surface(side<0?a+.066:x+.038,side<0?x-.038:b-.066,y+.068,cross,
        blue?skyGlass:shadedGlass,.027,22,blue?3:1.6)
    }
    wall.fixture(a,b,cross,cross+.068,.029,.068,dark)
    wall.fixture(x-.033,x+.033,y,ground?top:cross,.03,.063,dark)
    previous=top
  }
  wall.surface(l,r,previous,balcony,stone,stoneFace,20)
  for(const y of [2.77,5.94,9.04,12.13]) wall.surface(l,r,y,y+.021,seam,stoneFace+.008,6)
}

function lobbyBay(wall:Wall,glazing:GeometryBatch|undefined,l:number,r:number,balcony:number,door:boolean) {
  const bottom=3.14,head=balcony-1.66
  wall.surface(l,r,head,balcony,shade,0,20)
  wall.fixture(l,r,head-.06,head,.02,.096,dark)
  wall.surface(l,r,bottom,head,skyGlass,.036,22,3.12)
  wall.surface(l,r,10.07,head-.06,shadedGlass,.049,22,1.61)
  for(const y of [bottom,6.14,9.21]) {
    wall.surface(l,r,y,y+.86,spandrel,.053,22,4.2)
    for(const t of [y,y+.86,y+2.41]) wall.fixture(l,r,t,t+.055,.055,.095,dark)
  }
  const low=door?studentUnionDoorTop:.04
  if(glazing) wall.translucentPane(glazing,l,r,low,bottom,smoke,.035,.26)
  else wall.surface(l,r,low,bottom,smoke,.035,22,.6)
  for(let j=0;j<=3;j++) {
    const x=l+.027+(r-l-.054)*j/3
    wall.fixture(x-.024,x+.024,low,head,.041,.096,dark)
  }
  wall.fixture(l,r,low,low+.058,.029,.11,dark)
  if(!door) {
    for(const y of [1.02,2.35]) wall.surface(l,r,y,y+.052,dark,.086,6)
    return
  }
  const half=studentUnionDoorHalfWidth
  for(const side of [-1,1]) {
    const x=side*half
    const a=side<0?l:x,b=side<0?x:r
    if(glazing) {
      wall.translucentPane(glazing,a,b,.04,low,smoke,.035,.22)
      wall.translucentSide(glazing,x,.057,low,-.84,.025,side===1?-1:1,smoke,.22)
    } else wall.surface(a,b,.04,low,smoke,.035,22,.6)
    for(const d of [-.88,.01]) wall.fixture(x-.033,x+.033,.025,low,d,d+.071,dark)
    for(const y of [.046,low-.066]) wall.fixture(x-.032,x+.032,y,y+.058,-.85,.047,dark)
    wall.fixture(x-.054,x+.054,.75,1.45,-.78,-.74,steel)
    for(const y of [.76,1.42]) wall.fixture(x-.055,x+.055,y,y+.03,-.755,-.665,steel)
  }
  wall.fixture(l,r,low,low+.48,-.03,.37,bronze)
  wall.deck(l,r,low,-.03,.37,dark,6,down)
  wall.fixture(-.073,.073,low-.042,low+.024,.21,.32,dark)
}

export function studentUnionFront(batch:GeometryBatch,glazing:GeometryBatch|undefined,base:number,top:number,offset:number) {
  const [x,z]=studentUnionEntrance,[ex,ez]=studentUnionInteriorPoint(1,0)
  const normal:Normal=[z-ez,0,ex-x]
  const wall=new Wall(batch,[x,base,z],[ex,base,ez],normal,top-base)
  const roof=wall.height-studentUnionRoofRise,balcony=roof-studentUnionBalconyDrop
  for(const [i,u] of ribs.entries()) {
    const half=i===0 || i===ribs.length-1 ? .255 : .17
    wall.fixture(u-half,u+half,-.18,balcony-.23,-.04,.55,stone,20)
    wall.fixture(u-half-.012,u+half+.012,.03,.17,-.04,.57,shade,20)
    if(!i) continue
    const prev=ribs[i-1],center=(u+prev)/2,l=prev+.16,r=u-.16
    studentUnionArch(batch,wall,base,l,r,balcony-1.94,balcony-.29,Math.abs(center)<4?0:stoneFace,studentUnionEntrance)
    if(Math.abs(center)<4) {
      lobbyBay(wall,glazing,l,r,balcony,Math.abs(center)<1)
    } else if(i===1 || i===ribs.length-1) {
      wall.surface(l,r,0,balcony,stone,stoneFace,20)
    } else {
      windowBay(wall,l,r,balcony,i)
    }
    for(const y of [2.77,5.94,9.04]) {
      wall.surface(u-half,u+half,y,y+.021,seam,.558,6)
      for(const side of [-1,1]) wall.side(u+side*(half+.005),y,y+.021,stoneFace,.55,side,seam)
    }
  }
  const menuOffset=offset+democracyPlazaLabels.length-unionMenuLabels.length
  for(const {u,v,index} of studentUnionBoards) {
    const label=unionMenuLabels[index]
    wall.fixture(u-.305,u+.305,.01,.10,v-.22,v+.22,dark)
    wall.fixture(u-.30,u+.30,.10,1.59,v-.05,v+.05,dark)
    wall.signFace(menuOffset+index,label.height,label.width,u,.84,v+.057,true)
  }
  const sign=democracyPlazaLabels[1]
  wall.signFace(offset+1,sign.width,sign.height,0,studentUnionDoorTop+.247,.383)
  wall.fixture(left-.52,right+.52,roof-.22,roof+.034,-.32,1.72,stone,20)
  wall.deck(left-.52,right+.52,roof-.223,-.32,1.72,stone,20,down)
  wall.fixture(left-.44,right+.44,balcony-.34,balcony+.40,-.24,1.40,stone,20)
  wall.deck(left-.44,right+.44,balcony-.346,-.24,1.40,stone,20,down)
  wall.surface(left,right,balcony+.40,roof-.22,reveal,-.13,20)
  const step=(right-left)/18
  for(let i=0;i<18;i++) {
    const l=left+step*i,r=l+step
    const high=roof-.32
    wall.fixture(l-.091,l+.091,balcony+.38,roof-.21,.92,1.22,stone,20)
    wall.surface(l+.12,r-.12,balcony+.4,high,dark,-.101,6)
    wall.surface(l+.17,r-.17,balcony+.45,high-.05,shadedGlass,-.072,22,1.61)
    const closed=i%3===1?l+step/2:l+.17
    wall.surface(closed,r-.17,balcony+1.21,high-.05,blind,-.058,22,1.65)
    wall.surface(l+.13,r-.13,balcony+1.16,balcony+1.21,dark,-.043,6)
    wall.surface(l+step/2-.02,l+step/2+.02,balcony+.4,high,dark,-.042,6)
    for(const u of [l+.09,l+step/2,r-.09]) wall.fixture(u-.024,u+.024,balcony+.39,balcony+1.20,1.21,1.27,rail)
    for(const y of [.62,.87,1.15]) wall.fixture(l+.09,r-.09,balcony+y,balcony+y+.047,1.21,1.27,rail)
  }
  for(const u of [left,right]) {
    wall.fixture(u-.041,u+.041,roof,roof+.41,1.21,1.29,steel)
    wall.fixture(u-.21,u+.21,roof+.33,roof+.59,1.09,1.48,shade)
    wall.surface(u-.168,u+.168,roof+.364,roof+.555,dark,1.49,6)
  }
  for(const [index,banner] of studentUnionBanners.entries()) {
    const c=-banner.u,w=banner.width*.5,high=balcony+.74,low=high-banner.height
    for(const y of [low,high]) wall.fixture(c-w-.032,c+w+.032,y-.021,y+.021,1.34,1.43,steel)
    wall.signFace(offset+democracyPlazaLabels.length+1+index,banner.height,banner.width,c,(low+high)*.5,1.455,true)
  }
}
