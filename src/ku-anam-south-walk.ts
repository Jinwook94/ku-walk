import { campusWorld } from './ku-campus-layout'

type XY=[number,number]
// Sections from the end of the existing curved gate bank. The corner at
// Jegi-ro has an uninterrupted fence but loses the wide planted verge.
const stations:[XY,XY][]=[
  [campusWorld(-32.52,-18.4),campusWorld(-30.15,-20.23)],
  [[-132.7,205.1],[-128.45,206.88]],
  [[-135.9,209.8],[-131.91,212.94]],
  [[-156.4,234.95],[-152.11,238.43]],
  [[-184.2,268.97],[-179.87,272.54]],
  [[-193.8,280.7],[-189.74,284.02]],
  [[-204.1,293.32],[-200.95,295.92]],
  [[-234.17,329.9],[-231.07,332.49]],
  [[-247.3,343.82],[-244.44,346.77]],
  [[-250.9,347.48],[-247.9,350.69]],
  [[-254.35,350.26],[-251.6,353.74]],
  [[-260.7,354.06],[-259.21,358.93]],
  [[-273.5,354.72],[-273.27,359.49]],
  [[-276.35,354.84],[-276.18,359.62]],
]

export const southBank=stations.map(([bank])=>bank)
export const southWalk=stations.slice(1).map(([[x,z],[a,b]],i)=>{
  const [[px,pz],[pa,pb]]=stations[i]
  const at=(t:number,f:number):XY=>{
    const u=px+t*(x-px),v=pz+t*(z-pz)
    return [u+f*(pa+t*(a-pa)-u),v+f*(pb+t*(b-pb)-v)]
  }
  const edges=[[px,pz],[x,z],[a,b],[pa,pb]].map(([u,v],j,list)=>{
    const [w,h]=list[(j+1)%4]
    return [v-h,w-u,u*h-v*w]
  })
  const length=Math.hypot(x-px,z-pz)
  return {at,length,edges,planted:i>=2 && i<=5,landing:i===9}
})
export function southWalkLift(x:number,z:number){
  if(x< -277 || x> -128 || z<199 || z>360)return
  for(const {edges,landing} of southWalk){
    if(edges.every(([a,b,c])=>a*x+b*z+c<=.00001))return landing?.155:.229
  }
}
export const southLights=[[1,.49],[3,.31],[4,.52],[6,.86],[7,.46],[8,.34],[11,.71]].map(([i,t])=>{
  const {at}=southWalk[i]
  const [x,z]=at(t,.85),[a,b]=at(t,0),len=Math.hypot(x-a,z-b)
  return {x,z,dx:(x-a)/len,dz:(z-b)/len,numberPlate:undefined}
})
export const southCanopy=southWalk.flatMap(({at,length},i)=>
  Array.from({length:Math.floor(length/5.3)},(_,j)=>{
    const t=(j+.45)/Math.floor(length/5.3)
    const [x,z]=at(t,-.67-.32*Math.sin(2.2*j+i))
    return [x,z,9.6+2.3*Math.sin(i+4.1*j),(j+i)%3?'소나무':''] as const
  }))

// Retain the surveyed tree spacing along the street, projecting each trunk
// perpendicular to the bank onto the planting strip, outside the walking line.
export function southWalkTree(p:import('./geo').Point):import('./geo').Point{
  const [kind,x,z]=p
  if(kind===4 && x===-278 && z===357)return [kind,-280.37,359.02,p[3]]
  if(kind!==4 || x< -277 || x> -134 || z<206 || z>360)return p
  for(const {at,edges} of southWalk){
    if(!edges.every(([a,b,c])=>a*x+b*z+c<=.001))continue
    const [a,b]=at(0,.81),[c,d]=at(1,.81)
    const t=((x-a)*(c-a)+(z-b)*(d-b))/((c-a)**2+(d-b)**2)
    const [u,v]=at(Math.min(1,Math.max(0,t)),.81)
    const tree:typeof p=[...p]
    tree[1]=u
    tree[2]=v
    return tree
  }
  return p
}

// Short entrance beside 117. The DEM has no step here, so the upper
// landing must return gradually to the path behind the shops.
export const sideGate={x:-277.87,z:355.86,base:25.12,run:.34,rise:.157,count:7,landing:3.79,end:9.14}
export function sideGateLevel(d:number){
  const {base,run,rise,count,landing,end}=sideGate
  const step=Math.min(count,Math.max(0,Math.floor(d/run)+1))
  return base+step*rise-Math.max(0,d-landing)/(end-landing)*(count*rise+.15)
}
export function sideGateFloor(x:number,z:number){
  const u=x-sideGate.x,d=sideGate.z-z
  if(u< -3.43 || u>1.66 || d< -4.06 || d>sideGate.end)return
  if(d<0)return sideGate.base
  if(Math.abs(u)<=1.24)return sideGateLevel(d)
}
export function sideGateBlocks(x:number,z:number,r:number){
  const u=x-sideGate.x,d=sideGate.z-z
  if(d< -4.28-r || d>sideGate.end+r || u< -3.5-r || u>1.85+r)return false
  if(d< -3.9+r)return true
  if(d< -r)return false
  if(d<3.56+r && Math.abs(u)>1.19-r)return true
  return d<sideGate.end && Math.abs(Math.abs(u)-1.27)<.11+r
}
