import { Color } from 'three'
import { anamSign } from './anam-signs'
import { Wall } from './gwanak-facades'
import { kuLawDirections, kuLawGatePoint, kuLawGateLights, kuLawProhibition } from './ku-law-rear-gate-layout'
import type { GeometryBatch, Vertex } from './meshes'
import { tube } from './traffic-fixtures'

type Ground=(u:number,v:number)=>number
const enamel=new Color('#e2e2db'), red=new Color('#c03626'), zinc=new Color('#93989a')
const frame=new Color('#55383c'), ink=new Color('#352028'), metal=new Color('#454647')
const dark=new Color('#232426'), amber=new Color('#ffb524')

// Each support has its own azimuth. Local x increases to the right when
// standing in the approach looking at the sign, depth points to the observer.
function support(batch:GeometryBatch,ground:Ground,[u,v]:readonly [number,number],angle:number) {
  const y=ground(u,v)+.262, c=Math.cos(angle),s=Math.sin(angle)
  const point=(x:number,h:number,d=0):Vertex=>{
    const [a,b]=kuLawGatePoint(u+x*s+d*c,v-x*c+d*s)
    return [a,y+h,b]
  }
  const a=point(0,0), b=point(1,0), n=point(0,0,1)
  const wall=new Wall(batch,a,b,[n[0]-a[0],0,n[2]-a[2]],7)
  const pipe=(start:Vertex,end:Vertex,r:number,tint:Color,endRadius=r)=>tube(batch,start,end,r,tint,endRadius,10)
  return {point,wall,pipe}
}

function directory(batch:GeometryBatch,ground:Ground,count:number) {
  const {point:p,wall:w,pipe}=support(batch,ground,kuLawDirections,.19)
  pipe(p(0,-.085),p(0,5.90),.068,enamel,.055)
  pipe(p(-.18,5.77),p(1.48,5.77),.047,enamel,.033)
  pipe(p(0,5.71),p(0,5.82),.079,zinc)
  for(const x of [.31,1.32]){
    pipe(p(x,5.38),p(x,5.78),.014,metal)
    pipe(p(x-.027,5.77),p(x+.027,5.77),.05,zinc)
  }
  w.fixture(.16,1.47,4.61,5.41,-.039,.035,frame)
  w.surface(.178,1.452,4.627,5.393,enamel,.038,6)
  const rows=['lawDirectionTitle','lawDirectionAnam','lawDirectionGreen','lawDirectionDorm'] as const
  for(const [i,key] of rows.entries()){
    const y=5.285-i*.184
    w.signFace(anamSign(key,count),i===0?.82:.73,.184,.812,y,.044)
    if(i===0)continue
    const x=i===1?.323:1.30
    const tip=(a:number,b:number)=>i===1?p(x-b,y+a,.048):p(x+a,y+b,.048)
    pipe(tip(0,-.052),tip(0,.052),.009,ink)
    for(const sign of [-1,1])pipe(tip(0,.052),tip(sign*.044,.006),.009,ink)
  }
  w.face([[.275,5.366],[.369,5.366],[.356,5.291],[.322,5.257]],.048,frame)
  w.face([[.275,5.366],[.322,5.257],[.289,5.291],[.275,5.366]],.048,frame)
  w.disc(.322,5.322,.051,.022,enamel)
  for(const y of [3.85,4.03])pipe(p(0,y),p(0,y+.03),.075,zinc)
  w.fixture(-.083,.078,3.87,4.09,.039,.128,enamel)
  w.disc(0,4.027,.13,.027,dark)
  pipe(p(.02,3.89),p(.162,3.93,.10),.021,zinc)
  pipe(p(.15,3.99,.09),p(.214,3.874,.176),.038,enamel)
  pipe(p(.214,3.874,.176),p(.223,3.858,.19),.034,dark)
}

function prohibition(batch:GeometryBatch,ground:Ground,count:number){
  const {point:p,wall:w,pipe}=support(batch,ground,kuLawProhibition,.86)
  pipe(p(0,-.05),p(0,2.05),.032,zinc)
  for(const y of [1.63,1.98]){
    pipe(p(0,y,.028),p(0,y,.054),.211,zinc)
    w.disc(0,y,.055,.208,enamel)
  }
  w.disc(0,1.63,.058,.204,red)
  w.surface(-.17,.17,1.586,1.674,enamel,.061,6)
  w.signFace(anamSign('lawLaneProhibition',count),.336,.103,0,1.63,.064)
}

function speedSigns(batch:GeometryBatch,ground:Ground,count:number){
  const {point:p,wall:w,pipe}=support(batch,ground,kuLawGateLights[0],Math.PI+.126)
  pipe(p(0,-.06),p(0,6.72),.097,metal,.067)
  pipe(p(0,0),p(0,.38),.132,metal,.107)
  pipe(p(0,6.53),p(-2.44,6.89),.038,metal,.029)
  pipe(p(0,6.05),p(-.98,6.68),.022,metal)
  w.fixture(-2.96,-2.21,6.785,6.90,-.154,.154,metal)
  w.deck(-2.93,-2.29,6.779,-.134,.134,enamel,6,[0,-1,0])
  const x=-.30
  for(const y of [2.56,3.57]){
    pipe(p(0,y-.052),p(0,y+.052),.105,zinc)
    pipe(p(0,y),p(x,y,.08),.028,zinc)
  }
  pipe(p(x,3.57,.082),p(x,3.57,.124),.315,zinc)
  w.disc(x,3.57,.08,.315,zinc)
  w.disc(x,3.57,.125,.309,red)
  w.disc(x,3.57,.128,.25,enamel)
  w.signFace(anamSign('cjLimit30',count),.40,.285,x,3.57,.131)
  for(const [scale,d,tint] of [[1,.076,zinc],[1,.122,red],[.77,.125,amber]] as const){
    w.face([[x-.37*scale,2.56-.207*scale],[x+.37*scale,2.56-.207*scale],
      [x,2.56+.41*scale],[x,2.56+.41*scale]],d,tint)
  }
  const peak=(i:number)=>p(x+.162*Math.cos(i*Math.PI/12),2.47+.094*Math.sin(i*Math.PI/12),.13)
  for(let i=0;i<12;i++)batch.tri(p(x,2.47,.13),peak(i),peak(i+1),dark,w.normal,6)
}

export function lawWayfinding(batch:GeometryBatch,ground:Ground,count:number) {
  directory(batch,ground,count)
  prohibition(batch,ground,count)
  speedSigns(batch,ground,count)
}
