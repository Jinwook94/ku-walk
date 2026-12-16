export type LanePoint=[number,number]
// Ordered along the observed wire runs. Pole bases are set back from
// junction turns and doors. Spans jump across the side roads.
export const secondBendPole:LanePoint=[-643.5,54.1]
export const manbokPoles:LanePoint[]=[[-549.94,208.3],[-550.33,196.35]]
// Rear limits inferred from the 27-gil forecourts. The two streets do
// not have a confirmed public connection through residential parking.
export const yardEdges=[
  {x:-530.34,z:197.85,span:5.21},
  {x:-530.3,z:209.65,span:4.42},
]
export const rampGate:LanePoint=[-483.3,125.55]
export const churchLamp:LanePoint=[-563.16,115.8]
export const deadEndPole:LanePoint=[-560,-49]
export const utilityRuns:LanePoint[][]=[
  [[-651,51],[-664.6,42.6],[-687,36],[-699,19]],
  [[-657.4,54],[-675,55],[-686,59]],
  [[-547.6,61],[-537,46.4],[-520,34],[-506,20],[-489.2,14.6]],
  [[-491,-14],[-509,-12],[-532,-10],[-548,-6],[-565,-4]],
  [[-580,-4.5],[-594,-13],[-607,-28],[-622,-45],[-630,-65]],
  [deadEndPole,[-575.8,-59.4],[-583,-62]],
  [[-517.8,151.7],[-511,132],[-518.1,111.4],[-523.4,99.9],[-535.4,88.5],[-541.2,83.3]],
  [[-507,125.5],[-491.5,125.4],[-474,126.2]],
  [[-497,222.8],[-480,222.7],[-468,222.5]],
  [[-492.7,252],[-487.9,242.9],[-478.2,242.3]],
  [[-569,350.4],[-591,350],[-595.7,338],[-596.8,316],[-597.4,295],[-598.6,278],[-596,256]],
  [[-596,256],[-580,257],[-566.3,257.9]],
  [[-601.5,251],[-604,231],[-604.6,209],[-607,185],[-608,165],[-609,146],[-610.4,126],[-611,106]],
  [[-608,165],[-589,164.6],[-575,164]],
  [[-611,106],[-618.4,95],[-626.1,78],secondBendPole],
  [[-564.78,120.57],[-563.94,139.4],[-562.44,157.45]],
]
export const laneWalls:LanePoint[][]=[
  [[-590,1],[-597,-14],[-612,-30],[-630,-51],[-632,-72]],
  [[-538,-12],[-509,-15],[-498,-16]],
  [[-603.9,254],[-605.4,238],[-605.8,217],[-610,165.8]],
  [[-610.2,159],[-611.2,151]],
  [[-468.3,126.8],[-468.3,133]],
]
export const poles=utilityRuns.flat().filter(([x,z],i,a)=>a.findIndex(p=>p[0]===x&&p[1]===z)===i)
// Dear Bread side gate. Keep the short pedestrian flight separate
// from the two low bollards on the sloping service entrance.
export const bakeryGate:LanePoint[]=[[-602,253.96],[-602,256.37],[-604.5,256.74],[-604.5,258.19]]
// The bank above the school entrance, the 1-gil retaining wall and
// the monastery side of the climb. Heights are estimates in metres.
export const laneTrees:[number,number,number][]=[
  [-610,250,6],[-611,246,7.3],[-616,256,6.5],[-619,254,8.3],
  [-623,251,9],[-624,246,7],[-621,238,8.6],[-622,232,7.5],
  [-607,245,6],[-608,238,7.6],[-608,230,6.8],[-610,221,7.7],
  [-611,210,7.9],[-612,199,6.8],[-613,190,7.6],[-613,178,6.2],
  [-594,-9,6.2],[-601,-16,7],[-609,-25,6.8],[-615.6,-37.4,7.2],
  [-625,-43,6.6],[-632,-52,8.1],[-636,-64,7.3],
  [-530.34,196.5,4.3],[-530.34,198.49,5.4],
  [-469.5,127.36,7.6],[-469.1,129.9,8.5],[-469.4,132.1,7.3],
]
export function laneBlocks(x:number,z:number,r:number){
  if(x< -730||x> -440||z< -105||z>357)return false
  if(z>193&&z<213){
    if(manbokPoles.some(([a,b])=>Math.hypot(x-a,z-b)<r+.14))return true
    if(yardEdges.some(edge=>Math.abs(x-edge.x)<r+.12&&Math.abs(z-edge.z)<r+edge.span/2))return true
  }
  if(Math.abs(x-rampGate[0])<r+.07&&Math.abs(z-rampGate[1])<1+r)return true
  if(((x< -590&&(z>170||z<0))||(x> -474&&z>123&&z<137)||(x> -532&&x< -529&&z>195&&z<200))&&laneTrees.some(([a,b])=>Math.abs(x-a)<r+.16&&Math.hypot(x-a,z-b)<r+.16))return true
  if(Math.abs(x+548)<r+.1&&Math.abs(z-174.86)<1.08+r)return true
  if(Math.abs(x+603)<3&&bakeryGate.some(([a,b],i)=>Math.hypot(x-a,z-b)<r+(i<2?.26:.14)))return true
  if(Math.hypot(x-churchLamp[0],z-churchLamp[1])<r+.09)return true
  if(poles.some(([a,b])=>Math.abs(x-a)<r+.14&&Math.hypot(x-a,z-b)<r+.14))return true
  for(const row of laneWalls)for(let i=1;i<row.length;i++){
    const [a,b]=row[i-1],dx=row[i][0]-a,dz=row[i][1]-b
    const u=Math.max(0,Math.min(1,((x-a)*dx+(z-b)*dz)/(dx*dx+dz*dz)))
    if(Math.hypot(x-a-u*dx,z-b-u*dz)<r+.22)return true
  }
  return false
}

// The source line between BIYA and Thunder ends at a roller door.
// Preserve road indices used by the marking and traffic layers.
export function rearLane(road:import('./geo').Road):import('./geo').Road{
  const [kind,width,lanes,layer,oneWay,name,p]=road
  const passage=(points:number[],size:number):typeof road=>[6,size,1,layer,0,name,points]
  if(p[0]===-513.3&&p[1]===172.9)return passage([-557.9,174.7,-548.3,174.8],2)
  if(p[0]===-567.9&&p[2]===-531.8)
    return [kind,2.6,lanes,layer,oneWay,name,[...p.slice(0,-2),-546,59.6,-550,60.2,-555,61.8,-562.6,66.6]]
  if(name!=='고려대로27길')return road
  if(p[0]===-512.2&&p[1]===205.3)return passage([-509,205,-497,205,-491,203,-477,196,-476,191,-477,185],1.7)
  if(p[0]===-513.1&&p[1]===175)return [kind,2.85,1,layer,oneWay,name,[-509,178.5,-497,178,-492,173,-480,163,-475,157]]
  if(p[0]===-514.2&&p[1]===158.1&&p[2]===-486.1)return passage([-514.2,158.1,-510,156,-503,154,-497,149,-493,146],1.6)
  if(p[0]===-510.4&&p[1]===257.5)return [kind,3.3,lanes,layer,oneWay,name,[-510.4,257.5,-496,255.9,-491.5,248.5,-489.6,250.4,-481,250.4]]
  return road
}
