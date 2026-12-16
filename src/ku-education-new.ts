import { Color } from 'three'
import { anamSign } from './anam-signs'
import type { Geography } from './geo'
import { Wall } from './gwanak-facades'
import {
  educationNew as e, educationNewBridgeBottom, educationNewBridgePoints, educationNewBridgeRoof,
  educationNewCourtDepth, educationNewCourtLift,
  educationNewNormal, educationNewPoint, educationNewRampHeight, educationNewRiser,
  educationNewTread, educationNewWidth,
} from './ku-education-new-layout'
import { kuCampusBlockPavers } from './ku-street-materials'
import type { GeometryBatch, Normal, Vertex } from './meshes'
import { tube } from './traffic-fixtures'

const render=new Color('#e0dfd3')
const edgeStone=new Color('#c8c6ba')
const granite=new Color('#aba59a')
const graphite=new Color('#2d3035')
const panel=new Color('#42444a')
const window=new Color('#46616a')
const bronze=new Color('#66534a')
const steel=new Color('#9ca5a7')
const handrail=new Color('#737a7a')
const railGlass=new Color('#a3b7b1')
const lining=new Color('#deddd7')
const luminaires=new Color('#faf6e9')
const interiorFloor=new Color('#adacab')
const pavers=new Color('#8b9294')
const darkGranite=new Color('#464a49')
const benchWood=new Color('#6b5343')
const benchDark=new Color('#333432')
const up:Normal=[0,1,0]
const down:Normal=[0,-1,0]
const smooth=6
const plaster=67
const dressedStone=65

const pos=(u:number,d:number,y:number):Vertex=>{
  const [x,z]=educationNewPoint(u,d)
  return [x,y,z]
}

function wallBetween(batch:GeometryBatch,p:Vertex,q:Vertex,height:number,facing=1) {
  const length=Math.hypot(q[0]-p[0],q[2]-p[2])
  return new Wall(batch,p,q,[facing*(q[2]-p[2])/length,0,facing*(p[0]-q[0])/length],height)
}

export function educationNewFront(batch:GeometryBatch,bottom:number,top:number) {
  const wall=new Wall(batch,pos(0,0,bottom),pos(educationNewWidth,0,bottom),educationNewNormal,top-bottom)
  const {width:w,height:h}=wall
  const floor=e.floor-bottom
  const a=e.center-e.bandWidth*.5,b=e.center+e.bandWidth*.5
  const doorTop=floor+2.49
  const doorL=e.center-e.doorWidth*.5,doorR=e.center+e.doorWidth*.5

  wall.surface(0,a,0,h,render,0,plaster)
  wall.surface(b,w,0,h,render,0,plaster)
  wall.surface(a,b,0,floor,edgeStone,0,smooth)
  wall.surface(a,doorL,floor,doorTop,panel,0,smooth)
  wall.surface(doorR,b,floor,doorTop,panel,0,smooth)
  wall.surface(a,b,doorTop,h,graphite,-.18,smooth)
  wall.fixture(a-.028,a+.028,doorTop,h,-.075,.023,panel)
  wall.fixture(b-.028,b+.028,doorTop,h,-.075,.023,panel)

  const first=doorTop+.31
  const upper=(h-first-.17)/3
  for(let row=0;row<3;row++){
    const y=first+upper*row
    wall.fixture(0,a-.026,y,y+.065,-.14,.025,graphite)
    wall.fixture(b+.026,w,y,y+.065,-.14,.025,graphite)
    wall.fixture(a+.061,b-.063,y+.09,y+upper*.45,-.072,.011,panel)
    wall.glass(a+.09,b-.091,y+upper*.46,y+upper*.883,window,1,-.088,.87)
    wall.fixture(e.center-.032,e.center+.032,y+upper*.455,y+upper*.887,-.105,-.041,graphite)
    wall.fixture(a+.063,b-.066,y+upper*.445,y+upper*.468,-.12,-.039,graphite)
  }
  wall.fixture(0,a-.03,h-.99,h-.931,-.083,.027,graphite)
  wall.fixture(b+.03,w,h-.99,h-.931,-.083,.027,graphite)
  wall.fixture(0,w,h-.062,h+.021,-.092,.046,render)
  wall.fixture(a-.06,b+.06,doorTop-.065,doorTop+.025,-e.doorInset,.033,graphite)
  const portal=new Wall(batch,pos(0,-e.doorInset,bottom),pos(w,-e.doorInset,bottom),educationNewNormal,h)
  portal.shopfront(doorL-.04,doorR+.04,floor,doorTop,e.center,e.doorWidth,bronze,window,.043,true)
  portal.fixture(doorL-.024,doorR+.024,doorTop-.461,doorTop-.403,-.107,.02,bronze)
  wall.fixture(a-1.47,b+1.49,doorTop+.204,doorTop+.281,-.083,1.14,graphite)
  for(const u of [e.center-1.57,e.center-.56,e.center+.56,e.center+1.57]){
    tube(batch,pos(u,.64,bottom+doorTop+.196),pos(u,.64,bottom+doorTop+.210),.064,luminaires,.064,10)
  }
  for(const u of [.50,w-.52]){
    const y=top-1.13
    tube(batch,pos(u,.02,y),pos(u,.26,y),.025,steel,.025,8)
    tube(batch,pos(u,.19,y+.044),pos(u,.43,y-.039),.065,steel,.055,8)
    tube(batch,pos(u,.425,y-.039),pos(u,.452,y-.048),.042,graphite,.041,8)
  }
}

export function educationNewFlank(wall:Wall,windows=false) {
  const {width:w,height:h}=wall
  wall.surface(0,w,0,h,render,0,plaster)
  wall.fixture(0,w,h-.061,h+.013,-.067,.029,edgeStone)
  if(windows){
    const bays=Math.max(1,Math.round(w/3.0))
    const bay=w/bays
    for(let row=0;row<4;row++){
      const base=h-(4-row)*2.92+1.13
      for(let i=0;i<bays;i++){
        const c=bay*(i+.5), half=Math.min(.76,bay*.25)
        wall.surface(c-half-.04,c+half+.04,base-.042,base+1.36,graphite,.012,smooth)
        wall.glass(c-half,c+half,base,base+1.31,window,1,.026,.63)
      }
    }
  }
}

export function drawEducationNewCourt(batch:GeometryBatch,glazing:GeometryBatch,geo:Geography,count:number) {
  const h=(u:number,d:number)=>geo.meshHeight(...educationNewPoint(u,d))+educationNewCourtLift
  const slab=(u:number,v:number,a:number,b:number,y:number,tint:Color,kind=smooth,normal=up,style=0)=>
    batch.quad(pos(u,a,y),pos(v,a,y),pos(v,b,y),pos(u,b,y),tint,normal,kind,style,v-u,b-a)
  const along=(u:number,d:number,v:number,end:number,y:number,height:number,facing=1)=>
    wallBetween(batch,pos(u,d,y),pos(v,end,y),height,facing)

  for(let d=.26;d<educationNewCourtDepth;d+=.66){
    const end=Math.min(d+.66,educationNewCourtDepth)
    for(let u=-1.8;u<23;u+=.63){
      const v=Math.min(u+.63,23)
      batch.quad(pos(u,d,h(u,d)),pos(v,d,h(v,d)),pos(v,end,h(v,end)),pos(u,end,h(u,end)),
        pavers,up,kuCampusBlockPavers,0,v-u,end-d)
    }
  }
  for(const [u,d,radius] of [[11.85,8.72,.35],[16.11,7.74,.31],[19.48,10.20,.35]]){
    const y=h(u,d)+.013
    tube(batch,pos(u,d,y-.015),pos(u,d,y),radius,benchWood,radius,20)
    tube(batch,pos(u,d,y+.001),pos(u,d,y+.006),radius-.041,graphite,radius-.041,20)
    for(let offset=-.20;offset<=.21;offset+=.08){
      tube(batch,pos(u+offset,d-.184,y+.01),pos(u+offset,d+.184,y+.01),.013,handrail,.013,6)
    }
  }

  slab(e.stairLeft,e.stairRight,0,e.landing,e.floor,granite,dressedStone)
  for(let i=0;i<e.stepCount;i++){
    const a=e.landing+i*educationNewTread,b=a+educationNewTread
    const y=e.floor-(i+1)*educationNewRiser
    slab(e.stairLeft,e.stairRight,a,b,y,granite,dressedStone)
    const riser=along(e.stairLeft,a,e.stairRight,a,y,educationNewRiser,-1)
    riser.fixture(0,riser.width,0,educationNewRiser,-.018,.012,granite,dressedStone)
    riser.fixture(0,riser.width,educationNewRiser-.023,educationNewRiser,-.025,.027,edgeStone)
  }

  const rampHeight=(u:number)=>educationNewRampHeight(u)
  const rampY=e.stairBase
  batch.quad(pos(e.rampLeft,e.rampInner,e.floor),pos(e.rampRight,e.rampInner,rampY),
    pos(e.rampRight,e.rampOuter,rampY),pos(e.rampLeft,e.rampOuter,e.floor),granite,up,dressedStone,0,e.rampRight-e.rampLeft,e.rampOuter-e.rampInner)
  for(const d of [e.rampInner,e.rampOuter]){
    const wall=along(e.rampLeft,d,e.rampRight,d,rampY-1,2,d===e.rampOuter?-1:1)
    wall.face([[0,0],[wall.width,0],[wall.width,1],[0,1+e.floor-rampY]],0,granite,dressedStone)
  }
  const rail=(a:number,d:number,b:number,end:number,y:number,top:number)=>{
    const start=pos(a,d,y),finish=pos(b,end,top)
    const width=Math.hypot(finish[0]-start[0],finish[2]-start[2])
    const n:Normal=[(finish[2]-start[2])/width,0,(start[0]-finish[0])/width]
    const raised=(p:Vertex,dy:number):Vertex=>[p[0],p[1]+dy,p[2]]
    glazing.quad(raised(start,.13),raised(finish,.13),raised(finish,.91),raised(start,.91),railGlass,n,38,.08,width,.78)
    tube(batch,raised(start,.95),raised(finish,.95),.025,steel,.025,8)
    tube(batch,start,raised(start,.973),.016,handrail,.016,7)
    tube(batch,finish,raised(finish,.973),.016,handrail,.016,7)
  }
  for(const u of [e.stairLeft-.012,e.stairRight+.01]){
    const first=u<e.stairLeft?.145:e.landing+.11
    if(first<e.landing) rail(u,first,u,e.landing,e.floor,e.floor)
    rail(u,e.landing,u,(e.landing+e.stairNose)*.5,e.floor,e.floor-educationNewRiser*3)
    rail(u,(e.landing+e.stairNose)*.5,u,e.stairNose-.075,e.floor-educationNewRiser*3,e.stairBase+.035)
  }
  for(const d of [e.rampInner,e.rampOuter]){
    const a=e.rampLeft+.37,b=e.rampRight-.26
    const panels=7
    for(let i=0;i<panels;i++){
      const u=a+(b-a)*i/panels,v=a+(b-a)*(i+1)/panels
      rail(u,d,v,d,rampHeight(u),rampHeight(v))
    }
  }

  const a=e.center-e.bandWidth*.5,b=e.center+e.bandWidth*.5
  const bottom=e.corridorBack
  const clear=e.corridorHeight
  slab(a,b,bottom,.047,e.floor,interiorFloor,dressedStone)
  slab(a,b,bottom,0,e.floor+clear,lining,smooth,down)
  const right=along(b,0,b,bottom,e.floor,clear)
  const back=along(b,bottom,a,bottom,e.floor,clear)
  for(const wall of [along(a,bottom,a,0,e.floor,clear),right,back]){
    wall.surface(0,wall.width,0,clear,lining,0,smooth)
    wall.fixture(0,wall.width,0,.12,-.016,.016,interiorFloor,dressedStone)
  }
  for(const [wall,center,width] of [[right,2.47,.82],[right,4.52,.83],[back,back.width*.5,.94]] as const){
    const l=center-width*.5,r=center+width*.5
    wall.fixture(l-.055,r+.055,.022,2.17,0,.033,graphite)
    wall.fixture(l,r,.037,2.105,.018,.052,panel)
    wall.glass(l+.16,r-.16,1.32,1.97,window,1,.055,.28)
    wall.fixture(r-.16,r-.071,.91,.94,.051,.086,steel)
  }
  for(let d=-.77;d>bottom+.3;d-=1.12){
    slab(a+.52,b-.52,d-.159,d+.159,e.floor+clear-.013,luminaires,34,down,.72)
  }
  for(let d=bottom+.53;d<0;d+=.57) slab(a,b,d,d+.009,e.floor+.004,edgeStone)
  slab(e.center-.005,e.center+.005,bottom,0,e.floor+.004,edgeStone)
  const doorL=e.center-e.doorWidth*.5,doorR=e.center+e.doorWidth*.5
  for(const u of [doorL,doorR]){
    const toward=u<e.center?.072:-.072
    const leaf=along(u,-e.doorInset,u+toward,-.99,e.floor,2.22)
    leaf.fixture(0,.055,.017,2.2,-.023,.024,bronze)
    leaf.fixture(leaf.width-.053,leaf.width,.017,2.2,-.023,.024,bronze)
    leaf.fixture(.05,leaf.width-.051,.019,.111,-.023,.024,bronze)
    leaf.fixture(.05,leaf.width-.051,2.104,2.197,-.023,.024,bronze)
    leaf.glass(.052,leaf.width-.053,.115,2.099,window,1,.006,.75)
    leaf.fixture(leaf.width-.13,leaf.width-.100,.868,1.23,-.042,.057,steel)
  }

  const sign=along(5.64,1.72,7.29,1.72,h(6.44,1.73)-.037,1.21,-1)
  sign.fixture(0,sign.width,0,.112,-.60,.036,edgeStone,dressedStone)
  sign.fixture(.067,sign.width-.063,.10,1.211,-.54,.003,darkGranite,dressedStone)
  sign.signFace(anamSign('educationNewStone',count),1.23,.22,sign.width*.50,.857,.012)

  for(const [u,d,w,table] of [[.96,1.82,2.27,1],[3.61,1.84,1.79,1],[1.25,4.85,2.59,0],[1.25,7.58,2.59,0]]){
    const y=h(u+w*.5,d),pigment=table?benchWood:benchDark
    for(const v of [u+.13,u+w-.13]){
      for(const offset of [-.21,.22]){
        tube(batch,pos(v,d+offset,y),pos(v,d+offset,y+.441),.032,graphite,.032,6)
      }
    }
    if(table){
      for(const offset of [-.51,.52]) slab(u,u+w,d+offset-.11,d+offset+.11,y+.431,pigment)
      slab(u,u+w,d-.341,d+.342,y+.733,pigment)
      for(const v of [u+.21,u+w-.23]) tube(batch,pos(v,d,y+.13),pos(v,d,y+.729),.04,graphite,.04,6)
    }else{
      for(let offset=-.196;offset<.22;offset+=.085) slab(u,u+w,d+offset,d+offset+.069,y+.439,pigment)
      const back=along(u,d-.234,u+w,d-.234,y,1,-1)
      for(let v=.035;v<w-.025;v+=.107) back.fixture(v,v+.076,.458,1.005,-.036,.008,pigment)
      back.fixture(.015,w-.019,.992,1.036,-.037,.029,pigment)
    }
  }
}

export function drawEducationNewBridge(batch:GeometryBatch,glazing:GeometryBatch) {
  const [a,b,c,d]=educationNewBridgePoints
  const level=educationNewBridgeBottom,roof=educationNewBridgeRoof
  const y=(p:[number,number],h:number):Vertex=>[p[0],h,p[1]]
  batch.quad(y(a,level),y(b,level),y(c,level),y(d,level),render,down,smooth)
  batch.quad(y(a,roof),y(b,roof),y(c,roof),y(d,roof),edgeStone,up,smooth)
  // The bridge lands on the light-colored pilaster at the stone building.
  const across=(t:number):[number,number]=>[b[0]+(c[0]-b[0])*t,b[1]+(c[1]-b[1])*t]
  const supportFloor=40.05
  const support=wallBetween(batch,y(across(.04),supportFloor),y(across(.225),supportFloor),level-supportFloor)
  support.fixture(0,support.width,0,support.height+.025,-.252,.058,render,plaster)
  for(const [p,q] of [[a,b],[c,d]]){
    const wall=wallBetween(batch,y(p,level),y(q,level),roof-level+1.08,-1)
    const h=roof-level
    wall.fixture(0,wall.width,0,h,-.074,.046,render)
    wall.fixture(0,wall.width,h-.061,h+.034,-.074,.053,edgeStone)
    const glass=wallBetween(glazing,y(p,roof),y(q,roof),1.08,-1)
    glass.surface(.031,glass.width-.031,.066,1.066,railGlass,.023,38,.16)
    wall.fixture(0,wall.width,h+1.046,h+1.093,-.035,.068,steel)
    for(let i=0;i<=7;i++){
      const u=i*wall.width/7
      wall.fixture(Math.max(0,u-.023),Math.min(wall.width,u+.023),h+.022,h+1.079,-.041,.061,steel)
    }
  }
}
