import type { ShopFront } from './naks-shop-layout'

// Along the west wall, measured from the arterial corner, and outward into
// the alley. The takeaway counter serves the shallow enclosed customer bay.
export const snackShop = {
  near:2.24, far:6.10, back:-1.20, front:1.03,
  doorIn:.22, doorOut:.98, floor:.55, roof:2.83,
  counter:{near:2.40,far:5.98,back:-.23,front:.20},
  seats:{near:2.57,far:3.58,back:1.08,front:1.45},
} as const

function snackLocal(front:ShopFront,x:number,z:number) {
  const dx=x-front.x,dz=z-front.z
  return [dx*front.az-dz*front.ax,-dx*front.ax-dz*front.az]
}

export function snackFloor(front:ShopFront,x:number,z:number,previous:number) {
  const [d,out]=snackLocal(front,x,z)
  const s=snackShop,level=front.base+s.floor
  if(d>=s.near&&d<=s.far+.12&&out>=s.back&&out<=s.front&&Math.abs(previous-level)<.53) return level
}

export function snackWallPassage(front:ShopFront,x:number,z:number,y:number,radius:number,headroom:number) {
  const [d,out]=snackLocal(front,x,z),s=snackShop
  return d-radius>s.near && d+radius<s.far && out-radius>s.back &&
    out+radius<s.counter.front && y>=front.base+s.floor-.18 && y+headroom<front.base+s.roof
}

export function snackObstructs(front:ShopFront,x:number,z:number,y:number,radius:number,headroom:number) {
  const relative=y-front.base,s=snackShop
  if(relative>=s.roof||relative+headroom<s.floor-.23) return false
  const [d,out]=snackLocal(front,x,z)
  const touches=(near:number,far:number,back:number,outer:number)=>
    d+radius>near&&d-radius<far&&out+radius>back&&out-radius<outer
  if(touches(s.seats.near,s.seats.far,s.seats.back,s.seats.front)&&relative<s.floor+.80)return true
  if(touches(s.counter.near,s.counter.far,s.counter.back,s.counter.front)&&relative<s.floor+1.08)return true
  return touches(s.near,s.far,s.front-.045,s.front+.034) ||
    touches(s.near-.025,s.near+.045,0,s.front) ||
    touches(s.far-.025,s.far+.028,0,s.doorIn) ||
    touches(s.far-.025,s.far+.028,s.doorOut,s.front)
}
