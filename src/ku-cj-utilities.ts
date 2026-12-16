import { Color } from 'three'
import { anamSign } from './anam-signs'
import type { Geography } from './geo'
import { Wall } from './gwanak-facades'
import { cjFrontage, cjFrontagePoint } from './ku-cj-north'
import {
  cjBusFlag, cjComms, cjHillGuard, cjLampSites, cjShuttleFlag, cjSpeedStencil, cjUtilityPoles, cjUtilitySpans,
} from './ku-cj-utilities-layout'
import { kuRoadAsphalt, kuRoadPaint } from './ku-street-materials'
import type { GeometryBatch, Normal, Vertex } from './meshes'
import { tube } from './traffic-fixtures'

type Point=[number,number]
type Pave=(outline:Point[],lift:number,pigment:Color,kind:number)=>void

const concrete=new Color('#959589')
const steel=new Color('#818b89')
const galvanized=new Color('#a7aeac')
const collar=new Color('#697372')
const black=new Color('#25292a')
const ceramic=new Color('#4b514e')
const green=new Color('#77aa66')
const greenInset=new Color('#84b273')
const white=new Color('#e7e9e6')
const red=new Color('#a64437')
const blue=new Color('#315678')
const ochre=new Color('#d8ae49')
const asphalt=new Color('#57595a')
const rustAsphalt=new Color('#87544b')
const shoulder=new Color('#a6a297')
const footway=new Color('#77705d')
const grate=new Color('#484b4a')
const up:Normal=[0,1,0]
const [dx,dz]=cjFrontage.tangent
const front:Normal=[dz,0,-dx]

export function drawCjUtilities(batch:GeometryBatch,geo:Geography,pave:Pave,storefrontCount:number) {
  const terrain=(u:number,d:number)=>geo.meshHeight(...cjFrontagePoint(u,d))
  const at=(u:number,d:number,h:number):Vertex=>{
    const [x,z]=cjFrontagePoint(u,d)
    return [x,terrain(u,d)+h,z]
  }
  const attach=(u:number,d:number,h:number,long=0,wide=0):Vertex=>{
    const [x,z]=cjFrontagePoint(u+long,d+wide)
    return [x,terrain(u,d)+h,z]
  }
  const plate=(u:number,d:number,h:number):Wall=>
    new Wall(batch,attach(u,d,h,-.8),attach(u,d,h,.8),front,2)
  const box=(u:number,d:number,h:number,w:number,height:number,depth:number,tint:Color)=>
    plate(u,d,h).fixture(.8-w*.5,.8+w*.5,0,height,-depth*.5,depth*.5,tint)
  const rect=(a:number,b:number,c:number,d:number,h:number,tint:Color,kind:number)=>
    pave([cjFrontagePoint(a,c),cjFrontagePoint(b,c),cjFrontagePoint(b,d),cjFrontagePoint(a,d)],h,tint,kind)
  const cable=(start:Vertex,end:Vertex,dip:number,radius:number)=>{
    const steps=Math.max(6,Math.ceil(Math.hypot(end[0]-start[0],end[2]-start[2])/1.9))
    const p=(t:number):Vertex=>[start[0]+(end[0]-start[0])*t,
      start[1]+(end[1]-start[1])*t-dip*4*t*(1-t),start[2]+(end[2]-start[2])*t]
    for(let i=0;i<steps;i++) tube(batch,p(i/steps),p((i+1)/steps),radius,black,radius,4)
  }

  for(const [i,{u,d,h,r}] of cjUtilityPoles.entries()) {
    const cut=i===0||i===3?.115:.18
    const atPole=(y:number,long=0,wide=0)=>attach(u,d,y,long,wide)
    tube(batch,atPole(cut-.07),atPole(h),r,concrete,.093,12)
    for(const y of [1.28,2.55,4.03,5.86,h-2.1,h-1.03]) {
      const width=r-(r-.093)*y/h+.006
      tube(batch,atPole(y),atPole(y+.044),width,collar,width,10)
    }
    for(const drop of [.69,1.31]) {
      tube(batch,atPole(h-drop,0,-.87),atPole(h-drop,0,.87),.039,steel,.039,6)
      for(const w of [-.68,0,.68]) {
        tube(batch,atPole(h-drop,w===0?.08:0,w),atPole(h-drop+.16,w===0?.08:0,w),.051,ceramic,.037,8)
        tube(batch,atPole(h-drop+.057,0,w),atPole(h-drop+.097,0,w),.061,ceramic,.061,8)
      }
    }
    box(u,d-.13,i===0?4.68:3.70,.34,.49,.26,galvanized)
    tube(batch,atPole(.44,0,-r-.036),atPole(h-2.63,0,-.121),.021,black,.018,6)
    for(const y of [2.71,4.76,h-3.33]) {
      cable(atPole(y,-.18,0),atPole(y+.62,.23,-.04),.30,.013)
    }
    if(i===0) {
      for(const side of [-1,1]) {
        tube(batch,atPole(4.71,side*.30,-.73),atPole(5.48,side*.30,-.73),.021,steel)
        tube(batch,atPole(3.78,side*.02,-.08),atPole(4.71,side*.30,-.73),.038,steel)
      }
      for(const y of [4.71,5.48]) {
        tube(batch,atPole(y,-.30,-.73),atPole(y,.30,-.73),.026,steel)
        for(const side of [-1,1]) tube(batch,atPole(y,side*.28,-.05),atPole(y,side*.30,-.73),.026,steel)
      }
      const shield=plate(u,d,.27)
      shield.fixture(.58,1.02,0,1.03,-r-.035,.16,black)
      for(const y of [.08,.41,.75]) shield.face([[.58,y],[1.02,y+.19],[1.02,y+.33],[.58,y+.14]],.166,ochre)
    }
  }

  for(const [first,last,dip] of cjUtilitySpans) {
    const a=cjUtilityPoles[first], b=cjUtilityPoles[last]
    for(const w of [-.68,0,.68]) {
      const long=w===0?.08:0
      cable(attach(a.u,a.d,a.h-.53,long,w),attach(b.u,b.d,b.h-.53,long,w),dip,.016)
    }
    if(first!==0 || last!==1) {
      for(const drop of [2.80,2.98]) {
        cable(attach(a.u,a.d,a.h-drop,0,-.135),attach(b.u,b.d,b.h-drop,0,-.135),dip*.89,.022)
      }
    }
  }
  const c=cjComms, b=cjUtilityPoles[1],e=cjUtilityPoles[3]
  tube(batch,at(c.u,c.d,.18),at(c.u,c.d,c.h),c.r,black,.047)
  tube(batch,attach(c.u,c.d,c.h-.30,0,-.47),attach(c.u,c.d,c.h-.30,0,.31),.033,black)
  for(const d of [-.31,-.16]) {
    cable(attach(b.u,b.d,b.h-4.13,0,d),attach(c.u,c.d,c.h-.37,0,d),.31,.022)
    cable(attach(c.u,c.d,c.h-.37,0,d),attach(e.u,e.d,e.h-4.21,0,d),.37,.022)
  }

  const disk=(panel:Wall,h:number,r:number,depth:number,tint:Color)=>{
    for(let i=0;i<24;i++) {
      const a=i*Math.PI/12,b=(i+1)*Math.PI/12
      panel.face([[.8,h],[.8+r*Math.cos(a),h+r*Math.sin(a)],
        [.8+r*Math.cos(b),h+r*Math.sin(b)],[.8,h]],depth,tint)
    }
  }
  const sign=(panel:Wall,key:Parameters<typeof anamSign>[0],w:number,h:number,y:number,depth:number)=>
    panel.signFace(anamSign(key,storefrontCount),w,h,.8,y,depth)
  const stop=plate(cjBusFlag.u,cjBusFlag.d,0)
  tube(batch,at(cjBusFlag.u,cjBusFlag.d,.18),at(cjBusFlag.u,cjBusFlag.d,2.01),.046,green)
  stop.fixture(.548,1.052,1.58,cjBusFlag.h,-.066,.063,green)
  stop.fixture(.571,1.029,1.61,2.879,.062,.069,greenInset)
  disk(stop,2.603,.168,.073,white)
  sign(stop,'cjBusGlyph',.25,.079,2.603,.077)
  sign(stop,'cjBusTitle',.411,.121,2.323,.075)
  sign(stop,'cjBusRoute',.419,.15,2.134,.075)
  sign(stop,'cjBusSchedule',.419,.256,1.885,.075)
  sign(stop,'cjBusBoarding',.413,.12,1.674,.075)
  const shuttle=plate(cjShuttleFlag.u,cjShuttleFlag.d,0)
  box(cjShuttleFlag.u,cjShuttleFlag.d,.177,.52,.08,.45,white)
  for(const side of [-.127,.127]) tube(batch,attach(cjShuttleFlag.u,cjShuttleFlag.d,.24,side),attach(cjShuttleFlag.u,cjShuttleFlag.d,1.36,side),.028,white)
  disk(shuttle,1.38,.255,.039,red)
  disk(shuttle,1.38,.236,.046,white)
  sign(shuttle,'cjShuttleNorth',.39,.27,1.38,.05)

  const lamp=cjLampSites[0]
  const parking=plate(lamp.u,lamp.d-.035,0)
  disk(parking,2.72,.263,.068,red)
  disk(parking,2.72,.222,.072,blue)
  parking.face([[.625,2.867],[.671,2.906],[.977,2.583],[.934,2.547]],.075,red)
  sign(parking,'cjNoParking',.35,.071,2.721,.081)
  sign(parking,'cjTowZone',.41,.421,2.141,.071)
  sign(parking,'cjTowDistance',.38,.251,1.765,.071)

  const gateNorth=cjUtilityPoles[0]
  const gate=new Wall(batch,attach(gateNorth.u,gateNorth.d,0,0,-.8),
    attach(gateNorth.u,gateNorth.d,0,0,.8),[dx,0,dz],2)
  disk(gate,2.72,.282,.215,red)
  disk(gate,2.72,.231,.218,white)
  sign(gate,'cjLimit30',.335,.246,2.72,.223)
  gate.face([[.494,3.27],[1.085,3.27],[.79,3.78],[.79,3.78]],.218,red)
  gate.face([[.563,3.303],[1.019,3.303],[.79,3.707],[.79,3.707]],.223,ochre)
  gate.face([[.63,3.331],[.949,3.331],[.833,3.420],[.731,3.420]],.228,black)
  sign(gate,'cjLimitDistance',.54,.171,3.112,.222)

  for(let u=cjHillGuard.near;u<cjHillGuard.far;u+=1.08) {
    const end=Math.min(u+1.08,cjHillGuard.far)
    rect(u,end,-3.96,-3.11,.213,shoulder,21)
    rect(u,end,-5.43,-4.14,.172,footway,8)
    const q=cjHillGuard.wRail
    for(const [inside,outside,low,high] of [[.036,-.084,.42,.53],[-.084,-.047,.36,.42],
      [-.047,-.085,.31,.36],[-.085,.029,.22,.31]] as const) {
      batch.quad(at(u,q+inside,low),at(end,q+inside,low),at(end,q+outside,high),
        at(u,q+outside,high),galvanized,[-dz,0,dx],6)
    }
  }
  const railDepth=cjHillGuard.profile
  for(let u=cjHillGuard.near;u<cjHillGuard.far;u+=1.77) {
    const end=Math.min(u+1.77,cjHillGuard.far)
    tube(batch,at(u,railDepth,.13),at(u,railDepth,1.22),.038,black,.032,7)
    for(const h of [.35,.61,.87,1.18]) tube(batch,at(u,railDepth,h),at(end,railDepth,h),.024,steel,.024,7)
    if(Math.floor(u*2)%4===1) {
      rect(u,u+.33,-3.7,-3.30,.218,grate,6)
      for(let s=u+.025;s<u+.32;s+=.033) rect(s,s+.010,-3.681,-3.32,.222,steel,6)
    }
  }
  tube(batch,at(cjHillGuard.far,railDepth,.13),at(cjHillGuard.far,railDepth,1.22),.038,black,.032,7)

  for(let u=-8.7;u<57.60;u+=.88) {
    const end=Math.min(u+.88,57.60)
    rect(u,end,-3.08,3.08,.195,asphalt,4)
    rect(u,end,-2.98,-2.915,.222,ochre,kuRoadPaint)
    rect(u,end,2.915,2.98,.222,ochre,kuRoadPaint)
    rect(u,end,-.065,.065,.221,ochre,kuRoadPaint)
  }
  for(let u=-8.7;u<4.3;u+=1.35) rect(u,Math.min(4.3,u+1.35),-2.98,-.28,.203,rustAsphalt,kuRoadAsphalt)
  const {u,d}=cjSpeedStencil
  const ink=(shape:Point[])=>pave(shape.map(([s,w])=>cjFrontagePoint(u+s,d-w)),.235,white,kuRoadPaint)
  ink([[-.81,-.96],[-.81,-.29],[.81,-.29],[.81,-.96],[.56,-.96],[.56,-.48],[.117,-.48],[.117,-.88],
    [-.102,-.88],[-.102,-.48],[-.58,-.48],[-.58,-.96]])
  ink([[-.81,.03],[-.81,.25],[.81,.25],[.81,.03]])
  ink([[-.81,.25],[-.81,.64],[-.59,.64],[-.59,.25]])
  ink([[.59,.25],[.59,.64],[.81,.64],[.81,.25]])
  ink([[-.81,.64],[-.81,.85],[.81,.85],[.81,.64]])
}
