type Ground = (x:number,z:number)=>number

export const exchangeName='구)교환실'
export const printWorksName='구)인쇄실'
const exchangeOrigin=[-312.6,30.9] as const
export const exchangeWidth=Math.hypot(10.7,12.2)
export const exchangeDepth=Math.hypot(9,7.8)
export const exchangeAlong=[10.7/exchangeWidth,-12.2/exchangeWidth] as const
export const exchangeOut=[-exchangeAlong[1],exchangeAlong[0]] as const

export const squirrelStairs={left:-6.58,right:-4.04,foot:1.13,top:-7.38,end:-10.18,count:17}
export const squirrelWoodland=[
  [-12.3,-9.68,7.0],[-11.25,-13.88,8.6],[-15.62,-11.40,9.4],
  [-18.1,-13.66,8.1],[-7.83,-17.83,9.2],[-3.83,-15.12,7.5],
  [-.09,-18.66,8.4],[-20.23,-16.02,8.0],
] as const
export const squirrelBench={left:-3.20,right:-.57,back:-.86,front:-.25}
export const printWorksCorner=[-327.7,53.3] as const
export const printWorksFootprintStart=[-333.8,48.8] as const
export const printWorksWidth=Math.hypot(6.7,9.1)
export const printWorksDepth=Math.hypot(6.1,4.5)
export const printWorksAlong=[6.7/printWorksWidth,-9.1/printWorksWidth] as const
export const printWorksOut=[-printWorksAlong[1],printWorksAlong[0]] as const

export function exchangePoint(u:number,d:number):[number,number] {
  return [exchangeOrigin[0]+u*exchangeAlong[0]+d*exchangeOut[0],exchangeOrigin[1]+u*exchangeAlong[1]+d*exchangeOut[1]]
}

export function printWorksPoint(u:number,d:number):[number,number] {
  return [printWorksCorner[0]+u*printWorksAlong[0]+d*printWorksOut[0],printWorksCorner[1]+u*printWorksAlong[1]+d*printWorksOut[1]]
}

export function exchangeFloor(terrain:Ground) {
  return terrain(...exchangePoint(exchangeWidth*.5,0))+.04
}

function exchangeLocal(x:number,z:number) {
  const dx=x-exchangeOrigin[0],dz=z-exchangeOrigin[1]
  return [dx*exchangeAlong[0]+dz*exchangeAlong[1],dx*exchangeOut[0]+dz*exchangeOut[1]]
}

export function squirrelTreads(terrain:Ground) {
  const s=squirrelStairs,u=(s.left+s.right)*.5
  const low=terrain(...exchangePoint(u,s.foot))+.078
  const high=terrain(...exchangePoint(u,s.end))+.045
  const step=(s.foot-s.top)/s.count
  return {low,high,step,rise:(high-low)/s.count}
}

export function squirrelStairHeight(x:number,z:number,terrain:Ground) {
  if(x< -329 || x> -310 || z< 23 || z> 38) return
  const [u,d]=exchangeLocal(x,z),s=squirrelStairs
  if(u<s.left || u>s.right || d>s.foot || d<s.end) return
  const t=squirrelTreads(terrain)
  if(d<=s.top) return t.high
  return t.low+t.rise*(Math.floor((s.foot-d)/t.step)+1)
}

export function squirrelStairBlocks(x:number,z:number,ground:number,radius:number,terrain:Ground) {
  if(x< -329-radius || x> -309+radius || z< 23-radius || z> 40+radius) return false
  const [u,d]=exchangeLocal(x,z),s=squirrelStairs,k=squirrelBench
  if(u+radius>=k.left && u-radius<=k.right && d+radius>=k.back && d-radius<=k.front &&
    ground<terrain(x,z)+.98) return true
  if(d>s.foot+radius || d<s.end-radius) return false
  if(Math.abs(u-s.left)>.081+radius && Math.abs(u-s.right)>.081+radius) return false
  const {low,high}=squirrelTreads(terrain)
  const height=low+(high-low)*Math.min(1,(s.foot-d)/(s.foot-s.top))
  return ground<height+.98
}

function stairOpening() {
  const {left,right,foot,end}=squirrelStairs
  const points=[exchangePoint(left,foot),exchangePoint(right,foot),exchangePoint(right,end),exchangePoint(left,end)]
  const xs=points.map(([x])=>x),zs=points.map(([,z])=>z)
  const bounds:[number,number,number,number]=[Math.min(...xs),Math.min(...zs),Math.max(...xs),Math.max(...zs)]
  const planes=points.map(([x,z],i):[number,number,number]=>{
    const [a,b]=points[(i+1)%points.length],nx=b-z,nz=x-a
    return [nx,nz,nx*x+nz*z]
  })
  return {bounds,planes}
}

export const squirrelStairOpening=stairOpening()

export function exchangeView(u:number,d:number,toU:number,toD:number) {
  const [x,z]=exchangePoint(u,d),[a,b]=exchangePoint(toU,toD)
  return [x,z,Math.atan2(a-x,b-z)] as const
}

export function printWorksView(u:number,d:number,toU:number,toD:number) {
  const [x,z]=printWorksPoint(u,d),[a,b]=printWorksPoint(toU,toD)
  return [x,z,Math.atan2(a-x,b-z)] as const
}
