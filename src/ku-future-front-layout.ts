export const kuFutureHallName = 'SK미래관'

const start = [-251.6,264.5] as const
const end = [-197.1,200.6] as const
export const kuFutureFrontWidth = Math.hypot(end[0]-start[0],end[1]-start[1])
export const kuFutureDoorCenter = 44.67

const dx = (end[0]-start[0])/kuFutureFrontWidth
const dz = (end[1]-start[1])/kuFutureFrontWidth
export const kuFutureFrontNormal = [-dz,0,dx] as const

export function isKuFutureFront(ax:number,az:number,bx:number,bz:number) {
  const matches = (x:number,z:number,p:readonly [number,number]) => Math.hypot(x-p[0],z-p[1])<.2
  return matches(ax,az,start) && matches(bx,bz,end)
}

export function kuFutureFrontPoint(u:number,depth:number): [number,number] {
  return [start[0]+dx*u+kuFutureFrontNormal[0]*depth,start[1]+dz*u+kuFutureFrontNormal[2]*depth]
}

const heading = Math.atan2(-kuFutureFrontNormal[0],-kuFutureFrontNormal[2])
export const kuFutureFrontView = [...kuFutureFrontPoint(kuFutureDoorCenter,20.2),heading] as const
export const kuFutureObliqueView = [...kuFutureFrontPoint(kuFutureDoorCenter-13,13.1),heading-.77] as const

export const kuFuturePortalHalf = 2.23
export const kuFutureDoorDepth = -1.74
export const kuFuturePlanters = [
  [kuFutureDoorCenter-21,kuFutureDoorCenter-2.71],
  [kuFutureDoorCenter+2.71,kuFutureDoorCenter+22],
] as const

export const kuFutureTrees = [
  [-17.35,1.44,3.3,'단풍나무'],
  [-10.32,1.42,3.7,'단풍나무'],
  [-5.08,1.38,2.52,'소나무'],
  [4.83,1.42,2.40,'소나무'],
  [9.25,1.46,3.52,'단풍나무'],
  [15.42,1.48,3.76,'단풍나무'],
] as const

export function kuFutureEntranceGrade(terrain:(x:number,z:number)=>number) {
  return terrain(...kuFutureFrontPoint(kuFutureDoorCenter,.15))+.05
}

export function futureFrontLocal(x:number,z:number) {
  const rx=x-start[0], rz=z-start[1]
  return [rx*dx+rz*dz,-rx*dz+rz*dx] as const
}

// The two elevations meet at a slightly oblique corner. Use front coordinates
// for the continuous deck and both flights, including the plaza-side nosings.
const bay=(kuFutureDoorCenter-4.64)/10
export const futureArcade={bay,end:6*bay,back:-5,inner:-1.09,outer:.48,half:.45,
  height:.88,run:.37,rise:.15,steps:4}

function arcadeLevel(u:number,d:number) {
  const {end,back,inner,outer,height,run,rise,steps}=futureArcade
  if(d<back || u>end) return
  if(u<0 && d>inner) return
  const step=Math.ceil(Math.max(0,-u,d-outer)/run)
  if(step<steps) return height-step*rise
}

// Naver OFg6bPnoEHit1WGA2TxVPA. The side drive follows the break in
// the planting opposite the portal. Leave the mapped cross paths open.
export const futurePines=[
  [48.8,19.5,7.5],[51.4,22.3,9],[55.7,21.6,8.2],[61,22.2,9.7],
  [66,21.8,8.5],[70.2,22.6,9.1],[76,21.1,7.7],[81,22,8.8],[84,19.5,7],
] as const
export const futureGinkgos=[
  [53.7,18.6,6.3],[58.6,18.7,7.4],[63.1,18.8,7],[67.4,18.7,6.8],
  [72.1,19.2,7.3],[78.3,18.7,7.8],[82.2,18.8,6.6],
] as const
export const futureShrubs=[[49.5,52.8],[59.7,61.8],[69,71],[75,77.2],[79.3,81]] as const
export const futureRails=[[47.5,70.4],[76,85]] as const
export const futureCrossing=73.2
export const futureWalkLift=.302
export const futureRoadLift=.211
export function futureTableLift(distance:number) {
  return futureWalkLift-(futureWalkLift-futureRoadLift)*Math.min(1,Math.max(0,Math.abs(distance)-2.4))
}

function streetLevel(u:number,d:number) {
  if(u>=23 && u<=88 && d>=2.2 && d<6.4) return futureWalkLift
  // The adjacent underground ramp reaches u=40.41. Defer to its own
  // descending floor all the way to the lip.
  if(u>=36 && u<=88 && d>=6.4 && d<=14.4 && (u>=40.6 || d<14.24))
    return futureTableLift(u-futureCrossing)
  if(u>=40.6 && u<47 && d>14.4 && d<=25) return futureTableLift((d-15.9)*2)
  if(u>=47 && u<=88 && d>14.4 && d<=17.4) return futureWalkLift
  if(u>=47 && u<=85 && d>17.4 && d<=24.5) return .32
}

export function kuFutureFrontFloor(x:number,z:number,previous:number,terrain:(x:number,z:number)=>number) {
  const plaza=futurePlazaHeight(x,z,previous,terrain)
  if(plaza!==undefined) return plaza
  const [u,depth]=futureFrontLocal(x,z)
  const street=streetLevel(u,depth)
  if(street!==undefined) return terrain(x,z)+street
  const level=arcadeLevel(u,depth)
  if(level!==undefined) {
    const floor=kuFutureEntranceGrade(terrain)+level
    if(Math.abs(previous-floor)<.65) return floor
  }
  if (Math.abs(u-kuFutureDoorCenter)>=kuFuturePortalHalf || depth<kuFutureDoorDepth || depth>.60) return undefined
  const floor=kuFutureEntranceGrade(terrain)-.025
  return Math.abs(previous-floor)<1.35 ? floor : undefined
}

export function kuFuturePortalAllows(x:number,z:number,y:number,radius:number,headroom:number,terrain:(x:number,z:number)=>number) {
  const [u,depth] = futureFrontLocal(x,z)
  const {back,end,height}=futureArcade
  if(u>=-radius-.1 && u+radius<end && depth-radius>back && depth<1) {
    const floor=kuFutureEntranceGrade(terrain)+height
    return y>=floor-.55 && y+headroom<=floor+4.45
  }
  if (Math.abs(u-kuFutureDoorCenter)+radius>=kuFuturePortalHalf || depth-radius<=kuFutureDoorDepth || depth>1) return false
  const floor=kuFutureEntranceGrade(terrain)-.025
  return y>=floor-.32 && y+headroom<=floor+2.60
}

export function kuFutureFrontBlocks(x:number,z:number,ground:number,radius:number,headroom:number,terrain:(x:number,z:number)=>number) {
  const [u,depth] = futureFrontLocal(x,z)
  if(futurePlazaBlocks(x,z,ground,radius,terrain)) return true
  const {bay,end,half,outer,inner}=futureArcade
  if(u>=-half-radius && u<=end+half+radius && depth>inner-radius && depth<outer+radius &&
      Math.abs(u-Math.round(u/bay)*bay)<half+radius && ground+headroom>kuFutureEntranceGrade(terrain)) return true
  if(u>47-radius && u<85+radius && depth>17.4-radius && depth<24.5+radius) {
    const h=ground-terrain(x,z)
    if(h<1.67 && depth>24-radius) return true
    if(h<.89 && depth<18.36+radius && futureShrubs.some(([a,b])=>u>a-radius && u<b+radius)) return true
    const trunk=([a,b]:readonly number[])=>Math.hypot(u-a,depth-b)<radius+.15
    if(h<4 && (futurePines.some(trunk) || futureGinkgos.some(trunk))) return true
  }
  if(Math.hypot(u-70,depth-5.92)<.16+radius && ground<terrain(x,z)+4.6) return true
  if(Math.abs(depth-14.62)<radius+.06 && futureRails.some(([a,b])=>u>a-radius && u<b+radius)
    && ground<terrain(x,z)+1.26) return true
  const offset = Math.abs(u-kuFutureDoorCenter)
  if (offset>22+radius || depth>2.20+radius || depth<kuFutureDoorDepth-2) return false
  const floor = kuFutureEntranceGrade(terrain)-.025
  if (depth-radius<.22 && offset-radius<4.74 && ground+headroom>floor && ground<floor+5.2 &&
      !kuFuturePortalAllows(x,z,ground,radius,headroom,terrain)) return true
  if (depth<0) return false
  if (ground>=terrain(x,z)+.48) return false
  return kuFuturePlanters.some(([left,right])=>u+radius>left && u-radius<right && depth+radius>.22)
}

// South-west elevation, from the retaining wall towards the central-plaza corner.
// Surveyed outline in korea-university.json. Depth is positive towards Democracy Plaza.
type Terrain=(x:number,z:number)=>number
const origin=[-278.9,241.5]
const length=Math.hypot(27.3,23)
const ux=27.3/length,uz=23/length
export const futurePlazaWidth=length
export function futurePlazaPoint(u:number,d:number):[number,number] {
  return [origin[0]+ux*u-uz*d,origin[1]+uz*u+ux*d]
}
function local(x:number,z:number) {
  const a=x-origin[0],b=z-origin[1]
  return [a*ux+b*uz,b*ux-a*uz]
}

export const futureBikeCourt={left:25.14,right:29.24,near:1.7,far:7.05,divider:27.07,roof:2.26}
export const futureTreeBed={left:21.45,right:26.96,near:futureBikeCourt.far,far:10.46}
export const futureRail={left:20,right:25.14,front:6.92,back:1.74}
export const futureParkedBikes=[
  [23.25,11.38,1.34,'#a6c85b'],[24.21,11.68,.97,'#268fb4'],
  [25.65,11.47,1.78,'#a9bf62'],[27.38,11.31,1.02,'#cacbc2'],
] as const
export const isFutureBikeCourt=(ring:readonly number[])=>ring.length===8 &&
  ring[0]===-264.2 && ring[1]===263.2 && ring[4]===-257.7 && ring[5]===261.5

export const futureRoofHeight=6.44
export const futureRoofTrees=[[6.1,6.95,2.65],[9.45,7.3,3.15],[12.55,6.87,3.88],[15.04,6.9,3.51]] as const
export const futureGlass={end:17.05,front:9.5,door:14.12,portal:10.42,wing:11.05}
export const futureSteps={low:9.62,high:3.22,back:11.22,front:14.92,count:16,rise:.155}
export const futurePlazaView=[...futurePlazaPoint(26.4,25.4),Math.PI-.295] as const
export const futureGlassView=[...futurePlazaPoint(14.12,16.7),Math.atan2(uz,-ux)] as const
export const futurePlazaFloor=(terrain:Terrain)=>terrain(...futurePlazaPoint(futureGlass.door,10.6))+.16
export const futureStairBase=(terrain:Terrain)=>terrain(...futurePlazaPoint(futureSteps.low,13))+.11
export const futureStairRun=(futureSteps.low-futureSteps.high)/futureSteps.count

// Level threshold with a graded apron that meets the falling forecourt.
export function futureApronHeight(u:number,d:number,terrain:Terrain) {
  const threshold=futurePlazaFloor(terrain)+Math.max(0,12.8-u)*.164
  const street=terrain(...futurePlazaPoint(u,d))+.14
  const grade=Math.min(1,Math.max(0,(d-11.08)/4.62,(u-futureGlass.end)/2.95))
  const surface=threshold+(street-threshold)*grade
  const {left,split,top}=futureSunken
  if(d>=10.8 || u<=futureGlass.end) return surface
  const flat=Math.min(1,(u-futureGlass.end)/(left-futureGlass.end),(10.8-d)/(10.8-top))
  const entry=(left+split)/2
  const upper=(futurePlazaFloor(terrain)+terrain(...futurePlazaPoint(entry,top))+.14)*.5
  return surface+(upper-surface)*flat
}

// The mouth and glass parapet are visible from Democracy Plaza (Naver qES, 15°).
// The lower turn and riser count are estimates down to the campus basement datum.
export const futureSunken={left:17.16,split:futureRail.left,top:futureGlass.front,turn:3.9,
  foot:23.56,upper:21,lower:13,base:20.35}
export const futureSunkenFrame={x:origin[0],z:origin[1],ax:ux,az:uz,width:1}
export const futureSunkenCuts=[
  [futureSunken.left,futureSunken.split,-futureSunken.top,-futureRail.back],
  [futureSunken.split,futureRail.right,-futureRail.front,-futureRail.back],
] as const

export function sunkenLevel(step:number,terrain:Terrain) {
  const {left,split,top,upper,lower,base}=futureSunken
  const grade=futureApronHeight((left+split)*.5,top,terrain)
  return grade+(base-grade)*step/(upper+lower)
}

function sunkenHeight(u:number,d:number,terrain:Terrain) {
  const {left,split,turn,top,foot,upper,lower,base}=futureSunken
  if(u<left || u>futureRail.right || d<futureRail.back || d>top) return
  if(u<split) return sunkenLevel(Math.min(upper,Math.ceil((top-d)*upper/(top-turn))),terrain)
  if(d>futureRail.front) return
  if(d>turn || u>=foot) return base
  return sunkenLevel(upper+Math.ceil((u-split)*lower/(foot-split)),terrain)
}

function sunkenBarrier(u:number,d:number,r:number) {
  const {left,split,turn,top,foot}=futureSunken
  const {back,right,front}=futureRail
  if(u<left-r || u>right+r || d<back-r || d>top+r) return false
  const edge=r+.09
  return Math.abs(d-back)<edge || Math.abs(u-left)<edge ||
    (d<front+edge && Math.abs(u-right)<edge) ||
    (u>split-edge && Math.abs(d-front)<edge) ||
    (d>turn-edge && Math.abs(u-split)<edge) ||
    (u>split-edge && u<foot+edge && Math.abs(d-turn)<edge)
}

export function futurePlazaHeight(x:number,z:number,previous:number,terrain:Terrain) {
  if(x< -292 || x> -258 || z<240 || z>269) return
  const [u,d]=local(x,z)
  const level=sunkenHeight(u,d,terrain)
  if(level!==undefined) return level
  const stair=futureSteps
  if(u>=0 && u<stair.low && d>=stair.back && d<=stair.front) {
    const step=Math.min(stair.count,1+Math.floor((stair.low-u)/futureStairRun))
    const surface=futureStairBase(terrain)+step*stair.rise
    if(Math.abs(previous-surface)<.65) return surface
  }
  if(u>=futureGlass.wing && u<=20 && d>=futureGlass.front && d<=15.7) {
    const floor=futureApronHeight(u,d,terrain)
    if(Math.abs(previous-floor)<.65) return floor
  }
}

export function futurePlazaBlocks(x:number,z:number,y:number,radius:number,terrain:Terrain) {
  if(x< -292-radius || x> -249+radius || z<239-radius || z>270+radius) return false
  const [u,d]=local(x,z)
  if(d< -radius || d>futureSteps.front+radius) return false
  const floor=futurePlazaFloor(terrain)
  if(y>futureSunken.base-1 && y<floor+1 && sunkenBarrier(u,d,radius)) return true
  const bed=futureTreeBed
  if(u>bed.left-radius && u<28.2+radius && d>bed.near-radius && d<12.5+radius) {
    const grade=terrain(x,z)+.16
    if(y>grade-1 && y<grade+.45 && u<bed.right+radius && d<bed.far+radius) return true
    if(y>grade-1 && y<grade+1.06 && futureParkedBikes.some(([x,z,angle])=>{
      const a=u-x,b=d-z,c=Math.cos(angle),s=Math.sin(angle)
      return Math.abs(a*c+b*s)<.68+radius && Math.abs(b*c-a*s)<.19+radius
    })) return true
  }
  const court=futureBikeCourt
  if(u>court.left-radius && u<court.right+radius && d>court.near-radius && d<court.far+radius) {
    const base=terrain(...futurePlazaPoint(court.divider,court.far))+.16
    if(y>base-1 && y<base+court.roof) return true
  }
  if(y<floor-1.3 || y>floor+19) return false
  const {end,front,door,portal,wing}=futureGlass
  if(Math.abs(u-11.79)<.31+radius && Math.abs(d-10.71)<.32+radius && y<floor+1.18) return true
  if(u>16.06-radius && u<16.99+radius && d<front+.72+radius && y<floor+.79) return true
  if(u> -radius && u<end+radius && d<front+radius && y<floor+6.55) return true
  if(u> -radius && u<wing+radius && d<futureSteps.back+radius && y<floor+3.82) return true
  if(Math.abs(u-door)<1.88+radius && Math.abs(u-door)>1.38-radius && d<portal+radius && y<floor+3.0) return true
  if(u>=0 && u<futureSteps.low && d>=futureSteps.back && d<=futureSteps.front) {
    const level=futurePlazaHeight(x,z,y,terrain)
    if(level===undefined && y<futureStairBase(terrain)+futureSteps.count*futureSteps.rise) return true
  }
  if(u>30.7+radius && u<34.61-radius && y<floor+4.44) return false
  if(u>17.98-radius && u<35.7+radius && d<.33+radius) return true
  return u>23.27-radius && u<28.92+radius && d<1.29+radius && y>floor+3.7
}
