import { Color } from 'three'
import { anamSign } from './anam-signs'
import type { Geography } from './geo'
import { Wall } from './gwanak-facades'
import { kamtDepth, kamtHeight, kamtPoint, kamtWidth } from './ku-kamt-hall-layout'
import { kuSidewalkPavers } from './ku-street-materials'
import type { GeometryBatch, Vertex } from './meshes'

type Ground=[number,number]
type Paint=(outline:Ground[],lift:number,pigment:Color,kind:number)=>void
const silver=new Color('#b9c3c9')
const fins=new Color('#d6dce0')
const sill=new Color('#7b8890')
const shadows=new Color('#4e5761')
const deepShadow=new Color('#35434b')
const trim=new Color('#a5b0b6')
const roof=new Color('#757e81')
const stone=new Color('#8c8b86')
const innerBrace=new Color('#91b2bc')
const grayBrick=new Color('#979d9b')
const glass=['#385c7a','#426884','#50748b','#355673','#53778b'].map(hex=>new Color(hex))
const groundGlass=new Color('#40647a')
const floorLevels=[.18,4.17,8.14,12.21,16.28,21.19,26.60]

function drawRibbedFace(wall:Wall,sections:number,closedBays:number,awningBays=false) {
  const width=wall.width,step=width/sections
  for(let floor=1;floor<floorLevels.length-1;floor++) {
    const low=floorLevels[floor],high=floorLevels[floor+1]
    const hasAwning=awningBays&&(floor===2||floor===3)
    for(let bay=0;bay<sections;bay++) {
      const left=bay*step,right=(bay+1)*step
      const paneLeft=left+.102,paneRight=right-.060
      if(bay<closedBays) {
        wall.surface(left,right,low+.020,high-.053,(bay+floor)%7===0?trim:silver,.050,21)
      } else if(hasAwning&&bay===3) {
        wall.fixture(paneLeft,paneRight+step,low+.013,high-.055,-.115,.062,shadows)
        wall.surface(paneLeft+.034,paneRight+step-.031,low+1.03,high-.16,deepShadow,.072,6)
        wall.surface(paneLeft+.013,paneRight+step-.012,low+.10,low+.91,glass[1],.095,22,3.13)
        wall.surface(paneLeft+.004,paneRight+step,low+.936,low+1.012,trim,.123,6)
        wall.ramp(paneLeft+.027,paneRight+step-.02,.090,.44,high-.218,high-1.15,glass[0])
        wall.fixture(paneLeft,paneRight+step,high-1.18,high-1.13,.426,.452,trim)
      } else if(!hasAwning||bay!==4) {
        const tint=glass[(bay*7+floor*3)%glass.length]
        wall.surface(paneLeft,paneRight,low+.102,high-.092,tint,.089,22,3.13)
        wall.surface(paneLeft,paneRight,low+.088,low+.140,trim,.102,6)
        if(floor===5 || (bay+floor)%5===0) wall.surface(paneLeft,paneRight,high-.58,high-.551,trim,.111,6)
      }
    }
    for(let bay=0;bay<=sections;bay++) {
      if(hasAwning&&bay===4) continue
      const u=bay*step,left=Math.max(0,u-.054),right=Math.min(width,u+.102)
      wall.fixture(left,right,low+.031,high-.026,-.015,.306,fins,21)
    }
    wall.fixture(0,width,low-.061,low+.039,-.081,.308,sill,21)
    wall.fixture(0,width,low+.041,low+.086,.011,.275,silver,21)
    if(closedBays<sections) wall.surface(closedBays*step,width,high-.49,high-.071,silver,.114,21)
  }
  wall.fixture(0,width,kamtHeight-.152,kamtHeight,-.12,.35,silver,21)
}

export function drawKamtHall(batch:GeometryBatch,geo:Geography,count:number) {
  const w=kamtWidth,d=kamtDepth,h=kamtHeight
  const base=geo.meshHeight(...kamtPoint(8.1,0))+.15
  const at=(u:number,depth:number,y:number):Vertex=>{
    const [x,z]=kamtPoint(u,depth)
    return [x,base+y,z]
  }
  const edge=(u:number,n:number,v:number,f:number)=>{
    const a=at(u,n,0),b=at(v,f,0),span=Math.hypot(b[0]-a[0],b[2]-a[2])
    return new Wall(batch,a,b,[(a[2]-b[2])/span,0,(b[0]-a[0])/span],h)
  }
  const front=edge(0,0,w,0),north=edge(w,0,w,d),south=edge(0,d,0,0),rear=edge(w,d,0,d)
  for(const wall of [front,north,south,rear]) {
    wall.surface(0,wall.width,4.12,h-.08,shadows,-.021,21)
    wall.fixture(0,wall.width,-.35,.20,-.12,.098,stone,21)
  }
  drawRibbedFace(front,13,3,true)
  drawRibbedFace(south,11,11)
  drawRibbedFace(north,9,0)
  for(let floor=1;floor<floorLevels.length-1;floor++) {
    const low=floorLevels[floor],high=floorLevels[floor+1]
    rear.surface(0,w,low+.02,high-.058,silver,.042,21)
    rear.fixture(0,w,low-.043,low+.056,-.046,.173,sill,21)
    for(let bay=0;bay<6;bay++) {
      const l=w*(bay+.22)/6,r=w*(bay+.75)/6
      rear.surface(l,r,low+.71,high-.53,glass[bay%glass.length],.079,22,3.13)
      rear.fixture(l-.021,l+.026,low+.62,high-.485,.045,.120,trim)
      rear.fixture(r-.028,r+.021,low+.62,high-.485,.045,.120,trim)
      rear.fixture(l,r,low+.60,low+.704,.029,.122,sill)
    }
  }
  rear.fixture(0,w,h-.154,h,-.095,.18,silver,21)
  front.face([[8.75,21.48],[8.94,21.48],[12.45,26.08],[12.28,26.08]],.129,innerBrace)
  front.face([[11.05,21.55],[11.22,21.55],[12.78,23.64],[12.78,23.87]],.128,innerBrace)
  front.deck(0,w,h-.16,-d,0,roof,20)
  front.fixture(2.79,6.64,h-.35,h+.77,-d+1.02,-d+5.34,silver,21)
  front.fixture(2.67,6.76,h+.69,h+.79,-d+.94,-d+5.41,roof,20)
  front.signFace(anamSign('kamtRoof',count),8.64,.90,8.63,25.97,.351)

  const [ground,ceiling]=floorLevels
  south.surface(0,south.width,ground,ceiling,silver,.03,21)
  rear.surface(0,rear.width,ground,ceiling,grayBrick,.033,21)
  north.surface(2.91,north.width,ground,ceiling,grayBrick,.039,21)
  front.surface(0,3.10,ground,ceiling,trim,.045,21)
  for(const u of [0,1.02,2.04,3.06]) front.fixture(u,u+.12,ground,ceiling,-.084,.225,fins,21)
  front.shopfront(3.12,12.83,.24,3.92,9.73,2.16,trim,groundGlass,.043)
  for(const l of [.13,1.11,2.09]) {
    north.surface(l,l+.86,.26,3.91,groundGlass,.072,22,3.13)
    north.fixture(l-.026,l+.008,.25,3.96,.046,.124,trim)
  }
  front.fixture(3.02,w,3.825,4.117,-.037,.39,sill,21)
  front.signFace(anamSign('kamtEntry',count),5.60,.49,9.99,3.99,.396)
  front.fixture(7.98,11.49,.084,.25,-.06,.43,stone,21)
  front.fixture(7.95,11.52,-.021,.102,.422,.70,stone,21)
  front.signFace(anamSign('kamtAddress',count),.24,.19,11.21,1.61,.126)
}

export function drawKamtForecourt(pave:Paint) {
  const slab=(l:number,r:number,n:number,f:number,lift:number,pigment:Color,kind:number)=>
    pave([kamtPoint(l,n),kamtPoint(r,n),kamtPoint(r,f),kamtPoint(l,f)],lift,pigment,kind)
  slab(.08,kamtWidth+1.15,-5.32,-.045,.133,stone,kuSidewalkPavers)
  slab(kamtWidth+.07,kamtWidth+3.54,-2.18,kamtDepth-.31,.129,stone,kuSidewalkPavers)
}
