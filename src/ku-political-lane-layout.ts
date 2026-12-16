import type { Building, Point as SurveyPoint } from './geo'
import type { ShopFront, ShopPlan } from './naks-shop-layout'

type Point = readonly [number,number]
type Ground = (x:number,z:number)=>number

// Corner positions aligned to the entrance, pavement edge and street axes in
// the September 2026 street views. The covered rear edges are estimates.
const cuRing = [[-499.55,361.45],[-485.80,361.11],[-488.28,354.40],[-495.62,357.57],[-500.24,357.67]] as const
const bankRing = [[-477.61,363.14],[-456.03,362.19],[-456.43,353.07],[-480.99,354.58]] as const

export const politicalCuName = '고려대로 95'
export const politicalBankName = '고려대로27길 4'
export const politicalBankSidewalk = [bankRing[3],bankRing[0],bankRing[1]] as const
export const politicalLaneBuildings:Building[] = [
  [10.35,3,1,3,politicalCuName,[cuRing.flat()]],
  [17,5,1,3,politicalBankName,[bankRing.flat()]],
]
const [origin,corner]=cuRing
const width=Math.hypot(corner[0]-origin[0],corner[1]-origin[1])
const ax=(corner[0]-origin[0])/width
const az=(corner[1]-origin[1])/width

export function politicalCuPoint(u:number,d:number):[number,number] {
  return [origin[0]+u*ax+d*az,origin[1]+u*az-d*ax]
}

export const cuWindowShelf={left:4.14,right:8.91,near:.08,far:.53}
export const politicalCuPlan={
  left:3.23,right:11.37,doorLeft:9.14,doorRight:10.76,floor:.15,soffit:2.80,depth:3.64,
  landing:{depth:.38,run:.66,rise:.12},
  obstacles:[
    {left:3.33,right:4.03,near:.78,far:2.65},
    {left:5.10,right:6.14,near:1.25,far:2.63},
    {left:7.16,right:8.11,near:1.25,far:2.63},
    cuWindowShelf,
    {left:3.36,right:10.49,near:2.96,far:3.55},
  ],
} satisfies ShopPlan

export function politicalCuBase(ground:Ground) {
  return ground(...politicalCuPoint(9.95,-.69))+.082
}

export function politicalCuFront(ground:Ground):ShopFront {
  return {name:politicalCuName,x:origin[0],z:origin[1],ax,az,width:1,
    base:politicalCuBase(ground),plan:politicalCuPlan}
}

const yaw=Math.atan2(az,-ax)
export const politicalCuDoorView=[...politicalCuPoint(9.95,-1.88),yaw] as const
export const politicalLaneMouthView=[-479.0,381.1,Math.PI-.065] as const
export const politicalLaneNearView=[-479.55,366.93,-2.9047] as const

export const politicalCuRail = {start:2.05,end:13.06,depth:-6.33,halfWidth:.51} as const

export function politicalCuRailBlocks(x:number,z:number,ground:number,radius:number,terrain:Ground) {
  if (x<-498-radius || x>-484+radius || z<366-radius || z>369+radius) return false
  const dx=x-origin[0], dz=z-origin[1]
  const u=dx*ax+dz*az, depth=dx*az-dz*ax
  return u+radius>politicalCuRail.start && u-radius<politicalCuRail.end &&
    Math.abs(depth-politicalCuRail.depth)<radius+politicalCuRail.halfWidth && ground<terrain(x,z)+1.20
}

// Portable coolers and stacked crates leave a narrow gutter-side path.
export const politicalCuAlleyFixtures=[
  {from:.12,to:.76,out:.55,depth:.58,high:1.52},
  {from:.84,to:3.27,out:.53,depth:.96,high:.93},
  {from:3.33,to:4.25,out:.48,depth:.84,high:2.01},
  {from:4.31,to:5.96,out:.53,depth:.96,high:.93},
  {from:1.71,to:2.89,out:1.44,depth:.78,high:.86},
] as const

const alleyX=cuRing[2][0]-corner[0],alleyZ=cuRing[2][1]-corner[1]
const alleyLength=Math.hypot(alleyX,alleyZ)
const alleyAx=alleyX/alleyLength,alleyAz=alleyZ/alleyLength

export function politicalCuAlleyPoint(u:number,out:number):Point {
  return [corner[0]+u*alleyAx-out*alleyAz,corner[1]+u*alleyAz+out*alleyAx]
}

export function politicalCuAlleyBlocks(x:number,z:number,y:number,radius:number,ground:Ground) {
  if (x<-490-radius || x>-481+radius || z<354-radius || z>364+radius) return false
  const dx=x-corner[0],dz=z-corner[1]
  const along=dx*alleyAx+dz*alleyAz,out=dz*alleyAx-dx*alleyAz
  return politicalCuAlleyFixtures.some(box=>along+radius>box.from && along-radius<box.to &&
    out+radius>box.out-box.depth*.5 && out-radius<box.out+box.depth*.5 && y<ground(x,z)+box.high+.18)
}

// Coordinates along the western facade, from the Salon A stair towards
// Goryeodae-ro. Positive depth enters the shared Seoksil building passage.
const [alleyNorth,alleySouth]=politicalBankSidewalk
const alleySpan=Math.hypot(alleySouth[0]-alleyNorth[0],alleySouth[1]-alleyNorth[1])
const bankAlleyX=(alleySouth[0]-alleyNorth[0])/alleySpan
const bankAlleyZ=(alleySouth[1]-alleyNorth[1])/alleySpan
export function bankAlleyPoint(u:number,d:number):[number,number] {
  return [alleyNorth[0]+bankAlleyX*u+bankAlleyZ*d,alleyNorth[1]+bankAlleyZ*u-bankAlleyX*d]
}

export const seoksilPassage={left:.34,right:2.73,end:4.86,head:2.98}
export const seoksilFloor=(ground:Ground)=>ground(...bankAlleyPoint(1.52,0))+.208
export const politicalBankStops=[bankAlleyPoint(5.70,-1.31),bankAlleyPoint(8.16,-1.31)] as const
export const bankBlackCone=bankAlleyPoint(2.98,-1.34)

function bankAlleyLocal(x:number,z:number) {
  const dx=x-alleyNorth[0],dz=z-alleyNorth[1]
  return [dx*bankAlleyX+dz*bankAlleyZ,dx*bankAlleyZ-dz*bankAlleyX] as const
}

export function politicalBankStopBlocks(x:number,z:number,y:number,radius:number,ground:Ground) {
  if(z>366-radius && z<369+radius && x>-479-radius && x<-473+radius){
    return bankCornerPoles.some(({point:[a,b],radius:r})=>Math.hypot(x-a,z-b)<radius+r && y<ground(a,b)+3.2)
  }
  if(x< -484-radius || x> -476+radius || z<352-radius || z>364+radius) return false
  const [u,d]=bankAlleyLocal(x,z)
  if(Math.hypot(u-2.98,d+1.34)<radius+.18 && y<ground(x,z)+.87) return true
  if(u>5.70 && u<8.16 && Math.abs(d+1.31)<radius+.018 && y<ground(x,z)+.80) return true
  return politicalBankStops.some(([a,b])=>Math.hypot(x-a,z-b)<radius+.21 && y<ground(a,b)+1.15)
}

const parkingOrigin=bankRing[3], parkingEnd=bankRing[2]
export const politicalBankParkingWidth=Math.hypot(parkingEnd[0]-parkingOrigin[0],parkingEnd[1]-parkingOrigin[1])
const parkingAx=(parkingEnd[0]-parkingOrigin[0])/politicalBankParkingWidth
const parkingAz=(parkingEnd[1]-parkingOrigin[1])/politicalBankParkingWidth
export const politicalBankParkingOut=[parkingAz,0,-parkingAx] as const
export const politicalSalonStairs={
  start:.03, run:.294, count:19, first:.30, upper:3.52,
  inside:.12, outside:1.51, landingEnd:7.12, portal:-.36, entryStart:5.67, entryEnd:7.04,
}
export const politicalSalonCabinet={start:4.06,end:5.34,inside:.16,outside:.87,height:1.70}

export function politicalBankParkingPoint(u:number,out:number):[number,number] {
  return [parkingOrigin[0]+parkingAx*u+parkingAz*out,parkingOrigin[1]+parkingAz*u-parkingAx*out]
}

export function politicalBankBase(ground:Ground) {
  return ground(...bankRing[0])+.19
}

export function politicalSalonView(u:number,out:number,toU:number,toOut:number) {
  const [x,z]=politicalBankParkingPoint(u,out),[a,b]=politicalBankParkingPoint(toU,toOut)
  return [x,z,Math.atan2(a-x,b-z)] as const
}

export const politicalSalonRoom={left:3.25,right:17.16,depth:8.57,soffit:6.35}
export const politicalSalonFurniture={
  counter:{left:3.72,right:5.34,near:1.76,far:3.39},
  receptionShelves:{left:3.29,right:3.67,near:1.65,far:5.12},
  productIsland:{left:9.22,right:11.30,near:3.83,far:5.04},
  lounge:{left:11.72,right:14.79,near:2.15,far:4.52},
  secondLounge:{left:13.20,right:16.80,near:5.92,far:8.26},
  divider:{left:12.27,right:12.75,near:5.06,far:5.87},
}
export const politicalSalonMirrors=[5.12,6.70,8.30,9.89,11.49]
const inSalonArea=(x:number,z:number)=>x>-484 && x<-460 && z>348 && z<365
const inParkingSide=(x:number,z:number)=>x>-484 && x<-471 && z>349 && z<356
export const politicalSalonFloor=(ground:Ground)=>politicalBankBase(ground)+politicalSalonStairs.upper

function parkingCoordinates(x:number,z:number) {
  const dx=x-parkingOrigin[0],dz=z-parkingOrigin[1]
  return [dx*parkingAx+dz*parkingAz,dx*parkingAz-dz*parkingAx]
}

export function politicalSalonTread(step:number) {
  const {first,upper,count}=politicalSalonStairs
  return first+(upper-first)*step/(count-1)
}

export function politicalSalonHeight(x:number,z:number,previous:number,ground:Ground) {
  if(!inSalonArea(x,z)) return
  const [u,out]=parkingCoordinates(x,z),s=politicalSalonStairs,room=politicalSalonRoom
  if(previous<politicalBankBase(ground)+1.25) {
    const [a,d]=bankAlleyLocal(x,z)
    const {left,right,end}=seoksilPassage
    if(a>=left && a<=right && d>=-.18 && d<=end) return seoksilFloor(ground)
  }
  const upper=politicalSalonFloor(ground)
  if(out<=s.inside && out>=-room.depth && u>=room.left && u<=room.right &&
     previous>=upper-.42) return upper
  if(u<s.portal || u>s.landingEnd || out<s.inside || out>s.outside) return
  const base=politicalBankBase(ground)
  if(u<s.start) return Math.max(base+.12,ground(x,z))
  const step=Math.floor((u-s.start)/s.run)
  const height=base+politicalSalonTread(Math.min(step,s.count-1))
  if(u<2 || previous>height-.72) return height
}

export function politicalSalonAllows(x:number,z:number,y:number,radius:number,head:number,ground:Ground) {
  if(!inSalonArea(x,z)) return false
  const base=politicalBankBase(ground),s=politicalSalonStairs,room=politicalSalonRoom
  if(y<base+1.25) {
    const [a,depth]=bankAlleyLocal(x,z)
    const {left,right,end,head:ceiling}=seoksilPassage
    return a>=left+radius && a<=right-radius && depth>=-.2-radius && depth<end-radius &&
      y>=seoksilFloor(ground)-.39 && y+head<base+ceiling
  }
  if(y<base+s.upper-.12 || y+head>base+room.soffit) return false
  const [u,out]=parkingCoordinates(x,z),d=-out
  if(u<room.left+radius || u>room.right-radius || d>room.depth-radius) return false
  if(d<1.23 && (u<s.entryStart+radius || u>s.entryEnd-radius)) return false
  if (d<-.26-radius) return false
  if(d+radius>6.65 && d-radius<8.11 && politicalSalonMirrors.some(center=>Math.abs(u-center)<.39+radius)) return false
  return !Object.values(politicalSalonFurniture).some(box=>u+radius>box.left && u-radius<box.right &&
    d+radius>box.near && d-radius<box.far)
}

export function politicalSalonBlocks(x:number,z:number,y:number,radius:number,ground:Ground) {
  if(!inParkingSide(x,z)) return false
  const [u,out]=parkingCoordinates(x,z),s=politicalSalonStairs
  const base=politicalBankBase(ground)
  if(Math.abs(u-s.portal)<.19+radius && y<base+2.9 &&
    (Math.abs(out-.117)<.127+radius || Math.abs(out-1.62)<.137+radius)) return true
  const box=politicalSalonCabinet
  if(u+radius>box.start && u-radius<box.end && out+radius>box.inside && out-radius<box.outside && y<base+box.height) return true
  if(u<s.start-radius || u>s.landingEnd+radius) return false
  const step=Math.max(0,Math.min(s.count-1,Math.floor((u-s.start)/s.run)))
  const atStairHeight=y>base+politicalSalonTread(step)-.41
  if(!atStairHeight) return false
  const outerRail=Math.abs(out-s.outside)<.047+radius
  const landingEnd=u>s.landingEnd-.052-radius && out>s.inside-radius && out<s.outside+radius
  const innerRail=Math.abs(out-s.inside)<.043+radius && u<s.entryStart
  return outerRail || innerRail || landingEnd
}

const bankFrontOrigin=bankRing[0], bankFrontEnd=bankRing[1]
const bankFrontSpan=Math.hypot(bankFrontEnd[0]-bankFrontOrigin[0],bankFrontEnd[1]-bankFrontOrigin[1])
const bankFrontAx=(bankFrontEnd[0]-bankFrontOrigin[0])/bankFrontSpan
const bankFrontAz=(bankFrontEnd[1]-bankFrontOrigin[1])/bankFrontSpan

export const politicalBankFixtures={
  atmBank:{left:.54,right:1.49,near:2.82,far:6.18},
  mediaIsland:{left:3.52,right:5.15,near:4.65,far:6.10},
  seatA:{left:3.60,right:4.15,near:4.12,far:4.58},
  seatB:{left:4.54,right:5.09,near:4.12,far:4.58},
  lowSeat:{left:2.25,right:3.31,near:1.50,far:2.64},
  blueSeat:{left:6.27,right:7.19,near:5.06,far:6.00},
  limeStool:{left:5.30,right:5.80,near:2.72,far:3.20},
  blueStool:{left:6.46,right:6.96,near:3.63,far:4.13},
  terminal:{left:2.52,right:3.54,near:7.32,far:8.02},
  imaging:{left:5.37,right:6.82,near:7.32,far:8.08},
}
export const naporiFittings={
  frontLeft:{left:10.46,right:12.47,near:.34,far:1.04},
  frontRight:{left:16.40,right:19.27,near:.36,far:1.06},
  leftWall:{left:10.48,right:11.24,near:1.31,far:5.26},
  rightWall:{left:20.48,right:21.18,near:1.12,far:5.24},
  island:{left:16.31,right:18.05,near:2.88,far:4.62},
  rear:{left:11.16,right:19.91,near:5.16,far:5.89},
}
export const naporiPlan={
  left:10.25,right:21.34,doorLeft:14.10,doorRight:15.82,depth:5.96,floor:.174,soffit:2.94,
  landing:{depth:.24,run:.49,rise:.105},
  obstacles:Object.values(naporiFittings),
} satisfies ShopPlan

export const politicalBankPlan={
  left:.38,right:8.09,doorLeft:4.70,doorRight:6.35,depth:8.17,floor:.265,soffit:3.06,
  landing:{depth:.27,run:.48,rise:.14},
  obstacles:Object.values(politicalBankFixtures),adjacent:naporiPlan,
} satisfies ShopPlan

export function politicalBankFront(ground:Ground):ShopFront {
  return {name:politicalBankName,x:bankFrontOrigin[0],z:bankFrontOrigin[1],ax:bankFrontAx,az:bankFrontAz,
    width:1,base:politicalBankBase(ground),plan:politicalBankPlan}
}

export function politicalBankPoint(u:number,d:number):[number,number] {
  return [bankFrontOrigin[0]+bankFrontAx*u+bankFrontAz*d,bankFrontOrigin[1]+bankFrontAz*u-bankFrontAx*d]
}

export function politicalBankView(u:number,d:number,toU:number,toD:number) {
  const [x,z]=politicalBankPoint(u,d),[a,b]=politicalBankPoint(toU,toD)
  return [x,z,Math.atan2(a-x,b-z)] as const
}

export const politicalBankFloor=(ground:Ground)=>politicalBankBase(ground)+politicalBankPlan.floor

export const naporiFloor=(ground:Ground)=>politicalBankBase(ground)+naporiPlan.floor

// Align the inventory with the moved building fronts. Keep every source index:
// marking replacement lists also refer to this array.
export const laneStreetTrees=[
  {source:[-495.2,367],point:politicalCuPoint(.84,-6.33)},
  {source:[-472.2,365.1],point:politicalBankPoint(1.86,-4.25)},
  {source:[-457.2,364.8],point:politicalBankPoint(17.55,-4.63)},
] as const
export function laneStreetPoint(p:SurveyPoint):SurveyPoint {
  if(p[0]!==4) return p
  const tree=laneStreetTrees.find(({source})=>p[1]===source[0] && p[2]===source[1])
  if(!tree) return p
  const aligned:SurveyPoint=[...p]
  aligned[1]=tree.point[0]
  aligned[2]=tree.point[1]
  return aligned
}
export const bankCornerPoles=[
  {point:politicalBankPoint(.55,-4.25),radius:.10},
  {point:politicalBankPoint(2.57,-4.25),radius:.08},
] as const
