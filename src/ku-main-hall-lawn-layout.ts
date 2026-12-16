import {forkBlocks,forkRoadLift,libraryBendBlocks,libraryBendLift,libraryTimber} from './ku-hall-junction-layout'
import { campusLocal, campusWorld } from './ku-campus-layout'

// Plaza survey axes in metres. The stair flights meet the same upper pavement.
export const lawnToe=121.6, lawnCrest=125.5, lawnSteps=10, lawnRise=1.56
export const lawnBase=28.04, lawnLift=.18, cheekWidth=.46
export const lawnFlights=[-53.4,-34.75,-21.65,-.45,21.6,38.2,56.9].map(u=>({
  u,half:Math.abs(u)<1 ? 3.95 : 2.04
}))
export const lawnBounds=[-305,-81,-84,173] as const
const ease=(t:number)=>t<=0?0:t>=1?1:t*t*(3-2*t)
export function lawnGrade(x:number,z:number,survey:(x:number,z:number)=>number) {
  if(x<lawnBounds[0]||z<lawnBounds[1]||x>lawnBounds[2]||z>lawnBounds[3])return
  const [u,v]=campusLocal(x,z)
  // The upper terrace is level across the seating walk. Fade into the
  // surveyed approaches before the eastern and western perimeter roads.
  if(v>=145 && v<200 && Math.abs(u)<36){
    const mix=ease((v-145)/24)*ease((200-v)/9)*ease((36-Math.abs(u))/12)
    const terrace=34.23+(v-170)*.017-Math.max(0,168-v)*.128
    const bank=ease((166-v)/28)
    const ground=survey(x,z)*(1-bank)+(lawnBase+lawnRise+(v-136)*.071)*bank
    return ground*(1-mix)+terrace*mix
  }
  // The western return rises almost immediately behind the road. Preserve
  // the existing ten-step climb beneath the April 18 monument and its trees.
  const monument=ease((11-Math.abs(u+53.13))/6)*ease((v-135.6)/4.2)
  const blend=ease((69-Math.abs(u))/9)*ease((v-72)/24)*ease((166-v)/28)*(1-monument)
  // The DEM samples the hillside north of the kerb as part of the road.
  // Keep the stair crest fixed and ease into the survey beyond both verges.
  const road=ease((u-40)/8)*ease((166-u)/11)*ease((v-lawnCrest-.5)/2.6)*ease((141-v)/5.4)
  // The DEM carries the library embankment across the T junction.
  // Blend with the existing road crown before returning to the survey.
  const fork=ease((u-155)/10)*ease((185-u)/9)*ease((v-111)/10)*ease((166-v)/12)
  if(!blend && !road && !fork)return
  const level=lawnBase+(v<lawnToe ? (v-lawnToe)*.009 :
    lawnRise*Math.min(1,(v-lawnToe)/(lawnCrest-lawnToe))+Math.max(0,v-136)*.071)
  const terrain=blend===1 ? level : blend*level+(1-blend)*survey(x,z)
  const drive=lawnBase+lawnRise+.063*Math.min(40,Math.max(0,u-46))
    +.085*Math.min(50,Math.max(0,u-86))+.016*(v-132)
  const approach=terrain+(drive-terrain)*road
  if(!fork)return approach
  const along=v-132
  const grade=36.36+.11*along+.04*Math.hypot(along,1.7)-.009*(u-165)
  return approach+(grade-approach)*fork
}

export function lawnWalk(x:number,z:number,terrain:(x:number,z:number)=>number) {
  const [u,v]=campusLocal(x,z)
  const road=forkRoadLift(u,v)
  if(road!==undefined)return terrain(x,z)+road
  const d=libraryTimber
  if(u>=d.left && u<=d.right && v>=d.near && v<=d.far)return terrain(...campusWorld(d.left,d.far))+.365
  const court=libraryBendLift(u,v)
  if(court!==undefined)return terrain(x,z)+court
  if(v<78 || v>128 || Math.abs(u)>60)return
  const flight=lawnFlights.find(f=>Math.abs(u-f.u)<=f.half)
  if(flight && v>=lawnToe && v<lawnCrest){
    const step=Math.floor((v-lawnToe)*lawnSteps/(lawnCrest-lawnToe))+1
    return lawnBase+lawnLift+step*lawnRise/lawnSteps
  }
  if(v>=lawnCrest || (flight && (v>=116 || Math.abs(u)<4)) || Math.abs(v-116.35)<1.1)
    return terrain(x,z)+lawnLift
}

export const timberSeat={u:121.06,v:136.53,angle:Math.atan2(5.356,8.263),half:.94,depth:.216}

export function lawnCheekBlocks(x:number,z:number,radius:number) {
  const [u,v]=campusLocal(x,z)
  if(forkBlocks(u,v,radius)||libraryBendBlocks(u,v,radius))return true
  const seat=timberSeat
  if(Math.abs(u-seat.u)<1.3+radius && Math.abs(v-seat.v)<1+radius){
    const c=Math.cos(seat.angle),s=Math.sin(seat.angle),a=u-seat.u,b=v-seat.v
    if(Math.abs(a*c+b*s)<seat.half+radius && Math.abs(b*c-a*s)<seat.depth+radius)return true
  }
  if(v>200-radius && v<217+radius && hallBedBlocks(u,v,radius))return true
  if(Math.abs(v-hallWalkV)<5+radius)return upperLawnBlocks(u,v,radius)
  return v>=lawnToe-radius && v<=lawnCrest+radius && lawnFlights.some(f=>{
    const edge=Math.abs(u-f.u)-f.half
    return edge>=-radius && edge<=cheekWidth+radius
  })
}

export function lawnBank(x:number,z:number) {
  const [u,v]=campusLocal(x,z)
  return v>=lawnToe && v<=lawnCrest && Math.abs(u)<60
}

export const lawnPines=[-1,1].flatMap(side=>
  [[29,124.3,7],[44,124.3,8],[34,143,9],[39,150,10],[43,159,8],
   [17,205,7],[23,204.6,7],[7,204.74,5.6],[12.2,205.1,6.6],[32,155,8],[37,163,9]].map(([u,v,h],i)=>{
    const [x,z]=campusWorld(side*u-(v>200?3.16:1.5),v)
    return {x,z,h,seed:17+i+side,trained:v>200 && u<15}
  }))

// Estimated from both approaches to the seating walk and the diagonal paths.
// The two inner benches have open iron frames, the outer pair stone ends.
export const hallSeats=[-17,-10.95,15.1,20.65]
export const hallShade=[-22.1,24.45]
export const hallWalkV=170.3
export const hallFigure={u:2.35,v:167.25,half:1.06}
export const hallShrubs=[-2.92,7.62]
export function upperLawnBlocks(u:number,v:number,r:number){
  const d=Math.abs(v-hallWalkV)
  return hallSeats.some(a=>Math.hypot(Math.max(0,Math.abs(u-a)-1.12),Math.max(0,d-.3))<=r)
    || hallShade.some(a=>Math.hypot(u-a,d)<=r+.37)
    || Math.hypot(Math.max(0,Math.abs(u-hallFigure.u)-hallFigure.half),Math.max(0,Math.abs(v-hallFigure.v)-hallFigure.half))<=r
    || hallShrubs.some(a=>Math.hypot(u-a,v-169.72)<=r+.88)
}

// Low ashlar beds return behind the two projecting gables, leaving a clear
// passage to each side door. The corner radius also governs pedestrian clearance.
export const hallBeds=[
  [-41.2,-27.24,201.39,203.88,.56],
  [-27.24,-7.04,202.42,207.89,.68],
  [.72,22.75,202.42,207.74,.68],
  [22.75,34.95,200.62,202.38,.56],
  [-42.64,-40.48,203.88,216.14,.65],
  [34.2,36.62,202.38,216.72,.71],
] as const
export function hallBedBlocks(u:number,v:number,r:number){
  return hallBeds.some(([l,h,a,b,c])=>
    Math.hypot(Math.max(0,l+c-u,u-h+c),Math.max(0,a+c-v,v-b+c))<c+r)
}
