import { sangnamNorthFacade } from './ku-sangnam-north'
import { kuCampusBlockPavers } from './ku-street-materials'
import { sangnamSouthFacade, sangnamStairWalls, sangnamWestFacade } from './ku-sangnam-south'
import { Color } from 'three'
import { Wall } from './gwanak-facades'
import type { Geography } from './geo'
import type { GeometryBatch, Normal, Vertex } from './meshes'
import { kuPoliticsPhotoName, politicsCrownDepth, politicsCrownRise, politicsEntrances, politicsTreadHeight, northPorch, stairLanding } from './ku-politics-hall-layout'

export const politicsHallLabel = {
  text:kuPoliticsPhotoName, caption:'Sangnam Political Science & Economics Building',
  width:5.05, height:.64, background:'#00000000', ink:'#393d42',
} as const

const granite=new Color('#aaa8a0')
const smoothGranite=new Color('#bdbab1')
const crownGranite=new Color('#b5b1a9')
const roughCrownFooting=new Color('#989589')
const glazingTrim=new Color('#a3a6a1')
const reveal=new Color('#918e83')
const roofCover=new Color('#616463')
const ashlar=new Color('#b3aea2')
const cutStone=new Color('#b9b7af')
const stoneShadow=new Color('#92918a')
const sill=new Color('#999991')
const frame=new Color('#777f81')
const darkFrame=new Color('#2f3333')
const pane=new Color('#4f7186')
const baseGlass=new Color('#47565a')
const lining=new Color('#656257')

function pairedOfficeWindow(wall:Wall,center:number,low:number,high:number,small:boolean) {
  const paneWidth=small ? .51 : .64
  const divide=small ? .12 : .15
  for (const side of [-1,1]) {
    const mid=center+side*(paneWidth+divide)*.5
    const left=mid-paneWidth*.5,right=mid+paneWidth*.5
    wall.panel(left-.068,right+.068,low-.066,high+.064,reveal,.028)
    wall.surface(left-.033,right+.033,low-.024,high+.028,glazingTrim,.047,6)
    wall.glass(left,right,low+.035,high-.035,pane,small ? 1 : 2,.068,1.82)
    wall.fixture(left-.083,right+.083,low-.093,low-.036,.031,.137,sill,21)
  }
}

function archWindow(wall:Wall,u:number,low:number,spring:number) {
  const half=1.17, rise=.95
  const curve=(offset:number)=>spring+rise*Math.sqrt(Math.max(0,1-(offset/half)**2))
  wall.surface(u-half,u+half,low,spring,crownGranite,.027,21,3.3)
  for(let i=0;i<20;i++) {
    const a=half*(i*.1-1),b=half*((i+1)*.1-1)
    const c=curve(a),d=curve(b)
    wall.face([[u+a,spring],[u+b,spring],[u+b,d],[u+a,c]],.028,crownGranite,21,3.3)
    wall.face([[u+a,c],[u+b,d],[u+b+.075*b/half,d+.12],[u+a+.075*a/half,c+.12]],.079,reveal,21)
  }
  for (const side of [-1,1]) {
    const [from,to]=side<0 ? [-1.045,-.23] : [.23,1.045]
    const base=low+.045
    for(let i=0;i<8;i++) {
      const a=from+(to-from)*i/8,b=from+(to-from)*(i+1)/8
      wall.face([[u+a,base],[u+b,base],[u+b,curve(b)-.086],[u+a,curve(a)-.086]],.062,pane,22,1.56)
    }
    for(const x of [from,to]) wall.panel(u+x-.022,u+x+.022,base,curve(x)-.079,glazingTrim,.088)
    for(let y=base+.40;y<Math.min(curve(from),curve(to))-.12;y+=.40) {
      wall.panel(u+from,u+to,y,y+.027,glazingTrim,.087)
    }
  }
  wall.panel(u-half-.04,u-half+.036,low,spring+.06,reveal,.068)
  wall.panel(u+half-.036,u+half+.04,low,spring+.06,reveal,.068)
  wall.fixture(u-half-.12,u+half+.12,low-.08,low,.022,.106,sill,21)
}

function eastWall(wall:Wall,top:number) {
  const {width,height}=wall
  const crownStart=width-politicsCrownDepth
  const crown=height+politicsCrownRise
  const boundary=height-3.20
  const footing=Math.max(top,height-14.46)
  const bays=15
  const span=crownStart/bays
  wall.surface(0,width,top,footing,roughCrownFooting,0,21,9.15)
  wall.surface(0,crownStart,footing,height,smoothGranite,0,21,.16)
  wall.fixture(0,width,footing-.092,footing+.029,0,.146,cutStone,21,.16)
  for(let bay=0;bay<bays;bay++) {
    const u=span*(bay+.5)
    for(let floor=0;floor<4;floor++) {
      const low=height-5.68-(3-floor)*2.88
      if (low<top+.28) continue
      pairedOfficeWindow(wall,u,low,low+1.56,false)
    }
    pairedOfficeWindow(wall,u,height-2.52,height-1.33,true)
    if(bay>0) wall.fixture(bay*span-.095,bay*span+.10,top,boundary-.092,-.025,.132,cutStone,21,3.3)
  }
  wall.fixture(0,crownStart,boundary-.13,boundary+.018,-.02,.185,cutStone,21,3.3)
  wall.fixture(0,crownStart,height-.135,height+.018,-.02,.19,crownGranite,21,3.3)
  wall.surface(crownStart,width,footing,crown,crownGranite,0,21,.16)
  const crownBay=politicsCrownDepth/3
  const cornice=crown-2.01
  for(let j=0;j<3;j++) {
    const u=crownStart+crownBay*(j+.5)
    wall.fixture(crownStart+crownBay*j-.075,crownStart+crownBay*j+.235,top,cornice,-.04,.235,cutStone,21,3.3)
    for(let floor=0;floor<4;floor++) {
      const low=height-5.68-(3-floor)*2.88
      if (low>=top+.28) pairedOfficeWindow(wall,u,low,low+1.56,false)
    }
    archWindow(wall,u,height-3.0,cornice-1.49)
  }
  wall.fixture(width-.24,width+.025,top,cornice,-.025,.191,cutStone,21,3.3)
  wall.fixture(crownStart,width,cornice-.135,cornice+.064,-.026,.196,cutStone,21,3.3)
  wall.fixture(crownStart,width,crown-.095,crown+.048,-.03,.167,reveal,21,3.3)
}

function northWall(wall:Wall,top:number) {
  const {width,height}=wall
  const crown=height+politicsCrownRise
  const cornice=crown-2.01
  const left=width*.41,right=width*.65
  const recessTop=cornice-.72
  wall.surface(0,width,top,crown-.24,smoothGranite,0,21,3.3)
  for(const [a,b] of [[0,left],[right,width]]) {
    wall.fixture(a,b,crown-.24,crown,-.15,0,smoothGranite,21,3.3)
    wall.fixture(a,b,crown-.10,crown+.052,-.025,.140,reveal,21,3.3)
  }
  wall.panel(left-.11,right+.11,top+.28,recessTop,reveal,.030)
  wall.surface(left,right,top+.29,recessTop-.082,frame,.053,6)
  for(let row=0;row<4;row++) {
    const low=recessTop-2.72*(row+1)+.21
    const high=recessTop-2.72*row-.13
    if(low<top+.25) continue
    for(let bay=0;bay<5;bay++) {
      const a=left+(right-left)*bay/5,b=left+(right-left)*(bay+1)/5
      wall.surface(a+.032,b-.032,low,high,baseGlass,.074,22,1.5)
    }
    wall.panel(left,right,low-.19,low-.012,crownGranite,.105)
  }
  wall.fixture(left-.21,left-.018,top,cornice,.015,.149,cutStone,21,3.3)
  wall.fixture(right+.018,right+.21,top,cornice,.015,.149,cutStone,21,3.3)
  wall.fixture(0,width,cornice-.135,cornice+.064,-.026,.196,cutStone,21,3.3)
  wall.fixture(left,right,crown-.35,crown-.258,-.025,.118,reveal,21,3.3)
}

export function kuPoliticsRoof(batch:GeometryBatch,mainRoof:number) {
  const entry=politicsEntrances[1]
  const left=-entry.center,right=Math.hypot(entry.end[0]-entry.start[0],entry.end[1]-entry.start[1])-entry.center
  const top=mainRoof+politicsCrownRise
  const at=(u:number,depth:number,y:number):Vertex=>{
    const [x,z]=entry.point(u,depth)
    return [x,y,z]
  }
  const inside=-politicsCrownDepth
  const deck=top-.24
  batch.quad(at(left,0,deck),at(right,0,deck),at(right,inside,deck),at(left,inside,deck),roofCover,[0,1,0],2)
  const inward:Normal=[-entry.normal[0],0,-entry.normal[1]]
  const innerWall=new Wall(batch,at(right,inside,mainRoof),at(left,inside,mainRoof),inward,politicsCrownRise)
  innerWall.surface(0,innerWall.width,0,innerWall.height,crownGranite,0,21,3.3)
  innerWall.fixture(0,innerWall.width,innerWall.height-.10,innerWall.height,-.04,.08,reveal,21,3.3)
  const [as,az]=entry.point(right,0),[bs,bz]=entry.point(right,inside)
  const back=new Wall(batch,[as,mainRoof,az],[bs,mainRoof,bz],[entry.tangent[0],0,entry.tangent[1]],politicsCrownRise)
  back.surface(0,back.width,0,back.height,crownGranite,0,21,3.3)
  back.fixture(0,back.width,back.height-.12,back.height+.034,-.025,.12,reveal,21,3.3)
}

export function kuPoliticsWall(wall:Wall,ground:number,floorZero:number,entrance:number,signIndex:number,groundAt:(distance:number)=>number) {
  const {width}=wall
  if(entrance===0)return sangnamSouthFacade(wall,ground,signIndex)
  const short=width<25
  const lower=Math.min(ground-.59,-3.75)
  const datum=floorZero
  const band=datum+3.02
  if(entrance===1){
    northWall(wall,ground+northPorch.band)
    return sangnamNorthFacade(wall,ground,signIndex)
  }
  if(short || wall.normal[0]<=.5)return sangnamWestFacade(wall,datum,groundAt)
  const top=band
  eastWall(wall,top)
  wall.fixture(0,width,top-.036,top+.058,0,.15,sill,21)
  wall.surface(0,width,lower,top,ashlar,0,21,9.15)
  const bays=Math.round(width/4.2)
  for (let bay=0;bay<bays;bay++) {
    const u=width*(bay+.5)/bays
    const low=Math.max(groundAt(u)+.32,lower+.90)
    if (top-low<1.04) continue
    wall.surface(u-1.04,u+1.04,low,top-.28,darkFrame,.019,6)
    wall.glass(u-.99,u+.99,low+.046,top-.333,baseGlass,2,.034,1.45)
  }
  wall.fixture(0,width,lower,ground+.18,0,.18,stoneShadow,21)
}

export function kuPoliticsSteps(batch:GeometryBatch,geo:Geography,
  pave:(outline:[number,number][],lift:number,color:Color,kind:number)=>void) {
  const terrain=(x:number,z:number)=>geo.meshHeight(x,z)
  sangnamStairWalls(batch,terrain)
  for (const entry of politicsEntrances) {
    const {point,half,steps,reach,normal}=entry
    const edge=half+.78
    if(entry===politicsEntrances[0]){
      const pavers=new Color('#98968f')
      const strip=(l:number,r:number,a:number,b:number)=>
        pave([point(l,a),point(r,a),point(r,b),point(l,b)],.103,pavers,kuCampusBlockPavers)
      strip(-12.6,13.6,reach,reach+3.4)
      strip(-12.6,-half-.31,0,reach)
      strip(half+.31,13.6,0,reach)
      for(const d of [reach+.28,reach+3.15]){
        pave([point(-12.6,d),point(13.6,d),point(13.6,d+.13),point(-12.6,d+.13)],.117,sill,8)
      }
    }else{
      pave([point(-9,0),point(10,0),point(10,reach+4.2),point(-9,reach+4.2)],.098,granite,kuCampusBlockPavers)
      const level=politicsTreadHeight(entry,0,terrain)
      const [x,z]=point(0,0),[tx,tz]=point(1,0)
      const w=new Wall(batch,[x,level,z],[tx,level,tz],[normal[0],0,normal[1]],2)
      for(const side of [-1,1]){
        const a=side<0 ? -edge : half,b=side<0 ? -half : edge
        w.fixture(a,b,-2.15,0,0,northPorch.landing,granite,21,3.34)
        for(let j=0;j<steps;j++){
          const d=northPorch.landing+j*(reach-northPorch.landing)/steps
          const end=d+(reach-northPorch.landing)/steps
          const y=politicsTreadHeight(entry,j+1,terrain)-level
          const l=side<0 ? -half-.35 : half
          w.fixture(l,l+.35,-1.86,y+.17,d,end,stoneShadow,20)
          w.fixture(l-.02,l+.37,y+.17,y+.22,d,end,cutStone,20)
        }
      }
      w.fixture(-half,half,-2.1,-.008,0,northPorch.landing,granite,20)
    }
    const at=(u:number,d:number,y:number):Vertex=>{const [x,z]=point(u,d);return [x,y,z]}
    const landing=stairLanding(entry)
    for (let i=0;i<=steps;i++) {
      const a=i===0 ? 0 : landing+(i-1)*(reach-landing)/steps
      const b=landing+i*(reach-landing)/steps
      const y=politicsTreadHeight(entry,i,terrain)
      batch.quad(at(-half,a,y),at(-half,b,y),at(half,b,y),at(half,a,y),cutStone,[0,1,0],8,half*2,b-a)
      {
        const front:Normal=[normal[0],0,normal[1]]
        batch.quad(at(-half,b+.004,y-.032),at(half,b+.004,y-.032),at(half,b+.004,y),at(-half,b+.004,y),smoothGranite,front,20)
        for(let u=-half+.97;u<half-.01;u+=.97){
          batch.quad(at(u,a,y+.005),at(u,b,y+.005),at(u+.009,b,y+.005),at(u+.009,a,y+.005),lining,[0,1,0],6)
        }
      }
      const down=i===steps ? Math.min(terrain(...point(0,b))-.05,y-.15) : politicsTreadHeight(entry,i+1,terrain)-.008
      batch.quad(at(-half,b,down),at(half,b,down),at(half,b,y),at(-half,b,y),stoneShadow,[normal[0],0,normal[1]],21)
    }
  }
}
