import { cjFrontage, cjFrontagePoint } from './ku-cj-north'

type Fixture={u:number;d:number;h:number;r:number}

const gateNorth={u:-3.7,d:-4.48,h:10.85,r:.149}
const gateSouth={u:-10.0,d:3.68,h:10.44,r:.158}
const lawPole={u:11.10,d:3.59,h:10.39,r:.167}
const hillPole={u:41.68,d:-4.47,h:10.54,r:.154}

export const cjUtilityPoles=[gateNorth,gateSouth,lawPole,hillPole] as const
export const cjUtilitySpans=[[0,1,.48],[0,2,.43],[2,3,.51]] as const
export const cjComms={u:10.53,d:3.91,h:6.58,r:.067}
export const cjBusFlag={u:9.94,d:4.14,h:2.91,r:.088}
export const cjShuttleFlag={u:9.72,d:4.51,h:1.64,r:.17}
export const cjLampSites=[
  {u:12.36,d:3.53,h:5.79,r:.068},
  {u:32.69,d:3.52,h:5.56,r:.068},
] as const
export const cjHillGuard={near:-2.88,far:56.1,profile:-4.29,wRail:-3.91} as const
export const cjSpeedStencil={u:5.2,d:-1.65} as const

const fixtures:readonly Fixture[]=[...cjUtilityPoles,...cjLampSites,cjComms,cjBusFlag,cjShuttleFlag]

export function cjUtilityBlocks(x:number,z:number,y:number,radius:number,ground:(x:number,z:number)=>number) {
  if(x<-224-radius || x>-156+radius || z<-215-radius || z>-170+radius) return false
  if(fixtures.some(f=>{
    const [px,pz]=cjFrontagePoint(f.u,f.d)
    return Math.hypot(x-px,z-pz)<radius+f.r && y<ground(px,pz)+f.h+.22
  })) return true
  const a=x-cjFrontage.origin[0],b=z-cjFrontage.origin[1]
  const [dx,dz]=cjFrontage.tangent
  const u=dx*a+dz*b,d=dx*b-dz*a
  return u>cjHillGuard.near-radius && u<cjHillGuard.far+radius &&
    Math.abs(d-cjHillGuard.wRail)<radius+.125 && y<ground(...cjFrontagePoint(u,cjHillGuard.profile))+1.24
}

export const cjRoadTerrainBounds=[-231,-218,-148,-171] as const

export function cjUpperRoadTerrain(x:number,z:number,ground:(x:number,z:number)=>number) {
  const [left,north,right,south]=cjRoadTerrainBounds
  if(x<left || x>right || z<north || z>south) return
  const a=x-cjFrontage.origin[0],b=z-cjFrontage.origin[1]
  const [dx,dz]=cjFrontage.tangent
  const u=dx*a+dz*b,d=dx*b-dz*a
  const smooth=(n:number)=>{
    const t=Math.max(0,Math.min(1,n))
    return t*t*(3-2*t)
  }
  const blend=smooth((u+17)/13)*smooth((65-u)/9)*smooth((d+6.2)/1.55)*smooth((7.3-d)/2.3)
  if(blend<=0) return
  const old=ground(x,z)
  const center=ground(...cjFrontagePoint(u,0))
  return old+(center-.012*Math.abs(d)-old)*blend
}

export function cjRoadNorthEdgeAtX(x:number) {
  const [dx,dz]=cjFrontage.tangent
  return cjFrontage.origin[1]+(x-cjFrontage.origin[0])*dz/dx+(cjHillGuard.profile-.10)/dx
}

export const cjUtilityView=[-198.93,-191.22,.2793] as const
export const cjCrossingWireView=[-221.86,-183.05,1.32645] as const
const crest=cjFrontagePoint(30.6,.38), crestTarget=cjFrontagePoint(43.0,-4.52)
export const cjHillRailView=[...crest,Math.atan2(crestTarget[0]-crest[0],crestTarget[1]-crest[1])] as const
