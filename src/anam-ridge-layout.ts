import {laneBlocks,rearLane} from './gaeunsa-utilities-layout'
import type {Road} from './geo'
import {hwajeongDrivewayPoint} from './anam-gym-layout'

export type RidgePoint=[number,number]
export const archPosts=[-3.28,3.33].map(u=>hwajeongDrivewayPoint(u,1.55))
export const ridgeLamps:RidgePoint[]=[[-636,-177],[-650,-211],[-676,-235],[-706,-233],[-731,-247],[-766,-259],[-798,-268],[-810,-252]]
// Break both boundaries at the mapped lane entrances. Each pair is a
// continuous retaining wall, not a line across the temple or dorm drive.
export const boundaries:RidgePoint[][]=[
  [[-569.1,66.3],[-574.9,37],[-578.7,13],[-577.5,8.1]],
  [[-571.7,-13.6],[-580.2,-9.2],[-584.6,-8.7]],
  [[-552.4,-16.6],[-547.3,-26.9],[-547.9,-35],[-549.4,-42.5],[-549.5,-51.2]],
]
export const ridgeTrees:[number,number,number][]=[
  [-576,59,7],[-578,47,6],[-581,33,8],[-582,21,7],[-583,12,6],
  [-545,-27,6],[-544,-39,5],[-546,-47,6],[-615,-154,6],
  [-635,-173,7],[-641,-185,8],[-648,-203,6],[-652,-211,7],
  [-658,-224,8],[-669,-232,7],[-684,-233,7],[-700,-232,6],
  [-715,-231,8],[-727,-234,7],[-739,-240,7],[-751,-247,9],
  [-758,-252,7],[-770,-262,8],[-780,-270,7],[-798,-281,7],
  [-805,-271,8],[-812,-261,9],[-818,-254,7],[-842,-237,6],
  // Approximate woodland behind the road edge, clipped to the mapped paths and buildings.
  [-775.8,-284.7,12],[-787.0,-270.9,9],[-781.9,-270.9,10],[-769.4,-279.8,10],[-779.7,-267.3,11],
  [-778.1,-262.9,12],[-762.7,-275.4,10],[-773.0,-262.8,11],[-772.6,-257.0,8],[-769.1,-255.0,11],
  [-754.0,-267.1,12],[-764.0,-254.8,11],[-762.0,-249.2,7],[-756.5,-250.4,10],[-754.8,-245.6,12],
  [-752.1,-242.3,9],[-740.9,-252.7,9],[-747.9,-241.5,12],[-744.7,-236.8,9],[-732.8,-252.3,7],
  [-730.1,-248.7,11],[-735.5,-237.5,8],[-725.7,-248.5,9],[-731.5,-236.6,7],[-727.1,-233.7,11],
  [-719.3,-248.2,11],[-723.8,-230.6,8],[-716.9,-243.9,9],[-719.5,-227.3,9],[-713.0,-242.8,7],
  [-709.8,-230.3,7],[-706.1,-242.0,9],[-705.8,-231.9,12],[-700.6,-228.5,12],[-697.0,-231.5,12],
  [-692.4,-228.1,7],[-685.9,-231.3,11],[-682.0,-233.3,9],[-677.9,-250.0,12],[-673.5,-245.3,11],
  [-674.8,-232.5,9],[-669.2,-248.6,7],[-670.7,-233.0,10],[-665.0,-243.4,9],[-668.5,-228.4,12],
  [-653.8,-240.4,11],[-651.6,-235.3,11],[-665.1,-224.9,11],[-649.5,-231.7,9],[-658.3,-225.2,10],
  [-645.0,-230.1,10],[-656.7,-221.3,10],[-641.9,-224.4,10],[-639.4,-216.8,8],[-637.4,-213.3,12],
  [-645.8,-193.1,8],[-630.4,-190.6,9],[-630.1,-186.4,7],[-642.7,-181.6,8],[-643.4,-177.0,11],
  [-623.4,-180.4,10],[-639.5,-174.3,11],[-638.6,-170.3,10],[-661.1,-250.8,10],[-648.6,-244.2,9],
  [-662.4,-256.0,7],[-646.3,-247.5,7],[-659.7,-259.1,8],[-644.0,-250.8,7],[-627.4,-193.8,9],
  [-627.2,-181.7,7],[-627.8,-177.5,8],[-815.9,-230.2,8],[-811.0,-231.3,11],[-811.8,-237.1,10],
  [-806.3,-237.9,11],[-816.2,-256.3,8],[-804.8,-246.9,11],[-815.0,-260.4,10],[-799.2,-247.5,9],
  [-812.5,-263.6,10],[-800.2,-253.5,8],[-794.6,-254.1,8],[-793.9,-258.7,10],[-803.9,-272.1,8],
  [-789.2,-265.2,8],[-784.8,-266.7,9],
]
export function ridgeBlocks(x:number,z:number,r:number){
  if(laneBlocks(x,z,r))return true
  if(x> -538||x< -853||z>68||z< -301)return false
  if(z< -146){
    if(archPosts.some(([a,b])=>Math.hypot(a-x,b-z)<.37+r))return true
    if(ridgeLamps.some(([a,b])=>Math.hypot(a-x,b-z)<.105+r))return true
  }
  if((z< -146||z> -55)&&ridgeTrees.some(([a,b])=>Math.abs(a-x)<.16+r&&Math.hypot(a-x,b-z)<.16+r))return true
  if(z< -55||x< -586)return false
  for(const path of boundaries)for(let i=1;i<path.length;i++){
    const [a,b]=path[i-1],dx=path[i][0]-a,dz=path[i][1]-b
    const f=Math.max(0,Math.min(1,((x-a)*dx+(z-b)*dz)/(dx*dx+dz*dz)))
    if(Math.hypot(x-a-f*dx,z-b-f*dz)<.18+r)return true
  }
  return false
}

// The uncorrected segment ran through the GS25. The alley opens north of
// its side wall. Preserve the road index and both endpoints for traffic.
export function templeLane(road:Road):Road{
  const [kind,width,lanes,level,oneWay,name,p]=road
  // The narrow return passes between the church and the glazed corner.
  if(p[0]===-581.1&&p[1]===109.6&&p[2]===-560.4)
    return [kind,width,lanes,level,oneWay,name,[-581.1,109.6,-579,106,-564,106,-560.4,94.8]]
  if(name!=='고려대로27길'||p[0]!==-514.2||p.at(-2)!==-561)return rearLane(road)
  return [kind,width,lanes,level,oneWay,name,[
    -514.2,158.1,-515.2,129.3,-521.7,108,-525,103.8,-527.3,99.8,-530.3,96,
    -534.4,92.9,-538.3,90.3,-542.1,87.2,-544.3,83.6,-544.4,74.9,-549,72.3,-554.7,72.4,-561,76.8,
  ]]
}

// At the CJ bend two 14 m DEM cells projected the bank onto the lane.
// Interpolate the shoulder from its neighbours, before both mesh and
// vehicle support are sampled. Do not change wheel clearance tolerances.
export function ridgeGrade(x:number,z:number,elevation:number){
  if(Math.abs(z+250.55)>.2)return elevation
  if(Math.abs(x+708.2)<.2)return Math.min(elevation,72.8)
  if(Math.abs(x+694.3)<.2)return Math.min(elevation,71.2)
  return elevation
}
