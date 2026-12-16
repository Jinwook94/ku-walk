import { drawParkingGarden } from './ku-centennial-garden'
import { Color } from 'three'
import { anamSign, oldLawSignIndex } from './anam-signs'
import type { Geography } from './geo'
import { Wall } from './gwanak-facades'
import { drawClippedCrown } from './ku-library-walk'
import { kuRoadAsphalt, kuRoadPaint, kuSidewalkPavers, kuTactileDots, kuTactileGuide } from './ku-street-materials'
import { gatePoint as at, garagePoint, gateRoad, gateWalk, garageEdge, garageMouth, garageLength,
  gateBollards, gatePlanters } from './ku-centennial-gate-layout'
import type { GeometryBatch,Vertex } from './meshes'
import { tube } from './traffic-fixtures'

type Pave=(points:[number,number][],lift:number,tint:Color,kind:number)=>void
const dark=new Color('#323235'),iron=new Color('#48474a'),silver=new Color('#a6a5a1')
const ivory=new Color('#eee9dc'),plaster=new Color('#c8c2b7'),black=new Color('#201f1f')
const asphalt=new Color('#878581'),brick=new Color('#a37570'),yellow=new Color('#e9aa36')
const burgundy=new Color('#702934'),crimson=new Color('#972637'),bronze=new Color('#a78d67')
const glass=new Color('#333d3c'),wood=new Color('#89533a'),orange=new Color('#df6027')

export function drawCentennialGate(batch:GeometryBatch,geo:Geography,pave:Pave) {
  drawParkingGarden(batch,geo,pave)
  const count=geo.data.storefronts?.length ?? 0
  const y=(s:number,u:number)=>geo.meshHeight(...at(s,u))+gateRoad
  const pt=(s:number,u:number,h:number):Vertex=>{
    const [x,z]=at(s,u)
    return [x,h,z]
  }
  const [x,z]=at(0,0),[a,b]=at(1,0)
  // Local wall coordinates run across the lanes, with depth uphill.
  const face=(h:number)=>new Wall(batch,pt(0,0,h),pt(0,1,h),[a-x,0,b-z],4)
  const rect=(l:number,r:number,f:number,t:number,h:number,color:Color,k=kuRoadPaint)=>
    pave([at(l,f),at(r,f),at(r,t),at(l,t)],h,color,k)
  rect(-25,0,-3.36,3.36,gateRoad,asphalt,kuRoadAsphalt)
  rect(-25,0,-6.40,-3.36,gateWalk,brick,kuSidewalkPavers)
  rect(-25,-garageEdge,3.36,6.84,gateWalk,brick,kuSidewalkPavers)
  rect(-25,0,-3.16,-3.06,gateRoad+.013,ivory)
  rect(-25,-garageEdge,3.06,3.16,gateRoad+.013,ivory)
  rect(-25,-6,-.06,.06,gateRoad+.014,ivory)
  rect(-7.69,-7.34,-3.04,3.04,gateRoad+.016,ivory)
  // Raised guidance tiles on the museum side.
  rect(4.22,6.84,-4.08,-3.54,.281,yellow,kuTactileDots)
  rect(5.35,5.65,-6,-4.08,.282,yellow,kuTactileGuide)
  rect(2.2,10.1,-5.36,-5.06,.283,yellow,kuTactileGuide)
  for(const u of [-1.52,1.52]){
    const legend=oldLawSignIndex(count)+2
    for(let i=0;i<6;i++)for(let j=0;j<4;j++){
      const p=(f:number,t:number)=>{
        const s=8.26+2.03*t,d=u+2.61*(f-.5)
        return pt(s,d,y(s,d)+.037)
      }
      const l=i/6,r=(i+1)/6,f=j/4,t=(j+1)/4
      batch.tri(p(l,f),p(r,f),p(r,t),ivory,[0,1,0],15,legend,[[l,f],[r,f],[r,t]])
      batch.tri(p(l,f),p(r,t),p(l,t),ivory,[0,1,0],15,legend,[[l,f],[r,t],[l,t]])
    }
    rect(11.16,13.55,u-.086,u+.086,gateRoad+.021,ivory)
    pave([at(13.54,u-.31),at(13.54,u+.31),at(14.6,u)],gateRoad+.021,ivory,kuRoadPaint)
  }
  // Grey guard cabin, terminal, black roof display, window mullions and planter.
  const booth=face(y(1,-.49))
  const box=booth.fixture.bind(booth)
  box(-1.24,.31,-.23,.12,-.69,3.16,iron)
  box(-1.16,.21,.12,2.24,-.51,2.99,dark)
  box(-1.23,.29,2.23,2.34,-.62,3.14,silver)
  box(-1.17,.23,2.34,2.40,-.54,3.04,iron)
  box(-1.02,-.10,2.39,2.91,2.56,2.76,black)
  for(const u of [-1.07,-.47]) {
    box(u,u+.56,.91,2.12,2.99,3.025,glass,16)
    box(u,u+.56,.17,.84,2.99,3.018,iron)
    box(u+.02,u+.54,1.98,2.05,3.025,3.04,black)
  }
  box(-.89,-.77,.96,1.01,3.028,3.09,silver)
  for(const side of [-1.18,.19])for(const s of [-.39,.71,1.81])box(side,side+.044,.91,2.13,s,s+.99,glass,16)
  for(const s of [-.53,.55,1.66,2.8])box(-1.19,.26,.15,2.22,s,s+.044,iron)
  box(.23,.38,.11,2.21,.45,1.45,crimson)
  booth.segment([.39,1.45],[.39,.45]).signFace(anamSign('gateKorea',count),.72,.36,.5,1.86,.01)
  box(.38,.402,.79,1.54,.56,1.33,black)
  box(.402,.41,.87,1.49,.60,1.29,new Color('#97ac91'))
  box(.38,.42,.39,.74,.64,1.02,silver)
  for(let i=0;i<4;i++)box(.42,.43,.43+i*.075,.458+i*.075,.68,.98,dark)
  box(-1.06,.08,.84,2.12,-.54,-.52,glass,16)
  box(-.48,-.42,.84,2.12,-.56,-.54,iron)
  box(-.88,-.52,1.04,1.37,3.04,3.048,plaster)
  for(let j=0;j<5;j++)box(-.83,-.58,1.08+j*.046,1.09+j*.046,3.05,3.054,iron)
  for(const u of [.26,.35]){
    tube(batch,pt(3.29,u,y(1,-.49)+.15),pt(3.03,u-.13,y(1,-.49)+1.50),.018,wood)
    booth.round(u,3.29,-.08,.28,.11,.047,u>.3?wood:glass)
  }
  const pot=(s:number,u:number,size:number,seed:number)=>{
    const base=y(s,u),wall=face(base)
    wall.fixture(u-size,u+size,-.1,.32,s-size,s+size,wood)
    for(let i=-3;i<=3;i++)wall.fixture(u+i*size/4-.01,u+i*size/4+.01,0,.32,s+size,s+size+.014,iron)
    drawClippedCrown(batch,pt(s,u,base+.61),size+.055,.52,seed,true)
  }
  pot(3.51,-.54,.39,2)
  for(const [i,s] of gatePlanters.entries())pot(s,0,.35,i)
  for(const u of gateBollards) {
    const wall=face(y(3.79,u))
    wall.round(u,3.79,-.04,.39,.137,.112,silver,iron)
    for(const h of [.24,.32])wall.round(u,3.79,h,h+.043,.133,.13,yellow)
  }
  const motor=face(y(3.65,3.19))
  motor.fixture(2.88,3.57,-.13,.09,1.53,4.02,yellow)
  motor.fixture(3.04,3.44,.08,1.17,3.47,3.91,ivory)
  motor.fixture(2.93,3.51,.08,1.58,1.63,2.65,iron)
  motor.fixture(3.01,3.42,.89,1.16,3.91,3.95,black)
  const arm=(t:number)=>pt(3.93,3.24-.48*t,y(3.65,3.19)+1.01+2.75*t)
  for(let i=0;i<11;i++)tube(batch,arm(i/11),arm((i+1)/11),.047,i%3===1?burgundy:ivory)
  for(let i=0;i<9;i++) {
    const s=-4.04-i*1.36
    tube(batch,pt(s,3.65,y(s,3.65)),pt(s,3.65,y(s,3.65)+1.05),.041,iron)
  }
  for(const h of [.35,.73,1.02])for(let i=0;i<8;i++) {
    const s=-4.04-i*1.36
    tube(batch,pt(s,3.65,y(s,3.65)+h),pt(s-1.36,3.65,y(s-1.36,3.65)+h),.029,silver)
  }
  for(const s of [-7.52,-17.24]){
    const cone=face(y(s,.13))
    cone.fixture(-.04,.30,-.05,.055,s-.17,s+.17,iron)
    cone.round(.13,s,.055,.64,.15,.033,orange)
    cone.round(.13,s,.37,.45,.09,.074,ivory)
  }
  for(let i=0;i<19;i++){
    const s=4.41+i*.53
    const base=y(s,7.31)
    for(const h of [.45,1.20])drawClippedCrown(batch,pt(s,7.31,base+h),.76,.74,i,true)
  }
  // Approach to the underground car park. The two white bands in each
  // chevron and the bilingual legend are separate from the height bar.
  const d=garageMouth
  const h=y(0,d)
  const sign=new Wall(batch,pt(0,d,h),pt(1,d,h),[b-z,0,x-a],4)
  for(const side of [-1,1]) {
    sign.round(side*garageEdge,0,-.18,3.33,.074,.056,bronze)
    sign.signFace(anamSign(side>0?'gateLeft':'gateRight',count),1.48,.33,side*2.41,2.87,.101)
    sign.signFace(anamSign('gateClearance',count),1.69,.154,side*2.41,3.16,.102)
    for(let k=0;k<3;k++){
      const s=side*(.94+.156*k)
      const v=(p:number,t:number)=>pt(s+side*p,d-.102,h+t)
      batch.quad(v(0,3.29),v(.089,3.29),v(.53,2.65),v(.441,2.65),ivory,[b-z,0,x-a],6)
    }
  }
  sign.fixture(-3.5,3.5,2.62,3.32,-.09,.09,burgundy)
  sign.signFace(anamSign('gateIn',count),1.93,.66,0,2.97,.107)
  for(let k=0;k<20;k++){
    const p=garagePoint(d+1.5,-3.52+k*.352),q=garagePoint(d+1.5,-3.52+(k+1)*.352)
    tube(batch,[p[0],h+2.16,p[1]],[q[0],h+2.16,q[1]],.035,k%2?yellow:black)
  }
  sign.round(3.32,.18,-.1,2.14,.045,.045,orange)
  sign.disc(3.32,1.91,.26,.35,orange)
  sign.disc(3.32,1.91,.27,.30,silver)
  rect(-garageEdge,garageEdge,3.34,d,.263,asphalt,kuRoadAsphalt)
  for(let i=-4;i<=4;i++)rect(i*.71-.19,i*.71+.19,3.81,6.48,.281,ivory)
  const start=garageMouth,steps=Math.ceil((garageLength-start)/.49)
  for(let i=0;i<steps;i++) {
    const t=start+(garageLength-start)*i/steps,n=start+(garageLength-start)*(i+1)/steps
    const pad=(l:number,r:number,height:number,c:Color,k:number)=>
      pave([garagePoint(t,l),garagePoint(n,l),garagePoint(n,r),garagePoint(t,r)],height,c,k)
    pad(-garageEdge,garageEdge,gateRoad,plaster,kuSidewalkPavers)
    for(const side of [-1,1]) {
      const u=garageEdge*side
      const p=garagePoint(t,u),q=garagePoint(n,u)
      if(i%2===0 && t>garageMouth+.81) {
        const [px,pz]=garagePoint(t,u+side*1.1)
        const ground=geo.meshHeight(px,pz)
        const corner=side<0 && t<15
        drawClippedCrown(batch,[px,ground+(corner ? .72 : 1.01)+.04*(t-start),pz],1.03,corner ? .83 : 1.27,i,true)
        if(i%8===2 && !corner) {
          const [ax,az]=garagePoint(t,u+side*2.08)
          const foot=geo.meshHeight(ax,az)
          const root:Vertex=[ax,foot-.10,az]
          tube(batch,root,[ax+.23,foot+5.12,az],.14,wood,.072,8)
          for(let j=0;j<6;j++){
            const angle=i+2.41*j
            const branch:Vertex=[ax+Math.sin(angle)*1.38,foot+3.56+.45*j,az+Math.cos(angle)*1.36]
            tube(batch,[ax+.14,foot+2.52+.39*j,az],branch,.077,wood,.034,7)
            drawClippedCrown(batch,branch,1.83,1.08,i+j,true)
          }
        }
      }
      const wall=new Wall(batch,[p[0],geo.meshHeight(...p)+gateRoad,p[1]],[q[0],0,q[1]],
        [-side*(q[1]-p[1])/Math.hypot(q[0]-p[0],q[1]-p[1]),0,-side*(p[0]-q[0])/Math.hypot(q[0]-p[0],q[1]-p[1])],2)
      const top=1.13+.04*(t-start)
      wall.fixture(-.01,wall.width+.01,-.14,top,-.14,.14,plaster)
      wall.fixture(-.01,wall.width+.01,top,top+.064,-.175,.175,ivory)
      wall.fixture(.002,.012,.14,top,.14,.148,silver)
      wall.fixture(0,wall.width,-.09,.166,.136,.29,i%2?yellow:dark)
      if(i%8===2)wall.fixture(.04,.33,.60,.75,.149,.208,iron)
    }
  }
}
