import { Color } from 'three'
import { anamSign } from './anam-signs'
import type { GeometryBatch, Normal } from './meshes'
import { sportsCenter as s } from './ku-sports-center-layout'
import { at, padSurface, wall } from './ku-sports-center-mesh'
import { sportsSupportRooms, type SportsSupportRoom } from './ku-sports-support-layout'
import { toiletFixture } from './ku-sports-wash'
import { tube } from './traffic-fixtures'

const paint=new Color('#d4d0c5')
const tile=new Color('#bdb6aa')
const ceiling=new Color('#e3ded0')
const warm=new Color('#ad8567')
const panel=new Color('#706e65')
const charcoal=new Color('#303536')
const steel=new Color('#8f9390')
const concrete=new Color('#a7a8a3')
const grayFloor=new Color('#979b99')
const paleFloor=new Color('#c2c0b5')
const pale=new Color('#eeede2')
const cushion=new Color('#737a75')
const water=new Color('#9ba9a6')
const ivory=new Color('#e7e2d9')
const down:Normal=[0,-1,0]
const head=2.66

const labelNames={
  lockers:'sportsSupportLockers','weights-office':'sportsSupportWeightsOffice',
  prep:'sportsSupportPrep',break:'sportsSupportBreak',department:'sportsSupportDepartment',
  'department-storage':'sportsSupportDepartmentStorage','upper-storage':'sportsSupportStorage',
  'instructor-entry':'sportsSupportInstructor','instructor-north':'sportsSupportInstructor','instructor-east':'sportsSupportInstructor',
} as const

function box(batch:GeometryBatch,a:number,b:number,c:number,d:number,y:number,h:number,color:Color,kind=6) {
  const face=wall(batch,a,d,b,d,y,h,-1)
  face.fixture(0,face.width,0,h,c-d,0,color,kind)
}

function rod(batch:GeometryBatch,u:number,d:number,y:number,v:number,f:number,z:number,radius:number,color=steel) {
  tube(batch,at(u,d,y),at(v,f,z),radius,color,radius,8)
}

function roomEdges(batch:GeometryBatch,glazing:GeometryBatch,room:typeof sportsSupportRooms[number],y:number,count:number) {
  const {left:a,right:b,far:c,near:d}=room
  const wash=room.id.startsWith('instructor')
  for(const side of ['far','near','left','right'] as const){
    const depth=side==='near'?d:c
    const edge=side==='right'?b:a
    const across=side==='near'||side==='far'
    const surface=across?wall(batch,a,depth,b,depth,y,head,side==='near'?-1:1):
      wall(batch,edge,c,edge,d,y,head,side==='left'?-1:1)
    const color=wash?tile:paint,kind=wash?69:67
    const door=(room as SportsSupportRoom).doors.find(option=>option.side===side)
    if(door){
      const center=door.at-(across?a:c),start=center-door.width*.5,end=center+door.width*.5
      const plane=door.shared?-.010:0
      surface.surface(0,start,0,head,color,plane,kind)
      surface.surface(end,surface.width,0,head,color,plane,kind)
      surface.surface(start,end,2.15,head,color,plane,kind)
      if(door.shared) continue
      for(const position of [start,end]){
        surface.fixture(position-.037,position+.037,0,2.18,-.056,.047,charcoal)
      }
      surface.fixture(start-.038,end+.039,2.125,2.181,-.048,.049,charcoal)
      const countLeaves=door.doubles?2:1
      for(let index=0;index<countLeaves;index++){
        const hinge=index===0?door.at+door.width*.5:door.at-door.width*.5
        const dir=side==='far'||side==='left'?1:-1
        const clearance=door.width/countLeaves-.105
        const leaf=across?wall(batch,hinge,depth,hinge+(index===0?-.08:.08),depth+dir*clearance,y,2.115):
          wall(batch,edge,hinge,edge+dir*clearance,hinge-.088,y,2.115)
        leaf.fixture(.011,leaf.width-.015,.028,2.113,-.032,.036,charcoal)
        if(!wash && room.id!=='prep'){
          leaf.translucentPane(glazing,leaf.width*.35,leaf.width*.66,1.21,1.89,water,.040,.48)
        }
        leaf.fixture(leaf.width-.108,leaf.width-.082,.851,1.084,-.049,.061,steel)
      }
      if(!door.shared && !(room.id==='department'&&side==='near') && !(room.id==='prep'&&side==='far') &&
         !(room.id==='instructor-entry'&&side!=='near')){
        const label=Math.min(surface.width-.25,end+.29)
        surface.fixture(label-.217,label+.218,1.44,1.727,-.017,.041,charcoal)
        surface.signFace(anamSign(labelNames[room.id],count),.396,.21,label,1.581,.047)
      }
      continue
    }
    surface.surface(0,surface.width,0,head,color,0,kind)
    surface.fixture(.011,surface.width-.009,0,.092,-.014,.024,panel)
    if(side==='far' && (room.id==='weights-office'||room.id==='lockers'||room.id==='break')){
      const back=wall(batch,a,c,b,c,y,head,-1)
      back.glass(.66,Math.min(surface.width-.30,3.68),1.35,2.26,water,1,.022,.52)
      back.fixture(.58,Math.min(surface.width-.27,3.74),1.306,1.359,-.021,.038,steel)
    }
    if(side==='near' && room.id==='department-storage'){
      const front=wall(batch,a,d,b,d,y,head)
      for(const u of [.95,3.25]){
        front.glass(u-.54,u+.61,1.29,2.32,water,1,.021,.52)
        front.fixture(u-.61,u+.68,1.244,1.319,-.017,.046,steel)
      }
    }
  }
}

function lockers(batch:GeometryBatch,r:SportsSupportRoom,y:number) {
  const length=(r.right-r.left-.16)/10
  const near=wall(batch,r.left+.08,-17.17,r.right-.08,-17.17,y,2.18,-1)
  near.fixture(0,near.width,0,2.18,-.63,0,panel)
  const faces=[
    [near,10,length],
    [wall(batch,36.82,-17.14,36.82,-14.98,y,2.18),7,(17.14-14.98)/7],
    [wall(batch,40.72,-15.42,40.72,-17.14,y,2.18),8,(17.14-15.42)/8],
  ] as const
  for(const [face,num,pitch] of faces){
    face.fixture(.006,face.width-.006,.009,2.167,-.57,-.016,panel)
    for(let row=0;row<2;row++) for(let i=0;i<num;i++){
      const a=pitch*i+.011,b=pitch*(i+1)-.012,low=.116+row*1.015,high=low+.968
      face.fixture(a,b,low,high,-.02,.021,warm,44)
      face.fixture(b-.051,b-.033,low+.42,low+.57,.019,.047,charcoal)
      face.surface(a+.034,a+.084,high-.144,high-.111,steel,.025,6)
    }
  }
}

function desk(batch:GeometryBatch,a:number,b:number,c:number,d:number,y:number) {
  box(batch,a,b,c,d,y+.72,.057,paleFloor)
  for(const u of [a+.105,b-.105]){
    for(const v of [c+.085,d-.087]) rod(batch,u,v,y+.019,u,v,y+.728,.022,charcoal)
  }
}

function chair(batch:GeometryBatch,u:number,d:number,y:number,facing=1) {
  box(batch,u-.20,u+.20,d-.168,d+.165,y+.414,.079,cushion)
  const rear=d+facing*.164
  box(batch,u-.199,u+.199,rear-.026,rear+.029,y+.51,.363,cushion)
  for(const x of [u-.170,u+.169]){
    for(const f of [d-.140,d+.137]) rod(batch,x,f,y+.009,x,f,y+.416,.018,charcoal)
  }
}

function shelves(batch:GeometryBatch,boxBounds:SportsSupportRoom['fixtures'][number],y:number,closed=false,onRight=false) {
  const {left:a,right:b,far:c,near:d}=boxBounds
  const alongU=b-a>d-c
  const edge=onRight?a:b
  const front=alongU?wall(batch,a,d,b,d,y,2.08,-1):wall(batch,edge,c,edge,d,y,2.08,onRight?-1:1)
  const depth=alongU?d-c:b-a
  front.fixture(0,front.width,0,2.08,-depth,-depth+.061,panel)
  for(let h=.114;h<2.0;h+=.427){
    front.fixture(.015,front.width-.014,h,h+.041,-depth+.027,.009,warm)
  }
  const count=Math.max(1,Math.round(front.width/.675))
  for(let i=0;i<=count;i++){
    const u=i*front.width/count
    front.fixture(Math.max(0,u-.036),Math.min(front.width,u+.033),.016,2.077,-depth+.026,.012,warm)
  }
  if(closed) front.fixture(.025,front.width-.024,.082,.732,-.003,.034,warm)
}

function supportFurniture(batch:GeometryBatch,room:typeof sportsSupportRooms[number],y:number) {
  switch(room.id){
    case 'lockers':
      lockers(batch,room,y)
      break
    case 'weights-office': {
      desk(batch,42.94,45.73,-16.36,-15.36,y)
      for(const u of [43.25,43.91,44.57,45.25]){
        chair(batch,u,-16.66,y,-1)
        chair(batch,u,-15.06,y)
      }
      const tv=wall(batch,47.54,-16.99,47.54,-15.39,y,2.35,-1)
      tv.fixture(.025,tv.width-.03,1.18,2.04,-.028,.036,charcoal)
      tv.surface(.05,tv.width-.056,1.21,2.014,steel,.038,6)
      break
    }
    case 'department':
      desk(batch,14.35,16.22,-7.34,-6.43,y)
      for(const u of [14.64,15.64]){
        chair(batch,u,-7.62,y,-1)
        chair(batch,u,-6.14,y)
      }
      // The drawing locates a sofa on the east wall, plus a fridge and water dispenser by the entry.
      box(batch,16.98,17.82,-7.91,-5.98,y+.34,.22,cushion)
      box(batch,17.57,17.86,-7.92,-5.98,y+.53,.35,cushion)
      for(const f of [-7.96,-6.10]) box(batch,16.97,17.87,f,f+.125,y+.41,.28,cushion)
      box(batch,13.90,14.36,-9.03,-8.53,y+.02,.922,steel)
      box(batch,14.45,15.03,-9.02,-8.49,y+.02,1.48,pale)
      const dispenser=wall(batch,13.90,-8.522,14.36,-8.522,y,1.20,-1)
      dispenser.fixture(.062,.377,.61,.771,-.044,.013,charcoal)
      dispenser.fixture(.104,.147,.824,.872,-.013,.021,steel)
      const fridge=wall(batch,14.45,-8.481,15.03,-8.481,y,1.49,-1)
      fridge.fixture(.058,.086,.479,.721,-.014,.032,steel)
      fridge.surface(.010,fridge.width-.01,1.105,1.119,steel,.015,6)
      box(batch,13.89,17.82,-5.45,-4.91,y+.075,.575,warm)
      break
    case 'department-storage':
      desk(batch,13.81,16.48,-3.36,-1.89,y)
      for(const u of [14.25,15.24]){
        chair(batch,u,-3.66,y,-1)
        chair(batch,u,-1.62,y)
      }
      chair(batch,16.73,-2.55,y)
      const board=wall(batch,12.09,-4.17,12.09,-1.86,y,head,1)
      board.fixture(.026,board.width-.025,1.05,2.13,-.026,.018,steel)
      board.surface(.065,board.width-.063,1.083,2.090,pale,.024,67)
      shelves(batch,room.fixtures[1],y)
      break
    case 'upper-storage':
    case 'prep':
      for(const fixture of room.fixtures) shelves(batch,fixture,y,room.id==='prep',fixture.left>(room.left+room.right)*.5)
      break
    case 'break':
      box(batch,12.57,13.10,-17.52,-15.77,y+.375,.22,cushion)
      box(batch,12.55,12.74,-17.52,-15.77,y+.563,.42,cushion)
      box(batch,13.66,14.44,-17.66,-17.03,y+.39,.062,paleFloor)
      break
    case 'instructor-north':
    case 'instructor-east': {
      const north=room.id==='instructor-north',u=north?8.36:8.74,d=north?-17.35:-13.14
      toiletFixture(batch,u,d,y)
      const edge=room.right-.05,f=room.near-.62
      box(batch,edge-.47,edge,f-.64,f-.04,y+.67,.19,ivory)
      rod(batch,edge-.083,f-.31,y+.86,edge-.083,f-.31,y+.99,.017,steel)
      rod(batch,edge-.083,f-.31,y+.985,edge-.198,f-.31,y+.985,.015,steel)
      const mirror=wall(batch,edge,f-.65,edge,f-.028,y,head,-1)
      mirror.fixture(.012,mirror.width-.013,1.08,1.94,-.015,.028,steel)
      mirror.glass(.040,mirror.width-.04,1.112,1.92,water,1,.036,2.74)
      padSurface(batch,u-.19,u+.17,d-.65,d-.49,y+.007,steel)
      break
    }
  }
}

export function drawSportsSupportRooms(batch:GeometryBatch,glazing:GeometryBatch,count:number) {
  for(const room of sportsSupportRooms){
    const y=(room.floor===1?s.floor:s.secondFloor)+room.elevation,wash=room.id.startsWith('instructor')
    padSurface(batch,room.left,room.right,room.far,room.near,y,wash?paleFloor:grayFloor,wash?69:67)
    padSurface(batch,room.left,room.right,room.far,room.near,y+head,ceiling,wash?69:67,down)
    roomEdges(batch,glazing,room,y,count)
    for(let d=room.far+.71;d<room.near-.37;d+=1.69){
      const u=(room.left+room.right)*.5
      padSurface(batch,u-.29,u+.29,d-.154,d+.155,y+head-.020,pale,34,down,.88)
    }
    supportFurniture(batch,room,y)
  }
  const blank=wall(batch,7.57,-11.76,9.18,-11.76,s.secondFloor,2.77,-1)
  blank.surface(0,blank.width,0,blank.height,paint,0,67)
  const cap=wall(batch,12.38,-11.49,12.45,-11.49,s.floor,2.77,-1)
  cap.surface(0,cap.width,0,cap.height,paint,0,67)
}
