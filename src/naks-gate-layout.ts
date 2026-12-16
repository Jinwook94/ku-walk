import type { ShopFront, ShopPlan } from './naks-shop-layout'

export const gateBuilding='더게이트'
export const gateEastAxis=[.45,-.893] as const
export const gateNorthAxis=[-.894,-.447] as const
export const gateGarage={left:.048,right:.438,floor:.08,height:2.68,depth:9.05}
export const gateRealty={
  left:.465,right:.957,doorLeft:.528,doorRight:.608,floor:.52,soffit:2.72,depth:5.16,
  window:{left:.657,right:.873},
  desks:[{left:.50,right:.638,near:3.52,far:4.14},{left:.785,right:.931,near:3.75,far:4.46}],
  table:{left:.717,right:.872,near:1.55,far:2.25},
  landing:{depth:.14,run:.36,rise:.073},
} as const

export const gateSoba={
  left:.53,right:.967,doorLeft:.608,doorRight:.693,floor:1.93,soffit:4.54,depth:4.36,
  landing:{depth:.18,tread:.252,riser:.12,steps:3},
  bar:{left:.762,right:.947,near:.69,far:3.91},
} as const

export const gateWhite={
  left:.214,right:.487,doorLeft:.247,doorRight:.326,floor:2.78,soffit:4.97,depth:4.24,
  landing:{depth:.44,tread:.252,riser:.169,steps:5},
  washerBank:{left:.398,right:.476,near:.68,far:3.99},
  foldingTable:{left:.226,right:.326,near:2.53,far:3.12},
} as const

export const gateEastPlan:ShopPlan={
  ...gateRealty,streetHeading:gateEastAxis,minimumFrontWidth:12,recesses:[gateGarage],
  obstacles:[...gateRealty.desks,gateRealty.table],
}

export const gateNorthPlan:ShopPlan={
  ...gateWhite,streetHeading:gateNorthAxis,minimumFrontWidth:12,obstacles:[gateWhite.washerBank,gateWhite.foldingTable],
  adjacent:{...gateSoba,obstacles:[gateSoba.bar]},
}

export const gateLunaEntry={left:.045,right:.194,near:-.59,far:2.34,floor:1.57,tread:.26,riser:.155,steps:9}
export const gateLunaFloor=gateLunaEntry.floor+gateLunaEntry.riser*gateLunaEntry.steps
export const gateLunaCeiling=5.83
export const gateLunaLanding={left:.045,right:.194,near:2.34,far:4.65}
export const gateLunaDoor={left:.066,right:.164,near:4.54,far:4.82}
export const gateLunaRoom={left:.036,right:.756,near:4.65,far:13.76}
export const gateLunaShelves=[
  {left:.066,right:.128,near:6.19,far:12.78},
  {left:.655,right:.727,near:6.02,far:13.32},
  {left:.274,right:.336,near:6.41,far:9.68},
  {left:.274,right:.336,near:10.52,far:12.68},
  {left:.477,right:.534,near:6.72,far:11.66},
  {left:.155,right:.539,near:13.01,far:13.51},
]
const gateLunaZones=[gateLunaEntry,gateLunaLanding,gateLunaRoom]

function local(front:ShopFront,x:number,z:number):[number,number] {
  const dx=x-front.x,dz=z-front.z
  return [(dx*front.ax+dz*front.az)/front.width,dx*front.az-dz*front.ax]
}

function lunaLevel(u:number,d:number) {
  const area=gateLunaZones.find(a=>u>=a.left&&u<=a.right&&d>=a.near&&d<=a.far)
  if (!area) return
  if (area!==gateLunaEntry) return gateLunaFloor
  const step=Math.max(0,Math.min(gateLunaEntry.steps,Math.floor(d/gateLunaEntry.tread)+1))
  return gateLunaEntry.floor+gateLunaEntry.riser*step
}

export function gateLunaHeight(front:ShopFront,x:number,z:number,previous:number) {
  const level=lunaLevel(...local(front,x,z))
  if (level!==undefined && Math.abs(previous-front.base-level)<.64) return front.base+level
}

export function gateLunaPassage(front:ShopFront,x:number,z:number,y:number,radius:number,headroom:number) {
  const [u,d]=local(front,x,z)
  const level=lunaLevel(u,d)
  const across=radius/front.width
  if (level===undefined||Math.abs(y-front.base-level)>.11||level+headroom>=gateLunaCeiling) return false
  for(const [left,depth] of [[u-across,d],[u+across,d],[u,d-radius],[u,d+radius]]){
    const floor=lunaLevel(left,depth)
    if (floor===undefined||Math.abs(level-floor)>.41) return false
  }
  if (d+radius>gateLunaDoor.near&&d-radius<gateLunaDoor.far&&
      (u-across<gateLunaDoor.left||u+across>gateLunaDoor.right)) return false
  return !gateLunaShelves.some(s=>u+across>s.left&&u-across<s.right&&d+radius>s.near&&d-radius<s.far)
}
