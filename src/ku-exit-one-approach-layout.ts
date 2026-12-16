// September 2026 Naver views 9Y9DgiteFlHj2kAOyeNNXw, UhhZaX9KVGkZsl9zAmYQ9A and
// wY--6hrt7QotuYJlCusD-A. World positions follow their map anchors and the campus path.
type Point = readonly [x:number,z:number]
type Ground = (x:number,z:number)=>number
const upper = [-37.9,38.65] as const
const lower = [-20.25,44.35] as const
const run=Math.hypot(lower[0]-upper[0],lower[1]-upper[1])
const dx=(lower[0]-upper[0])/run,dz=(lower[1]-upper[1])/run
export const exitOnePassage={run,left:-2.43,division:.85,right:3.38} as const

export const exitOneLowerLink = [
  [4.44,6.26,2.66],[-1.94,14.43,2.61],[-9.25,23.25,2.48],[-15.70,31.00,2.54],
  [-17.68,35.95,2.60],[-17.38,39.93,2.73],[-18.33,43.78,3.03],[-21.03,44.12,3.22],
] as const
// The 14 m terrain grid carries the adjacent bank across the 5 m footway.
// Use one longitudinal grade for the paving and the player's feet.
const [footX,footZ]=exitOneLowerLink[0]
const [bendX,bendZ]=exitOneLowerLink[3]
const length=Math.hypot(bendX-footX,bendZ-footZ)
const tx=(bendX-footX)/length,tz=(bendZ-footZ)/length
// Megastudy 1128430, photo 20261006_KakaoTalk_20261005_115808863.
// Dimensions estimated from the slab joints and the two handrail heights.
export const exitOneIncline={length,forecourt:-3.4,bank:6.8,half:2.54,divider:.68,start:3.68,end:length-3.6,stops:[-2.03,.68,1.86]}
// The photo shows the lower risers, tree island and landing. The upper
// flights and bend are fitted to the LG-POSCO footprint and west path.
export const tigerStair={
  left:4.82,right:6.72,start:1.02,wallStart:1.91,turn:30.61,end:32.51,exit:15.3,
  bottom:24.48,rise:.16,tread:.32,
  flights:[[4.28,5],[7.24,9],[11.12,8],[14.88,9]],
} as const
export const tigerStepEdges=tigerStair.flights.flatMap(([s,n])=>Array.from({length:n},(_,i)=>s+i*tigerStair.tread))
export const tigerBendView=[...inclinePoint(31.56,5.7),Math.atan2(-tz,tx)] as const
export const tigerStairView=[...inclinePoint(.48,5.64),Math.atan2(tx,tz)] as const
export const tigerDescentView=[...inclinePoint(18.36,5.77),Math.atan2(-tx,-tz)] as const
export function tigerStairY(s:number) {
  const {bottom,rise}=tigerStair
  if(s<3.4) return bottom+.30*Math.min(1,(3.4-s)/1.8)
  let n=0
  for(const edge of tigerStepEdges) {
    if(s<edge) break
    n++
  }
  return bottom+n*rise
}
function onTigerStair(s:number,d:number) {
  const {start,left,right,turn,end,exit}=tigerStair
  return s>=start && s<=end && d>=left && d<=(s>=turn?exit:right)
}
export const exitOneFootView=[...inclinePoint(-1.9,2.06),Math.atan2(tx,tz)] as const
export const exitOneNoticeView=[...inclinePoint(1.07,3.91),Math.atan2(tx,tz)] as const
export function inclinePoint(s:number,d:number):[number,number] {
  return [footX+tx*s-tz*d,footZ+tz*s+tx*d]
}
function inclineLocal(x:number,z:number) {
  const ax=x-footX,az=z-footZ
  return [ax*tx+az*tz,az*tx-ax*tz]
}
export function inclineY(s:number,d:number,ground:Ground) {
  const base=ground(footX,footZ),rise=ground(bendX,bendZ)-base
  const grade=base+rise*s/length+.015*d
  // Blend from the actual plaza cut, not from a crease halfway across the
  // apron. Keep both rails on the same crossfall by the first stone stops.
  const f=Math.max(0,Math.min(1,(s-forecourt)/(1.65-forecourt)))
  const blend=Math.max(0,Math.min(f*f*(3-2*f),(length-s)/5,1))
  return (blend===1 ? grade : grade*blend+ground(...inclinePoint(s,d))*(1-blend))+.22
}
const {half,forecourt,bank}=exitOneIncline
export function plantedBankY(s:number,d:number,ground:Ground) {
  const flat=inclineY(s,half,ground)
  // The lower apron joins the station stairs before the planting begins.
  // Do not apply the buried stair cut to the exposed paving beside the sign.
  if(s<=3.31){
    const across=Math.min(1,Math.max(0,(d-half)/(tigerStair.left-half)))
    const start=Math.min(1,Math.max(0,(s-forecourt)/(tigerStair.start-forecourt)))
    const end=Math.min(1,Math.max(0,(s-1.6)/1.3))
    const edge=tigerStairY(s)
    const approach=flat+(edge-flat)*across*(1-end)
    const from=ground(...inclinePoint(s,d))+.22
    return approach+(from-approach)*(1-start)*across
  }
  const top=ground(...inclinePoint(s,d))+.22
  const join=Math.max(1-(d-half)/1.6,Math.min(1,(s+1)/3.5,(length-s)/4,(bank-d)/2.1))
  const slope=top+(flat+Math.min(.60,Math.max(0,(s-3.2)*.42))-top)*Math.max(0,join)
  if(s>tigerStair.end+.5 || d<3.85) return slope
  // Below the stone steps, taper the planted bank into both retaining walls.
  const blend=Math.max(0,Math.min(1,(d-3.85)/.75,(s+.36)/1.36,(tigerStair.end+.5-s)/.5))
  const bed=Math.min(slope,tigerStairY(s)-.32)
  return slope+(bed-slope)*blend
}
export const exitOneInclineOpening=terrainCut([
  inclinePoint(forecourt,-half),inclinePoint(forecourt,bank),inclinePoint(length,bank),inclinePoint(length,-half),
])

export const exitOneUpperWalk = [
  [-48.0,46.7,1.36],[-44.63,43.08,1.52],[-41.64,39.76,1.60],
  [-38.57,36.38,1.64],[-36.0,32.78,1.59],[-34.60,29.00,1.47],[-34.13,25.68,1.42],
] as const
export const exitOneRouteView=[4.1,6.75,-.66] as const
export const exitOneFrontView=[38.65,1.50,-1.764] as const
export const exitOneStreetView=[31.68,9.41,-1.43] as const
export const exitOneUpperView=[-45.52,39.68,1.731] as const
export const exitOneStairsView=[...exitOnePassagePoint(run+.30,2.13),Math.atan2(-dx,-dz)] as const
// KUBS news 666, photo 2: clipped shrubs beside the flights. The newer
// wY--6hrt7QotuYJlCusD-A view takes precedence for the ramp and upper wall.
export const exitOneSignPost=exitOnePassagePoint(.14,-3.95)
export const exitOneLamp=exitOnePassagePoint(.31,-2.99)
export const exitOneHedge=Array.from({length:12},(_,i)=>exitOnePassagePoint(.52+i*.49,4.23+.10*Math.sin(i*1.8)))
// Station-facing bank, the break in the hedge and the trees behind it.
export const bendTrees=[
  [-36.18,44.72,10.1],[-34.16,46.83,10.86],[-38.87,47.41,9.2],[-33.08,48.7,11.21],
  [-33.54,34.75,5.83],[-30.24,35.13,6.65],[-24.11,37.90,7.45],
  [-15.42,48.55,7.22],[-12.06,45.8,7.93],[-13.25,41.83,7.1],
  [-49.02,27.39,5.32],[-48.93,24.37,4.43],[-49.35,19.53,6.1],
] as const
export const bendHedge=Array.from({length:10},(_,i)=>[-40.33-i*.446,42.96+i*.522] as const)
export const exitOneLowerShrubs=Array.from({length:13},(_,i)=>[
  ...exitOnePassagePoint(6.61+i*.83,4.09+.05*Math.sin(i*2)),6.61+i*.83,
] as const)
export const inclineGlobes=[[11.62,-half-.37],[18.9,-half-.37]] as const
export const inclinePines=[[5.55,3.45,7.8],[6.8,-3.68,7.4],[9.7,3.54,10.6],[14.1,-3.92,7.2],[18.55,3.29,12.7],[23.68,-3.49,7.34],[26,3.44,12.65]] as const
export const exitOneApproachTrees = [
  [1.89,16.58,8.1,'소나무'],[6.75,12.81,7.15,'소나무'],
  [-5.17,17.4,6.8,'소나무'],[-7.83,19.3,8.2,'소나무'],[-10.8,22.68,7.1,''],
  [-21.67,33.95,7.4,''],[-22.85,36.45,7.7,''],[-29.6,35.55,6.1,''],
  [-27.65,47.26,8.75,'소나무'],[-30.91,46.3,11.2,'소나무'],[-34.35,45.0,9.9,'소나무'],
  [-22.6,48.65,6.1,''],[-18.35,49.5,5.6,''],
] as const

// The street-facing marker and taxi shelter are separate from the station stair canopy.
export const exitOneMarker = { point:[16.46,16.18], half:.22, bottom:1.53, top:3.56 } as const
export const exitOneLimit = { point:[14.88,24.12], heading:2.65, radius:.31, center:2.38 } as const
export const exitOneTaxi = { point:[21.34,8.22], tangent:[.404,-.915], length:3.65, roofDepth:1.58, taxiPanel:{left:-.064,right:.198,face:.441} } as const
export function exitOneTaxiPoint(along:number,front:number):[number,number] {
  const {point:[x,z],tangent:[dx,dz]}=exitOneTaxi
  return [x+along*dx-front*dz,z+along*dz+front*dx]
}

export const exitOneCourtPine=[14.7,-.34] as const
export const exitOneFrontPlaza = [
  [-1.5,4.15],[5.99,-6.94],[8.90,-3.20],[20.4,-15.2],[29.25,-10.75],[22.65,6.30],[22.30,10.28],
  [17.25,20.27],[10.72,17.12],[4.72,13.82],[-1.82,12.63],
] as const
export const exitOneFrontBollards = [[8.49,11.48],[10.21,12.34],[12.05,13.24],[13.86,14.17]] as const
export const exitOneCurbRails = [
  [[16.97,19.90],[19.43,14.58]],
  [[19.79,13.83],[21.88,9.29]],
] as const

export function exitOnePassagePoint(along:number,rightward:number):[number,number] {
  return [upper[0]+along*dx-rightward*dz,upper[1]+along*dz+rightward*dx]
}
function local(x:number,z:number) {
  const ax=x-upper[0],az=z-upper[1]
  return [ax*dx+az*dz,az*dx-ax*dz]
}

export const exitOneFlight = [
  {from:1.00,to:5.25,treads:8},{from:6.69,to:11.09,treads:8},{from:12.44,to:16.96,treads:8},
] as const

export function exitOneLevels(ground:Ground) {
  return {top:ground(...upper)+.27,bottom:ground(...lower)+.22}
}
export function exitOneRampY(along:number,top:number,bottom:number) {
  const t=Math.max(0,Math.min(1,(along-1.0)/(run-1.92)))
  return top+(bottom-top)*t
}
export function exitOneStepsY(along:number,top:number,bottom:number) {
  let steps=0
  for(const flight of exitOneFlight) {
    const t=(along-flight.from)/(flight.to-flight.from)
    steps+=Math.max(0,Math.min(flight.treads,Math.floor(t*flight.treads+1e-6)))
  }
  return top+(bottom-top)*steps/24
}

type Walk = typeof exitOneLowerLink | typeof exitOneUpperWalk
function bands(path:Walk) {
  return path.slice(1).map(([bx,bz,bw],i)=>{
    const [ax,az,aw]=path[i],length=Math.hypot(bx-ax,bz-az)
    return {ax,az,aw,length,bw,dx:(bx-ax)/length,dz:(bz-az)/length}
  })
}
const lowerBands=bands(exitOneLowerLink),upperBands=bands(exitOneUpperWalk)
function inRibbon(ribbon:typeof lowerBands,x:number,z:number) {
  return ribbon.some(s=>{
    const px=x-s.ax,pz=z-s.az
    const along=px*s.dx+pz*s.dz
    if(along<-.45 || along>s.length+.45) return false
    const width=s.aw+(s.bw-s.aw)*Math.max(0,Math.min(1,along/s.length))
    return Math.abs(pz*s.dx-px*s.dz)<width
  })
}

export function kuExitOneApproachY(x:number,z:number,ground:Ground) {
  if(x>=-30 && x<=9 && z>=-1 && z<=33) {
    const [s,d]=inclineLocal(x,z)
    if(onTigerStair(s,d)) return tigerStairY(s)
    if(s>=forecourt && s<=length && d>=-half && d<=bank) {
      return d<=half ? inclineY(s,d,ground) : plantedBankY(s,d,ground)
    }
  }
  if(x> -2 && x<30 && z> -16 && z<21) {
    let inside=false
    for(let i=0,j=exitOneFrontPlaza.length-1;i<exitOneFrontPlaza.length;j=i++) {
      const [a,b]=exitOneFrontPlaza[i],[c,d]=exitOneFrontPlaza[j]
      if((b>z)!==(d>z) && x<(c-a)*(z-b)/(d-b)+a) inside=!inside
    }
    if(inside) return ground(x,z)+.223
  }
  if(x< -52 || x>7.8 || z<3.05 || z>51) return
  const [along,across]=local(x,z)
  const {left,right,division}=exitOnePassage
  if(along>=-.62 && along<=run+.63 && across>=left-.015 && across<=right+.015) {
    const {top,bottom}=exitOneLevels(ground)
    return across<division ? exitOneRampY(along,top,bottom) : exitOneStepsY(along,top,bottom)
  }
  if(inRibbon(upperBands,x,z)) return ground(x,z)+.27
  if(inRibbon(lowerBands,x,z)) return ground(x,z)+.22
}

export function kuExitOneApproachBlocks(x:number,z:number,radius:number) {
  if(Math.abs(x-exitOneCourtPine[0])<1.52+radius && Math.abs(z-exitOneCourtPine[1])<1.09+radius) return true
  if(x>13-radius && x<24+radius && z>4-radius && z<26+radius) {
    for(const [p,half] of [[exitOneMarker.point,.094],[exitOneLimit.point,.058]] as const) {
      if(Math.hypot(x-p[0],z-p[1])<half+radius) return true
    }
    const {point:[sx,sz],tangent:[dx,dz]}=exitOneTaxi
    const u=(x-sx)*dx+(z-sz)*dz,v=(z-sz)*dx-(x-sx)*dz
    if (u>-1.88-radius && u<-1.63+radius && v>-.59-radius && v<.65+radius) return true
    if (u>-.12-radius && u<1.71+radius && v>-.61-radius && v<-.08+radius) return true
  }
  if (x>7-radius && x<23+radius && z>8-radius && z<21+radius) {
    if(exitOneFrontBollards.some(([px,pz])=>Math.abs(px-x)<.30+radius && Math.abs(pz-z)<.30+radius)) return true
    if(exitOneCurbRails.some(([[ax,az],[bx,bz]])=>{
      const dx=bx-ax,dz=bz-az
      const along=Math.max(0,Math.min(1,((x-ax)*dx+(z-az)*dz)/(dx*dx+dz*dz)))
      return Math.hypot(x-ax-dx*along,z-az-dz*along)<.049+radius
    })) return true
  }
  if(x>=-30-radius && x<=8+radius && z>=2-radius && z<=33+radius) {
    const [s,d]=inclineLocal(x,z)
    const {left,right,turn,end,exit}=tigerStair
    const edge=.074+radius
    if(s>3.41-radius && s<end+radius && Math.abs(d-left)<edge) return true
    if(s>tigerStair.wallStart-radius && s<turn+radius && Math.abs(d-right)<edge) return true
    if(d>right-radius && d<exit-.25+radius && Math.abs(s-turn)<edge) return true
    if(d>left-radius && d<exit-.25+radius && Math.abs(s-end)<edge) return true
    if(s>4.74-radius && s<29.06+radius && Math.abs(d-4.34)<.40+radius) return true
    if(inclineGlobes.some(([a,b])=>Math.hypot(s-a,d-b)<.055+radius))return true
    if(inclinePines.some(([a,b])=>Math.hypot(s-a,d-b)<.17+radius)) return true
    const {start,end:railEnd,divider,stops}=exitOneIncline
    if(s>start-radius && s<railEnd+radius && Math.abs(d-divider)<.085+radius) return true
    if(Math.abs(s-3.33)<.19+radius && stops.some(t=>Math.abs(d-t)<.35+radius)) return true
    if(s>2.93-radius && s<4.95+radius && d>half-radius && d<4.72+radius) return true
    if(s>3.28-radius && s<length-4+radius && Math.abs(Math.abs(d)-half)<.17+radius) return true
  }
  if(x> -51-radius && x< -10+radius && z>17-radius && z<51+radius) {
    if(bendTrees.some(([px,pz])=>Math.hypot(px-x,pz-z)<.17+radius))return true
    if(bendHedge.some(([px,pz])=>Math.hypot(px-x,pz-z)<.43+radius))return true
  }
  if(Math.hypot(x-exitOneSignPost[0],z-exitOneSignPost[1])<.06+radius)return true
  if(x< -41-radius || x> -17+radius || z<34-radius || z>49+radius) return false
  if(Math.hypot(x-exitOneLamp[0],z-exitOneLamp[1])<.105+radius ||
    exitOneLowerShrubs.some(([a,b])=>Math.hypot(x-a,z-b)<.37+radius)) return true
  if(exitOneHedge.some(([a,b])=>Math.hypot(x-a,z-b)<.40+radius)) return true
  const [along,across]=local(x,z)
  return (along>.42-radius && along<run-.64+radius && Math.abs(across-exitOnePassage.division)<.047+radius) ||
    (along>-.12-radius && along<run-.12+radius &&
      (Math.abs(across-exitOnePassage.left)<.12+radius || Math.abs(across-exitOnePassage.right)<.16+radius))
}

const terraceOpening = [
  exitOnePassagePoint(-.035,exitOnePassage.left+.035),exitOnePassagePoint(run-.055,exitOnePassage.left+.035),
  exitOnePassagePoint(run-.055,exitOnePassage.right-.035),exitOnePassagePoint(-.035,exitOnePassage.right-.035),
].reverse()

export const exitOneTerraceOpening = terrainCut(terraceOpening)

function terrainCut(points:Point[]) {
  const xs=points.map(([x])=>x),zs=points.map(([,z])=>z)
  return {
    bounds:[Math.min(...xs),Math.min(...zs),Math.max(...xs),Math.max(...zs)] as [number,number,number,number],
    planes:points.map(([x,z],i):[number,number,number]=>{
      const [qx,qz]=points[(i+1)%points.length]
      return [qz-z,x-qx,(qz-z)*x+(x-qx)*z]
    }),
  }
}

export function kuExitOnePedestrianOnly(x:number,z:number) {
  if(x>=-30 && x<=7 && z>=2 && z<=33) {
    const [s,d]=inclineLocal(x,z)
    if(onTigerStair(s,d)) return true
    if(s>0 && s<length && Math.abs(d)<half) return true
  }
  if(x< -41 || x> -18 || z<34 || z>49) return false
  const [along,across]=local(x,z)
  return along>-.12 && along<run+.09 && across>exitOnePassage.left && across<exitOnePassage.right
}
