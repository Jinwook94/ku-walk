// KU Business School documents the 1F transfer, 5F–4F link and 3F exit.
// The footprint and outdoor bridge axis come from the mapped campus geometry;
// interior room dimensions and storey heights are fitted estimates.
export type RouteRect = readonly [left:number, front:number, right:number, back:number]

export const businessFloors = {
  ground:'경영본관 1층',
  startup:'경영본관 2층 · 스타트업 연구원',
  steps:'경영본관 1–3층 계단',
  landing:'경영본관 3층 계단참',
  lower: 'LG-POSCO경영관 연결부',
  upper: 'LG-POSCO경영관 5층',
  connector: '경영본관 연결통로',
  main: '경영본관 4층',
  fifth: '경영본관 5층',
  fifthStair: '경영본관 5층 계단',
  stair: '경영본관 계단',
  lobby: '경영본관 3층',
  bridge: '경영본관 3층 구름다리',
} as const
export const businessY = { ground:33.64, startup:36.775, transfer:23.55, upper:43.15, lower:39.91, fifth:46.75 }
export const businessLift = {
  left:184.55, right:188.25, front:67.19, back:70.70,
  duration:5.25,
}
export const businessStair = { left:246.15, right:250.8, start:102.2, end:110.4 }
export const fifthStair = {...businessStair,left:242.05,right:245.45}
export const businessExit = {
  // OSM path starts on the library-side road at [248.8, 155.4].
  left:247.23, right:249.9, start:137.67, end:155.65,
}
export const businessBridgeDoor = {
  center:(businessExit.left+businessExit.right)/2,half:.69,front:139.47,head:2.57,
}

// This footway has its own level deck. A generic layer-1 bridge would
// duplicate it 2.6 metres above the library road.
export function businessBridgeFootway(kind:number,layer:number,ring:readonly number[]) {
  if(kind!==6 || layer!==1 || ring.length!==4) return false
  const matches=(a:number,b:number)=>Math.hypot(ring[a]+76.4,ring[a+1]+125.3)<.25 &&
    Math.hypot(ring[b]+64.4,ring[b+1]+114.2)<.25
  return matches(0,2) || matches(2,0)
}

export function businessBridgeBlocks(u:number,v:number,y:number,r:number,headroom:number) {
  if(v<businessExit.start-r || v>businessExit.end+r || u<businessExit.left-r-.1 || u>businessExit.right+r+.1) return false
  const dy=y-businessY.lower
  if(dy+headroom<-.36 || dy>1.16) return false
  return dy<-.34 || Math.min(Math.abs(u-businessExit.left),Math.abs(u-businessExit.right))<r+.10
}

export const businessConnector = { left:241.8, right:246.35, front:72.4, back:79.32 }
export const businessUpperRooms: readonly RouteRect[] = [
  [181.65,63.3,185.05,71.8],
  [184.4,63.3,247.27,66.92],
  [241.65,66.55,246.65,79.79],
  [241.6,79.15,252.88,99.55],
  [245.98,99.18,251.04,102.2],
  [241.9,99.18,245.55,102.2],
]
export const businessLowerRooms: readonly RouteRect[] = [
  [245.55,110.4,251.58,137.96],
  [251.35,110.65,254.56,113.88],
  [251.35,96,254.56,110.65],
]
export const businessFifthRooms: readonly RouteRect[] = [
  [241.7,110.4,251.04,114],
  [246,96,251.04,110.4],
  [250.9,96,252.88,99],
]
// The 3F bypass runs beside the descending stairs until the rear landing.
export const hyundaiLink:RouteRect=[252.55,96,262.65,99]
export const linkBoundary=255.5
export const fifthStairRoom:RouteRect=[fifthStair.left,fifthStair.start,fifthStair.right,fifthStair.end]
export const businessCabRoom: RouteRect = [businessLift.left, businessLift.front,businessLift.right,businessLift.back]
export const businessStairRoom: RouteRect = [businessStair.left,businessStair.start,businessStair.right,businessStair.end]
export const businessExitRoom: RouteRect = [businessExit.left,businessExit.start,businessExit.right,businessExit.end]

const inside = (u:number,v:number,[l,f,r,b]:RouteRect,pad=0) =>
  u>=l+pad && u<=r-pad && v>=f+pad && v<=b-pad

export function routeFits(u:number,v:number,rooms:readonly RouteRect[]) {
  return [[-.23,0],[.23,0],[0,-.23],[0,.23]].every(([du,dv]) =>
    rooms.some(rect=>inside(u+du,v+dv,rect)))
}

const upperRoute = [...businessUpperRooms,businessCabRoom,businessStairRoom,fifthStairRoom,hyundaiLink]
const lowerRoute = [...businessLowerRooms,businessStairRoom,businessExitRoom,hyundaiLink]
const fifthRoute = [...businessFifthRooms,fifthStairRoom,hyundaiLink]
const upperSections: readonly string[] = [businessFloors.upper,businessFloors.connector,businessFloors.main]
const lowerSections: readonly string[] = [businessFloors.lobby,businessFloors.bridge]

export function businessStairHeight(v:number) {
  const {start,end} = businessStair
  const t=Math.max(0,Math.min(1,(v-start)/(end-start)))
  return businessY.upper+(businessY.lower-businessY.upper)*t
}

export function lowerBusinessLiftBlocks(u:number,v:number) {
  const {left,right,front,back} = businessLift
  return u>left-.23 && u<right+.27 && v>front-.28 && v<back+.28 &&
    (u>right-.26 || v<front+.27 || v>back-.27)
}

export function businessLiftDestination(u:number,v:number,y:number,section:string) {
  if (!inside(u,v,businessCabRoom,.38)) return
  if (section===businessFloors.lower && Math.abs(y-businessY.transfer)<.28) return 'upper'
  if (section===businessFloors.upper && Math.abs(y-businessY.upper)<.28) return 'transfer'
}

export function showBusinessUpper(section:string) {
  return hallSection(section) || upperSections.includes(section) || section===businessFloors.fifth || section===businessFloors.fifthStair || section===businessFloors.stair || section===businessFloors.lobby
}

// KUBS major_campus and news 2050: administration on 1F, startup centre
// on 2F. The stairwell is fitted between the surveyed porch and 3F hall.
export const hallStairs={left:241.55,mid:243.25,right:244.95,front:113.32,back:116.92,end:118.76,steps:10}
export const hallCut:RouteRect=[241.45,113.32,245.05,118.87]
export const startupTables=[[236.72,96.54],[236.72,101.15],[242.45,96.54],[242.45,101.15]] as const
export const startupDesks=[[235.75,106.17],[243.61,106.17]] as const
export const hallLandings:readonly (readonly RouteRect[])[]=[
  [[241.55,112.7,244.95,113.32]],
  [[234.72,93.5,245.55,113.32]],
  [[238.12,107.28,245.55,113.32],[244.95,110.7,246.28,113.86]],
]
export const hallLevels=[businessY.ground,businessY.startup,businessY.lower]
export const hallSections:readonly string[]=[businessFloors.ground,businessFloors.startup,businessFloors.landing]
export const hallRise=(businessY.lower-businessY.ground)/4
export const hallTread=(hallStairs.back-hallStairs.front)/hallStairs.steps
export function hallSection(section:string) {
  return hallSections.includes(section) || section===businessFloors.steps
}

function hallWalk(u:number,v:number,y:number,section:string) {
  const active=hallSection(section)
  if(!active && !(section===businessFloors.lobby && u>244.9 && u<245.98 && v>=111 && v<=113.56)) return
  if(section===businessFloors.ground && (u<241.55 || u>244.95 || v<113.08)) return
  if(u>=245.98 && section===businessFloors.landing && v>=111 && v<=113.56) {
    return {y:businessY.lower,section:businessFloors.lobby}
  }
  const {front,back,left,mid,right,end,steps}=hallStairs
  if(u>=left && u<=right && v>=front) {
    if(u<left+.26 || u>right-.26 || v>end-.26) return false
    for(let i=0;i<2;i++) {
      const base=hallLevels[i]
      if(v<back && Math.abs(u-mid)<.23) return false
      const distance=u<mid?v-front:back-v
      const step=Math.min(steps,Math.floor(distance/hallTread)+1)
      const h=base+hallRise*(v>=back?1:(u<mid?0:1)+step/steps)
      if(Math.abs(y-h)<.52) return {y:h,section:businessFloors.steps}
    }
    return false
  }
  const floor=hallLevels.findIndex(h=>Math.abs(h-y)<.52)
  if(floor<0) return false
  const mouth:RouteRect=[left,front-.1,right,front+.48]
  if(!routeFits(u,v,[...hallLandings[floor],mouth])) return false
  if(floor===1) {
    if(startupTables.some(([x,z])=>Math.abs(u-x)<1.69 && Math.abs(v-z)<1.65)) return false
    if(startupDesks.some(([x,z])=>Math.abs(u-x)<1.10 && Math.abs(v-z)<1.12)) return false
    if(Math.abs(v-103.68)<.29 && Math.abs(u-239.52)>1.15) return false
  }
  return {y:hallLevels[floor],section:hallSections[floor]}
}

export function walkBusinessRoute(u:number,v:number,y:number,section:string,ground:number,previousV:number):
  {y:number;section:string} | false | undefined {
  const hall=hallWalk(u,v,y,section)
  if(hall!==undefined || hallSection(section)) return hall
  const upper = upperSections.includes(section)
  const lower = lowerSections.includes(section)
  const stair = section===businessFloors.stair
  const fifth = section===businessFloors.fifth
  const ascending = section===businessFloors.fifthStair
  if (!upper && !lower && !stair && !fifth && !ascending) {
    // The far end of the mapped pedestrian deck meets the exterior road.
    if (!section && v<previousV && v>businessExit.end-.7 && Math.abs(y-businessY.lower)<1 &&
        routeFits(u,v,[businessExitRoom])) return {y:businessY.lower,section:businessFloors.bridge}
    return undefined
  }
  if (section===businessFloors.bridge && v>previousV && v>businessExit.end-.4 &&
      Math.abs(y-ground)<1.15 &&
      inside(u,v,[businessExit.left,businessExit.end-.65,businessExit.right,businessExit.end+.9],0)) return undefined

  const door=businessBridgeDoor
  if (lower && Math.abs(v-door.front)<.275 && Math.abs(u-door.center)>door.half-.23) return false
  const rooms = upper ? upperRoute : lower ? lowerRoute : fifth ? fifthRoute :
    v<(businessStair.start+businessStair.end)/2 ? upperRoute : ascending ? fifthRoute : lowerRoute
  if (!routeFits(u,v,rooms)) return false
  if ((upper || fifth || ascending) && inside(u,v,fifthStairRoom)) {
    const t=(v-fifthStair.start)/(fifthStair.end-fifthStair.start)
    return {y:businessY.upper+t*(businessY.fifth-businessY.upper),section:businessFloors.fifthStair}
  }
  if ((upper || lower || stair) && inside(u,v,businessStairRoom)) {
    return {y:businessStairHeight(v),section:businessFloors.stair}
  }
  if(fifth || (ascending && v>=fifthStair.end)) return {y:businessY.fifth,section:businessFloors.fifth}
  if(lower || (stair && v>=businessStair.end)) {
    return {y:businessY.lower,section:v>=businessExit.start ? businessFloors.bridge : businessFloors.lobby}
  }
  return {y:businessY.upper,section:v>=businessConnector.back ? businessFloors.main :
    v>=businessConnector.front ? businessFloors.connector : businessFloors.upper}
}
