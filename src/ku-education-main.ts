import { Color } from 'three'
import { anamSign } from './anam-signs'
import { Wall } from './gwanak-facades'
import { streetShrub } from './kkachigogae-street'
import {
  educationMain as e,educationMainBankY,educationMainLeft,educationMainNormal,educationMainPoint,
  educationMainRight,educationMainRiser,educationMainTread,educationMainWidth,
} from './ku-education-main-layout'
import { kuRoadAsphalt, kuRoadPaint, kuTactileGuide } from './ku-street-materials'
import type { GeometryBatch, Normal, Vertex } from './meshes'
import { tube } from './traffic-fixtures'
import { drawWheelchairRoadMark } from './wheelchair-road-mark'

type Point=[number,number]
type Pave=(outline:Point[],lift:number,tint:Color,kind:number)=>void

const stone=new Color('#a09b8d')
const dressed=new Color('#a8a393')
const recess=new Color('#605f58')
const frame=new Color('#3d403e')
const glass=new Color('#45575a')
const blind=new Color('#9baba5')
const darkGlass=new Color('#292f30')
const doorMetal=new Color('#2a2b28')
const rail=new Color('#666962')
const railLight=new Color('#96978a')
const notice=new Color('#e4e0d4')
const earth=new Color('#71714e')
const bark=new Color('#635447')
const asphalt=new Color('#616364')
const blue=new Color('#256691')
const paint=new Color('#d9dcd6')
const yellow=new Color('#be9b4d')
const cone=new Color('#ae4e2f')
const up:Normal=[0,1,0]
const stoneKind=68
const stairKind=65

const position=(u:number,d:number,y:number):Vertex=>{
  const [x,z]=educationMainPoint(u,d)
  return [x,y,z]
}

export function drawEducationMainFront(batch:GeometryBatch,bottom:number,top:number) {
  const wall=new Wall(batch,position(0,0,bottom),position(educationMainWidth,0,bottom),educationMainNormal,top-bottom)
  renderWall(wall,bottom,true,[2.22,5.08,e.door,10.91,13.83])
  const inset=.53
  const roofRail=(u:number,height:number)=>position(u,-inset,top+height)
  const last=wall.width-.33
  for(const y of [.35,.77]){
    tube(batch,roofRail(.44,y),roofRail(6.4,y),.012,rail,.012,8)
    tube(batch,roofRail(6.4,y),roofRail(last,y),.012,railLight,.012,8)
  }
  for(let u=.51;u<last;u+=2.33) tube(batch,roofRail(u,.02),roofRail(u,.89),.018,rail,.018,8)
}

export function drawEducationMainSide(wall:Wall,bottom:number,east:boolean) {
  if(wall.width<3.12){
    wall.surface(0,wall.width,0,wall.height,stone,0,stoneKind)
    wall.fixture(0,wall.width,wall.height-.17,wall.height+.012,-.11,.082,dressed,stoneKind)
    return
  }
  const width=wall.width
  const count=Math.max(1,Math.round(width/(east?2.91:3.12)))
  const windows=Array.from({length:count},(_,i)=>(i+.5)*width/count)
  renderWall(wall,bottom,false,windows)
}

function renderWall(wall:Wall,bottom:number,front:boolean,centers:number[]) {
  const {width:w,height:h}=wall
  const floor=e.floor-bottom
  const windowStartTop=2.79
  const rowHeight=2.995
  let covered=0
  for(let row=0;row<3;row++){
    const sill=floor+.86+row*rowHeight
    const head=Math.min(h-.34,floor+windowStartTop+row*rowHeight)
    const low=front&&row===0?floor:sill
    wall.surface(0,w,covered,low,stone,0,stoneKind)
    let right=0
    for(let i=0;i<centers.length;i++){
      const center=centers[i]
      if(front&&row===0&&i===2){
        const a=center-e.doorWidth*.5-.13,b=center+e.doorWidth*.5+.13,doorHead=floor+2.36
        wall.surface(right,a,low,head,stone,0,stoneKind)
        wall.surface(a,b,doorHead,head,stone,0,stoneKind)
        wall.entrance(a,b,floor,doorHead,e.recess,recess,dressed)
        wall.fixture(a-.12,a+.065,floor,doorHead,-.062,.041,dressed,stairKind)
        wall.fixture(b-.065,b+.12,floor,doorHead,-.062,.041,dressed,stairKind)
        wall.fixture(a-.127,b+.127,doorHead-.046,doorHead+.124,-.072,.065,dressed,stairKind)
        wall.shopfront(a+.18,b-.18,floor+.049,doorHead-.09,center,e.doorWidth-.38,doorMetal,darkGlass,-e.recess+.047)
        wall.fixture(center+.17,center+.351,floor+1.09,floor+1.237,-e.recess+.061,-e.recess+.103,notice)
        wall.fixture(center+.201,center+.379,floor+1.274,floor+1.50,-e.recess+.061,-e.recess+.103,notice)
        right=b
        continue
      }
      const half=front?.432:.355+(i%3===1?.024:0)
      const a=center-half,b=center+half
      wall.surface(right,a,low,head,stone,0,stoneKind)
      wall.surface(a,b,low,sill,stone,0,stoneKind)
      wall.entrance(a,b,sill,head,.228,recess,dressed)
      wall.glass(a+.073,b-.067,sill+.09,head-.076,glass,1,-.202,.41)
      if((front&&i>1&&row>0)||(i+row*2)%7===4) {
        wall.surface(a+.080,b-.078,sill+.77,head-.088,blind,-.194,44)
      }
      wall.fixture(a+.045,b-.043,sill+.737,sill+.795,-.213,-.184,frame)
      wall.fixture(a-.023,b+.023,sill-.093,sill+.018,-.208,.061,dressed,stoneKind)
      wall.fixture(a-.027,b+.027,head-.051,head+.021,-.129,.041,dressed,stoneKind)
      right=b
    }
    covered=head
    wall.surface(right,w,low,covered,stone,0,stoneKind)
  }
  wall.surface(0,w,covered,h-.131,stone,0,stoneKind)
  wall.fixture(0,w,h-.157,h+.012,-.104,.092,dressed,stoneKind)
}

export function drawEducationMainCourt(batch:GeometryBatch,pave:Pave,count:number) {
  const place=position
  const span=(a:number,b:number,c:number,d:number)=>[educationMainPoint(a,c),educationMainPoint(b,c),educationMainPoint(b,d),educationMainPoint(a,d)]
  const slab=(a:number,b:number,c:number,d:number,y:number,tint:Color,kind:number)=>
    batch.quad(place(a,c,y),place(b,c,y),place(b,d,y),place(a,d,y),tint,up,kind,0,b-a,d-c)
  const front=(a:number,b:number,d:number,y:number,h:number)=>
    new Wall(batch,place(a,d,y),place(b,d,y),educationMainNormal,h)

  pave(span(-2,21.4,e.lawnEdge,14.88),e.pavementLift,asphalt,kuRoadAsphalt)
  const left=educationMainLeft,right=educationMainRight
  for(const [a,b] of [[e.lawnLeft,left],[right,e.lawnRight]]){
    const y=educationMainBankY(e.lawnEdge)
    const yBack=educationMainBankY(0)
    slab(a,b,0,1.25,yBack,earth,0)
    batch.quad(place(a,1.25,yBack),place(b,1.25,yBack),place(b,e.lawnEdge,y),place(a,e.lawnEdge,y),earth,up,0)
    const wall=front(a,b,e.lawnEdge,e.road-.12,y-e.road+.12)
    wall.fixture(0,wall.width,0,wall.height,-.116,.025,dressed,stairKind)
    wall.fixture(0,wall.width,wall.height-.075,wall.height+.039,-.172,.065,stone,stairKind)
  }
  slab(left,right,0,e.landing,e.floor,dressed,stairKind)
  for(let i=0;i<e.stepCount;i++){
    const back=e.landing+educationMainTread*i,edge=back+educationMainTread
    const y=e.floor-educationMainRiser*(i+1)
    slab(left,right,back,edge,y,dressed,stairKind)
    const face=front(left,right,back,y,educationMainRiser)
    face.fixture(0,face.width,0,educationMainRiser,-.019,.022,dressed,stairKind)
    face.fixture(0,face.width,educationMainRiser-.025,educationMainRiser,-.032,.035,stone,stairKind)
  }
  for(const u of [left,right]){
    const wall=new Wall(batch,place(u,e.nosing,e.road-.067),place(u,e.landing,e.road-.067),
      [educationMainNormal[2],0,-educationMainNormal[0]],e.floor-e.road)
    wall.face([[0,0],[wall.width,0],[wall.width,e.floor-e.road+.13],[0,.42]],0,dressed,stairKind)
  }
  pave(span(e.door-.63,e.door+.66,e.nosing+.21,e.nosing+.48),e.pavementLift+.007,yellow,kuTactileGuide)

  const a=e.parkingLeft,b=e.parkingRight,start=e.parkingStart,end=e.parkingEnd
  const marking=(local:Point[],tint:Color)=>pave(local.map(([u,d])=>educationMainPoint(u,d)),e.pavementLift+.019,tint,kuRoadPaint)
  const line=([u,d]:Point,[v,f]:Point,width:number)=>{
    const l=Math.hypot(v-u,f-d),x=(d-f)*width/(2*l),z=(v-u)*width/(2*l)
    marking([[u+x,d+z],[v+x,f+z],[v-x,f-z],[u-x,d-z]],paint)
  }
  pave(span(a,b,start,end),e.pavementLift+.010,blue,kuRoadAsphalt)
  for(const d of [start,start+2.85,start+3.98,start+6.86,end]){
    line([a,d],[b,d],.111)
  }
  line([a,start],[a,end],.106)
  line([b,start],[b,end],.127)
  for(const offset of [2.85,6.86]){
    for(let u=a+.24;u<b-.80;u+=1.18) line([u,start+offset+.045],[u+.61,start+offset+1.065],.104)
  }
  for(const d of [start+1.42,start+5.44]){
    drawWheelchairRoadMark((x,y)=>[(a+b)*.5+1.5*y,d+1.5*x],face=>marking(face,paint),line)
    pave(span(b-.45,b+.37,d-.33,d+.33),e.pavementLift+.010,blue,kuRoadAsphalt)
    for(const v of [b-.45,b+.37]) line([v,d-.33],[v,d+.33],.055)
    for(const f of [d-.33,d+.33]) line([b-.45,f],[b+.37,f],.055)
    drawWheelchairRoadMark((x,y)=>[b-.037+.49*y,d+.49*x],face=>marking(face,paint),line)
  }

  const sign=front(15.26,16.97,1.92,educationMainBankY(1.91),.79)
  sign.fixture(0,sign.width,0,.078,-.42,.091,dressed,stairKind)
  sign.fixture(.072,sign.width-.078,.076,.787,-.285,.051,recess,stairKind)
  sign.signFace(anamSign('educationMainStone',count),1.39,.253,sign.width*.50,.521,.058)
  const badge=sign.width*.5
  sign.face([[badge-.082,.777],[badge+.082,.777],[badge+.066,.69],[badge-.066,.69]],.059,notice)

  const fenceDepth=e.nosing+.29
  for(let u=right+.31;u<20.21;u+=.61){
    const endpoint=Math.min(u+.61,20.28), base=e.road+.016
    tube(batch,place(u,fenceDepth,base+.05),place(endpoint,fenceDepth,base+.67),.012,railLight,.012,6)
    tube(batch,place(u,fenceDepth,base+.67),place(endpoint,fenceDepth,base+.05),.012,railLight,.012,6)
    if(Math.floor((u-right)/.61)%3===0){
      tube(batch,place(u,fenceDepth,base),place(u,fenceDepth,base+.77),.021,yellow,.021,8)
    }
  }
  slab(a+.06,a+.48,start+2.5,start+2.92,e.road+.014,cone,6)
  const coneU=a+.27,coneD=start+2.72
  tube(batch,place(coneU,coneD,e.road+.02),place(coneU,coneD,e.road+.565),.164,cone,.033,14)
  tube(batch,place(coneU,coneD,e.road+.34),place(coneU,coneD,e.road+.431),.091,notice,.069,14)

  for(const [u,d,scale] of [[3.37,1.48,.63],[13.12,.95,1],[18.98,1.73,.77]]){
    const ground=educationMainBankY(d)
    const root=place(u,d,ground)
    const main=place(u+.12,d-.055,ground+3.3*scale)
    tube(batch,root,main,.10*scale,bark,.045*scale,9)
    for(const [offset,depth,height,width] of [[-.82,.12,.92,1.23],[.83,-.09,1.12,1.20],[-.55,-.16,1.66,1.36],[.62,.15,2.07,1.40],[-.26,.17,2.82,1.51],[.16,-.01,3.47,1.49]]){
      const [x,y,z]=place(u+offset*scale,d+depth,ground+height*scale)
      tube(batch,place(u+.03,d,ground+(height-.43)*scale),[x,y+.096,z],.041*scale,bark,.017*scale,7)
      streetShrub(batch,x,y,z,Math.round(height*53+u),width*scale,true)
      if(width>1.25) streetShrub(batch,x-.04,y+.225*scale,z,Math.round(height*36+u),width*.67*scale,true)
    }
  }
  for(let d=5.68;d<13.22;d+=.56){
    const [x,y,z]=place(7.98,d,e.road)
    streetShrub(batch,x,y,z,Math.floor(d*13),.54,true)
  }
  const hedgeEdge=new Wall(batch,place(8.41,13.39,e.road-.134),place(8.41,5.43,e.road-.134),
    [educationMainNormal[2],0,-educationMainNormal[0]],.267)
  hedgeEdge.fixture(0,hedgeEdge.width,0,.265,-.162,.027,dressed,stairKind)
}
