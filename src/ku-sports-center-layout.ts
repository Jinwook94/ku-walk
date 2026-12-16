import { sportsSupportHeight, sportsWeightsSupportEdge } from './ku-sports-support-layout'
import { sportsWashLevel, sportsDryWashLift } from './ku-sports-wash-layout'
import { sportsDance, sportsFitness, sportsThirdFloor, sportsUpperHall, sportsUpperRoomLevel } from './ku-sports-upper-layout'

export const sportsCenterName='체육생활관'

const origin:[number,number]=[-28.7,-248.3]
export const sportsCenterLength=Math.hypot(31.8,36.1)
const ux=31.8/sportsCenterLength,uz=-36.1/sportsCenterLength

export const sportsCenter={
  width:18.36,
  base:24.45,
  roof:38.13,
  floor:26.61,
  secondFloor:30.33,
  entryLeft:12.43,
  entryRight:17.89,
  doorCenter:15.14,
  doorHalf:1.17,
  portalDepth:-2.23,
  lobbyRear:-11.49,
  stairLeft:14.99,
  stairSplit:16.54,
  stairRight:18.13,
  stairNear:-11.35,
  stairFar:-15.69,
  stairLanding:-17.41,
  stairSteps:11,
  courtLeft:18.08,
  courtRight:47.50,
  courtNear:-.56,
  courtFar:-17.75,
}

export const sportsPoint=(u:number,d:number):[number,number]=>[origin[0]+u*ux-d*uz,origin[1]+u*uz+d*ux]
export const sportsLocal=(x:number,z:number):[number,number]=>{
  const a=x-origin[0],b=z-origin[1]
  return [a*ux+b*uz,-a*uz+b*ux]
}

// The sloping ground rises above the west club rooms. Clip terrain inside the shell.
const sportsFootprint=[
  sportsPoint(.045,-sportsCenter.width+.045),
  sportsPoint(sportsCenterLength-.045,-sportsCenter.width+.045),
  sportsPoint(sportsCenterLength-.045,-.045),
  sportsPoint(.045,-.045),
]
const sportsFootprintX=sportsFootprint.map(([x])=>x)
const sportsFootprintZ=sportsFootprint.map(([,z])=>z)
export const sportsTerrainOpening={
  bounds:[Math.min(...sportsFootprintX),Math.min(...sportsFootprintZ),
    Math.max(...sportsFootprintX),Math.max(...sportsFootprintZ)] as [number,number,number,number],
  planes:sportsFootprint.map(([x,z],i):[number,number,number]=>{
    const [nextX,nextZ]=sportsFootprint[(i+1)%sportsFootprint.length]
    const nx=z-nextZ,nz=nextX-x
    return [nx,nz,nx*x+nz*z]
  }),
}

const s=sportsCenter
const sportsInside=(u:number,d:number,a:number,b:number,c:number,f:number,margin=0)=>
  u>=a+margin && u<=b-margin && d>=c+margin && d<=f-margin

// Bounds follow the published 1F plan. d increases toward the south windows.
export const sportsClubHall={left:.56,right:36.19,far:-11.49,near:-9.32}
export const sportsClubs=[
  {id:'judo',left:.55,right:12.28,far:sportsClubHall.near,near:-.48,door:10.70,doorWidth:1.72},
  {id:'football',left:18.12,right:23.87,far:sportsClubHall.near,near:-.48,door:19.64,doorWidth:1.70},
  {id:'kendo',left:24.08,right:35.83,far:sportsClubHall.near,near:-.48,door:25.54,doorWidth:1.71},
  {id:'fencing',left:18.37,right:35.83,far:-17.83,near:sportsClubHall.far,door:22.51,doorWidth:1.75},
  {id:'weights',left:sportsClubHall.right,right:47.58,far:sportsWeightsSupportEdge,near:-.51,door:-10.35,doorWidth:1.82},
] as const

export type SportsClub=typeof sportsClubs[number]

// Equipment footprints are shared by rendering and walking collision.
export const sportsFootballRack={left:22.17,right:23.32,far:-2.62,near:-.94}
export const sportsWeightRacks=[
  {left:44.63,right:46.72,far:-11.98,near:-10.16},
  {left:44.63,right:46.72,far:-8.98,near:-7.16},
  {left:44.63,right:46.72,far:-5.98,near:-4.16},
] as const
export const sportsWeightColumn={left:41.70,right:42.02,far:-9.49,near:-9.11}
export const sportsClubFixtures=[sportsFootballRack,...sportsWeightRacks,sportsWeightColumn]

function clubFloorContains(u:number,d:number,margin=0) {
  const h=sportsClubHall
  if(sportsInside(u,d,h.left,h.right,h.far,h.near,margin)) return true
  return sportsClubs.some(room=>{
    if(sportsInside(u,d,room.left,room.right,room.far,room.near,margin)) return true
    const half=room.doorWidth*.5-margin
    if(room.id==='weights') return Math.abs(u-room.left)<margin+.13 && Math.abs(d-room.door)<=half
    const wall=room.id==='fencing'?room.near:room.far
    return Math.abs(d-wall)<margin+.13 && Math.abs(u-room.door)<=half
  })
}

export function sportsClubFixtureBlocks(u:number,d:number,radius:number) {
  return sportsClubFixtures.some(rect=>sportsInside(u,d,rect.left,rect.right,rect.far,rect.near,-radius))
}

export const sportsStairRun=(s.stairNear-s.stairFar)/s.stairSteps
export const sportsStairLevels=[
  {bottom:s.floor,top:s.secondFloor},
  {bottom:s.secondFloor,top:sportsThirdFloor},
] as const

function sportsStairHeight(u:number,d:number,previous:number,margin=0) {
  let riseFraction:number
  if(d>=s.stairLanding+margin && d<s.stairFar && u>=s.stairLeft+margin && u<=s.stairRight-margin){
    riseFraction=.5
  }else if(d>=s.stairFar && d<=s.stairNear && u>=s.stairSplit+.065+margin && u<=s.stairRight-margin){
    riseFraction=.5*Math.floor((s.stairNear-d+.0001)/sportsStairRun)/s.stairSteps
  }else if(d>=s.stairFar && d<=s.stairNear && u>=s.stairLeft+margin && u<=s.stairSplit-.065-margin){
    riseFraction=.5+.5*Math.floor((d-s.stairFar+.0001)/sportsStairRun)/s.stairSteps
  }else return
  for(const {bottom,top} of sportsStairLevels){
    const y=bottom+(top-bottom)*riseFraction
    if(Math.abs(y-previous)<.40) return y
  }
}

export function sportsHeight(x:number,z:number,previous:number,terrain:(x:number,z:number)=>number) {
  const [u,d]=sportsLocal(x,z)
  const stair=sportsStairHeight(u,d,previous)
  if(stair!==undefined) return stair
  const h=sportsUpperHall
  for(const [level,third] of [[sportsThirdFloor,true],[s.secondFloor,false]] as const){
    if(Math.abs(previous-level)>.48) continue
    const support=third?undefined:sportsSupportHeight(u,d,2)
    if(support!==undefined) return level+support
    const wash=third?undefined:sportsWashLevel(u,d,2)
    if(wash!==undefined) return level+wash
    const room=sportsUpperRoomLevel(u,d,level,third)
    if(room!==undefined) return room
    if(sportsInside(u,d,h.left,h.right+.14,h.far,h.near)) return level
    if(!third && sportsInside(u,d,s.courtLeft,s.courtRight,s.courtFar,s.courtNear)) return level
  }

  if(previous<s.floor-.65||previous>s.floor+.49) return
  const support=sportsSupportHeight(u,d,1)
  if(support!==undefined) return s.floor+support
  const wash=sportsWashLevel(u,d,1)
  if(wash!==undefined) return s.floor+wash
  if(clubFloorContains(u,d) || sportsInside(u,d,s.entryLeft,s.entryRight,s.lobbyRear,0)) return s.floor
  if(sportsInside(u,d,12.08,18.55,0,1.63)){
    const y=terrain(x,z)+.105
    return s.floor+(y-s.floor)*d/1.63
  }
  if(sportsInside(u,d,.1,18.75,0,5.43) || sportsInside(u,d,-6.2,0,-18.2,3.0)) return terrain(x,z)+.105
}

export function sportsCenterAllows(x:number,z:number,ground:number,radius:number,headroom:number) {
  const [u,d]=sportsLocal(x,z)
  const stair=sportsStairHeight(u,d,ground,radius*.6)
  if(stair!==undefined && Math.abs(stair-ground)<.27 && radius<.42) return true
  const h=sportsUpperHall
  if(ground>=s.secondFloor-.18 && ground+headroom<s.roof-.28){
    const third=ground>=sportsThirdFloor-.18
    const hall=sportsInside(u,d,h.left,h.right+(!third?radius+.16:0),h.far,h.near,radius)
    const room=sportsUpperRoomLevel(u,d,third?sportsThirdFloor:s.secondFloor,third,radius)
    const support=!third && sportsSupportHeight(u,d,2,radius)!==undefined
    const wash=!third && sportsWashLevel(u,d,2,radius)!==undefined
    const join=!third && sportsInside(u,d,s.courtLeft-radius-.18,s.courtLeft+radius+.16,h.doorFar,h.doorNear,radius*.32)
    const court=!third && sportsInside(u,d,s.courtLeft,s.courtRight,s.courtFar,s.courtNear,radius)
    return hall||room!==undefined||wash||support||join||court
  }
  if(ground<s.floor-.25||ground+headroom>s.floor+2.67||radius>.42) return false
  if(sportsClubFixtureBlocks(u,d,radius)) return false
  if(sportsWashLevel(u,d,1,radius)!==undefined || sportsSupportHeight(u,d,1,radius)!==undefined) return true
  if(clubFloorContains(u,d,radius)) return true
  if(u-radius<s.stairSplit-.065 && d<s.stairNear+radius) return false
  if(!sportsInside(u,d,s.entryLeft,s.entryRight,s.lobbyRear-radius*.4,radius+.09,radius*.60)){
    return sportsInside(u,d,s.stairSplit+.065,s.stairRight,s.stairNear-.21,s.stairNear+.22,radius*.45)
  }
  if(Math.abs(d-s.portalDepth)<radius+.09 || Math.abs(d-(s.portalDepth-2.19))<radius+.09){
    return Math.abs(u-s.doorCenter)+radius<s.doorHalf
  }
  return true
}

function view(u:number,d:number,t:number,f:number):[number,number,number] {
  const [x,z]=sportsPoint(u,d),[a,b]=sportsPoint(t,f)
  return [x,z,Math.atan2(a-x,b-z)]
}
export const sportsExteriorView=view(-10.2,15.0,9.1,-4)
export const sportsEntryView=view(15.0,4.7,15.1,-2)
export const sportsLobbyView=view(14.4,-5.0,15.9,-11.7)
export const sportsGymView=view(20.35,-9.3,35.0,-8.9)

export const sportsClubHallView=view(12.8,-10.28,28.2,-10.28)
export const sportsJudoView=view(10.52,-8.03,5.6,-3.8)
export const sportsFencingView=view(20.17,-14.24,32.7,-14.86)
export const sportsKendoView=view(25.68,-7.79,32.26,-2.65)
export const sportsWeightsView=view(37.46,-10.37,44.21,-5.12)
export const sportsFootballView=view(19.67,-8.04,21.01,-2.41)

export const sportsDanceView=view(2.71,-6.95,8.14,-2.45)
export const sportsFitnessView=view(sportsFitness.door,-13.02,4.0,-14.5)
export const sportsLevelThreeView=view(13.71,-10.19,2.20,-10.41)
export const sportsResearchView=view(5.33,-7.85,2.1,-2.27)
export const sportsSeminarView=view(13.13,-8.12,15.77,-3.85)

export const sportsMenWashView=view(2.63,-12.74,1.03,-12.42)
export const sportsMenShowerView=view(5.64,-12.81,5.75,-16.73)
export const sportsWomenWashView=view(2.43,-12.80,.93,-12.91)
export const sportsWomenShowerView=view(5.76,-13.13,5.09,-17.28)
export const sportsWashFloors=[s.floor+sportsDryWashLift,s.secondFloor+sportsDryWashLift] as const

export const sportsLockerView=view(40.26,-14.51,38.75,-17.16)
export const sportsWeightsOfficeView=view(42.06,-14.63,44.57,-16.97)
export const sportsDepartmentView=view(12.79,-8.07,15.13,-6.52)
export const sportsDepartmentStorageView=view(13.05,-4.22,15.12,-2.89)
export const sportsInstructorView=view(6.78,-16.43,8.72,-16.77)
export const sportsMaintenanceView=view(14.19,-12.38,13.54,-16.75)
