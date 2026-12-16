import type { ShopFront } from './naks-shop-layout'

type Area = {left:number;right:number;near:number;far:number}

const rise=.173
export const minervaEntry = {left:-.30,right:.29,near:1.99,far:3.29,floor:.19,lintel:2.64}
export const minervaFirst = {left:.29,right:3.62,near:1.99,far:3.29,steps:10,tread:.333}
export const minervaLanding = {left:3.60,right:4.86,near:1.99,far:4.84}
export const minervaSecond = {left:.87,right:3.62,near:3.55,far:4.84,steps:11,tread:.25}
export const minervaHalfFloor=minervaEntry.floor+minervaFirst.steps*rise
export const minervaFloor=minervaHalfFloor+minervaSecond.steps*rise
export const minervaCeiling=minervaFloor+2.69
export const minervaTopLanding:Area = {left:.10,right:.90,near:3.55,far:4.91}
export const minervaUpperHall:Area = {left:.10,right:1.62,near:4.82,far:6.13}
export const minervaDoor:Area = {left:.235,right:1.521,near:5.42,far:5.61}
export const minervaRear:Area = {left:.105,right:16.82,near:5.56,far:11.76}
export const minervaStreetRoom:Area = {left:4.31,right:16.82,near:.16,far:5.69}
export const minervaLockers:Area = {left:.16,right:.68,near:7.05,far:9.65}
export const minervaPantry:Area = {left:1.14,right:2.38,near:11.16,far:11.71}
export const minervaDivider:Area = {left:4.31,right:4.42,near:.16,far:5.39}

// Four banks of six individual desks and four wall seats behind the lobby,
// with fifteen open seats in the room along the arterial windows.
export const minervaBooths = [3.88,6.83,9.78,12.73].flatMap((u,bank)=>
  [0,1,2].flatMap((row)=>[-1,1].map(side=>({
    left:u+(side<0?-.86:.025),right:u+(side<0?-.025:.86),
    near:7.61+row*1.14,far:8.69+row*1.14,side,number:16+bank*6+row+(side<0?0:3),
  }))))
export const minervaWallDesks=Array.from({length:4},(_,row)=>({
  left:15.73,right:16.75,near:7.04+row*1.10,far:8.08+row*1.10,side:-1,number:40+row,
}))
export const minervaOpenDesks= [1.10,2.46,3.84].flatMap((d,bank)=>
  Array.from({length:5},(_,row)=>({
    left:6.18+row*1.99,right:7.88+row*1.99,near:d,far:d+.64,number:1+bank*5+row,
  })))

const upperAreas=[minervaTopLanding,minervaUpperHall,minervaRear,minervaStreetRoom]
const obstacles=[minervaLockers,minervaPantry,minervaDivider,...minervaBooths,...minervaWallDesks,...minervaOpenDesks]

function local(front:ShopFront,x:number,z:number) {
  const dx=x-front.x,dz=z-front.z
  return [dx*front.ax+dz*front.az,dx*front.az-dz*front.ax]
}

const contains=(a:Area,u:number,d:number)=>u>=a.left&&u<=a.right&&d>=a.near&&d<=a.far
const above=(u:number,d:number)=>upperAreas.some(area=>contains(area,u,d))

function heightAt(u:number,d:number,previous:number) {
  if (Math.abs(previous-minervaFloor)<.80 && above(u,d)) return minervaFloor
  if (contains(minervaEntry,u,d)) return minervaEntry.floor
  if (contains(minervaLanding,u,d)) return minervaHalfFloor
  if (contains(minervaFirst,u,d)) {
    return minervaEntry.floor+Math.min(minervaFirst.steps,1+Math.floor((u-minervaFirst.left)/minervaFirst.tread))*rise
  }
  if (contains(minervaSecond,u,d)) {
    return minervaHalfFloor+Math.min(minervaSecond.steps,1+Math.floor((minervaSecond.right-u)/minervaSecond.tread))*rise
  }
}

export function minervaHeight(front:ShopFront,x:number,z:number,previous:number) {
  const [u,d]=local(front,x,z)
  const level=heightAt(u,d,previous-front.base)
  if (level!==undefined && Math.abs(previous-front.base-level)<=.80) return front.base+level
}

export function minervaPassage(front:ShopFront,x:number,z:number,y:number,radius:number,headroom:number) {
  const [u,d]=local(front,x,z),level=y-front.base
  if (level<minervaEntry.floor-.58 || level+headroom>=minervaCeiling || u< -radius-.06) return false
  if (Math.abs(level-minervaFloor)>.065 || !above(u,d)) {
    if (u-radius<.06 && level+headroom>minervaEntry.lintel) return false
    const margins=[[u,d],[u,d-radius],[u,d+radius],[u+radius,d],[Math.max(minervaEntry.left,u-radius),d]]
    return margins.every(([a,b])=>{
      const floor=heightAt(a,b,level)
      return floor!==undefined && Math.abs(floor-level)<=.49
    })
  }
  if (d+radius>minervaDoor.near && d-radius<minervaDoor.far &&
      u-radius<minervaUpperHall.right && (u-radius<minervaDoor.left || u+radius>minervaDoor.right)) return false
  const touched=[[u-radius,d],[u+radius,d],[u,d-radius],[u,d+radius]]
  return touched.every(([a,b])=>above(a,b) || (contains(minervaSecond,a,b) && a<=minervaSecond.left+.25)) &&
    !obstacles.some(area=>u+radius>area.left && u-radius<area.right && d+radius>area.near && d-radius<area.far)
}
