import rearAlley from './ku-rear-alley.json'
import { shopTerrainOpening } from './naks-shop-layout'

export const printHouseName=rearAlley.printHouse.building
const [[x,z],[eastX,eastZ]]=rearAlley.printHouse.footprint
const width=Math.hypot(eastX-x,eastZ-z)
const ax=(eastX-x)/width,az=(eastZ-z)/width
const outward=[-az,ax] as const
const frame={x,z,ax,az,width}
const firstRoom={left:.26,right:3.78,door:.94,opening:1.03,far:5.75,counter:3.72}
const middleRoom={left:4.00,right:8.50,door:4.76,opening:1.16,far:6.24,counter:4.42}
const rightRoom={left:8.73,right:12.39,door:9.32,opening:1.06,far:6.15,counter:4.22}
export const printRooms=[firstRoom,middleRoom,rightRoom] as const
type Ground=(x:number,z:number)=>number

export function printPoint(u:number,d:number):[number,number] {
  return [x+ax*u+az*d,z+az*u-ax*d]
}

export function printCoordinates(px:number,pz:number) {
  const a=px-x,b=pz-z
  return [a*ax+b*az,a*az-b*ax] as const
}

export const printFrontNormal=outward
export const ricoStair={left:12.68,right:14.22,center:13.45,start:1.08,run:.268,rise:.174,count:16,end:6.28}
const rico=ricoStair
export function ricoLevel(depth:number) {
  return -Math.min(rico.count,Math.max(0,1+Math.floor((depth-rico.start)/rico.run)))*rico.rise
}
export const printOpenings=printRooms.map(room=>shopTerrainOpening(frame,room.left/width,room.right/width,.012,room.far))
printOpenings.push(shopTerrainOpening(frame,rico.left/width,rico.right/width,.1,rico.end))

export function printFloorLevel(u:number,ground:Ground) {
  return ground(...printPoint(u,-.93))+.17
}

export function printSurface(px:number,pz:number,ground:Ground) {
  const [u,d]=printCoordinates(px,pz)
  if(u>=rico.left && u<=rico.right && d>=0 && d<=rico.end) return printFloorLevel(rico.center,ground)+ricoLevel(d)
  if (d<=.16 && d>=-.98 && u>=0 && u<=width) return printFloorLevel(u,ground)
  if(u<0 && u>-4 && Math.abs(d)<2.2) {
    const [along,out]=passageLocal(px,pz)
    if(along>=0 && along<=length && out>=-.14 && out<=.96) return passageLevel(along,ground)
  }
  const room=printRooms.find(room=>u>=room.left && u<=room.right && d>=0 && d<room.far)
  return room ? printFloorLevel(room.door,ground) : undefined
}

export function inPrintHouse(px:number,pz:number,feet:number,radius:number,head:number,ground:Ground) {
  const [u,d]=printCoordinates(px,pz)
  if (d<-.35-radius || d>6.35+radius || u<0 || u>=width) return false
  if(u>=rico.left+radius && u<=rico.right-radius && d<=rico.end-radius) {
    const level=printFloorLevel(rico.center,ground)+ricoLevel(d)
    return feet>=level-.21 && feet+head<=level+2.41
  }
  const room=printRooms.find(room=>room.left+radius<u && room.right-radius>u && d<room.far-radius)
  if (!room) return false
  const floor=printFloorLevel(room.door,ground)
  if (feet<floor-.24 || feet+head>floor+2.76 || d+radius>room.counter) return false
  if(room===middleRoom && u+radius>=5.69 && u-radius<=6.13 && d+radius>=.32 && d-radius<=.71) return false
  if(u+radius>=room.right-.99 && u-radius<=room.right-.31 && d+radius>=2.55 && d-radius<=3.25) return false
  return d>radius+.065 || Math.abs(u-room.door)+radius<room.opening*.5
}

export function printStreetBlocks(px:number,pz:number,radius:number,groundLevel:number,head:number,ground:Ground) {
  const [u,d]=printCoordinates(px,pz)
  if(u<.5 && u>-5 && passageBlocks(px,pz,radius,groundLevel,head,ground)) return true
  if(u>=rico.left+radius && u<=rico.right-radius) return false
  const marker=parkingMarker
  if(Math.hypot(u-marker.u,d-marker.d)<marker.radius+radius) {
    const y=groundLevel-ground(...printPoint(marker.u,marker.d))
    if(y<.95 && y+head>0) return true
  }
  if (d<-.64-radius || d>radius || u<.1 || u>width) return false
  const floor=printFloorLevel(u,ground)
  if (groundLevel>=floor+2.8 || groundLevel+head<=floor-.10) return false
  const room=printRooms.find(room=>Math.abs(u-room.door)<room.opening*.5+radius)
  return room ? Math.abs(u-room.door)+radius>=room.opening*.5 && d>=-.34-radius : d>=-.08-radius
}

// Offset between the two print buildings. Keep the gate on its own bearing.
const [gx,gz]=rearAlley.darlingHouse.footprint[1]
const length=Math.hypot(x-gx,z-gz)
export const passage={gx,gz,length,ux:(x-gx)/length,uz:(z-gz)/length}
export const parkingMarker={u:2.65,d:-1.37,radius:.194}

export function passagePoint(u:number,out:number):[number,number] {
  return [gx+passage.ux*u-passage.uz*out,gz+passage.uz*u+passage.ux*out]
}

function passageLocal(px:number,pz:number) {
  const {ux,uz}=passage
  return [(px-gx)*ux+(pz-gz)*uz,(pz-gz)*ux-(px-gx)*uz] as const
}

export function passageLevel(u:number,ground:Ground) {
  const start=ground(...passagePoint(0,.87))+.14
  return start+(printFloorLevel(0,ground)-start)*u/length
}

function passageBlocks(px:number,pz:number,radius:number,feet:number,head:number,ground:Ground) {
  const [u,out]=passageLocal(px,pz)
  if(u < -radius || u>length+radius || out < -.25-radius || out>.15+radius) return false
  const y=feet-passageLevel(u,ground)
  return y+head>-.21 && y<(u<.86 ? 2.38 : u<1.5 ? 1.94 : 1.57)
}
