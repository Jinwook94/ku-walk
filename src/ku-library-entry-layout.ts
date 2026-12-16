import { libraryLiftBlocks, librarySecondFurnitureBlocks, librarySecondRise, libraryThirdRise, libraryFourthRise, libraryStair, libraryStacksBlock,
  libraryUpperAllows, libraryUpperOffset } from './ku-library-second-layout'
import { libraryReadingHeight, libraryReadingRooms, oceanRoom, readingFurnitureBlocks, readingRoomAt,
  readingWingAllows, readingWingLift, readingWingWallBlocks } from './ku-library-reading-layout'

export const kuCentralLibrary = '중앙도서관'
export const libraryEntryCenter = [-117.6,-108.1] as const
export const libraryEntryHalfWidth = 5.65
export const libraryEntryArchHalfWidth = 1.48
export const libraryEntryDoorHalfWidth = .86

const tx = 23.5/Math.hypot(23.5,26.9)
const tz = -26.9/Math.hypot(23.5,26.9)
export const libraryEntryNormal = [-tz,0,tx] as const
export const libraryEntryFront = 1.01
export const libraryEntryThreshold = -1.75
export const libraryEntryStepStarts = [2.89,2.52,2.15] as const

export function libraryEntryPoint(u:number,depth:number):[number,number] {
  return [libraryEntryCenter[0]+u*tx-depth*tz,libraryEntryCenter[1]+u*tz+depth*tx]
}

export function libraryEntryLocal(x:number,z:number) {
  const dx=x-libraryEntryCenter[0],dz=z-libraryEntryCenter[1]
  return [dx*tx+dz*tz,dx*(-tz)+dz*tx] as const
}

type Terrain = (x:number,z:number)=>number
export const libraryEntryGround = (terrain:Terrain) => terrain(...libraryEntryPoint(0,3.1))
export const libraryEntryFloor = (terrain:Terrain) => libraryEntryGround(terrain)+.42

export function libraryEntryHeight(x:number,z:number,terrain:Terrain) {
  const [u,depth] = libraryEntryLocal(x,z)
  if (Math.abs(u)>1.82 || depth>libraryEntryStepStarts[0] || depth<libraryLobbyThreshold) return
  const step = libraryEntryStepStarts.findIndex(start=>depth>start)
  return libraryEntryGround(terrain)+.14*(step<0 ? 3 : step)
}

export function libraryEntryAllows(x:number,z:number,ground:number,radius:number,headroom:number,terrain:Terrain) {
  const [u,depth] = libraryEntryLocal(x,z)
  if (depth > libraryEntryFront+radius || depth<oceanRoom.far+radius) return false
  const floor = libraryEntryFloor(terrain)
  if (libraryUpperAllows(u,depth,ground-floor,radius,headroom)) return true
  if (ground<floor-.23 || ground+headroom>=floor+readingWingLift(u,depth)+libraryReadingHeight-.17) return false
  if (depth<=libraryLobbyThreshold-radius) return insideRoom(u,depth,radius) || readingWingAllows(u,depth,radius)
  const halfWidth = Math.abs(depth-libraryEntryThreshold)<radius+.13 ? libraryEntryDoorHalfWidth : libraryEntryArchHalfWidth
  return Math.abs(u)+radius <= halfWidth && ground+headroom<floor+2.43
}

export function libraryEntryTowerBlocks(x:number,z:number,ground:number,radius:number,headroom:number,terrain:Terrain) {
  if (Math.abs(x+117.6)>8 || Math.abs(z+108.1)>8) return false
  const [u,depth] = libraryEntryLocal(x,z)
  const side = Math.abs(u)
  return depth+radius>.025 && depth-radius<libraryEntryFront &&
    side+radius>libraryEntryArchHalfWidth && side-radius<libraryEntryHalfWidth &&
    ground<libraryEntryFloor(terrain)+5 && ground+headroom>libraryEntryGround(terrain)
}

function view(u:number,depth:number,aim=0,aimDepth=0) {
  const [x,z]=libraryEntryPoint(u,depth),[a,b]=libraryEntryPoint(aim,aimDepth)
  return [x,z,Math.atan2(a-x,b-z)] as const
}

export const libraryEntryRoadView = view(-27.2,15.8,-5)
export const libraryEntryDoorView = view(0,7.2)

// South-east frontage observed in the September 2026 Naver panorama sfdzNJzoj6-rptQ6TmRHNA.
export const libraryEntryPines = [
  [-22.9,2.43,3.26],[-19.8,2.39,3.66],[-16.1,2.35,3.82],[-12.5,2.31,3.36],[-8.5,2.22,3.02],
  [9.7,2.52,3.08],[13.6,2.35,3.64],[17.7,2.26,3.34],[22.3,2.21,3.81],[26.7,2.12,3.67],[32.2,2.08,3.36],
] as const
export const libraryEntryRack = {first:6.65,count:8,pitch:.73,depth:4.36,span:.42}

export function libraryEntryApproachBlocks(x:number,z:number,radius:number) {
  if (x < -135 || x > -91 || z < -137 || z > -87) return false
  const [u,depth]=libraryEntryLocal(x,z)
  if (libraryEntryPines.some(([s,d])=>Math.hypot(s-u,d-depth)<radius+.14)) return true
  const rack=libraryEntryRack
  if (Math.abs(depth-rack.depth)>radius+.16) return false
  const nearest = Math.max(0,Math.min(rack.count-1,Math.round((u-rack.first)/rack.pitch)))
  return Math.abs(rack.first+nearest*rack.pitch-u)<radius+rack.span
}

type LibraryRect = {left:number;right:number;near:number;far:number}
export const libraryLobbyThreshold = -4.52
export const libraryLobby = {left:-8.06,right:9.10,near:libraryLobbyThreshold,far:-19.62,height:libraryReadingHeight}
export const libraryLobbyGate = {u:[-1.08,1.11], near:-4.70, far:-5.60, width:.38}
export const libraryLobbyColumns = [
  [-3.52,-7.67],[-3.52,-12.85],[-3.52,-17.94],[3.10,-8.18],[3.10,-12.85],[3.10,-18.79],
] as const
export const libraryLobbyBookcase = {left:8.66,right:9.10,near:-8.24,far:-18.73}
export const libraryLobbyBooth = {left:1.62,right:3.60,near:libraryLobbyThreshold,far:-6.78}
export const libraryLobbyDisplay = {left:-3.08,right:.27,near:-8.13,far:-9.69}
export const libraryLobbyDesk = {left:-7.62,right:-3.88,near:-15.67,far:-16.61}
export const libraryLobbyOffice = {left:-7.92,right:-3.60,near:-14.80,far:-19.47,bays:[-7.10,-5.88,-4.65]}
export const libraryLobbyComputer = {left:-7.93,right:-5.46,near:-8.13,far:-14.69}
export const libraryLobbyComputerStations = Array.from({length:8},(_,i)=>libraryLobbyComputer.near-.69-.74*i)
export const libraryLobbyTables = [
  [5.21,-8.82],[7.15,-9.90],[5.05,-11.38],[7.28,-12.81],[5.28,-14.02],[7.12,-15.38],[5.31,-17.19],[7.47,-17.66],
] as const

function insideRoom(u:number,d:number,radius=0) {
  return u>libraryLobby.left+radius && u<libraryLobby.right-radius && d>=libraryLobby.far+radius &&
    (d<=libraryLobby.near-radius || Math.abs(u)+radius<=libraryEntryArchHalfWidth)
}

export function libraryFirstFloorContains(x:number,z:number) {
  if (x<-156 || x>-93 || z<-155 || z>-91) return false
  const [u,d]=libraryEntryLocal(x,z)
  return (d<=libraryLobby.near && insideRoom(u,d)) || Boolean(readingRoomAt(u,d)) ||
    (u>=libraryStair.left && u<=libraryStair.right && d<=libraryStair.near && d>=libraryStair.far)
}

export const librarySecondFloor = (terrain:Terrain)=>libraryEntryFloor(terrain)+librarySecondRise
export const libraryThirdFloor = (terrain:Terrain)=>libraryEntryFloor(terrain)+libraryThirdRise
export const libraryFourthFloor = (terrain:Terrain)=>libraryEntryFloor(terrain)+libraryFourthRise

export function libraryInteriorHeight(x:number,z:number,previous:number,terrain:Terrain) {
  if (x<-159 || x>-93 || z<-155 || z>-88) return
  const [u,d]=libraryEntryLocal(x,z)
  const floor=libraryEntryFloor(terrain)
  const upper=libraryUpperOffset(u,d,previous-floor)
  if (upper!==undefined) return floor+upper
  if (libraryFirstFloorContains(x,z)) return floor+readingWingLift(u,d)
}

export function libraryInteriorBlocks(x:number,z:number,ground:number,radius:number,terrain:Terrain) {
  if (x<-159 || x>-93 || z<-155 || z>-88) return false
  const [u,d]=libraryEntryLocal(x,z)
  const h=ground-libraryEntryFloor(terrain)
  if (libraryLiftBlocks(u,d,h,radius) || librarySecondFurnitureBlocks(u,d,h,radius) || libraryStacksBlock(u,d,h,radius)) return true
  if (h>1.60 || !libraryFirstFloorContains(x,z)) return false
  if (readingWingWallBlocks(u,d,radius) || readingFurnitureBlocks(u,d,radius)) return true
  const touches=(rect:LibraryRect)=>u+radius>rect.left && u-radius<rect.right && d-radius<rect.near && d+radius>rect.far
  if (touches(libraryLobbyDesk) || touches(libraryLobbyBooth) || touches(libraryLobbyDisplay) ||
    touches(libraryLobbyBookcase)) return true
  const computer=libraryLobbyComputer
  if (touches({...computer,right:computer.left+.64,near:computer.near-.36,far:computer.far+.22}) ||
    touches({...computer,left:computer.right-.27,far:computer.near-.20})) return true
  if (u>computer.left+1.02-radius && u<computer.left+1.46+radius &&
    libraryLobbyComputerStations.some(station=>Math.abs(station-d)<.19+radius)) return true
  const {u:gates,width,near,far}=libraryLobbyGate
  if(d-radius<near && d+radius>far && gates.some(a=>Math.abs(u-a)<width*.5+radius)) return true
  return libraryLobbyColumns.some(([a,b])=>Math.abs(u-a)<radius+.34 && Math.abs(d-b)<radius+.34) ||
    libraryLobbyTables.some(([a,b])=>Math.hypot(u-a,d-b)<.82+radius)
}

export const libraryLobbyView = view(.04,-6.36,2.54,-13.8)
export const libraryLobbyDeskView = view(-2.16,-12.98,-5.53,-16.1)

export const libraryLobbyLabels = [
  {text:'ⓘ INFORMATION',background:'transparent',ink:'#28221c',width:1.77,height:.33},
  {text:'중앙 도서관',caption:'KOREA UNIVERSITY LIBRARY',background:'#c5d0d3',ink:'#283439',width:1.99,height:.61},
  {text:'DEVICE LOUNGE',background:'transparent',ink:'#f4f6f7',width:1.98,height:.29},
] as const

export const libraryLiftView = view(3.395,-14.63,3.395,-18.5)
export const libraryStairView = view(-1.45,-17.28,-1.45,-23.23)
export const librarySecondView = view(.74,-19.13,.74,-10.32)
export const libraryJournalView = view(1.34,-14.48,-6.40,-8.54)

export const libraryThirdView = view(1.20,-14.64,-5.4,-9.5)
export const libraryFourthView = view(12.46,-14.54,16.8,-10.3)
export const libraryChoView = view(16.76,-12.2,22.0,-8.3)

export const libraryForestView = view(28.80,-16.70,16.50,-7.40)
export const libraryOceanView = view(-10.09,-6.65,-16.40,-14.7)
export const libraryOceanTiersView = view(-9.70,-18.54,-16.35,-24.4)

export const libraryFirstFloorTerrainOpenings = [libraryLobby,...libraryReadingRooms,libraryStair].map(({left,right,near,far})=>{
  const outline = [
    libraryEntryPoint(left,near),libraryEntryPoint(right,near),libraryEntryPoint(right,far),libraryEntryPoint(left,far),
  ]
  return {
    bounds:[
      Math.min(...outline.map(([x])=>x)),Math.min(...outline.map(([,z])=>z)),
      Math.max(...outline.map(([x])=>x)),Math.max(...outline.map(([,z])=>z)),
    ] as [number,number,number,number],
    planes:outline.map(([x,z],i):[number,number,number]=>{
      const [qx,qz]=outline[(i+1)%outline.length]
      return [qz-z,x-qx,(qz-z)*x+(x-qx)*z]
    }),
  }
})
