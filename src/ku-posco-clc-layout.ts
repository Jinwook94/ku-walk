import { poscoGalleryY } from './ku-posco-class-layout'

export const clc={
  stairs:'LG-POSCO경영관 2·3층 계단',hall:'LG-POSCO경영관 3층 · 수당 CLC',
  lounge:'수당 CLC 라운지',lab:'수당 CLC LAB',
  y:35.86,stairU:224.5,stairHalf:1.37,foot:62.84,top:54.3,flight:3.12,landing:1.18,count:12,
  left:203.7,right:226.2,rear:40.55,labDoor:50.95,center:214.95,
  roomHalf:5.625,loungeHalf:5.1,far:62.44,
  labCenters:[209.325,220.575],pods:[43.25,47.78],pc:[59.24,60.49,61.74],
} as const
const {stairs,hall,lounge,lab,stairU,stairHalf,foot,top,flight,landing,count,center,labDoor}=clc
export const clcStart=foot-.54
export const clcMid=clcStart-flight
export const clcEnd=clcMid-landing-flight
export const clcBottom=poscoGalleryY(stairU)
export const clcRise=(clc.y-clcBottom)/(2*count)
export function clcStepY(u:number,v:number){
  if(v>=clcStart)return clcBottom+(poscoGalleryY(u)-clcBottom)*Math.min(1,(v-clcStart)/(foot-clcStart))
  const steps=(start:number)=>Math.min(count,Math.max(0,Math.ceil((start-v)*count/flight)))
  return clcBottom+clcRise*(steps(clcStart)+steps(clcMid-landing))
}
export function walkClc(u:number,v:number,section:string,second:string){
  const stair=Math.abs(u-stairU)<stairHalf-.34
  if(section===second){
    if(!stair || v>foot+.32 || v<foot-.45)return
  }else if(section!==stairs && section!==hall && section!==lab && section!==lounge)return
  if(section===stairs || section===second){
    if(!stair || v>foot+.45)return false
    if(v>=foot)return {section:second,y:poscoGalleryY(u)}
    if(v>top)return {section:stairs,y:clcStepY(u,v)}
    return {section:hall,y:clc.y}
  }
  if(u<clc.left+.34 || u>clc.right-.34 || v<clc.rear+.34 || v>clc.far-.34)return false
  const x=Math.abs(u-center)
  if(v>top-.34 && stair && section===hall)return {section:v>top?stairs:hall,y:clc.y}
  if(v>top-.34 && x>.76 && (section===hall || v<top+.42))return false
  if(v>top){
    if(section!==hall && section!==lounge)return false
    if(x>clc.loungeHalf-.34 || (x>2.74 && v<58.56))return false
    if(x<1.52 && v>55.31 && v<59.02)return false
    if(x<1.94 && v>59.48 && v<61.54)return false
    if(x>3.37 && v>58.35)return false
    if(x<1.84 && v>61.58)return false
    if(u<center-1.91 && v>55.15 && v<57.59)return false
    return {section:lounge,y:clc.y}
  }
  const a=Math.abs(x-clc.roomHalf)
  if(Math.abs(v-labDoor)<.34 && a>.72)return false
  if(v<labDoor){
    if(a>clc.roomHalf-.38)return false
    if(a>.49 && a<5.03 && clc.pods.some(z=>Math.abs(v-z)<1.89))return false
    if(v<41.36 && a<3.06)return false
    return {section:lab,y:clc.y}
  }
  return {section:hall,y:clc.y}
}
