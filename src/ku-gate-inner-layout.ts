import { bankHeight, westRails, westSurfaces, woodlandPaths, pines } from './ku-gate-west-layout'
import { campusLocal, campusWorld } from './ku-campus-layout'

export type GatePoint=readonly [number,number]
export const gateCourtLift=.298
export const eastLaneLift=.191
export const eastTableLift=.233

// Campus grid. The mapped footpath crosses the centre of the one-way road at
// (26.74,13.81). s follows traffic uphill, t points to the right of the driver.
const du=5.84/Math.hypot(5.84,7.14), dv=7.14/Math.hypot(5.84,7.14)
export const entryPoint=(s:number,t:number):GatePoint=>[26.74+du*s+dv*t,13.81+dv*s-du*t]
export const shadePost:GatePoint=[11.76,1.09]
export const gateRails:GatePoint[][]=[
  ...westRails,
  [[-10.46,.32],[-12.96,.56],[-14.24,2.47],[-15.06,3.49]],
  [[-17.07,6.39],[-19.81,9.87],[-22.14,12.14]],
  [[10.47,.32],[11.83,1.11],[12.96,2.15],entryPoint(-13,-4.21),entryPoint(-1.85,-4.21)],
]
export const entryPots:GatePoint[]=[-5.24,-4.04,-2.84,2.58,3.87,5.16].map(s=>entryPoint(s,0))
export const entryCones:GatePoint[]=[entryPoint(-6.08,0),entryPoint(1.88,0)]
// Leave a wider gap in the middle for the main plaza pedestrian route.
export const portalBowls:GatePoint[]=[-3.36,-1.29,1.29,3.36].map(u=>[u,2.56])
export const gateUrns:GatePoint[]=[...portalBowls,[-11.38,2.05],[-14.69,9.13],[11.12,3.76],[25.61,19.62],[27.25,21.28],[28.92,23.12]]

// Fill the two spaces between the old forecourt and the inner road edges.
export const brickAprons:GatePoint[][]=[
  [[-13,.69],[12.94,.69],[12.94,14.08],[-13,14.08]],
  [[-12.97,.25],[-14.48,2.23],[-17.63,6.8],[-22.33,11.81],[-24.43,14.15],[-13,14.15]],
  [[11.64,.84],[13.17,1.84],entryPoint(-13,-4.10),entryPoint(-1.80,-4.10),entryPoint(1.85,-4.10),
    [30.28,24.88],[29.60,28.12],[16.63,28.12],[12.94,13.94]],
]
export const entryLane:GatePoint[][]=[
  [[13.20,1.6],[22.64,1.57],entryPoint(-13,4.18),entryPoint(-13,-4.10)],
  [entryPoint(-13,-4.10),entryPoint(-13,4.18),entryPoint(3.3,4.18),entryPoint(3.3,-4.10)],
  [entryPoint(3.3,-4.10),entryPoint(3.3,4.18),[36.23,17.45],[32.38,23.71],[30.28,24.88]],
]

function contains(ring:GatePoint[],u:number,v:number) {
  let hit=false
  for(let i=0,j=ring.length-1;i<ring.length;j=i++){
    const [a,b]=ring[i],[c,d]=ring[j]
    if((b>v)!==(d>v) && u<a+(c-a)*(v-b)/(d-b))hit=!hit
  }
  return hit
}

export function westLift(u:number,v:number){
  if(u< -97 || u> -14 || v< -4 || v>32)return
  for(const {kind,ring} of westSurfaces)if(contains(ring,u,v)){
    if(kind==='crossing')return eastTableLift
    return kind==='road'?eastLaneLift:gateCourtLift
  }
  if(woodlandPaths.some(path=>lineDistance(path,u,v)<1.175))return .24
  return bankHeight(u,v) || undefined
}

export function innerLift(u:number,v:number){
  if(v<0 || v>28.13 || u< -25 || u>37)return
  if(brickAprons.some(p=>contains(p,u,v)))return gateCourtLift
  if(v>=.10 && v<=.91 && ((u>=12.26 && u<=16.91)||(u>=18.84 && u<=21.96))) return .216
  if(entryLane.some(p=>contains(p,u,v))){
    const s=(u-26.74)*du+(v-13.81)*dv
    return Math.abs(s)<1.68 ? eastTableLift : eastLaneLift
  }
}

const runs=gateRails.flatMap(path=>path.slice(1).map(([u,v],i)=>{
  const [a,b]=path[i],x=u-a,z=v-b
  return {a,b,x,z,sq:x*x+z*z}
}))

// Include the footprint of the last urn as well as the posts. This early-out
// must follow the planting plan when the road bends around the plaza.
const fixtures=[shadePost,...entryPots,...entryCones,...gateUrns,...gateRails.flat()].map(p=>campusWorld(...p))
const xs=fixtures.map(p=>p[0]),zs=fixtures.map(p=>p[1])
const bounds=[Math.min(...xs)-.57,Math.min(...zs)-.57,Math.max(...xs)+.57,Math.max(...zs)+.57]

export function innerGateBlocks(x:number,z:number,y:number,r:number,ground:(x:number,z:number)=>number){
  if(x<bounds[0]-r || x>bounds[2]+r || z<bounds[1]-r || z>bounds[3]+r)return false
  const [u,v]=campusLocal(x,z)
  const near=([a,b]:GatePoint,width:number)=>Math.hypot(u-a,v-b)<r+width
  if(near(shadePost,.11))return y<ground(x,z)+2.83
  if(entryPots.some(p=>near(p,.44)) || gateUrns.some(p=>near(p,.56)))return y<ground(x,z)+1.77
  if(entryCones.some(p=>near(p,.19)))return y<ground(x,z)+.99
  if(u< -24 && v<18 && pines.some(([a,b])=>near([a,b],.21)) && y<ground(x,z)+4)return true
  return runs.some(({a,b,x,z,sq})=>{
    const f=Math.max(0,Math.min(1,((u-a)*x+(v-b)*z)/sq))
    return Math.hypot(u-a-f*x,v-b-f*z)<r+.046
  }) && y<ground(x,z)+1.23
}

// qymprrZlqrZtPM_12nbFnQ, September 2026. The guard booth stands between
// the zebra and the steps. The rails follow the outside of the road bend.
export const groveCurb:GatePoint[]=[entryPoint(-12,4.18),entryPoint(3.3,4.18),[36.23,17.45],[41,19.05],[45,19.55],[78,19.55]]
export const groveWalk:GatePoint[]=[entryPoint(-12,5.85),entryPoint(3.3,5.85),[37,15.92],[41.3,17.42],[45,17.87],[78,17.87]]
export const groveRails:GatePoint[][]=[
  [entryPoint(-11.8,4.36),entryPoint(-1.9,4.36)],
  [entryPoint(1.9,4.36),entryPoint(3.3,4.36),[36.31,17.26],[41,18.86],[45,19.36],[77,19.36]],
]
export const groveView=[...campusWorld(29,16),Math.PI-79.32*Math.PI/180] as const
export const groveLamps:GatePoint[]=[entryPoint(2.93,7.91),[43,15.7],[60,15.72]]
export const booth=entryPoint(.55,8.78)
export const groveAxis=5.4
export const grovePoint=(t:number,side=0)=>entryPoint(groveAxis+side,t)
export const groveLevel=.324
export const groveStairs=[8,8.52,9.04,9.56,10.08,10.6,17,17.52,18.04,18.56,19.08,19.6]
export const groveRise=(t:number)=>.118*groveStairs.reduce((n,edge)=>t+1e-6<edge?n:n+(edge<17?1:-1),0)
// Continue the mapped Tiger Trail past the east end of the gate wall.
export const tigerTrail:GatePoint[]=[[26.1,1.9],[31.3,-1],[37.3,-5.3],[44.1,-8.6],[58.4,-7.8],[67.6,-7.6],[73,-9.8],[86.4,-9.1],[94.4,-5.7],[114.2,-9.7],[132.1,-10.7],[146.6,-8.2]]
export const groveLink:GatePoint[]=[grovePoint(23),[54,-3],[58.4,-7.8]]
export const groveRoute:GatePoint[]=[[66,17.87],...groveWalk.slice(2,5).reverse(),entryPoint(6.45,5.78),entryPoint(5.78,6.12),grovePoint(6.85),grovePoint(8),...groveLink,...tigerTrail.slice(5)]
export const grovePaths=[groveWalk,tigerTrail,groveLink,[grovePoint(6),grovePoint(23)]] as const

export function lineDistance(path:readonly GatePoint[],u:number,v:number) {
  let distance=Infinity
  for(let i=1;i<path.length;i++){
    const [a,b]=path[i-1],dx=path[i][0]-a,dz=path[i][1]-b
    const f=Math.max(0,Math.min(1,((u-a)*dx+(v-b)*dz)/(dx*dx+dz*dz)))
    distance=Math.min(distance,Math.hypot(u-a-f*dx,v-b-f*dz))
  }
  return distance
}

export const grovePines:GatePoint[]=[]
for(let i=0;i<11;i++)for(let j=0;j<5;j++){
  const u=31+i*4.56+1.35*Math.sin(i*5+j),v=-4.9+j*4.86+1.24*Math.cos(j*4+i)
  if(v>u-22 || Math.hypot(u-booth[0],v-booth[1])<3 || grovePaths.some(path=>lineDistance(path,u,v)<2.55))continue
  grovePines.push([u,v])
}

function groveLocal(u:number,v:number) {
  return [(u-26.74)*du+(v-13.81)*dv,(u-26.74)*dv-(v-13.81)*du]
}

export function groveLift(u:number,v:number) {
  if(u<21 || u>148 || v< -13 || v>20)return
  const [s,t]=groveLocal(u,v)
  if(Math.abs(s-groveAxis)<1.56 && t>=8-1e-6 && t<=23)return groveLevel+groveRise(t)
  if(lineDistance(groveWalk,u,v)<=1.68 || lineDistance(tigerTrail,u,v)<=1.68 ||
    lineDistance(groveLink,u,v)<=1.68 || (Math.abs(s-groveAxis)<1.56 && t>=6 && t<8))return groveLevel
}

export function groveBlocks(u:number,v:number,h:number,r:number){
  if(u<21-r || u>79+r || v< -7-r || v>20+r || h>10)return false
  const [s,t]=groveLocal(u,v)
  if(h<4.47 && groveLamps.some(([a,b])=>Math.hypot(a-u,b-v)<r+.07))return true
  if(h<3.1 && Math.abs(s-.55)<1.21+r && Math.abs(t-8.78)<.91+r)return true
  if(h<1.31 && groveRails.some(path=>lineDistance(path,u,v)<.05+r))return true
  if(h<1.22 && Math.abs(Math.abs(s-groveAxis)-1.53)<r+.10 && t>7.98-r && t<19.6+r)return true
  return grovePines.some(([a,b])=>Math.hypot(a-u,b-v)<.25+r)
}
