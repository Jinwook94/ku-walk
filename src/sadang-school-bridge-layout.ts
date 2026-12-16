// Seoul's facility register gives a 33 m span, 4 m deck and 4.5 m clearance.
// The plan places the paired stair flights parallel to the arterial.
const north=[941.5,81.6] as const
const tx=.238,tz=Math.sqrt(1-tx*tx)
export const schoolBridgeSpan=33
export const schoolBridgeHalfWidth=2
export const schoolBridgeGirder=.68
export const schoolBridgeStairHalf=.93
export const schoolBridgeStairEnd=13.5
export const schoolBridgeLandings=[-.88,schoolBridgeSpan+.88] as const
export const schoolBridgeSteps=29

export function schoolBridgePoint(u:number,v:number):[number,number] {
  return [north[0]+tz*u+tx*v,north[1]-tx*u+tz*v]
}

function schoolBridgeLocal(x:number,z:number) {
  const dx=x-north[0],dz=z-north[1]
  return [tz*dx-tx*dz,tx*dx+tz*dz]
}

export const schoolBridgePiers: readonly (readonly [number,number,number])[]=[
  [0,1.17,.43],[0,schoolBridgeSpan-1.17,.43],
  ...schoolBridgeLandings.flatMap(v=>[-7.28,7.28].map(u=>[u,v,.24] as const)),
]

export function schoolBridgeLevel(atGround:(x:number,z:number)=>number) {
  const samples:number[]=[]
  for(const v of [6,12,18,24,27]) {
    samples.push(atGround(...schoolBridgePoint(-schoolBridgeHalfWidth,v)))
  }
  return Math.max(...samples)+.175+4.5+schoolBridgeGirder
}

export function schoolBridgeTread(u:number,deck:number,bottom:number) {
  const progress=(schoolBridgeStairEnd-Math.abs(u))/(schoolBridgeStairEnd-schoolBridgeHalfWidth)
  return bottom+(deck-bottom)*Math.min(schoolBridgeSteps,Math.max(0,Math.ceil(progress*schoolBridgeSteps)))/schoolBridgeSteps
}

export function schoolBridgeStairPierTop(u:number,deck:number,bottom:number) {
  return bottom+(deck-bottom)*(schoolBridgeStairEnd-Math.abs(u))/(schoolBridgeStairEnd-schoolBridgeHalfWidth)-.24
}

export function schoolBridgeFoot(v:number,side:number,atGround:(x:number,z:number)=>number) {
  return atGround(...schoolBridgePoint(schoolBridgeStairEnd*side,v))
}

export function schoolBridgeSurface(
  x:number,z:number,previous:number,deck:number,atGround:(x:number,z:number)=>number,
) {
  if(x<925||x>966||z<74||z>122) return
  const [u,v]=schoolBridgeLocal(x,z)
  if(Math.abs(u)<=schoolBridgeHalfWidth && v>=schoolBridgeLandings[0]-schoolBridgeStairHalf &&
    v<=schoolBridgeLandings[1]+schoolBridgeStairHalf && Math.abs(previous-deck)<.82) return deck
  if(Math.abs(u)<schoolBridgeHalfWidth || Math.abs(u)>schoolBridgeStairEnd) return
  for(const landing of schoolBridgeLandings) {
    if(Math.abs(v-landing)>schoolBridgeStairHalf) continue
    const h=schoolBridgeTread(u,deck,schoolBridgeFoot(landing,Math.sign(u),atGround))
    if(Math.abs(previous-h)<.82) return h
  }
}

// North face of the planted median below the bridge.
export const schoolBridgeMedianRail=[
  [909,105.82],[930,101.27],[950,96.58],[967,92.69],
] as const

export function schoolBridgeMedianShrub(x:number,z:number,species:string) {
  return (species==='무궁화'||species==='라일락') &&
    x>907 && x<976 && Math.abs(z-(105.8-(x-909)*.233))<2.2
}

function medianRailBlocks(
  x:number,z:number,y:number,radius:number,headroom:number,atGround:(x:number,z:number)=>number,
) {
  for(let i=1;i<schoolBridgeMedianRail.length;i++){
    const [ax,az]=schoolBridgeMedianRail[i-1],[bx,bz]=schoolBridgeMedianRail[i]
    const dx=bx-ax,dz=bz-az
    const t=Math.max(0,Math.min(1,((x-ax)*dx+(z-az)*dz)/(dx*dx+dz*dz)))
    const px=ax+t*dx,pz=az+t*dz
    if(Math.hypot(px-x,pz-z)>radius+.051) continue
    const base=atGround(px,pz)+.29
    if(y<base+.78 && y+headroom>base+.03) return true
  }
  return false
}

export function schoolBridgeBlocks(
  x:number,z:number,y:number,radius:number,headroom:number,deck:number,atGround:(x:number,z:number)=>number,
) {
  if(x<908||x>968||z<73||z>123) return false
  if(medianRailBlocks(x,z,y,radius,headroom,atGround)) return true
  const [u,v]=schoolBridgeLocal(x,z)
  const width=schoolBridgeHalfWidth
  const reach=radius+.035
  if(v>=0 && v<=schoolBridgeSpan && Math.abs(Math.abs(u)-width)<reach && y>=deck-.23 && y<deck+1.02) return true
  if(Math.abs(u)<=width+radius && v>0 && v<schoolBridgeSpan && y<deck-.035 && y+headroom>deck-schoolBridgeGirder) return true
  for(const landing of schoolBridgeLandings){
    const distance=Math.abs(v-landing)
    const along=Math.abs(u)
    if(along<=width && Math.abs(v-landing-Math.sign(landing)*schoolBridgeStairHalf)<reach && y>=deck-.17 && y<deck+1.02) return true
    if(along<=width || along>=schoolBridgeStairEnd+radius || distance>schoolBridgeStairHalf+reach) continue
    const floor=schoolBridgeTread(u,deck,schoolBridgeFoot(landing,Math.sign(u),atGround))
    if(distance>=schoolBridgeStairHalf-reach && y>=floor-.24 && y<floor+1.10) return true
    if(y<floor-.045 && y+headroom>floor-.26) return true
  }
  return schoolBridgePiers.some(([px,pz,r])=>{
    if(Math.hypot(u-px,v-pz)>r+radius)return false
    const top=px===0?deck-schoolBridgeGirder:schoolBridgeStairPierTop(px,deck,schoolBridgeFoot(pz,Math.sign(px),atGround))
    return y<top
  })
}
