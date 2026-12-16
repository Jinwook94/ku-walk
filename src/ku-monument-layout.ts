import { campusLocal, campusWorld, campusTerrainOpening } from './ku-campus-layout'

export const kuMonumentCenter = [-269.30,107.10] as const
const [centerU,centerV]=campusLocal(...kuMonumentCenter)
export const kuMonumentWidth=5.132
export const kuMonumentHeight=3
export const kuMonumentDepth=1.13
export const monumentInscription={u:1.594,y:1.04,w:1.077,h:.495}
export const kuMonumentCourt={half:3.58,front:-6.20,landing:-2.04,back:1.20,count:10,edge:.19}
type Ground = (x:number,z:number)=>number

export function monumentPoint(u:number,v:number) {
  return campusWorld(centerU+u,centerV+v)
}

// The canopy behind the slab and the low planting on both sides are visible in the ceremony photos.
export const kuMonumentPlanting=([
  [-5.75,1.7,6.4,'소나무'],[-2.2,4.4,5.8,'소나무'],
  [2.25,4.9,6.7,'소나무'],[5.8,1.9,7.9,'소나무'],
  [-4.15,-.6,1.75,'회양목'],[-4.5,1.3,1.45,'회양목'],
  [4.25,-.75,1.55,'회양목'],[4.55,.8,1.75,'회양목'],
] as const).map(([u,v,height,species])=>({point:monumentPoint(u,v),height,species}))

const {half,front,landing,back,count,edge}=kuMonumentCourt
export const kuMonumentOpening=campusTerrainOpening([centerU-half,centerV+front,centerU+half,centerV+back])
export const kuMonumentTread=(step:number)=>front+(landing-front)*step/count

export function kuMonumentLevel(step:number,ground:Ground) {
  const low=ground(...monumentPoint(0,front))
  const upper=ground(...monumentPoint(0,-kuMonumentDepth/2))+.045
  return low+(upper-low)*step/count
}

export function kuMonumentWalk(x:number,z:number,ground:Ground) {
  const [worldU,worldV]=campusLocal(x,z)
  const u=worldU-centerU,v=worldV-centerV
  if (Math.abs(u)>half || v<front || v>back) return undefined
  const step=Math.min(count,Math.floor((v-front)/(landing-front)*count)+1)
  return kuMonumentLevel(step,ground)
}

function touchesRect(u:number,v:number,radius:number,halfWidth:number,a:number,b:number) {
  return Math.hypot(Math.max(0,Math.abs(u)-halfWidth),Math.max(0,a-v,v-b))<=radius
}

export function kuMonumentBlocks(x:number,z:number,radius:number,feet:number,headroom:number,ground:Ground) {
  if (Math.hypot(x-kuMonumentCenter[0],z-kuMonumentCenter[1])>8+radius) return false
  const [worldU,worldV]=campusLocal(x,z)
  const u=worldU-centerU,v=worldV-centerV
  if (touchesRect(u,v,radius,kuMonumentWidth*.5,-kuMonumentDepth*.5-.05,kuMonumentDepth*.5)) {
    const y=kuMonumentLevel(count,ground)
    return feet<y+kuMonumentHeight && feet+headroom>y
  }
  if (v<front-radius || v>back+radius || Math.abs(u)<half-edge-radius || Math.abs(u)>half+radius) return false
  const along=Math.max(front,Math.min(v,back))
  const inside=monumentPoint(Math.sign(u)*(half-.001),Math.max(front+.001,Math.min(along,back-.001)))
  const deck=kuMonumentWalk(...inside,ground) ?? kuMonumentLevel(count,ground)
  const side=ground(...monumentPoint(Math.sign(u)*half,along))
  return feet<Math.max(deck+.16,side+.09) && feet+headroom>Math.min(deck,side)-.16
}
