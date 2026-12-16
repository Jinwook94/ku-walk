import { Color } from 'three'
import { anamSign } from './anam-signs'
import type { Geography } from './geo'
import { Wall } from './gwanak-facades'
import { gaeunsanPoint, gaeunsanStreetsidePosts, gaeunsanVehiclePosts } from './ku-gaeunsan-junction-layout'
import { kuRoadAsphalt, kuRoadPaint, kuSidewalkPavers } from './ku-street-materials'
import type { GeometryBatch, Vertex } from './meshes'
import { tube } from './traffic-fixtures'

type Ground=[number,number]
type Pave=(outline:Ground[],lift:number,tint:Color,kind:number)=>void
const asphalt=new Color('#726e69')
const white=new Color('#ddd7c9')
const cement=new Color('#aba797')
const stone=new Color('#938f82')
const pavers=new Color('#a69f91')
const tactile=new Color('#cda147')
const amber=new Color('#c8a63d')
const soil=new Color('#77785a')
const green=['#657343','#788459','#69774f','#526c3f','#7c8757'].map(color=>new Color(color))
const steel=new Color('#848889')
const dark=new Color('#444747')
const signRed=new Color('#aa443a')
const blue=new Color('#2f5c78')
const rubber=new Color('#302f2c')
const mirror=new Color('#adbcc0')

const corners:{edge:Ground[]; back:Ground[]}[]=[
  {
    edge:[[-13.18,-36],[-13.18,-10.1],[-13.36,-7.83],[-14.25,-6.39],[-15.82,-5.58],[-19.38,-5.53],[-29.1,-3.65]],
    back:[[-16.92,-36],[-16.92,-10.1],[-17.09,-9.0],[-17.60,-8.38],[-18.72,-7.67],[-20.16,-7.31],[-29.1,-5.31]],
  },
  {
    edge:[[-13.57,42],[-13.65,28.20],[-13.45,20.17],[-13.18,12.4],[-13.18,8.12],[-13.47,6.56],[-14.65,5.19],[-16.49,4.65],[-20.03,4.77],[-29.1,1.59]],
    back:[[-17.63,42],[-17.48,28.20],[-17.20,20.17],[-16.89,12.4],[-16.89,8.12],[-17.33,7.08],[-18.18,6.76],[-20.13,6.62],[-22.00,6.39],[-29.1,3.31]],
  },
  {
    edge:[[12.28,-37],[12.27,8.1],[12.18,20.65],[12.23,29.4],[12.05,40.6]],
    back:[[16.30,-37],[16.36,8.1],[16.53,20.65],[16.31,29.4],[16.24,40.6]],
  },
]

export function drawGaeunsanJunction(batch:GeometryBatch,geo:Geography,pave:Pave,count:number) {
  const paint=(points:Ground[],lift:number,tint:Color,kind:number)=>
    pave(points.map(([e,s])=>gaeunsanPoint(e,s)),lift,tint,kind)
  const at=(e:number,s:number,y:number):Vertex=>{
    const [x,z]=gaeunsanPoint(e,s)
    return [x,geo.meshHeight(x,z)+y,z]
  }
  const quad=(left:number,right:number,near:number,far:number,y:number,tint:Color,kind:number)=>
    paint([[left,near],[right,near],[right,far],[left,far]],y,tint,kind)
  const stroke=(a:Ground,b:Ground,width:number,lift:number,tint:Color,kind:number)=>{
    const norm=width*.5/Math.hypot(b[0]-a[0],b[1]-a[1])
    const x=(a[1]-b[1])*norm,z=(b[0]-a[0])*norm
    paint([[a[0]-x,a[1]-z],[b[0]-x,b[1]-z],[b[0]+x,b[1]+z],[a[0]+x,a[1]+z]],lift,tint,kind)
  }

  // Widen the side-road mouth up to the two corners seen beside the zebra.
  const westNorth=corners[0].edge.slice(1)
  const westSouth=corners[1].edge.slice(4)
  for(let i=1;i<westNorth.length;i++) {
    const a=westNorth[i-1],b=westNorth[i],c=westSouth[i],d=westSouth[i-1]
    paint([a,b,c,d],.155,asphalt,kuRoadAsphalt)
  }
  for(const [side,{edge,back}] of corners.entries()) {
    for(let i=1;i<edge.length;i++) {
      const a=edge[i-1],b=edge[i]
      const low=side!==0 && (side===1?i===2:i===3)
      const height=low?.123:.192
      paint([a,b,back[i],back[i-1]],height,pavers,kuSidewalkPavers)
      stroke(a,b,.215,height+.026,cement,21)
      if(side!==2 && !low) {
        stroke([a[0]+.21,a[1]],[b[0]+.21,b[1]],.095,.168,amber,kuRoadPaint)
      }
    }
  }
  for(const [l,r,n,f] of [
    [-14.51,-13.59,20.9,27.52],[12.34,13.21,21.71,28.82],
    [-17.86,-14.40,4.85,5.32],[-17.89,-14.49,-6.16,-5.73],
  ]) quad(l,r,n,f,.224,tactile,45)
  for(const [l,r,n,f] of [[-14.14,-13.88,4.86,11.57],[-14.37,-14.15,26.88,39.73],
      [13.76,14.00,-21.44,23.03],[13.76,14.00,27.88,39.81]]) {
    quad(l,r,n,f,.221,tactile,9)
  }

  // Short bordered refuge marking beside the left-hand zebra.
  const hatch:Ground[]=[[-12.75,-4.34],[-10.16,-3.14],[-10.16,3.24],[-12.76,4.17]]
  for(const [i,point] of hatch.entries()) stroke(point,hatch[(i+1)%hatch.length],.124,.204,white,kuRoadPaint)
  for(let s=-2.75;s<=2.98;s+=.90) stroke([-12.72,s],[-11.79,s+.13],.12,.205,white,kuRoadPaint)
  for(let s=-39.63;s<19.8;s+=2.63) stroke([-.318,s],[.318,s],.13,.204,amber,kuRoadPaint)

  const planting:Ground[]=[[-13.67,7.94],[-13.57,12.57],[-13.80,18.12],[-14.27,19.11],[-14.97,17.9],[-15.02,12.7],[-14.53,9.02]]
  for(let i=1;i<planting.length-1;i++) paint([planting[0],planting[i],planting[i+1]],.218,soil,21)
  for(const [i,a] of planting.entries()) stroke(a,planting[(i+1)%planting.length],.126,.257,stone,21)
  for(let i=0;i<43;i++) {
    const e=-14.62+(i*19%41)*.023,s=10.11+(i*31%43)*.184
    const y=.25+(i%5)*.050
    const tip=at(e+.06,s+.02,y+.16+(i%7)*.051)
    batch.tri(at(e-.09,s-.10,.229),at(e+.089,s-.09,.227),tip,green[i%green.length],[0,1,0],21)
    batch.tri(at(e-.078,s+.10,.231),at(e+.083,s+.091,.229),tip,green[(i+1)%green.length],[0,1,0],21)
  }
  for(const [e,s,r] of [[-21.68,-.88,.33],[-23.02,2.24,.38],[-11.65,3.95,.28],[-14.61,31.0,.27]]) {
    const center=at(e,s,.240)
    for(let i=0;i<16;i++) {
      const rim=(i:number,scale:number):Vertex=>at(e+r*scale*Math.cos(i*Math.PI/8),s+r*scale*Math.sin(i*Math.PI/8),.237)
      batch.tri(center,rim(i,1),rim(i+1,1),dark,[0,1,0],21)
      batch.quad(rim(i,.89),rim(i+1,.89),rim(i+1,1),rim(i,1),stone,[0,1,0],21)
    }
  }

  const base=([x,z]:Ground,y:number):Vertex=>[x,geo.meshHeight(x,z)+y,z]
  for(const [i,{position,height,radius}] of gaeunsanStreetsidePosts.entries()) {
    const tint=i<2?steel:i===4?amber:rubber
    tube(batch,base(position,.105),base(position,height),radius,tint,radius*.87,10)
    tube(batch,base(position,.155),base(position,.232),radius+.029,stone,radius+.026,10)
  }
  const plate=(e:number,s:number,width:number,face:'north'|'east')=>{
    const along=face==='east'
    const a=at(e-(along?0:width*.5),s-(along?width*.5:0),0)
    const b=at(e+(along?0:width*.5),s+(along?width*.5:0),0)
    return new Wall(batch,a,b,along?[.9799,0,-.1995]:[-.1995,0,-.9799],8)
  }
  const address=(wall:Wall,key:Parameters<typeof anamSign>[0],y:number,h:number)=>{
    const w=wall.width
    wall.fixture(0,w,y-h*.5,y+h*.5,-.017,.024,blue)
    wall.signFace(anamSign(key,count),w-.025,h-.015,w*.5,y,.027)
    wall.signFace(anamSign(key,count),w-.025,h-.015,w*.5,y,-.020,false,true)
  }
  address(plate(-14.21,5.52,1.68,'north'),'gaeunsanSideRoad',5.59,.35)
  address(plate(-14.51,-5.78,1.68,'north'),'gaeunsanSideRoad',5.49,.35)
  address(plate(-14.23,28.62,1.48,'north'),'gaeunsanMainRoad',3.68,.32)
  address(plate(-13.34,5.54,.49,'east'),'gaeunsanOneWay',3.96,.45)
  const mirrorFace=plate(-13.72,5.91,.78,'north')
  mirrorFace.disc(.39,2.77,.049,.344,dark)
  mirrorFace.disc(.39,2.77,.066,.319,mirror)
  mirrorFace.disc(.39,2.77,-.037,.344,stone)
  for(const [e,s,rise] of [[-13.32,5.51,7.75],[-14.12,-5.79,8.10]]) {
    tube(batch,at(e,s,rise-.15),at(e+1.73,s+.36,rise+.59),.038,steel,.027,8)
    tube(batch,at(e+1.73,s+.36,rise+.59),at(e+1.98,s+.38,rise+.60),.078,dark,.061,10)
  }

  const [signal]=gaeunsanVehiclePosts
  const speed=plate(-8.34,27.76,.92,'north')
  const noLeft=plate(-6.93,27.57,.93,'north')
  for(const wall of [speed,noLeft]) {
    const center=wall.width*.5,y=signal.height-.02
    wall.disc(center,y,-.038,.418,steel)
    wall.disc(center,y,.035,.418,signRed)
    wall.disc(center,y,.045,.334,white)
  }
  speed.signFace(anamSign('gaeunsanSpeed',count),.49,.44,.46,signal.height-.02,.057)
  const y=signal.height-.02
  noLeft.face([[.44,y-.21],[.54,y-.21],[.54,y+.105],[.44,y+.105]],.056,dark)
  noLeft.face([[.25,y+.048],[.54,y+.048],[.54,y+.134],[.25,y+.134]],.056,dark)
  noLeft.face([[.20,y+.088],[.32,y-.016],[.32,y+.198],[.20,y+.088]],.057,dark)
  noLeft.face([[.19,y+.241],[.249,y+.286],[.737,y-.220],[.675,y-.271]],.062,signRed)
}
