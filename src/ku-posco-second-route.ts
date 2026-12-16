import { walkClc } from './ku-posco-clc-layout'
import { classDoor, lecture, lectureBlocked, lectureHeight, poscoClass, poscoGalleryY } from './ku-posco-class-layout'
import { businessFloors, businessY, routeFits, type RouteRect } from './ku-business-route'
import { campusWorld, poscoSecondPlan } from './ku-campus-layout'
import { hyundaiLevels, hyundaiSections } from './ku-hyundai-layout'
import { lyceumThird, lyceumUpperContains } from './ku-station-court-layout'

export { poscoGalleryY }
export const poscoSecond='LG-POSCO경영관 2층'
export const poscoStairs='LG-POSCO경영관 1·2층 계단'
export const poscoHyundai='현대자동차경영관 B1 연결부'
const {landing,gallery,cross,stair}=poscoSecondPlan
export const poscoHyundaiDoor={v:64.54,half:1.09,end:85.4,u:273.27}
const rooms:RouteRect[]=[landing,gallery,cross,stair,
  [194.32,27.7,196.37,29],[182,59.8,185.2,60.84],
  [259.7,62.84,274.82,66.24],[271.72,66.24,274.82,86.25]]
const [left,top,right,foot]=stair
const clamp=(t:number)=>Math.min(1,Math.max(0,t))
export function poscoStepY(v:number) {
  const drop=(clamp((v-top)/6.2)+clamp((v-top-7.8)/6.2))*.5
  return lyceumThird+(businessY.transfer-lyceumThird)*drop
}

// Return undefined outside this route so the existing plaza, lift and B1
// controllers retain their own collision rules on overlapping floors.
export function walkPoscoSecond(u:number,v:number,y:number,section:string,oldV:number) {
  const clc=walkClc(u,v,section,poscoSecond)
  if(clc!==undefined)return clc
  const x=u-lecture.center,d=lecture.front-v
  if(section===poscoClass){
    if(lectureBlocked(x,d))return false
    if(d>=0)return {section:poscoClass,y:lectureHeight(x,d)}
    if(d<-.45)return false
    return {section:poscoSecond,y:poscoGalleryY(u)}
  }
  if(section===poscoSecond && Math.abs(x)<=lecture.half && v<lecture.front+.29){
    if(!classDoor(x,.28) || oldV<lecture.front-.01)return false
    if(d>=0)return {section:poscoClass,y:lectureHeight(x,d)}
    return {section:poscoSecond,y:poscoGalleryY(u)}
  }
  const active=section===poscoSecond || section===poscoStairs || section===poscoHyundai
  const inStair=u>left+.26 && u<right-.26
  const door=poscoHyundaiDoor
  const nearWing=Math.abs(u-door.u)<door.half-.28
  if(!active) {
    if(section===businessFloors.lower) {
      if(!inStair || v>=60.42 || v<59.68 || Math.abs(y-businessY.transfer)>.45)return
    } else if(section===hyundaiSections[2]){
      if(!nearWing || v>85.84 || v<85.25 || Math.abs(y-hyundaiLevels[2])>.45)return
    } else if(section || Math.abs(y-lyceumThird)>.32 || v<28.25 || v>28.67 ||
        Math.abs(u-195.35)>.74 || !lyceumUpperContains(...campusWorld(u,v),.06))return
  }
  if(active && inStair && v>=60.42 && oldV<60.43 && Math.abs(y-businessY.transfer)<.48)
    return {section:businessFloors.lower,y:businessY.transfer}
  if(active && nearWing && v>85.84 && oldV<=85.84)return {section:hyundaiSections[2],y:hyundaiLevels[2]}
  if(active && v<28.25 && Math.abs(u-195.35)<.74 && lyceumUpperContains(...campusWorld(u,v),.23))
    return {section:'',y:lyceumThird}
  if(!routeFits(u,v,rooms))return false
  if(v<29 && Math.abs(u-195.35)>.74)return false
  if(v>=top && v<=60.42 && u<right+.25){
    if(!inStair)return false
    return {section:poscoStairs,y:poscoStepY(v)}
  }
  if(u>258 && Math.abs(u-260.85)<1.6 && Math.abs(v-door.v)>door.half-.28)return false
  if(v>84.9 && !nearWing)return false
  return {section:u>259.7 ? poscoHyundai : poscoSecond,y:poscoGalleryY(u)}
}
