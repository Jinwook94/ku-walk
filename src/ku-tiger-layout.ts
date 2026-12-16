import {campusLocal,campusTerrainOpening,campusWorld,campusYaw} from './ku-campus-layout'

// Rays through the globe in E1VJ2SJvYjOmHXAn1LH0YQ, -gMtJE7MppyTqNaig9vpOA,
// HpcJLFHeojH_XPPYrVHeRg and CbiPz1Os_-DryVWmOwLFcA meet near (87.5,142.5).
// The globe is 38 cm to the right of the origin of the sculpted group.
const u=87.12,v=142.5
export const tigerCenter=campusWorld(u,v)
export const tigerYaw=campusYaw
export function tigerPoint(x:number,z:number) {
  return campusWorld(u+x,v-z)
}

export const tigerCourt={left:-9.4,right:6.85,back:-3.42,front:6.94}
export const tigerStair={left:-1.24,run:1.84,count:5}
const {left,right,back,front}=tigerCourt
export const tigerOpening=campusTerrainOpening([u+left,v-front,u+right,v-back])
export const tigerPlinth={left:-3.60,right:2.25,front:1.45,back:-1.42,height:.48}
export const tigerTop=3.76
type Ground = (x:number,z:number)=>number

export function tigerCourtLevel(ground:Ground) {
  return ground(...tigerPoint(0,front))+1.035
}

export function tigerCourtContains(x:number,z:number) {
  if (Math.hypot(x-tigerCenter[0],z-tigerCenter[1])>12) return false
  const [px,pz]=campusLocal(x,z)
  const a=px-u,b=v-pz
  return a>=left && a<=right && b>=back && b<=front
}

// The approach slopes up towards Business School, so the risers taper eastward.
export function tigerTread(a:number,step:number,ground:Ground) {
  const low=ground(...tigerPoint(a,front))+.17
  return low+(tigerCourtLevel(ground)-low)*step/tigerStair.count
}

export function tigerCourtY(x:number,z:number,ground:Ground) {
  if (!tigerCourtContains(x,z)) return undefined
  const [px,pz]=campusLocal(x,z)
  const a=px-u,b=v-pz
  if(a>=tigerStair.left && b>front-tigerStair.run){
    const k=Math.min(tigerStair.count,1+Math.floor((front-b)*tigerStair.count/tigerStair.run))
    return tigerTread(a,k,ground)
  }
  return tigerCourtLevel(ground)
}

export function tigerBlocks(x:number,z:number,radius:number,y:number,headroom:number,ground:Ground) {
  if (Math.hypot(x-tigerCenter[0],z-tigerCenter[1])>12+radius) return false
  const [px,pz]=campusLocal(x,z)
  const a=px-u,b=v-pz
  const base=tigerCourtLevel(ground)
  const {left:l,right:r,back:bk,front:fr,height}=tigerPlinth
  if (Math.hypot(Math.max(0,l-a,a-r),Math.max(0,bk-b,b-fr))<=radius) {
    // The top of the globe and tiger share a narrower footprint than the plinth.
    if (y<base+height && y+headroom>base) return true
    if (y<base+tigerTop && y+headroom>base+height && Math.hypot(a-.38,b)<1.34+radius) return true
    if (y<base+1.35 && y+headroom>base+height && a<-.89 && b<.98+radius) return true
  }
  const ledge=a>=left-radius && a<tigerStair.left+radius && Math.abs(b-front+.18)<.18+radius
  const cheek=Math.abs(a-tigerStair.left+.12)<.12+radius && b>=front-tigerStair.run-radius && b<front+radius
  if((ledge || cheek) && y<base+.16 && y+headroom>ground(x,z)-.15)return true
  const side=Math.abs(a-left)<=radius+.09 || Math.abs(a-right)<=radius+.09
  const rear=Math.abs(b-back)<=radius+.09
  if (!(side && b>=back-radius && b<front+.05 || rear && a>=left-radius && a<=right+radius)) return false
  const terrain=ground(x,z)
  return y<Math.max(base+.10,terrain+.065) && y+headroom>Math.min(base,terrain)-.12
}

export const tigerPlanting=([
  [-5.7,-4.1,6.75,'단풍나무'],[-2.65,-4.4,7.2,'단풍나무'],
  [.63,-4.8,8.1,'단풍나무'],[3.45,-3.95,6.8,'소나무'],
  [-6.32,-2.64,1.28,'회양목'],[-3.7,-2.54,1.64,'회양목'],
  [2.4,-2.44,1.61,'회양목'],[3.95,-2.37,1.45,'회양목'],
] as const).map(([x,z,height,species])=>({point:tigerPoint(x,z),height,species}))

export const tigerPines=Array.from({length:22},(_,i)=>campusWorld(
  76.7-(i%4)*4.35+.53*Math.sin(i*6.9),123.4-Math.floor(i/4)*4.4+.66*Math.cos(i*5)))
export const tigerGardenTrees=[[74.65,138.7],[77,141],[75,145],[80,147],[84,148],[89,147],[93,148],[96,145],[95.7,140],[96,137],[88,123],[91,124]]
