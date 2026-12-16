import {hillBlocks} from './chamsari-hill'
type Point=[number,number]
export const hub:Point=[-506.7,677.8]
// Positive distance runs out from the medallion. Positive u is to the
// right of a pedestrian facing the junction on each approach.
function approach(dx:number,dz:number,origin=hub){
  const length=Math.hypot(dx,dz),x=dx/length,z=dz/length
  return (u:number,d:number):Point=>[origin[0]+d*x+u*z,origin[1]+d*z-u*x]
}
export const fromAnam=approach(23.2,16.5)
export const fromNorth=approach(7.5,-17)
export const fromWest=approach(-22.1,.8)

const bend=fromNorth(0,21.82)
const fork:Point=[-491.9,637.1]
const spur:Point=[-486.3,639.1]
export const toFork=approach(fork[0]-bend[0],fork[1]-bend[1],bend)
export const forkLength=Math.hypot(fork[0]-bend[0],fork[1]-bend[1])
export const toGrill=approach(3.5,-15,fork)
export const toSpur=approach(5.6,2,fork)
export const serviceLane=approach(27.7,20.1,spur)
export const grillBoard=toGrill(-3.22,4.07)
export const lanePosts=[10.72,12.02,13.32].map(d=>serviceLane(2.972,d))

export const rails=[21.312,24.626,27.712]
export const railU=-2.309
export const posts=[fromWest(4.325,6.45),fromWest(4.122,13.959),fromAnam(-3.447,24.138)]
export function pavingBlocks(x:number,z:number,r:number,ground=Infinity){
  if(hillBlocks(x,z,r))return true
  if(ground>=23.1&&x> -478-r&&x< -451+r&&z>626-r&&z<653+r&&lot49Blocks(x,z,r))return true
  if(z>630-r&&z<648+r&&x> -490-r&&x< -471+r){
    if(Math.hypot(x-grillBoard[0],z-grillBoard[1])<r+.389)return true
    if(lanePosts.some(([a,b])=>Math.hypot(a-x,b-z)<r+.098))return true
  }
  if(x< -522-r||x> -480+r||z<675-r||z>699+r)return false
  if(posts.some(([a,b])=>Math.hypot(a-x,b-z)<r+.155))return true
  const [a,b]=fromAnam(1,0)
  const dx=a-hub[0],dz=b-hub[1],u=(x-hub[0])*dx+(z-hub[1])*dz
  if(Math.abs(u-railU)>r+.059)return false
  const d=(z-hub[1])*dx-(x-hub[0])*dz
  return rails.some(t=>Math.abs(d-t)<r+.787)
}

// The lot behind 49 is perpendicular to the service lane. u runs into the lot.
export const lot49Cars=([
  [8.01,11.921,1,'carnival','#f2ead3'],
  [4.812,23.501,-1,'avante','#4e5259'],
  [15.962,23.501,-1,'avante','#cd3031'],
  [18.747,23.501,-1,'sonata-the-edge','#e6e6e0']
] as const).map(([u,d,sign,model,paint])=>{
  const [x,z]=serviceLane(u,d),[a,b]=serviceLane(u,d+sign)
  return {x,z,u,d,angle:Math.atan2(a-x,b-z),model,paint}
})
export const lot49Stops=[4.812,7.6,10.387,13.174,15.962,18.747]
const [sx,sz]=serviceLane(0,0),[sx1,sz1]=serviceLane(0,1)
function lot49Blocks(x:number,z:number,r:number){
  const u=(x-sx)*(sz1-sz)-(z-sz)*(sx1-sx),d=(x-sx)*(sx1-sx)+(z-sz)*(sz1-sz)
  if(u<2.99-r||u>21.64+r||d<9-r||d>26.66+r)return false
  if(lot49Cars.some(c=>Math.abs(c.u-u)<r+.975&&Math.abs(c.d-d)<r+(c.model==='carnival'?2.58:2.42)))return true
  if(d>25.93-r&&u>3.226-r||u>21.34-r&&d<26.23+r)return true
  if(Math.abs(u-3.515)<r+.116&&d>14.362-r&&d<20.362+r)return true
  if(Math.abs(u-3.515)<r+.261&&Math.abs(d-20.363)<r+.275)return true
  return Math.abs(d-25.226)<r+.089&&lot49Stops.some(t=>Math.abs(u-t)<r+.834)
}
