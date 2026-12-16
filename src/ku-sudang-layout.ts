type Terrain = (x:number,z:number)=>number

export const sudangName='수당삼양패컬티하우스'
const origin=[-446.1,72.9] as const
export const sudangWidth=Math.hypot(32.9,28.5)
export const sudangAlong=[32.9/sudangWidth,28.5/sudangWidth] as const
export const sudangOut=[sudangAlong[1],-sudangAlong[0]] as const

export const sudangTerrace={left:.15,right:43.48,front:31.45}
export const sudangBridge={left:20.05,right:24.93,start:31.45,end:50.60,landing:52.10}
export const sudangDoor={center:22.49,width:3.82,threshold:.145}
export const songrimLeaf=sudangDoor.width/4
export const songrimHinge=sudangDoor.center-songrimLeaf
export const songrimRoom={left:7.02,right:34.82,back:-11.16,ceiling:2.98}
export const songrimTables=[
  [9.25,-2.55],[13.02,-2.55],[16.74,-2.57],[27.56,-2.58],[31.94,-2.58],
  [9.3,-6.06],[13.24,-6.21],[17.03,-6.18],[24.89,-6.19],[29.04,-6.13],[32.73,-6.15],
  [10.91,-9.1],[15.06,-9.06],[27.0,-9.11],[31.42,-9.05],
] as const
export const songrimPiers=[
  [11.16,-.26,.44,.42],[18.45,-.25,.44,.41],[25.71,-.25,.42,.43],[30.11,-.25,.43,.42],
  [11.12,-5.0,.38,.37],[33.64,-5.02,.35,.40],
] as const
export const sudangCrown=9.48
export const sudangLowerPath={left:43.62,right:48.66,back:1,front:31.42,lift:.191}
export const sudangBollards=Array.from({length:15},(_,i)=>[47.43,4.10+i*1.44] as const)

export const sudangTables=[
  [4.2,7.1],[7.5,9.2],[11.27,11.65],[7.34,16.72],[15.30,22.60],
  [28.3,8.23],[33.55,8.85],[29.88,16.67],[37.3,15.7],[38.84,22.62],[31.67,24.93],
] as const

export function sudangPoint(u:number,d:number):[number,number] {
  return [origin[0]+sudangAlong[0]*u+sudangOut[0]*d,origin[1]+sudangAlong[1]*u+sudangOut[1]*d]
}

export function sudangLocal(x:number,z:number):[number,number] {
  const dx=x-origin[0],dz=z-origin[1]
  return [dx*sudangAlong[0]+dz*sudangAlong[1],dx*sudangOut[0]+dz*sudangOut[1]]
}

export function sudangDeck(terrain:Terrain) {
  return terrain(...sudangPoint(sudangDoor.center,sudangBridge.landing))+.085
}

export function sudangBridgeGrade(d:number,terrain:Terrain) {
  const deck=sudangDeck(terrain)
  if(d<=sudangBridge.end) return deck
  const t=Math.min(1,(d-sudangBridge.end)/(sudangBridge.landing-sudangBridge.end))
  return deck-.085*t
}

export function sudangDeckHeight(x:number,z:number,previous:number,terrain:Terrain) {
  const [u,d]=sudangLocal(x,z), bridge=sudangBridge, terrace=sudangTerrace
  const onBridge=d>=bridge.start-.0001 && d<=bridge.landing+.0001 && u>=bridge.left && u<=bridge.right
  const onTerrace=d>=-.002 && d<terrace.front && u>=terrace.left && u<=terrace.right
  if(!onTerrace && !onBridge) return
  const deck=sudangBridgeGrade(d,terrain)
  if(Math.abs(previous-deck)>1.04) return
  return onTerrace && d<=1.94 && Math.abs(u-sudangDoor.center)<=1.6 ? deck+sudangDoor.threshold*(1-d/1.94) : deck
}

export function songrimFloor(terrain:Terrain) {
  return sudangDeck(terrain)+sudangDoor.threshold
}

function songrimNearHall(x:number,z:number) {
  return x>=-450 && x<=-414 && z>=72 && z<=108
}

export function songrimSurface(x:number,z:number,previous:number,terrain:Terrain) {
  if(!songrimNearHall(x,z)) return
  const [u,d]=sudangLocal(x,z)
  const room=songrimRoom
  if(d>0 || d<room.back || u<room.left || u>room.right) return
  const floor=songrimFloor(terrain)
  if(Math.abs(previous-floor)<=.75) return floor
}

export function songrimAccess(x:number,z:number,ground:number,radius:number,headroom:number,terrain:Terrain) {
  if(!songrimNearHall(x,z)) return false
  const [u,d]=sudangLocal(x,z)
  const room=songrimRoom,floor=songrimFloor(terrain)
  if(ground>floor+.24 || ground<floor-.19 || ground+headroom>=floor+2.55) return false
  if(u-radius<room.left || u+radius>room.right || d-radius<room.back || d>.38) return false

  // Only the right-hand opening is clear. The open leaf is folded into the room beside it.
  const door=sudangDoor.center
  const atGlass=d+radius>-.085
  if(atGlass && (u-radius<=songrimHinge+.035 || u+radius>=door-.029)) return false
  if(d> -songrimLeaf-radius && u-radius<songrimHinge+.098 && u+radius>songrimHinge-.03 && d<radius) return false
  if(songrimPiers.some(([a,b,w,h])=>Math.abs(u-a)<w*.5+radius && Math.abs(d-b)<h*.5+radius)) return false
  return !songrimTables.some(([a,b])=>Math.hypot(u-a,d-b)<1.29+radius)
}

export function sudangObstacles(x:number,z:number,ground:number,radius:number,terrain:Terrain) {
  if(x< -453-radius || x> -386+radius || z<31-radius || z>106+radius) return false
  const [u,d]=sudangLocal(x,z),t=sudangTerrace,b=sudangBridge
  if(u>=47.37-radius && u<=47.49+radius && d>=3.9-radius && d<=24.5+radius &&
    ground<terrain(x,z)+.83 && sudangBollards.some(([a,f])=>Math.hypot(a-u,f-d)<.054+radius)) return true
  if(d< -radius || d>b.landing+radius || u<t.left-radius || u>t.right+radius) return false
  const level=sudangDeck(terrain)
  const overCourt=d<t.front+radius && ground<level-.25 && ground>level-6.65
  if(overCourt) return true
  if(ground<level-.34 || ground>level+1.17) return false
  if(d>t.front-radius && (u<b.left+radius || u>b.right-radius)) return d<t.front+radius ||
    Math.abs(u-b.left)<.07+radius || Math.abs(u-b.right)<.07+radius
  if(d<t.front && (Math.abs(u-t.left)<.07+radius || Math.abs(u-t.right)<.07+radius)) return true
  return sudangTables.some(([a,f])=>Math.hypot(a-u,f-d)<.47+radius)
}

export function sudangLowerHeight(x:number,z:number,terrain:Terrain) {
  const p=sudangLowerPath
  if(x< -417 || x> -388 || z<74 || z>107) return
  const [u,d]=sudangLocal(x,z)
  if(u>=p.left && u<=p.right && d>=p.back && d<=p.front) return terrain(x,z)+p.lift
}

export function sudangDeckClearsTrees(x:number,z:number) {
  if(x< -447 || x> -392 || z<33 || z>103) return false
  const [u,d]=sudangLocal(x,z)
  const t=sudangTerrace,b=sudangBridge
  return d>=-.12 && (d<=t.front+.44 && u>=t.left-.43 && u<=t.right+.43 ||
    d<=b.landing+.35 && u>=b.left-.45 && u<=b.right+.45)
}

export function sudangTennisOpening() {
  const {left,right,front}=sudangTerrace
  const points=[sudangPoint(left+.07,.02),sudangPoint(left+.07,front-.03),
    sudangPoint(right-.07,front-.03),sudangPoint(right-.07,.02)]
  const xs=points.map(([x])=>x),zs=points.map(([,z])=>z)
  const bounds:[number,number,number,number]=[Math.min(...xs),Math.min(...zs),Math.max(...xs),Math.max(...zs)]
  const planes=points.map(([x,z],i):[number,number,number]=>{
    const [a,b]=points[(i+1)%points.length]
    const nx=z-b,nz=a-x
    return [nx,nz,nx*x+nz*z]
  })
  return {bounds,planes}
}

export function sudangView(u:number,d:number,toU:number,toD:number) {
  const [x,z]=sudangPoint(u,d),[a,b]=sudangPoint(toU,toD)
  return [x,z,Math.atan2(a-x,b-z)] as const
}
