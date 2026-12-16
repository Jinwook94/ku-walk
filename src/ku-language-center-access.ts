type Point = readonly [number, number]
type Terrain = (x: number, z: number) => number

export const kuLanguageEntrance = [-235.2,-202.67] as const
const stairStart = [-229.25,-184.15] as const
export const kuLanguageApproachView = [-229.05,-183.6,-2.83] as const
export const kuLanguageBridgeWidth = 1.88
export const kuLanguageDoorLevel = 37.54
export const kuLanguageCrosswalk = [-220.15,-181.23] as const
export const kuLanguageDoorView=[-234.0,-199.13,-2.83] as const
export const kuLanguageBusStopView=[-231.11,-179.07,-2.98] as const
export const kuLanguageBusStop = {x:-233.48,z:-184.31,width:2.67} as const
export const kuLanguageTowerRoof=45.28
export const kuLanguageTowerCrest=[-242.05,44.14,-202.37] as const
export const kuLanguageParkingFloor=30.20
export const kuLanguageParkingSoffit=32.58
export const kuLanguageParkingBack=-239.72
export const kuLanguageParkingFront = [
  [-231.7,-206.8],[-234.1,-211.5],[-232.4,-211.9],[-234.6,-216.8],[-232.6,-217.5],
  [-234.8,-222.6],[-233.2,-223.2],[-235.2,-227.8],[-233.5,-228.4],[-235.9,-233.6],
] as const
export const kuLanguageParkingPosts = [
  [-233.96,-211.43],[-234.48,-216.74],[-234.69,-222.51],[-235.10,-227.71],[-235.81,-233.43],
] as const

const parkingSegments=kuLanguageParkingFront.slice(0,-1).map((p,i)=>[p,kuLanguageParkingFront[i+1]] as const)
export const kuLanguageParkingCuts = parkingSegments.map(([[a,z0],[b,z1]])=>{
  const slope=(b-a)/(z1-z0)
  return {
    bounds:[kuLanguageParkingBack,z1,Math.max(a,b)+.02,z0] as [number,number,number,number],
    planes:[[1,0,kuLanguageParkingBack],[0,1,z1],[0,-1,-z0],[-1,slope,-a+slope*z0-.02]] as [number,number,number][],
  }
})

export function kuLanguageParkingHeight(x:number,z:number,previous:number) {
  if (x<kuLanguageParkingBack || x>-231.64 || z>-206.8 || z<-233.60 || Math.abs(previous-kuLanguageParkingFloor)>.76) return
  const edge=parkingSegments.find(([[,near],[,far]])=>z<=near && z>=far)
  if (!edge) return
  const [[a,near],[b,far]]=edge
  if (x<=a+(b-a)*(z-near)/(far-near)+.08) return kuLanguageParkingFloor
}

export function kuLanguageParkingAllows(x:number,z:number,y:number,radius:number,headroom:number) {
  if (z-radius<-233.59 || z+radius>-206.81 || x-radius<kuLanguageParkingBack ||
      y+headroom>kuLanguageParkingSoffit || Math.abs(y-kuLanguageParkingFloor)>.67) return false
  return !kuLanguageParkingPosts.some(([u,d])=>Math.abs(x-u)<radius+.215 && Math.abs(z-d)<radius+.215)
}
const eastX = .9200, eastZ = -.3920
export const kuLawGuardRail = [[-8.5,-6.7],[-3.0,-1.95],[2.05,10.2]] as const
export const kuLawGuardRailAcross = -5.28

export function kuLanguageStopPoint(u:number,d:number):[number,number] {
  return [kuLanguageBusStop.x+u*.9982+d*.06,kuLanguageBusStop.z-u*.06+d*.9982]
}

export function kuLanguageStopBlocks(x:number,z:number,y:number,radius:number,terrain:Terrain) {
  if (x<-234.5 || x>-229.7 || z<-185.1 || z>-182.4 || Math.abs(y-terrain(x,z))>1.13) return false
  const dx=x-kuLanguageBusStop.x,dz=z-kuLanguageBusStop.z
  const u=dx*.9982-dz*.06,d=dx*.06+dz*.9982
  return u>-.14-radius && u<kuLanguageBusStop.width+.30+radius && d>-.12-radius && d<.73+radius
}

export function kuLawRoadPoint(along:number,across:number): [number,number] {
  return [kuLanguageCrosswalk[0]+eastX*along-eastZ*across,kuLanguageCrosswalk[1]+eastZ*along+eastX*across]
}

export const kuLawRoadNormal: [number,0,number] = [-eastZ,0,eastX]

export function kuLawGuardRailBlocks(x:number,z:number,y:number,radius:number,ground:Terrain) {
  const dx = x-kuLanguageCrosswalk[0], dz = z-kuLanguageCrosswalk[1]
  if (Math.abs(dx)>15 || Math.abs(dz)>12) return false
  const along = dx*eastX+dz*eastZ
  const across = dz*eastX-dx*eastZ
  return Math.abs(across-kuLawGuardRailAcross-.07)<radius+.10 &&
    kuLawGuardRail.some(([start,end])=>along>=start-radius && along<=end+radius) &&
    Math.abs(y-ground(x,z))<1.08
}


// Trees visible beyond the downhill kerb and around the stair landing.
export const kuLanguageApproachTrees = [
  [-237.3,-185.8,7.6,'소나무'],[-234.1,-189.3,7.3,'소나무'],[-237.2,-194.9,6.45,''],
  [-225.7,-192.3,6.1,''],[-222.9,-187.2,5.8,''],[-219.6,-186.9,8.2,''],
  [-214.8,-188.5,7.1,''],[-210.6,-190.2,7.6,''],[-223.8,-196.5,4.6,'소나무'],
] as const

const dx = kuLanguageEntrance[0]-stairStart[0]
const dz = kuLanguageEntrance[1]-stairStart[1]
export const kuLanguageBridgeSpan = Math.hypot(dx,dz)
const tx = dx/kuLanguageBridgeSpan
const tz = dz/kuLanguageBridgeSpan
const stairRun = 8.25
const stairCount = 19
const upperLanding = .82

export const kuLanguagePanel = {
  text:'한국어교육관',caption:'KOREAN LANGUAGE CENTER',
  background:'transparent',ink:'#362d2d',width:4.9,height:1.05,
} as const

export function kuLanguageBridgePoint(station:number, across=0): [number,number] {
  return [stairStart[0]+tx*station-tz*across,stairStart[1]+tz*station+tx*across]
}

function bridgeLocal(x:number,z:number): Point {
  const dx = x-stairStart[0], dz = z-stairStart[1]
  return [dx*tx+dz*tz,dz*tx-dx*tz]
}

export function kuLanguageBridgeDecks(ground:Terrain) {
  const top = ground(...stairStart)+.13
  const riser = (top-kuLanguageDoorLevel)/stairCount
  const depth = stairRun/stairCount
  const stairs = Array.from({length:stairCount},(_,i) => ({
    near:upperLanding+i*depth, far:upperLanding+(i+1)*depth, y:top-(i+1)*riser,
  }))
  return [{near:0,far:upperLanding,y:top},...stairs,
    {near:upperLanding+stairRun,far:kuLanguageBridgeSpan,y:kuLanguageDoorLevel}]
}

function stairHeight(station:number,ground:Terrain) {
  if (station>=upperLanding+stairRun) return kuLanguageDoorLevel
  const top = ground(...stairStart)+.13
  if (station<upperLanding) return top
  const index = Math.floor((station-upperLanding)/(stairRun/stairCount))+1
  return top-(top-kuLanguageDoorLevel)*index/stairCount
}

export function kuLanguageBridgeHeight(x:number,z:number,previous:number,ground:Terrain) {
  if (x < -237 || x > -228 || z < -203.2 || z > -183.6) return
  const [station,across] = bridgeLocal(x,z)
  if (Math.abs(across)>kuLanguageBridgeWidth/2 || station<0 || station>kuLanguageBridgeSpan) return
  const y = stairHeight(station,ground)
  if (Math.abs(y-previous)<.70) return y
}

export function kuLanguageBridgeRailBlocks(x:number,z:number,y:number,radius:number,ground:Terrain) {
  if (x < -237-radius || x > -228+radius || z < -203.2-radius || z > -183.6+radius) return false
  const [station,across] = bridgeLocal(x,z)
  if (station<.14 || station>=kuLanguageBridgeSpan || Math.abs(Math.abs(across)-kuLanguageBridgeWidth/2)>radius+.042) return false
  const deck = stairHeight(station,ground)
  return y>=deck-.20 && y<=deck+1.04
}
