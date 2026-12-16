import { Color } from 'three'
import { anamSign } from './anam-signs'
import type { Geography } from './geo'
import { Wall } from './gwanak-facades'
import { sungryeKerb, sungryePoint, sungryeShelter } from './ku-sungrye-stop-layout'
import { kuRoadAsphalt, kuSidewalkPavers } from './ku-street-materials'
import type { GeometryBatch, Vertex } from './meshes'
import { tube } from './traffic-fixtures'

type Ground=[number,number]
type Pave=(outline:Ground[],lift:number,tint:Color,kind:number)=>void
const steel=new Color('#53585a')
const frame=new Color('#373c3c')
const aluminum=new Color('#949b97')
const cement=new Color('#a6a49a')
const granite=new Color('#868681')
const seat=new Color('#795b49')
const glass=new Color('#718e95')
const frost=new Color('#b6c9c7')
const paper=new Color('#d3d8d2')
const charcoal=new Color('#676664')
const tactile=new Color('#bda04f')

export function drawSungryeStop(batch:GeometryBatch,glazing:GeometryBatch,geo:Geography,pave:Pave,count:number) {
  const {north,south,front,back,roof}=sungryeShelter
  const base=geo.meshHeight(...sungryePoint(0,front))+.19
  const at=(s:number,d:number,y:number):Vertex=>{
    const [x,z]=sungryePoint(s,d)
    return [x,base+y,z]
  }
  const wall=new Wall(batch,at(north,front,0),at(south,front,0),[-.97547,0,.22015],roof)
  const w=wall.width,depth=back-front
  const box=(l:number,r:number,n:number,f:number,y:number,top:number,tint:Color,kind=6)=>
    wall.fixture(l,r,y,top,-f,-n,tint,kind)
  const sign=(key:Parameters<typeof anamSign>[0],width:number,height:number,u:number,y:number,out:number)=>
    wall.signFace(anamSign(key,count),width,height,u,y,out)
  const paveLocal=(points:Ground[],height:number,tint:Color,kind:number)=>
    pave(points.map(([s,d])=>sungryePoint(s,d)),height,tint,kind)
  const slab=(n:number,f:number,l:number,r:number,y:number,tint:Color,kind:number)=>
    paveLocal([[n,l],[f,l],[f,r],[n,r]],y,tint,kind)

  slab(-23.9,15.08,sungryeKerb,3.25,.196,cement,kuSidewalkPavers)
  slab(-23.9,15.08,sungryeKerb-.16,sungryeKerb,.218,granite,21)
  slab(-23.8,15.08,sungryeKerb-.36,sungryeKerb-.14,.184,granite,21)
  slab(-22.42,13.77,-.71,-.46,.207,tactile,9)
  slab(north-.44,south+.71,-.43,-.07,.209,tactile,45)
  slab(north+1.81,north+2.22,-.47,.15,.211,tactile,45)
  slab(-20.21,16.88,-4.48,sungryeKerb-.36,.183,charcoal,kuRoadAsphalt)
  for(const [n,f] of [[-11.41,-11.02],[3.75,4.14],[15.77,16.15]]) {
    slab(n,f,-1.69,-1.46,.191,charcoal,6)
    for(let d=-1.68;d< -1.45;d+=.025) slab(n,f,d,d+.008,.194,granite,6)
  }
  for(const u of [.06,w-.09]) for(const d of [.052,depth-.061]) {
    box(u-.041,u+.046,d-.039,d+.047,.03,roof-.028,frame)
    box(u-.084,u+.085,d-.082,d+.083,.03,.17,steel)
  }
  for(const u of [1.22,2.78,4.42,5.48]) box(u-.024,u+.025,depth-.085,depth-.022,.046,roof-.031,frame)
  for(const y of [.072,2.24,2.43]) box(.053,w-.068,depth-.095,depth-.009,y,y+.058,frame)
  const rear=new Wall(batch,at(north,back-.04,0),at(south,back-.04,0),[-.97547,0,.22015],roof)
  for(const [l,r] of [[1.25,2.75],[2.81,4.40],[4.45,5.45],[5.52,w-.092]]) {
    rear.translucentPane(glazing,l,r,.13,2.22,glass,.003,.23)
  }
  rear.fixture(.12,1.19,.145,2.23,-.052,.01,frame)
  rear.surface(.174,1.142,.205,2.11,frost,.018,11,.32)
  rear.fixture(1.36,4.38,1.06,2.02,.018,.053,paper)
  rear.signFace(anamSign('sungryeRoutes',count),2.91,.879,2.88,1.533,.062)
  rear.fixture(4.53,5.44,1.14,2.03,.021,.063,frame)
  rear.signFace(anamSign('sungryeStopMap',count),.825,.78,4.985,1.586,.07)
  const side=wall.segment([.10,0],[.10,-depth])
  side.fixture(0,side.width,.133,2.227,-.047,.048,frame)
  side.surface(.061,side.width-.073,.198,2.16,frost,.055,11,.29)
  const tail=wall.segment([w-.08,-depth],[w-.08,0])
  tail.translucentPane(glazing,.10,tail.width-.19,.24,2.19,glass,.027,.29)
  for(const s of [-.19,1.22,2.72,4.42,5.53,w+.17]) {
    box(s-.026,s+.026,-.245,depth+.14,roof-.068,roof+.054,frame)
  }
  box(-.21,w+.18,-.22,-.078,roof-.105,roof+.031,frame)
  box(-.21,w+.18,depth+.035,depth+.148,roof-.078,roof+.022,frame)
  wall.deck(-.21,w+.18,roof-.054,-depth-.138,.19,glass,22)
  wall.deck(-.21,w+.18,roof,-depth-.138,.19,glass,22)
  for(const [a,b] of [[1.39,3.44],[3.59,5.18]]) {
    box(a,b,depth-.53,depth-.13,.421,.472,seat,21)
    box(a,b,depth-.16,depth-.098,.68,.814,seat,21)
    for(const s of [a+.14,b-.16]) box(s-.031,s+.031,depth-.43,depth-.25,.046,.437,steel)
  }
  box(.09,w-.09,.006,.134,2.211,2.439,frame)
  sign('sungryeStopName',2.39,.18,w*.50,2.35,.008)
  sign('sungryeStopNumber',.49,.18,.61,2.35,.009)
  sign('sungryeArrivals',1.22,.25,w-.88,2.208,.145)

  const rail=(s:number,d:number,y:number,t:number,e:number,h:number,r:number,tint:Color)=>
    tube(batch,at(s,d,y),at(t,e,h),r,tint,r,8)
  rail(-20.4,-.54,1.02,-6.74,-.54,1.02,.036,steel)
  rail(-20.4,-.54,.194,-6.74,-.54,.194,.027,steel)
  for(let s=-20.41,i=0;s<=-6.71;s+=.286,i++) rail(s,-.54,.04,s,-.54,1.026,i%8===0?.037:.013,steel)
  for(const s of [-6.18,3.31]) {
    rail(s,-.10,.021,s,-.10,.89,.041,aluminum)
    rail(s,-.10,.357,s,-.10,.430,.045,tactile)
  }

  const pole=wall.segment([w+3.01,-.10],[w+3.72,-.10])
  rail(south+3.32,front+.10,0,south+3.32,front+.10,3.61,.053,steel)
  pole.disc(.355,3.29,.067,.326,aluminum)
  pole.disc(.355,3.29,.076,.303,new Color('#ae4945'))
  pole.disc(.355,3.29,.086,.237,paper)
  pole.signFace(anamSign('gaeunsanSpeed',count),.349,.322,.355,3.285,.097)
}
