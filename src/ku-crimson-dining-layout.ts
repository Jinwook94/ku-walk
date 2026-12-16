import { alumniPoint, alumniSkylight } from './ku-alumni-hall-layout'

type Ground = (x:number,z:number)=>number
type Rect = {left:number;right:number;near:number;far:number}

const [ox,oz]=alumniPoint(0,0)
const [ax,az]=alumniPoint(1,0)
const [dx,dz]=alumniPoint(0,1)
const alongX=ax-ox,alongZ=az-oz
const inwardX=dx-ox,inwardZ=dz-oz

function local(x:number,z:number) {
  const px=x-ox,pz=z-oz
  return [px*alongX+pz*alongZ,px*inwardX+pz*inwardZ]
}

export const crimsonEntry = {...alumniSkylight, door:-4.58, half:1.09, outer:-12.83}
export const crimsonFirstStair = {left:-8.48,right:-2.93,near:-10.84,far:-5.70,treads:16,rise:.17}
export const crimsonTurn = {left:-8.48,right:-3.91,near:-5.71,far:-3.02}
export const crimsonSecondStair = {left:-3.94,right:2.34,near:-5.66,far:-3.08,treads:24,rise:.17}
export const crimsonVestibule = {left:2.32,right:7.44,near:-5.66,far:1.72}
export const crimsonHall = {left:2.40,right:44.40,near:.92,far:20.56,height:2.65}
export const crimsonHallDoor = {left:3.58,right:6.68}
export const crimsonPrivateRoom = {left:36.55,right:44.4,near:.92,far:9.92,doorNear:4.75,doorFar:6.17}
export const crimsonKiosks = [2.09,2.94,3.79,4.64] as const
export const crimsonStalls = [
  {center:6.23,label:'가오슝',sign:'crimsonKaohsiung'},{center:11.42,label:'경성카츠',sign:'crimsonKatsu'},{center:16.61,label:'비비고고',sign:'crimsonBibigo'},
  {center:21.80,label:'바비든든',sign:'crimsonBabi'},{center:26.99,label:'포포420',sign:'crimsonPho'},{center:32.18,label:'도쿄야',sign:'crimsonTokyo'},{center:37.37,label:'값찌개',sign:'crimsonStew'},
] as const

export const crimsonCounters: readonly Rect[] = crimsonStalls.map(({center})=>({left:center-2.39,right:center+2.39,near:17.36,far:18.38}))
export const crimsonCafe = {left:38.9,right:41.27,near:11.51,far:15.75}
export const crimsonColumns = [10.28,18.0,25.72,33.44].flatMap(u=>[5.86,12.02].map(d=>[u,d] as const))
export const crimsonTables = [
  ...[7.58,13.96,21.68,29.4,33.2].flatMap(u=>[2.32,4.67,7.09,9.47,11.83,13.87,15.43].map(d=>({u,d,length:2.28,chairs:3}))),
  ...[10.28,17.98,25.70].flatMap(u=>[2.32,4.14,7.44,9.47,13.87,15.43].map(d=>({u,d,length:1.57,chairs:2}))),
  ...[38.74,42.06].flatMap(u=>[1.91,3.61,5.31,7.01,8.71].map(d=>({u,d,length:1.54,chairs:2}))),
] as const
export const crimsonBench = {left:8.30,right:29.64,near:.92,far:1.29}

const entrance = {left:-8.49,right:-2.86,near:crimsonEntry.outer,far:crimsonFirstStair.near+.015}
const kitchen = {left:crimsonHall.left,right:crimsonHall.right,near:18.36,far:crimsonHall.far}
const baselineDrop=crimsonFirstStair.rise*crimsonFirstStair.treads
const finalDrop=baselineDrop+crimsonSecondStair.rise*crimsonSecondStair.treads

export function crimsonTop(ground:Ground) {
  return ground(...alumniPoint(crimsonEntry.door,crimsonEntry.outer-.35))+.22
}
export function crimsonFloor(ground:Ground) {
  return crimsonTop(ground)-finalDrop
}

function step(d:number,a:number,b:number,treads:number,rise:number) {
  return -Math.min(treads,Math.max(0,Math.ceil((d-a)*treads/(b-a))))*rise
}

export function crimsonStairOffset(u:number,d:number) {
  if (u>=crimsonSecondStair.left && d>=crimsonSecondStair.near && d<=crimsonSecondStair.far)
    return -baselineDrop+step(u,crimsonSecondStair.left,crimsonSecondStair.right,crimsonSecondStair.treads,crimsonSecondStair.rise)
  return step(d,crimsonFirstStair.near,crimsonFirstStair.far,crimsonFirstStair.treads,crimsonFirstStair.rise)
}

const within = (r:Rect,u:number,d:number) => u>=r.left && u<=r.right && d>=r.near && d<=r.far
const publicRooms = [entrance,crimsonFirstStair,crimsonTurn,crimsonSecondStair,crimsonVestibule,crimsonHall]
const lowRooms = [crimsonVestibule,crimsonHall]
const collision = (r:Rect,u:number,d:number,radius:number) =>
  u>r.left-radius && u<r.right+radius && d>r.near-radius && d<r.far+radius
const isNearby = (x:number,z:number) => x>-16 && x<53 && z>-287 && z<-211

export function crimsonDiningHeight(x:number,z:number,previous:number,ground:Ground) {
  if (!isNearby(x,z)) return
  const [u,d]=local(x,z)
  if (lowRooms.some(r=>within(r,u,d))) {
    const floor=crimsonFloor(ground)
    if (Math.abs(floor-previous)<.94) return floor
  }
  if (![entrance,crimsonFirstStair,crimsonTurn,crimsonSecondStair].some(r=>within(r,u,d))) return
  const y=crimsonTop(ground)+crimsonStairOffset(u,d)
  if (Math.abs(y-previous)<.94) return y
}

export function crimsonDiningInside(x:number,z:number,y:number,ground:Ground) {
  if (!isNearby(x,z)) return false
  const [u,d]=local(x,z)
  return Math.abs(y-crimsonFloor(ground))<.7 && lowRooms.some(r=>within(r,u,d))
}

export function crimsonDiningBlocks(x:number,z:number,y:number,radius:number,ground:Ground) {
  if (!isNearby(x,z)) return false
  const [u,d]=local(x,z)
  if (y>=crimsonTop(ground)-.73 && y<crimsonTop(ground)+2.22 &&
      collision({...crimsonEntry,near:crimsonEntry.outer},u,d,radius)) {
    const outsideLeaf=d<crimsonFirstStair.near && Math.abs(u-crimsonEntry.door)>crimsonEntry.half-radius
    return outsideLeaf || (u-crimsonEntry.left<radius+.13 || crimsonEntry.right-u<radius+.13) || d>crimsonEntry.far-radius
  }
  if (!crimsonDiningInside(x,z,y,ground)) return false
  const inside=(a:number,b:number)=>publicRooms.some(r=>within(r,a,b))
  if (![[u-radius,d],[u+radius,d],[u,d-radius],[u,d+radius]].every(([a,b])=>inside(a,b))) return true
  if (Math.abs(d-crimsonHall.near)<radius && (u<crimsonHallDoor.left+radius || u>crimsonHallDoor.right-radius)) return true
  const side=crimsonPrivateRoom.left
  if (Math.abs(u-side)<radius+.062 && d<crimsonPrivateRoom.far+.08 &&
      (d<crimsonPrivateRoom.doorNear+radius || d>crimsonPrivateRoom.doorFar-radius)) return true
  if (u>side-radius && Math.abs(d-crimsonPrivateRoom.far)<radius+.056) return true
  if (collision(kitchen,u,d,radius) || collision(crimsonCafe,u,d,radius) ||
      collision(crimsonBench,u,d,radius) || crimsonCounters.some(r=>collision(r,u,d,radius))) return true
  if (crimsonColumns.some(([a,b])=>Math.abs(u-a)<.28+radius && Math.abs(d-b)<.28+radius)) return true
  if (crimsonTables.some(t=>Math.abs(t.u-u)<t.length/2+radius && Math.abs(t.d-d)<.78+radius)) return true
  return crimsonKiosks.some(b=>Math.abs(u-2.89)<.29+radius && Math.abs(d-b)<.23+radius)
}

export function crimsonDiningFootOnly(x:number,z:number,y:number,ground:Ground) {
  if (!isNearby(x,z)) return false
  const [u,d]=local(x,z)
  return crimsonDiningInside(x,z,y,ground) || (y<crimsonTop(ground)+.30 &&
    [entrance,crimsonFirstStair,crimsonTurn,crimsonSecondStair].some(r=>within(r,u,d)))
}

function view(u:number,d:number,a:number,b:number) {
  const [x,z]=alumniPoint(u,d),[tx,tz]=alumniPoint(a,b)
  return [x,z,Math.atan2(tx-x,tz-z)] as const
}

export const crimsonEntranceView = view(crimsonEntry.door,-17.7,crimsonEntry.door,-6.35)
export const crimsonDiningView = view(4.81,6.52,22.0,11.81)
export const crimsonCountersView = view(27.49,12.32,29.82,17.9)

export const crimsonTerrainOpening = [
  {left:crimsonEntry.door-crimsonEntry.half-.16,right:crimsonEntry.door+crimsonEntry.half+.16,
    near:crimsonEntry.outer,far:crimsonEntry.near},
  {...entrance,near:crimsonEntry.near},crimsonFirstStair,crimsonTurn,
].map(({left,right,near,far})=>{
  const outline=[alumniPoint(left,near),alumniPoint(right,near),alumniPoint(right,far),alumniPoint(left,far)]
  return {
    bounds:[Math.min(...outline.map(([x])=>x)),Math.min(...outline.map(([,z])=>z)),
      Math.max(...outline.map(([x])=>x)),Math.max(...outline.map(([,z])=>z))] as [number,number,number,number],
    planes:outline.map(([x,z],i):[number,number,number]=>{
      const [qx,qz]=outline[(i+1)%outline.length]
      return [qz-z,x-qx,(qz-z)*x+(x-qx)*z]
    }),
  }
})
