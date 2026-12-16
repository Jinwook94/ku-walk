import { Color } from 'three'
import type { Wall } from './gwanak-facades'
import type { GeometryBatch, Normal } from './meshes'

const grey=new Color('#565653'), tile=new Color('#75736d'), frame=new Color('#414845')
const glass=new Color('#647572'), dark=new Color('#383a37'), walnut=new Color('#675348')
const steel=new Color('#afb1ab'), cream=new Color('#dbd8c4'), green=new Color('#76847c')
const mat=new Color('#8e514e'), light=new Color('#e9e1cd')
const floor=.155, top=2.80, indoor=42, down:Normal=[0,-1,0]

function seat(wall:Wall,x:number,d:number,y:number,finish:Color) {
  const base=wall.segment([x-.263,d],[x+.263,d],y)
  base.fixture(.02,.506,.425,.482,-.239,.215,finish)
  for(const side of [.032,.487]){
    base.fixture(side-.017,side+.016,.01,.444,-.204,-.169,steel)
    base.fixture(side-.016,side+.016,.01,.446,.151,.188,steel)
    base.fixture(side-.015,side+.016,.435,.833,-.204,-.169,steel)
  }
  base.fixture(.029,.495,.607,.839,-.213,-.156,finish)
}

function displayTable(wall:Wall,x:number,d:number,y:number) {
  wall.round(x,d,y+.012,y+.059,.298,.286,steel)
  wall.round(x,d,y+.057,y+.686,.035,.036,steel)
  wall.round(x,d,y+.679,y+.729,.436,.438,cream)
}

function glassBay(wall:Wall,glazing:GeometryBatch,left:number,right:number,door:number,span:number) {
  const a=door-span*.5,b=door+span*.5,d=.123,transom=2.39
  for(const [l,r] of [[left,a],[a,door],[door,b],[b,right]]){
    const sections=[l,r]
    if(r-l>2.0) sections.splice(1,0,(l+r)*.5)
    for(let i=0;i<sections.length-1;i++) {
      const low=sections[i],high=sections[i+1]
      wall.translucentPane(glazing,low+.026,high-.024,floor+.082,transom-.024,glass,d,.20)
      wall.fixture(low-.018,low+.020,floor,top,d-.013,d+.034,frame)
    }
    wall.translucentPane(glazing,l+.024,r-.024,transom+.02,top-.023,glass,d,.24)
  }
  wall.fixture(right-.017,right+.022,floor,top,d-.015,d+.034,frame)
  for(const y of [floor+.038,transom,top]){
    wall.fixture(left,right,y-.022,y+.024,d-.02,d+.034,frame)
  }
  for(const x of [door-.092,door+.092]){
    wall.fixture(x-.011,x+.012,.994,1.273,d+.038,d+.082,steel)
  }
}

export function furnitureStorefront(wall:Wall,glazing:GeometryBatch) {
  const w=wall.width
  const bays=[[.21,w*.368,w*.166,1.39],[w*.398,w-.169,w*.685,1.53]]
  for(const [l,r,door,span] of bays){
    wall.deck(l,r,floor,-3.92,.51,tile,indoor)
    wall.deck(l,r,top+.18,-3.92,.122,grey,indoor,down)
    wall.surface(l,r,floor,top+.19,dark,-3.92,indoor)
    wall.side(l,floor,top+.19,-3.92,.12,1,dark,indoor)
    wall.side(r,floor,top+.19,-3.92,.12,-1,dark,indoor)
    wall.fixture(l,r,.033,floor,-.02,.47,grey,21,.48)
    glassBay(wall,glazing,l,r,door,span)
    for(const d of [-.91,-2.79]){
      wall.deck(l+.14,r-.136,2.91,d-.033,d+.033,light,34,down)
    }
  }
  for(const [u,d,finish] of [[.449,-.96,grey],[.59,-1.25,cream],[.73,-1.03,green],
    [.873,-.82,dark],[.913,-2.07,green]] as const) {
    seat(wall,w*u,d,floor,finish)
  }
  for(const [u,d] of [[.295,-1.13],[.52,-1.06],[.80,-1.36],[.875,.91]]){
    displayTable(wall,w*u,d,floor)
  }
  wall.fixture(w*.50,w*.659,.56,.615,-3.38,-2.72,walnut,indoor)
  for(const u of [w*.512,w*.649]){
    wall.fixture(u-.039,u+.039,floor,.56,-3.32,-2.79,walnut,indoor)
  }
  const worldBacking=-1.82
  // Keep the stair enclosure behind the showroom out of view through the glass.
  wall.fixture(.212,w*.367,floor,top,worldBacking-.042,worldBacking,dark,indoor)
  for(const [at,d,finish] of [[.074,-.67,grey],[.207,-.87,green],[.328,-1.23,cream]] as const){
    seat(wall,w*at,d,floor,finish)
  }
  for(const [u,y,width,height] of [[.08,1.95,.56,.32],[.125,1.01,.29,.48],[.251,.72,.40,.62],[.285,1.78,.26,.28]]){
    const x=w*u
    wall.fixture(x-width*.5,x+width*.5,y,y+height,.096,.113,cream,indoor)
  }
  for(const [u,d,finish] of [[.431,.73,grey],[.57,.73,cream],[.651,.93,cream],[.778,.57,green]] as const){
    seat(wall,w*u,d,.18,finish)
  }
  displayTable(wall,w*.525,.92,.18)
  for(const [l,r,d] of [[.142,.222,1.48],[.459,.674,1.45],[.693,.93,.99]]){
    wall.fixture(w*l,w*r,.145,.168,.37,d,mat)
  }
}
