import { Color } from 'three'
import { anamSign } from './anam-signs'
import { Wall } from './gwanak-facades'
import { campusWorld } from './ku-campus-layout'
import { mainHallBack, mainHallFront, mainHallTowerHalf, mainHallTowerU } from './ku-main-hall-layout'
import type { GeometryBatch, Normal, Vertex } from './meshes'
import { tube } from './traffic-fixtures'

type RoofPoint = (u:number,v:number,h:number)=>Vertex

export const mainHallRoofMaterial=78
export const mainHallCopper=new Color('#52606d')
export const mainHallDormerOffsets=[-21.2,-16.42,-11.65,11.65,16.42,21.2] as const
const roofEdge=new Color('#454b51')
const roofWindow=new Color('#4b5b61')
const frame=new Color('#434742')
const green=new Color('#627b66')
const greenDark=new Color('#4b6050')
const innerStone=new Color('#98978a')
const capStone=new Color('#b8b4a6')
const metal=new Color('#a2a49e')
const trim=new Color('#777f78')
const vents=new Color('#4b514f')
const white=new Color('#fff')
const poleMetal=new Color('#c3c4bf')
const up:Normal=[0,1,0]
const origin=campusWorld(0,0)
const [ux,uz]=campusWorld(1,0).map((value,i)=>value-origin[i])
const [vx,vz]=campusWorld(0,1).map((value,i)=>value-origin[i])

export function mainHallRoofNormal(du:number,dv:number):Normal {
  const length=Math.hypot(du,dv,1)
  return [(-du*ux-dv*vx)/length,1/length,(-du*uz-dv*vz)/length]
}

export function drawMainHallDormers(batch:GeometryBatch,at:RoofPoint,ridge:number,roofHeight:(u:number,v:number)=>number) {
  const width=1.66
  for(const side of [-1,1]) for(const offset of mainHallDormerOffsets) {
    const u=mainHallTowerU+offset,v=ridge+side*4.65
    const y=roofHeight(u,v),head=y+1.03,peak=head+.73
    const back=ridge+side*.78
    const atU=(x:number,d:number,h:number)=>at(u+x,v+side*d,h)
    const start=atU(-width*.5,0,0),end=atU(width*.5,0,0)
    const front:Normal=[vx*side,0,vz*side]
    const wall=new Wall(batch,start,end,front,peak)
    wall.surface(0,width,y-.16,head,frame,.02,6)
    wall.glass(.115,width-.115,y+.09,head-.071,roofWindow,2,.045,.55)
    wall.surface(width*.5-.026,width*.5+.026,y+.10,head-.063,frame,.069,6)
    wall.face([[0,head],[width,head],[width*.5,peak],[width*.5,peak]],.019,roofEdge,20)
    wall.fixture(-.061,width+.061,y-.07,y+.02,-.025,.13,roofEdge,20)

    const half=width*.5+.103
    const riseToMain=(d:number,h:number)=>d+(back-d)*(Math.max(0,h-roofHeight(u,d))/Math.max(.1,roofHeight(u,back)-roofHeight(u,d)))
    const wingEnd=riseToMain(v,head)
    const ridgeEnd=riseToMain(v,peak)
    for(const sign of [-1,1]) {
      const x=half*sign
      const outer:Normal=[ux*sign,0,uz*sign]
      const eaveFront=at(u+x,v+side*.105,head)
      const eaveBack=at(u+x,wingEnd,head)
      const peakBack=at(u,ridgeEnd,peak),peakFront=at(u,v+side*.105,peak)
      batch.tri(at(u+x,v,roofHeight(u+x,v)-.01),eaveFront,eaveBack,roofEdge,outer,20)
      batch.quad(eaveFront,eaveBack,peakBack,peakFront,mainHallCopper,
        mainHallRoofNormal(-sign*(peak-head)/half,0),mainHallRoofMaterial,0,Math.abs(v-ridgeEnd),width)
      tube(batch,eaveFront,peakFront,.022,roofEdge,.021)
    }
    tube(batch,at(u,v+side*.104,peak+.025),at(u,ridgeEnd,peak+.025),.029,roofEdge,.026)
  }
}

function roofBox(batch:GeometryBatch,at:RoofPoint,left:number,right:number,front:number,back:number,low:number,top:number,tint:Color) {
  const wall=new Wall(batch,at(left,front,0),at(right,front,0),[-vx,0,-vz],top)
  wall.fixture(0,right-left,low,top,front-back,0,tint,20)
}

function flag(batch:GeometryBatch,at:RoofPoint,u:number,v:number,floor:number,sign:number) {
  const pole=at(u,v,floor)
  const top=floor+3.39
  tube(batch,pole,at(u,v,top),.026,poleMetal,.021)
  tube(batch,at(u,v,top-.006),at(u,v,top+.056),.052,poleMetal,.030)
  const flagPoint=(t:number,upper:boolean)=>{
    const curl=.133*Math.sin(t*7.2)
    return at(u+t*1.13,v+.10+curl,top-(upper?.16:.91)-.15*t+.042*Math.sin(t*8.1))
  }
  for(let i=0;i<8;i++) {
    const a=i/8,b=(i+1)/8
    const p=flagPoint(a,false),q=flagPoint(b,false),r=flagPoint(b,true),s=flagPoint(a,true)
    const dx=q[0]-p[0],dz=q[2]-p[2],length=Math.hypot(dx,dz)
    const front:Normal=[-dz/length,0,dx/length]
    const back:Normal=[-front[0],0,-front[2]]
    batch.tri(p,q,r,white,front,15,sign,[[a,0],[b,0],[b,1]])
    batch.tri(p,r,s,white,front,15,sign,[[a,0],[b,1],[a,1]])
    const shift=(v:Vertex):Vertex=>[v[0]+back[0]*.005,v[1],v[2]+back[2]*.005]
    batch.tri(shift(q),shift(p),shift(s),white,back,15,sign,[[b,0],[a,0],[a,1]])
    batch.tri(shift(q),shift(s),shift(r),white,back,15,sign,[[b,0],[a,1],[b,1]])
  }
}

export function drawMainHallTowerRoof(batch:GeometryBatch,at:RoofPoint,crown:number,storefrontCount:number) {
  const left=mainHallTowerU-mainHallTowerHalf,right=mainHallTowerU+mainHallTowerHalf
  const front=mainHallFront,back=mainHallBack
  const floor=crown-.87
  const rect=(l:number,r:number,f:number,b:number,y:number,tint:Color,style:number)=>{
    batch.quad(at(l,b,y),at(r,b,y),at(r,f,y),at(l,f,y),tint,up,mainHallRoofMaterial,style,r-l,b-f)
  }
  rect(left+.30,right-.30,front+.30,back-.30,floor,green,2)
  for(const [l,r,f,b] of [
    [left+.26,left+.52,front+.26,back-.26],
    [right-.52,right-.26,front+.26,back-.26],
    [left+.52,right-.52,front+.26,front+.52],
    [left+.52,right-.52,back-.52,back-.26],
  ] as const) rect(l,r,f,b,floor+.013,greenDark,2)

  const parapet=(l:number,r:number,f:number,b:number)=>{
    roofBox(batch,at,l,r,f,b,floor-.08,crown,innerStone)
    roofBox(batch,at,l-.027,r+.027,f-.027,b+.027,crown-.075,crown+.015,capStone)
  }
  parapet(left+.021,left+.33,front+.021,back-.021)
  parapet(right-.33,right-.021,front+.021,back-.021)
  parapet(left+.33,right-.33,front+.021,front+.33)
  parapet(left+.33,right-.33,back-.33,back-.021)

  const center=mainHallTowerU
  roofBox(batch,at,center-.74,center+.64,214.82,217.01,floor-.016,floor+.76,greenDark)
  roofBox(batch,at,center-.80,center+.70,214.74,217.08,floor+.74,floor+.864,metal)
  roofBox(batch,at,center-.65,center+.54,214.85,216.97,floor+.858,floor+.901,green)
  for(const [u,v,width,depth,height] of [
    [center-1.37,217.16,.69,1.25,.87],
    [center+1.05,216.99,.73,1.15,.82],
    [center+2.06,218.01,.54,1.27,.74],
    [center-.16,218.83,.81,.79,.64],
  ] as const) {
    const l=u-width*.5,r=u+width*.5,f=v-depth*.5,b=v+depth*.5
    roofBox(batch,at,l-.09,r+.09,f-.11,b+.11,floor+.028,floor+.126,capStone)
    roofBox(batch,at,l,r,f,b,floor+.121,floor+height,trim)
    roofBox(batch,at,l-.027,r+.027,f-.028,b+.027,floor+height-.034,floor+height+.035,metal)
    const louvers=new Wall(batch,at(l,b+.005,0),at(r,b+.005,0),[vx,0,vz],height)
    for(let h=.24;h<height-.08;h+=.081) louvers.surface(.045,width-.045,floor+h,floor+h+.023,vents,.012,6)
    tube(batch,at(u-.12,f,floor+.25),at(u-.12,f+.28,floor+.09),.019,vents)
  }
  for(const [offset,v] of [[-1.9,front+1.18],[0,front+1.18],[1.9,front+1.18]] as const) {
    const u=center+offset
    roofBox(batch,at,u-.17,u+.17,v-.14,v+.14,floor,floor+.17,innerStone)
  }
  flag(batch,at,center-1.9,front+1.15,floor+.15,anamSign('mainHallNationalFlag',storefrontCount))
  flag(batch,at,center+1.9,front+1.15,floor+.15,anamSign('mainHallUniversityFlag',storefrontCount))
}
