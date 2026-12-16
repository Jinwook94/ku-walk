import { lyceumLocal, lyceumLobby, lyceumPorch, lyceumPorchPoint, lyceumThird } from './ku-station-court-layout'

// KUBS news 666 photo 5 and Megastudy 1128430, 115808863_04.
// The café and bookshelves face the atrium. Flight lengths and the rear
// return are fitted to the mapped envelope and the existing bridge height.
export const atrium={
  left:lyceumLobby.right,front:lyceumPorch.depth,right:19.48,back:16.62,
  opening:[4.55,7.82],entry:13.9,stair:16.12,divider:17.80,
  landing:8.84,near:10.58,far:14.54,steps:12,
} as const
export const atriumRise=(lyceumThird-lyceumPorch.floor)/4
export const atriumColumn=[11.86,11.52,.43] as const
export const atriumDesks=[9.28,10.83] as const
export const atriumTables=[12.94,14.11] as const
export const atriumKiosk=[15.56,9.07] as const
export function atriumView(u:number,d:number,a:number,b:number) {
  const [x,z]=lyceumPorchPoint(u,d),[tx,tz]=lyceumPorchPoint(a,b)
  return [x,z,Math.atan2(tx-x,tz-z)] as const
}
export const atriumTread=(atrium.far-atrium.near)/atrium.steps
export function flightHeight(flight:number,step:number) {
  return lyceumPorch.floor+(flight+step/atrium.steps)*atriumRise
}

export function atriumFloor(x:number,z:number,previous:number,r=0) {
  if(x<1 || x>21 || z> -10 || z< -30) return
  const [u,d]=lyceumLocal(x,z)
  const {left,right,front,back,opening,stair,entry,divider,landing,near,far,steps}=atrium
  if(u<left-.44 || u>=right-.07-r || d<=front+.05+r || d>=back-.07-r) return
  if(u<left+r+.08 && (d<=opening[0]+r || d>=opening[1]-r)) return
  const ground=lyceumPorch.floor
  const full=Math.round((previous-ground)/(2*atriumRise))*2
  const level=flightHeight(full,0)
  if(d>=far) {
    if(Math.abs(previous-level)>.52 || full<0 || full>4) return
    if(u<entry+.09+r || (full===2 && u<stair+.08+r)) return
    return level
  }
  if(u<stair) {
    if(full===2 || Math.abs(level-previous)>.52 || full<0 || full>4) return
    if(u>=stair-.08-r) return
    if(d>far-.18-r && u<entry+.09+r) return
    if(full===0) {
      const [a,b,size]=atriumColumn
      if(Math.hypot(u-a,d-b)<size+r) return
      if(atriumDesks.some(v=>Math.abs(u-v)<.78+r && Math.abs(d-12.74)<.87+r)) return
      if(atriumTables.some(v=>Math.abs(u-v)<.57+r && Math.abs(d-11.57)<1.02+r)) return
      if(Math.abs(u-atriumKiosk[0])<.27+r && Math.abs(d-atriumKiosk[1])<.24+r) return
    }
    return level
  }
  if(d<landing+.09+r || u<stair+.09+r) return
  if(d<near) {
    const half=previous<flightHeight(2,0)?1:3
    const y=flightHeight(half,0)
    return Math.abs(y-previous)<.52?y:undefined
  }
  if(Math.abs(u-divider)<.07+r) return
  const towardRear=u<divider
  const distance=towardRear?d-near:far-d
  const step=Math.min(steps,1+Math.floor(distance/atriumTread))
  for(const flight of towardRear?[1,3]:[0,2]) {
    const y=flightHeight(flight,step)
    if(Math.abs(previous-y)<.52) return y
  }
}
