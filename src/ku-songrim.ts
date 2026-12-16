import { Color } from 'three'
import type { GeometryBatch, Normal, Vertex } from './meshes'
import { Wall } from './gwanak-facades'
import { tube } from './traffic-fixtures'
import { songrimPiers, songrimRoom, songrimTables, sudangAlong, sudangDoor, sudangOut } from './ku-sudang-layout'

type At = (u:number,d:number,h:number)=>Vertex
const wallPaint=new Color('#c6c0b2')
const padded=new Color('#aaa198')
const ceiling=new Color('#e1dcce')
const floorTile=new Color('#5e5c58')
const skirt=new Color('#6d6254')
const bronze=new Color('#9c7a56')
const wood=new Color('#67503c')
const leather=new Color('#76563d')
const tableWood=new Color('#9c7957')
const napkin=new Color('#e8e0ce')
const crockery=new Color('#e5e5d8')
const glass=new Color('#abbfbc')
const silver=new Color('#b6b5a8')
const warm=new Color('#fce8bb')
const black=new Color('#302e2b')
const projector=new Color('#bcb9ad')
const up:Normal=[0,1,0]
const down:Normal=[0,-1,0]
const outward:Normal=[sudangOut[0],0,sudangOut[1]]
const inside:Normal=[-sudangOut[0],0,-sudangOut[1]]
const along:Normal=[sudangAlong[0],0,sudangAlong[1]]
const reverse:Normal=[-sudangAlong[0],0,-sudangAlong[1]]

function diningTable(batch:GeometryBatch,at:At,u:number,d:number,h:number,rotation:number) {
  const p=(x:number,z:number,y:number)=>at(u+x,d+z,h+y)
  tube(batch,p(0,0,.015),p(0,0,.072),.32,wood,.31,12)
  tube(batch,p(0,0,.063),p(0,0,.723),.122,wood,.113,10)
  tube(batch,p(0,0,.722),p(0,0,.767),.878,wood,.905,28)
  const circle=(x:number,z:number,y:number,r:number,color:Color,steps=16)=>{
    const center=p(x,z,y)
    for(let i=0;i<steps;i++) {
      const a=i*2*Math.PI/steps,b=(i+1)*2*Math.PI/steps
      batch.tri(center,p(x+Math.cos(a)*r,z+Math.sin(a)*r,y),p(x+Math.cos(b)*r,z+Math.sin(b)*r,y),color,up,6)
    }
  }
  circle(0,0,.768,.903,tableWood,28)
  circle(0,0,.782,.405,new Color('#856a4a'))
  for(let i=0;i<8;i++) {
    const angle=i*Math.PI*.25+rotation
    const x=Math.cos(angle),z=Math.sin(angle)
    const seat=(r:number,t:number,h:number)=>p(x*r-z*t,z*r+x*t,h)
    batch.quad(seat(.83,-.208,.468),seat(1.245,-.208,.468),seat(1.245,.208,.468),seat(.83,.208,.468),leather,up,6)
    const back=new Wall(batch,seat(1.256,-.21,0),seat(1.256,.21,0),
      [sudangAlong[0]*x+sudangOut[0]*z,0,sudangAlong[1]*x+sudangOut[1]*z],.952)
    for(let section=0;section<7;section++) {
      const a=back.width*section/7,b=back.width*(section+1)/7
      const taper=Math.abs(section-3)/3
      back.fixture(a+.001,b-.001,.481,.955-.07*taper*taper,-.065,.023,leather)
    }
    for(const side of [-.175,.175]) {
      tube(batch,seat(.868,side,0),seat(.887,side,.466),.020,wood,undefined,6)
      tube(batch,seat(1.284,side,0),seat(1.251,side,.491),.020,wood,undefined,6)
    }
    batch.quad(seat(.58,-.14,.770),seat(.861,-.14,.770),seat(.861,.14,.770),seat(.58,.14,.770),napkin,up,6)
    circle(.699*x,.699*z,.774,.105,crockery,10)
    circle(.699*x,.699*z,.778,.076,new Color('#cbc8b8'),10)
    const [cupX,cupZ]=[x*.57-z*.129,z*.57+x*.129]
    tube(batch,p(cupX,cupZ,.772),p(cupX,cupZ,.827),.028,glass,.035,8)
    tube(batch,seat(.616,.122,.779),seat(.803,.122,.779),.006,silver,undefined,5)
    tube(batch,seat(.618,.141,.779),seat(.803,.141,.779),.006,silver,undefined,5)
  }
}

export function drawSongrim(batch:GeometryBatch,at:At) {
  const {left,right,back,ceiling:head}=songrimRoom
  const level=sudangDoor.threshold
  const localWall=(a:number,b:number,c:number,d:number,normal:Normal)=>
    new Wall(batch,at(a,b,level),at(c,d,level),normal,head)
  const rect=(a:number,b:number,c:number,d:number,y:number,tint:Color,kind:number,normal:Normal=up)=>
    batch.quad(at(a,b,y),at(c,b,y),at(c,d,y),at(a,d,y),tint,normal,kind,0,c-a,b-d)
  rect(left,.006,right,back,level,floorTile,77)
  rect(left,0,right,back,level+head,ceiling,42,down)

  const rear=localWall(left,back,right,back,outward)
  const width=rear.width
  rear.surface(0,width,head-.077,head,wallPaint,.006,42)
  for(let x=0;x<width;x+=1.62) {
    const end=Math.min(x+1.62,width)
    rear.fixture(x+.005,end-.004,.07,head-.055,-.037,.015,padded,42)
    rear.fixture(x,end,.017,.081,-.018,.035,skirt,6)
  }
  for(const [u,face] of [[left,along],[right,reverse]] as const) {
    const side=localWall(u,back,u,0,face)
    side.surface(0,side.width,0,head,wallPaint,0,42)
    side.fixture(0,side.width,0,.083,-.011,.022,skirt,6)
    for(const d of [1.95,5.1,8.45]) {
      side.fixture(d-.10,d+.10,2.14,2.46,0,.05,bronze,6)
      side.surface(d-.075,d+.076,2.17,2.43,warm,.065,6)
    }
  }
  const face=localWall(left,0,right,0,inside)
  for(const [u,d,w,v] of songrimPiers) {
    face.fixture(u-left-w*.5,u-left+w*.5,.012,head,-d-v*.5,-d+v*.5,wallPaint,42)
  }
  face.surface(0,face.width,2.80,head,wallPaint,.025,42)
  for(const [a,b] of [[left,sudangDoor.center-sudangDoor.width*.5],[sudangDoor.center+sudangDoor.width*.5,right]]) {
    face.fixture(a-left,b-left,0,.077,-.010,.039,skirt,6)
    face.fixture(a-left,b-left,2.71,2.75,-.12,.034,silver,6)
  }

  const strip=(a:number,b:number,c:number,d:number,y:number,tint:Color)=>
    rect(a,b,c,d,level+y,tint,42,down)
  for(const [a,b] of [[left,left+.66],[15.72,16.17],[25.10,25.57],[right-.62,right]]) {
    strip(a,0,b,back,head-.227,ceiling)
    strip(a-.024,-.06,b+.028,back+.06,head-.259,ceiling)
  }
  for(const [a,b] of [[0,-.58],[-3.68,-4.06],[-7.28,-7.67],[back+.61,back]]) {
    strip(left,a,right,b,head-.222,ceiling)
    strip(left+.08,a-.032,right-.063,b+.032,head-.256,ceiling)
  }
  for(const u of [9.25,12.04,16.17,19.13,22.17,25.93,28.68,32.25]) {
    for(const d of [-1.74,-5.14,-8.86]) {
      const y=level+head-.018
      tube(batch,at(u,d,y+.027),at(u,d,y),.112,bronze,.111,16)
      tube(batch,at(u,d,y+.013),at(u,d,y-.018),.087,warm,undefined,16)
      for(let i=0;i<12;i++) {
        const a=i*Math.PI/6,b=(i+1)*Math.PI/6
        batch.tri(at(u,d,y-.019),at(u+Math.cos(a)*.079,d+Math.sin(a)*.079,y-.019),
          at(u+Math.cos(b)*.079,d+Math.sin(b)*.079,y-.019),warm,down,14)
      }
      const [x,z]=[u+.57,d-.48]
      for(let i=0;i<18;i++) {
        const a=i*Math.PI/9,b=(i+1)*Math.PI/9
        batch.quad(at(x+Math.cos(a)*.199,z+Math.sin(a)*.199,y-.016),at(x+Math.cos(b)*.199,z+Math.sin(b)*.199,y-.016),
          at(x+Math.cos(b)*.232,z+Math.sin(b)*.232,y-.016),at(x+Math.cos(a)*.232,z+Math.sin(a)*.232,y-.016),projector,down,6)
      }
    }
  }
  const screen=localWall(19.8,back,23.6,back,outward)
  screen.fixture(.16,3.65,2.74,2.84,0,.18,projector)
  const media=localWall(22.62,-5.40,23.18,-5.40,outward)
  media.fixture(0,media.width,2.69,2.865,-.38,0,projector)
  media.round(media.width*.5,-.191,2.86,head,.036,.038,black)
  media.surface(.065,.175,2.733,2.797,black,.003,6)

  const clock=localWall(11.02,-.48,11.34,-.48,inside)
  const center=clock.width*.50
  clock.disc(center,2.31,.012,.211,black)
  clock.disc(center,2.31,.023,.179,padded)
  for(let i=0;i<12;i++) {
    const a=i*Math.PI/6
    clock.disc(center+.148*Math.cos(a),2.31+.148*Math.sin(a),.034,.010,black)
  }
  clock.face([[center-.012,2.30],[center+.012,2.30],[center+.036,2.418],[center+.022,2.420]],.038,black,6)
  clock.face([[center,2.297],[center,2.319],[center-.117,2.289],[center-.117,2.278]],.039,black,6)
  for(const [index,[u,d]] of songrimTables.entries()) diningTable(batch,at,u,d,level,index*.19)
}
