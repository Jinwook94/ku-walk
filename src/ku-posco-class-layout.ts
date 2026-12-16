import { poscoSecondPlan } from './ku-campus-layout'
import { lyceumThird } from './ku-station-court-layout'
import { hyundaiLevels } from './ku-hyundai-layout'

export const poscoGalleryY=(u:number)=>lyceumThird+(hyundaiLevels[2]-lyceumThird)*Math.max(0,Math.min(1,(u-197)/60))
export const poscoClass='LG-POSCO경영관 · 원형강의실'
const [left,rear,right,front]=poscoSecondPlan.classroom
const center=(left+right)/2
export const lecture={
  center,front,half:(right-left)/2,depth:front-rear,base:poscoGalleryY(center),
  doors:[-6,6],doorHalf:.89,aisle:.8,rise:.16,threshold:.88,
  rows:[4.32,5.99,7.66,9.33],counts:[5,6,7,7],pitch:.86,
} as const
export const rowDepth=(x:number,row:number)=>row-.044*x*x
export const rowWidth=(i:number)=>lecture.aisle+lecture.pitch*lecture.counts[i]
export const classDoor=(x:number,clearance=0)=>Math.abs(Math.abs(x)-lecture.doors[1])<lecture.doorHalf-clearance
export function lectureHeight(x:number,d:number){
  if(d<lecture.threshold){
    const grade=poscoGalleryY(lecture.center+x)
    return grade+(lecture.base-grade)*Math.max(0,d)/lecture.threshold
  }
  let steps=0
  for(const row of lecture.rows)if(d>=rowDepth(x,row)-.49)steps++
  return lecture.base+steps*lecture.rise
}
export function lectureBlocked(x:number,d:number){
  const a=Math.abs(x)
  if(a>lecture.half-.32 || d>lecture.depth-.32)return true
  if(d<.48 && !classDoor(x,.28))return true
  if(x> -2.21 && x<-.07 && d>.82 && d<2.13)return true
  if(a<lecture.aisle-.25)return false
  return lecture.rows.some((row,i)=>{
    const along=d-rowDepth(a,row)
    return a<rowWidth(i)+.28 && along>-.58 && along<1.25
  })
}
