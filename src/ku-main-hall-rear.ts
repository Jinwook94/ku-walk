import { Color } from 'three'
import type { Geography } from './geo'
import { Wall } from './gwanak-facades'
import { campusWorld } from './ku-campus-layout'
import { mainHallBack, mainHallTowerU, rearHallEntry, rearHallRamp, rearHallRampFoot, rearHallSill } from './ku-main-hall-layout'
import type { GeometryBatch, Normal, Vertex } from './meshes'
import { tube } from './traffic-fixtures'
import { drawWheelchairRoadMark } from './wheelchair-road-mark'
import { kuForecourtAggregate, kuRoadAsphalt } from './ku-street-materials'

const granite=new Color('#a9a195')
const dressed=new Color('#b9b3a5')
const mortar=new Color('#8b867b')
const stiles=new Color('#343834')
const glass=new Color('#405451')
const door=new Color('#303630')
const iron=new Color('#91958b')
const brass=new Color('#a18d60')
const steel=new Color('#777a75')
const asphalt=new Color('#737375')
const slab=new Color('#a09e95')
const stoneStyle=8.2
const up:Normal=[0,1,0]
const [ux,uz]=campusWorld(1,0).map((v,i)=>v-campusWorld(0,0)[i])
const [vx,vz]=campusWorld(0,1).map((v,i)=>v-campusWorld(0,0)[i])

type Opening = readonly [center:number,width:number,bottom:number,top:number,bars?:boolean]

function rearWindow(wall:Wall,[u,width,low,high,bars]:Opening,depth=.23) {
  const left=u-width*.5,right=u+width*.5
  wall.entrance(left,right,low,high,depth,mortar,dressed)
  wall.surface(left+.035,right-.035,low+.035,high-.032,stiles,-depth+.015,6)
  wall.glass(left+.09,right-.09,low+.075,high-.081,glass,1,-depth+.029,.47)
  wall.surface(left+.07,right-.07,low+.58,low+.626,stiles,-depth+.055,6)
  const transom=low+(high-low)*.63
  wall.surface(left+.07,right-.07,transom-.027,transom+.029,stiles,-depth+.057,6)
  wall.surface(u-.021,u+.021,transom+.025,high-.043,stiles,-depth+.061,6)
  for(const y of [transom+(high-transom)*.34,transom+(high-transom)*.65])
    wall.surface(left+.055,right-.055,y-.017,y+.017,stiles,-depth+.060,6)
  wall.fixture(left-.032,right+.032,low-.074,low+.008,-.024,.066,dressed,20)
  if(!bars) return
  for(let i=1;i<6;i++) {
    const x=left+width*i/6
    wall.fixture(x-.011,x+.011,low+.03,low+(high-low)*.63,.018,.045,iron)
    wall.side(x,low+(high-low)*.63,low+(high-low)*.72,-.057,.042,1,iron,6)
    wall.fixture(x-.012,x+.012,low+(high-low)*.72,high-.07,-.072,-.049,iron)
  }
  for(const y of [low+.11,low+(high-low)*.36,low+(high-low)*.65])
    wall.surface(left+.02,right-.02,y-.015,y+.015,iron,.036,6)
}

function band(wall:Wall,low:number,high:number,openings:readonly Opening[]) {
  let cursor=0
  for(const opening of openings) {
    const [u,width,start,end]=opening,left=u-width*.5,right=u+width*.5
    wall.surface(cursor,left,low,high,granite,0,21,stoneStyle)
    wall.surface(left,right,low,start,granite,0,21,stoneStyle)
    wall.surface(left,right,end,high,granite,0,21,stoneStyle)
    rearWindow(wall,opening)
    cursor=right
  }
  wall.surface(cursor,wall.width,low,high,granite,0,21,stoneStyle)
}

export function drawMainHallRearWing(wall:Wall,form:'wing'|'gable'|'return',eaves:number) {
  const w=wall.width
  const centers=form==='gable' ? [.255,.50,.745] : form==='return' ? [.51] :
    [.091,.182,.271,.420,.50,.581,.728,.818,.910]
  for(const [bottom,top,low,high,width,bars] of [
    [0,5.05,2.40,4.71,.89,true],
    [5.05,8.68,5.78,8.13,.96,false],
    [8.68,eaves,9.30,11.64,.90,false],
  ] as const) {
    band(wall,bottom,top,centers.map(center=>[center*w,width,low,high,bars]))
  }
  wall.surface(0,w,-2.35,0,granite,0,21,stoneStyle)
  wall.fixture(0,w,1.61,1.77,0,.147,dressed,20)
  wall.fixture(0,w,eaves-.26,eaves-.12,0,.132,dressed,20)
  if(form==='gable') {
    for(const u of [w*.50-.39,w*.50+.39]) rearWindow(wall,[u,.59,eaves+.48,eaves+2.23],-.018)
  }
}

function rose(wall:Wall,u:number,y:number) {
  for(let i=0;i<5;i++) {
    const angle=Math.PI*.5+i*2*Math.PI/5
    const petal=(a:number,r:number):[number,number]=>[u+Math.cos(angle+a)*r,y+Math.sin(angle+a)*r]
    wall.face([petal(-.42,.04),petal(-.40,.13),petal(.40,.13),petal(.42,.04)],.292,dressed,20)
  }
  wall.disc(u,y,.303,.034,mortar)
}

function rearArch(wall:Wall,low:number) {
  const u=wall.width*.5,half=1.03,seat=low+2.20,rise=1.09
  const arch=(t:number)=>seat+rise*Math.sqrt(Math.max(0,1-((t+.35)/1.35)**2))/.966
  const highlight=new Color('#c7c1b3')
  wall.entrance(u-half,u+half,low,seat+rise,.35,stiles,dressed)
  wall.surface(u-half+.055,u+half-.055,low+.017,seat-.09,door,-.278,6)
  for(const offset of [-.53,.53]) {
    const mid=u+offset
    wall.surface(mid-.40,mid+.40,low+.15,low+.84,stiles,-.263,6)
    wall.surface(mid-.36,mid+.36,low+.19,low+.76,door,-.248,20)
    wall.glass(mid-.36,mid+.36,low+.99,seat-.133,glass,1,-.263,.43)
    wall.surface(mid-.035,mid+.035,low+.99,seat-.13,stiles,-.24,6)
    wall.fixture(u+offset*.23-.018,u+offset*.23+.018,low+.96,low+1.14,-.255,-.193,brass)
  }
  wall.surface(u-.019,u+.019,low+.07,seat-.085,stiles,-.228,6)
  wall.surface(u-half+.06,u+half-.06,seat-.112,seat+.027,stiles,-.229,6)
  for(const side of [-1,1]) {
    const x=u+side*half
    for(let i=0;i<3;i++) {
      const a=x+side*i*.071,b=x+side*(i+1)*.071
      wall.fixture(Math.min(a,b),Math.max(a,b),low,seat,-.03,.15+i*.046,i===1?dressed:highlight,20)
    }
    rose(wall,x+side*.29,seat-.075)
    for(let i=0;i<16;i++) {
      const t=i/16,s=(i+1)/16
      const point=(p:number,width:number,height:number):[number,number]=>[
        u+side*p*(half+width),arch(p)+height*(1-p),
      ]
      const a=point(t,0,0),b=point(s,0,0)
      wall.face([a,b,[b[0],seat+rise+.23],[a[0],seat+rise+.23]],0,granite,21,stoneStyle)
      wall.face([[a[0],seat],[b[0],seat],b,a],-.269,glass,22,.38)
      for(let course=0;course<3;course++) {
        const w=course*.069,h=course*.086
        wall.face([point(t,w,h),point(s,w,h),point(s,w+.074,h+.09),point(t,w+.074,h+.09)],.147+course*.046,
          course===1?dressed:highlight,20)
      }
    }
    for(const x of [u+side*.25,u+side*.51,u+side*.78]) {
      wall.surface(x-.018,x+.018,seat,arch(Math.abs(x-u)/half)-.033,stiles,-.225,6)
    }
  }
  wall.surface(u-.026,u+.026,seat,seat+rise-.083,stiles,-.219,6)
  wall.fixture(u-.035,u+.035,seat+rise+.23,seat+rise+.41,.023,.26,stiles)
  wall.fixture(u-.093,u+.093,seat+rise+.37,seat+rise+.64,.18,.37,stiles)
  wall.fixture(u-.071,u+.071,seat+rise+.44,seat+rise+.62,.35,.377,new Color('#a49e7e'))
  wall.face([[u-.12,seat+rise+.64],[u+.12,seat+rise+.64],[u,seat+rise+.81],[u,seat+rise+.81]],.35,stiles)
}

export function drawMainHallRearTower(wall:Wall,threshold:number,height:number) {
  const w=wall.width,mid=w*.5,half=1.03,archTop=threshold+3.52
  const sidelights=[
    [mid-2.64,.82,threshold-.02,threshold+2.76,true],
    [mid+2.64,.82,threshold-.02,threshold+2.76,true],
  ] as const
  const [left,right]=sidelights
  wall.surface(0,mid-half, -1,threshold-.02,granite,0,21,stoneStyle)
  wall.surface(mid+half,w,-1,threshold-.02,granite,0,21,stoneStyle)
  for(const [before,after,bay] of [[0,mid-half,left],[mid+half,w,right]] as const) {
    const [u,width,start,end]=bay
    wall.surface(before,u-width*.5,threshold-.02,archTop,granite,0,21,stoneStyle)
    wall.surface(u+width*.5,after,threshold-.02,archTop,granite,0,21,stoneStyle)
    wall.surface(u-width*.5,u+width*.5,end,archTop,granite,0,21,stoneStyle)
    rearWindow(wall,[u,width,start,end,true])
  }
  wall.surface(mid-half,mid+half,-1,threshold,granite,0,21,stoneStyle)
  rearArch(wall,threshold)
  wall.fixture(0,w,archTop-.003,archTop+.15,-.04,.23,dressed,20)
  band(wall,archTop+.15,9.25,[.244,.347,.652,.754].map(x=>[x*w,.72,archTop+.53,8.89]))
  band(wall,9.25,12.40,[.254,.452,.548,.745].map(x=>[x*w,.64,9.76,11.64]))
  band(wall,12.40,15.30,[.288,.451,.549,.712].map(x=>[x*w,.61,12.89,14.50]))
  band(wall,15.30,18.36,[.448,.552].map(x=>[x*w,.57,15.95,17.82]))
  band(wall,18.36,height,[.272,.501,.728].map(x=>[x*w,.52,18.98,19.54]))
  for(const u of [.42,w-.42]) for(const [low,high,d] of [
    [-.68,threshold+3.15,.61],[threshold+3.15,10.19,.48],[10.19,14.44,.37],[14.44,height,.26],
  ]) {
    wall.fixture(u-.39,u+.39,low,high,-.07,d,granite,21,stoneStyle)
    wall.fixture(u-.448,u+.448,high-.147,high+.035,.004,d+.074,dressed,20)
  }
}

export function drawMainHallRearApproach(batch:GeometryBatch,geo:Geography) {
  const terrain=(x:number,z:number)=>geo.meshHeight(x,z),e=rearHallEntry,r=rearHallRamp
  const top=rearHallSill(terrain),foot=rearHallRampFoot(terrain)
  const at=(u:number,v:number,y:number):Vertex=>{
    const [x,z]=campusWorld(u,v)
    return [x,y,z]
  }
  const wall=new Wall(batch,at(e.left,mainHallBack,0),at(e.right,mainHallBack,0),[vx,0,vz],top)
  wall.deck(0,wall.width,top,0,e.landing-mainHallBack,slab,kuForecourtAggregate)
  for(let i=0;i<e.count;i++) {
    const run=(e.foot-e.landing)/e.count,near=e.landing-mainHallBack+i*run,y=top-(i+1)*.128
    wall.deck(0,wall.width,y,near,near+run,slab,kuForecourtAggregate)
    wall.surface(0,wall.width,y,y+.128,dressed,near,20)
  }
  for(const u of [e.left-.12,e.right-.10]) {
    const side=new Wall(batch,at(u,e.landing,0),at(u+.22,e.landing,0),[vx,0,vz],top)
    side.fixture(0,.22,top-.83,top+.089,-.023,e.foot-e.landing,granite,21,stoneStyle)
    side.fixture(-.027,.249,top+.059,top+.14,-.05,e.foot-e.landing+.034,dressed,20)
  }
  const rise=top-foot,length=r.right-r.left,normal=Math.hypot(rise,length)
  batch.quad(at(r.left,r.front,top),at(r.right,r.front,foot),at(r.right,r.back,foot),at(r.left,r.back,top),slab,
    [ux*rise/normal,length/normal,uz*rise/normal],kuForecourtAggregate,0,length,r.front-r.back)
  const rail=new Wall(batch,at(r.left,r.front,0),at(r.right,r.front,0),[vx,0,vz],top)
  rail.face([[0,top-.63],[length,foot-.22],[length,foot+.45],[0,top+.45]],.22,granite,21,stoneStyle)
  batch.quad(at(r.right,r.front-.016,foot-.14),at(r.left,r.front-.016,top-.14),
    at(r.left,r.front-.016,top+.45),at(r.right,r.front-.016,foot+.45),granite,
    [-vx,0,-vz],21,stoneStyle,length,.59)
  batch.quad(at(r.right,r.front+.221,foot-.20),at(r.right,r.front-.016,foot-.20),
    at(r.right,r.front-.016,foot+.451),at(r.right,r.front+.221,foot+.451),granite,
    [ux,0,uz],21,stoneStyle,.24,.65)
  batch.quad(at(r.left,r.front+.251,top+.492),at(r.right,r.front+.251,foot+.492),
    at(r.right,r.front-.018,foot+.492),at(r.left,r.front-.018,top+.492),dressed,up,20)
  for(let i=0;i<=6;i++) {
    const u=r.left+(r.right-r.left)*i/6,y=top-rise*i/6
    rail.surface(u-r.left-.009,u-r.left+.009,y-.35,y+.43,mortar,.224,6)
  }

  const cooler=mainHallTowerU-3.13
  const equipment=new Wall(batch,at(cooler-.42,mainHallBack+.41,0),at(cooler+.42,mainHallBack+.41,0),[vx,0,vz],1.6)
  const y=terrain(...campusWorld(cooler,mainHallBack+.64))+.16
  equipment.fixture(0,.84,y,y+1.19,-.28,.09,iron,20)
  for(let h=.17;h<1.12;h+=.094) equipment.fixture(.083,.667,y+h,y+h+.034,.08,.109,steel)
  for(const u of [.12,.74]) equipment.fixture(u-.054,u+.054,y-.12,y,-.28,.08,steel)
  const pipe=at(cooler+.56,mainHallBack+.46,y+.70)
  tube(batch,pipe,at(cooler+.61,mainHallBack+.41,y-.09),.021,iron)
  tube(batch,at(cooler+.61,mainHallBack+.41,y-.09),at(cooler+.90,mainHallBack+.53,y-.095),.022,iron)

  drawRearParking(batch,terrain,at)
}

function drawRearParking(batch:GeometryBatch,terrain:(x:number,z:number)=>number,at:(u:number,v:number,y:number)=>Vertex) {
  const grade=(u:number,v:number,lift:number)=>at(u,v,terrain(...campusWorld(u,v))+lift)
  const ground=(u:number,v:number)=>grade(u,v,.075)
  const line=(u:number,v:number)=>grade(u,v,.184)
  for(const [left,right,wall] of [[-24.65,-7.9,220.58],[3.05,20.97,220.50]]) {
    for(let u=left;u<right;u+=.64) {
      const b=Math.min(u+.64,right)
      for(let v=wall;v<226.30;v+=.69) {
        const d=Math.min(v+.69,226.3)
        batch.quad(ground(u,d),ground(b,d),ground(b,v),ground(u,v),asphalt,up,kuRoadAsphalt,0,b-u,d-v)
      }
    }
    // Short white parking dividers stop before the road.
    for(let i=0;i<=5;i++) {
      const u=left+.38+(right-left-.76)*i/5
      batch.quad(line(u-.038,221.01),line(u+.038,221.01),line(u+.038,225.17),line(u-.038,225.17),dressed,up,5)
    }
  }
  const l=6.05,w=1.12
  for(let v=221.12;v<225.01;v+=.47)
    batch.quad(line(l,v),line(l+.075,v),line(l+w,v+.38),line(l+w-.075,v+.38),dressed,up,5)

  drawWheelchairRoadMark((x,y)=>[4.42+x*1.37,224.24+y*1.37],points=>{
    for(let i=1;i+1<points.length;i++)
      batch.tri(line(...points[0]),line(...points[i]),line(...points[i+1]),dressed,up,5)
  },(a,b,width)=>{
    const d=Math.hypot(b[0]-a[0],b[1]-a[1])
    const u=(b[1]-a[1])*width*.65/d,v=(a[0]-b[0])*width*.65/d
    batch.quad(line(a[0]-u,a[1]-v),line(a[0]+u,a[1]+v),line(b[0]+u,b[1]+v),line(b[0]-u,b[1]-v),dressed,up,5)
  })

  const gx=mainHallTowerU-1.98,gz=rearHallEntry.foot+.04
  for(let i=0;i<9;i++) {
    const u=gx+i*.046
    batch.quad(line(u,gz),line(u+.021,gz),line(u+.021,gz+.36),line(u,gz+.36),steel,up,5)
  }
}
