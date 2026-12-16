import { Color } from 'three'
import type { Wall } from './gwanak-facades'

type Point=readonly [number,number]

type NorthFace={
  start:Point
  end:Point
  windows:readonly number[]
  vents?:readonly number[]
  slots?:readonly number[]
  lower:readonly number[]
}

// Stations are measured along each mapped edge from its first endpoint.
const northFaces:readonly NorthFace[]=[
  {start:[-138.9,-189],end:[-147.7,-197],windows:[7.9],lower:[7.90]},
  {start:[-147.7,-197],end:[-155.5,-188.4],windows:[4.38,8.12],lower:[4.25,8.1]},
  {start:[-155.5,-188.4],end:[-160,-192.5],windows:[2.66],lower:[2.62]},
  {start:[-160,-192.5],end:[-172.7,-178.6],windows:[5.88,9.63,13.38,17.15],slots:[7.77,11.51,15.26],lower:[5.85,9.51,13.27,16.82]},
  {start:[-172.7,-178.6],end:[-180.4,-185.7],windows:[2.25,8.43],vents:[8.43],lower:[3.13,7.31]},
  {start:[-180.4,-185.7],end:[-188.4,-177],windows:[6.58,10.31],vents:[6.58],lower:[3.44,7.23,10.4]},
  {start:[-188.4,-177],end:[-192.9,-181.1],windows:[1.42],vents:[1.42],lower:[2.02]},
  {start:[-192.9,-181.1],end:[-211.2,-161],windows:[1.22],lower:[3.7]},
]

const stone=new Color('#90999f')
const plinth=new Color('#91989d')
const channel=new Color('#42494e')
const frame=new Color('#425157')
const blueGlass=new Color('#425e75')
const blueTint=new Color('#526b7c')
const spandrel=new Color('#405a70')
const opaquePanel=new Color('#46545e')
const vent=new Color('#252d32')
const coping=new Color('#75868e')
const steel=new Color('#859297')
const ashlar=65
const frosted=new Color('#6c858c')
const lowerGlass=new Color('#263738')
const northDatum=43.65

const same=(a:Point,b:Point)=>Math.abs(a[0]-b[0])<.07 && Math.abs(a[1]-b[1])<.07

export function drawCjNorthWall(wall:Wall,start:Point,end:Point,bottom:number) {
  const profile=northFaces.find(face=>same(face.start,start)&&same(face.end,end))
  if(!profile) return false
  const {width,height}=wall
  const roofBand=height-.66
  const floorBase=northDatum-bottom
  const story=(roofBand-floorBase)/4
  const stoneTop=roofBand-.024
  const lowerTop=floorBase-.037
  const lowerHead=floorBase-1.38
  const lowerSill=Math.max(.47,39.26-bottom)
  wall.surface(0,width,0,lowerSill,plinth,0,ashlar,1)
  wall.surface(0,width,lowerHead,lowerTop,plinth,0,ashlar,1)
  wall.fixture(0,width,lowerTop-.15,lowerTop+.075,-.023,.15,stone,ashlar)
  let prior=0
  for(const center of profile.lower) {
    const left=Math.max(.17,center-1.13)
    const right=Math.min(width-.14,center+1.13)
    wall.surface(prior,left,lowerSill,lowerHead,plinth,0,ashlar,1)
    wall.entrance(left,right,lowerSill,lowerHead,.19,plinth,stone)
    wall.fixture(left+.045,right-.045,lowerSill+.09,lowerHead-.032,-.175,-.118,channel)
    const transom=lowerSill+(lowerHead-lowerSill)*.26
    wall.glass(left+.107,right-.09,lowerSill+.143,transom,lowerGlass,1,-.108,.51)
    wall.surface(left+.107,right-.09,transom+.035,lowerHead-.089,frosted,-.108,22,.15)
    wall.surface(center-.031,center+.031,lowerSill+.133,lowerHead-.085,frame,-.090,6)
    wall.fixture(left-.043,right+.038,lowerSill-.031,lowerSill+.055,-.14,.035,stone,ashlar)
    prior=right
  }
  wall.surface(prior,width,lowerSill,lowerHead,plinth,0,ashlar,1)
  wall.surface(0,width,Math.max(.09,floorBase),stoneTop,stone,0,ashlar)
  wall.fixture(0,width,stoneTop-.062,stoneTop+.023,-.04,.06,steel)
  wall.glass(.024,width-.024,roofBand,height-.046,blueTint,1,.026,3.22)
  wall.fixture(0,width,height-.047,height+.009,-.067,.06,coping)
  for(const center of profile.slots??[]) {
    wall.fixture(center-.087,center+.087,roofBand-1.74,roofBand-.052,-.073,.018,channel)
    wall.fixture(center-.087,center-.057,roofBand-1.74,roofBand-.053,-.02,.057,steel)
  }
  for(const [i,center] of profile.windows.entries()) {
    const left=Math.max(.12,center-.99)
    const right=Math.min(width-.08,center+.99)
    const glassBottom=Math.max(.23,floorBase+.13)
    wall.fixture(left-.044,right+.044,glassBottom,stoneTop,-.04,.038,frame)
    for(let floor=0;floor<4;floor++) {
      const y=floorBase+floor*story
      const base=Math.max(y+.02,glassBottom+.035)
      const head=Math.min(y+story-.024,stoneTop-.019)
      if(head<base+.17) continue
      if((floor===3 || floor===1 && width>11) && profile.vents?.includes(center)) {
        wall.surface(left,right,base,head,vent,.052,6)
        for(let l=base+.065;l<head-.032;l+=.103) {
          wall.fixture(left+.033,right-.033,l,l+.033,.053,.083,channel)
        }
        wall.fixture(center-.017,center+.017,base,head,.053,.082,frame)
        continue
      }
      const middle=Math.max(base+.06,y+story*.65)
      const transom=Math.max(base+.045,y+story*.20)
      wall.surface(left,right,base,transom,spandrel,.052,6)
      wall.glass(left,right,transom,middle-.024,(i+floor)%3===1?blueTint:blueGlass,1,.053,3.32)
      wall.glass(left,right,middle+.023,head,blueGlass,1,.053,3.32)
      wall.surface(left,right,middle-.025,middle+.025,frame,.074,6)
      wall.surface(center-.023,center+.023,base,head,frame,.081,6)
      if(floor===2 && i%3===1) {
        wall.surface(center+.034,right-.029,transom+.07,transom+.32,opaquePanel,.063,6)
      }
    }
  }
  return true
}

const view=(x:number,z:number,px:number,pz:number)=>[x,z,Math.atan2(px-x,pz-z)] as const
export const cjNorthStreetView=view(-199.65,-208.93,-178.9,-182.2)
export const cjNorthTerraceView=view(-194.45,-192.75,-172.7,-181.7)

export const cjFrontage={
  origin:[-209.85,-185.61] as Point,
  tangent:[.92009,-.39172] as Point,
  sidewalk:{near:-14.9,far:58.7,edge:3.28,back:5.97,lift:.18},
  rail:{spans:[[-7.2,2.2],[16.24,54.35]],depth:3.79},
} as const

export function cjFrontagePoint(station:number,offset:number):[number,number] {
  const {origin:[x,z],tangent:[dx,dz]}=cjFrontage
  return [x+station*dx-offset*dz,z+station*dz+offset*dx]
}

function cjFrontageLocal(x:number,z:number) {
  const {origin:[ox,oz],tangent:[dx,dz]}=cjFrontage
  const a=x-ox,b=z-oz
  return [dx*a+dz*b,dx*b-dz*a] as const
}

export function cjFrontageHeight(x:number,z:number,ground:(x:number,z:number)=>number) {
  if(x<-223 || x>-150 || z<-208 || z>-175) return
  const [station,offset]=cjFrontageLocal(x,z)
  const {near,far,edge,back,lift}=cjFrontage.sidewalk
  if(station>near && station<far && offset>edge && offset<back) return ground(x,z)+lift
}

export function cjFrontageRailBlocks(x:number,z:number,y:number,radius:number,ground:(x:number,z:number)=>number) {
  if(x<-220 || x>-154 || z<-204 || z>-176) return false
  const [station,offset]=cjFrontageLocal(x,z)
  const {spans,depth}=cjFrontage.rail
  return Math.abs(offset-depth)<radius+.045 && y<ground(x,z)+1.20 &&
    spans.some(([near,far])=>station>near-radius && station<far+radius)
}
